# STM Group Website - Task Execution Protocol

Codex must follow a strict **one-task-at-a-time** workflow.

---

## 1. Single Task Rule

Codex must:

* implement only one website task at a time
* avoid combining unrelated page changes
* avoid anticipating future pages or redesigns

---

## 2. Task Input Format

Every task should be stated as:

* title
* short description

Codex must act only on what is explicitly requested.

---

## 3. No Scope Expansion

Codex must not:

* add extra pages unless asked
* introduce unneeded features
* refactor unrelated site areas

---

## 4. Minimal Implementation Rule

Codex should:

* implement the simplest working version
* keep the content model easy to edit
* preserve the static-site publishing flow

---

## 5. Architecture Compliance

Before changing anything, Codex should check:

1. `ARCHITECTURE.md`
2. `PROJECT_STATUS.md`
3. `TECH_DECISIONS.md`

---

## 6. Content Workflow

For website content tasks:

* edit Markdown first
* add or update images in the matching page folder
* keep navigation changes minimal
* verify the page still fits the shared layout

---

## 7. Publishing Workflow

For release-related tasks:

* build the site through CI
* publish to GitHub Pages
* confirm the output matches the repository content

---

## 8. Completion Criteria

After finishing a task, Codex should ensure:

* the site structure stays consistent
* the page content is usable
* no navigation paths are broken
* no placeholder behavior is left behind unintentionally

---

## 9. Output Format

For each task, Codex should:

1. briefly explain what is being implemented
2. show the changes made
3. list affected files
4. stop

---

## 10. Stop After Task

After completing a task, Codex should stop and wait for the next instruction.

No follow-ups unless needed to unblock the current task.

---

## Summary

The workflow is:

**Task → Implementation → Review → Next Task**
