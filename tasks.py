import os
from pathlib import Path
from typing import Final

from camas import Claude, Command, Config, Parallel, Sequential, Task, by_suffix

ROOT: Final = Path(__file__).parent


def pinned_node_first_on_path(nvm: Path, version: str) -> dict[str, str]:
	return {
		"PATH": os.pathsep.join(
			(str(nvm / "versions" / "node" / version / "bin"), os.environ["PATH"])
		)
	}


NODE: Final = pinned_node_first_on_path(
	nvm=Path(os.environ.get("NVM_DIR", Path.home() / ".nvm")),
	version=(ROOT / ".nvmrc").read_text().strip(),
)

dev: Final = Command(
	"npm run dev", env=NODE, help="serve the site, drafts included, at localhost:4321"
)
preview: Final = Command("npm run preview", env=NODE, help="serve the last build")
federate: Final = Command(
	"uv run python -m crumpled_paper.federate",
	help="ask Bridgy Fed to federate every published post now",
)

build: Final = Task("npm run build", env=NODE, mutates=True)
audit: Final = Task(
	"uv run python -m crumpled_paper.audit dist",
	help="find leaked drafts and broken internal links in the last build",
)
site: Final = Sequential(build, audit)

PYTHON_FILES: Final = by_suffix((".py",))
ESLINT_FILES: Final = by_suffix((".astro", ".ts", ".js", ".mjs"))
STYLELINT_FILES: Final = by_suffix((".astro", ".scss"), default=("src/**/*.{astro,scss}",))
PRETTIER_FILES: Final = by_suffix(
	(".astro", ".ts", ".js", ".mjs", ".scss", ".json", ".md", ".yaml", ".yml")
)
PYTHON_SOURCES: Final = ("crumpled_paper", "tests", "tasks.py", "pyproject.toml")
SITE_SOURCES: Final = ("src", "tests", "package.json", "tsconfig.json", "astro.config.ts")

ruff_format: Final = Task("uv run ruff format {paths}", mutates=True, paths=PYTHON_FILES)
ruff_format_check: Final = Task("uv run ruff format --check {paths}", paths=PYTHON_FILES)
ruff_fix: Final = Task("uv run ruff check --fix-only {paths}", mutates=True, paths=PYTHON_FILES)
ruff_check: Final = Task(
	"uv run ruff check {paths}", paths=PYTHON_FILES, agent_format=("--output-format concise", "raw")
)
mypy: Final = Task("uv run mypy", when=PYTHON_SOURCES)
actionlint: Final = Task("uv run actionlint", when=".github")

prettier: Final = Task(
	"npx prettier --write --log-level warn {paths}", env=NODE, mutates=True, paths=PRETTIER_FILES
)
prettier_check: Final = Task("npx prettier --check {paths}", env=NODE, paths=PRETTIER_FILES)
eslint_fix: Final = Task(
	"npx eslint --fix --quiet --no-warn-ignored {paths}",
	env=NODE,
	mutates=True,
	paths=ESLINT_FILES,
)
eslint: Final = Task(
	"npx eslint --max-warnings 0 --no-warn-ignored {paths}", env=NODE, paths=ESLINT_FILES
)
stylelint_fix: Final = Task(
	"npx stylelint --fix --allow-empty-input {paths}",
	env=NODE,
	mutates=True,
	paths=STYLELINT_FILES,
)
stylelint: Final = Task(
	"npx stylelint --max-warnings 0 --allow-empty-input {paths}", env=NODE, paths=STYLELINT_FILES
)
astro_check: Final = Task(
	"npx astro check --minimumFailingSeverity hint", env=NODE, when=SITE_SOURCES
)
knip: Final = Task(
	"npx knip",
	env=NODE,
	when=(*SITE_SOURCES, "knip.config.ts"),
	help="find unused files, exports and dependencies",
)
spell: Final = Task(
	"npx cspell --no-progress --no-summary --no-must-find-files --dot --exclude src/content {paths}",
	env=NODE,
	paths="**",
)
spell_posts: Final = Task(
	"npx cspell --no-progress --unique src/content/**",
	env=NODE,
	help="report possible typos in the posts, which nothing else checks or edits",
)

pytest: Final = Task(
	"uv run pytest", when=PYTHON_SOURCES, agent_format=("--junitxml {report}", "junit")
)
node_test: Final = Task(
	"node --test tests/**/*.test.ts",
	env=NODE,
	when=SITE_SOURCES,
	agent_format=("--test-reporter=junit --test-reporter-destination={report}", "junit"),
)

fix: Final = Parallel(
	Sequential(ruff_fix, ruff_format),
	Sequential(eslint_fix, stylelint_fix, prettier),
)
lint: Final = Parallel(ruff_check, mypy, actionlint, eslint, stylelint, astro_check, knip, spell)
test: Final = Parallel(pytest, node_test)
check: Final = Parallel(ruff_format_check, prettier_check, lint, test)
all: Final = Sequential(fix, Parallel(lint, test))

_: Final = Config(default_task=all, github_task=check, agent=Claude(fix=fix, check=check))
