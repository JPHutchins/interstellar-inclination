# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

"Crumpled Paper" is JP's personal blog built with Astro. It's a static site generator focused on technical content, featuring blog posts about software development, firmware, and Python applications.

## Development Commands

`tasks.py` is the source of truth for every command, locally and in CI. Discover and run tasks with
the camas MCP server, starting with `camas_list`. Do not call the underlying tools by hand. When
adding a tool, add its task first.

## Constraints

- **Never edit the prose of a post** unless asked to
- A draft is public at an unlisted URL that hashes the absolute path of its file. Moving a draft, or
  changing the directory that CI checks out to, breaks links that were already shared
- A draft without frontmatter is a note, and is not rendered
- `webmentions.yaml` dispatches `deploy.yaml` by name
- Node runs the tests without the path aliases of `tsconfig.json`, so modules that tests import use
  relative imports

## Documentation

Do not describe here, or in the README, what the code, `camas --list` or a test already states.
