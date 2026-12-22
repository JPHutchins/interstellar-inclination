from typing import Final

from camas import Claude, Config, Parallel, Sequential, Task

dev: Final = Task("npm run dev", help="serve the site, drafts included, at localhost:4321")
build: Final = Task("npm run build", mutates=True)
preview: Final = Task("npm run preview", help="serve the last build")

ruff_format: Final = Task("uv run ruff format {paths}", mutates=True, paths=".")
ruff_format_check: Final = Task("uv run ruff format --check {paths}", paths=".")
ruff_fix: Final = Task("uv run ruff check --fix-only {paths}", mutates=True, paths=".")
ruff_check: Final = Task(
	"uv run ruff check {paths}", paths=".", agent_format=("--output-format sarif", "sarif")
)
mypy: Final = Task("uv run mypy")
actionlint: Final = Task("uv run actionlint")

fix: Final = Sequential(ruff_fix, ruff_format)
lint: Final = Parallel(ruff_check, mypy, actionlint)
check: Final = Parallel(ruff_format_check, lint)
all: Final = Sequential(fix, lint)

_: Final = Config(default_task=all, github_task=check, agent=Claude(fix=fix, check=check))
