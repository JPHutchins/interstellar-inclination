import os
from pathlib import Path
from typing import Final

from camas import Claude, Config, Parallel, Sequential, Task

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

dev: Final = Task(
	"npm run dev", env=NODE, help="serve the site, drafts included, at localhost:4321"
)
build: Final = Task("npm run build", env=NODE, mutates=True)
preview: Final = Task("npm run preview", env=NODE, help="serve the last build")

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
