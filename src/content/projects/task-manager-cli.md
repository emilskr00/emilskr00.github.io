---
title: Task Manager CLI
summary: A command-line task manager in Python with priorities, due dates, categories, filters, search and import/export, presented in clear colour-coded tables.
date: 2026-01-27
role: Designer and developer
context: Personal project
tags: [Python, Command-line interface, Software development]
repo: https://github.com/emilskr00/task-manager-cli
status: completed
---

## Overview

I built Task Manager CLI to practise writing a complete, well-structured Python program from scratch, and to
bring interface design thinking to a place where it is often missing: the terminal. It lets you add, edit,
complete and organise tasks entirely from the command line, and saves them between sessions.

## How it works

- **Tasks with detail.** Each task has a title and can have a due date, a priority (low, medium or high),
  notes and a category such as Work, School or Personal.
- **An overview first.** Every time the menu opens, a summary panel shows the total, completed, active and
  overdue tasks, and those due today.
- **Readable task lists.** Tasks are shown in tables sorted by priority. Overdue tasks are highlighted in red
  and completed ones in green.
- **Finding things.** Filters show active, completed, overdue, due-today or high-priority tasks, or a single
  category. Search looks through titles, notes and categories, or finds a task by its number.
- **Getting data in and out.** Tasks are saved to a JSON file and can be exported to JSON, CSV or plain text,
  or imported from JSON.

## Design choices

I treated the terminal as a user interface. Numbered menus keep every action one keystroke away, prompts
offer sensible defaults, and editing lets you change one field at a time, with Enter to keep the current
value. Colour is used for status rather than decoration, so the important tasks stand out at a glance.

Under the hood, tasks are Python dataclasses managed by a single `TaskManager` class that handles storage.
The interface is built with the [Rich](https://github.com/Textualize/rich) library. Older saved files still
load after new fields were added, and user text is escaped before display so it cannot break the formatting.
I developed the project in small commits on GitHub, adding features step by step.
