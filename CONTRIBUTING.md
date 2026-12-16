# Contributing

You can contribute code, tests, documentation, accessibility fixes or bug reports. You can run the student preview without a database or a department account.

## 1. Pick a task

Browse [open issues](https://github.com/ch-yousufali/department-portal/issues) or start with [good first issues](https://github.com/ch-yousufali/department-portal/issues?q=is%3Aissue+is%3Aopen+label%3A%22good+first+issue%22). Check the assignee and recent comments. If the task is free, leave a comment explaining what you plan to change. For example, “I’d like to take this. I’ll add an isolated database fixture and test the health endpoint.”

For a new bug, [open an issue](https://github.com/ch-yousufali/department-portal/issues/new) with steps to reproduce it, expected and actual behavior, and your browser or Python version. For a larger feature, discuss the scope before starting.

## 2. Get a working copy

Choose one path. The commands below use Git and a POSIX shell such as Bash or Git Bash.

**Collaborators with Write access** can accept their GitHub invitation and clone the repository directly.

```sh
git clone https://github.com/ch-yousufali/department-portal.git
cd department-portal
```

**Other contributors** can [create a fork](https://github.com/ch-yousufali/department-portal/fork). Replace YOUR-USERNAME with your GitHub username.

```sh
git clone https://github.com/YOUR-USERNAME/department-portal.git
cd department-portal
git remote add upstream https://github.com/ch-yousufali/department-portal.git
```

Already cloned the project? Run `git remote -v` to check that `origin` points to the repository where you can push. Fork users should also see the original project as `upstream`.

## 3. Create a branch

Start with a clean working tree. This example uses [issue #1](https://github.com/ch-yousufali/department-portal/issues/1). Substitute your issue number and a short description.

```sh
git status
git switch main
git pull --ff-only origin main
# Fork users also sync the original project
# git pull --ff-only upstream main
git switch -c 1-api-health-tests
```

## 4. Make and test your change

Follow the [local setup guide](README.md) for the component you are changing. Keep unrelated changes out of the branch. Include tests for new behavior and document API or configuration changes.

**Frontend** · Use Node.js 22.12+ and Google Chrome. From the repository root, run the following commands. Stop the preview with Ctrl+C before continuing to the build.

```sh
cd app/frontend
npm ci
npm run dev
npm run build
npm test
cd ../..
```

**Backend** · Follow the [API setup steps](README.md#run-the-api-separately) to start FastAPI with Python 3.12 and a disposable database. In a second terminal, check the service.

```sh
curl --fail http://127.0.0.1:8000/health
```

Expect `{"status":"ok","service":"chep-portal-api"}`. Exercise the affected routes in [the API docs](http://127.0.0.1:8000/docs). Include a denied-access case for permission changes. Use fake email and push transports.

**Documentation** · Preview Markdown, check links and try any commands you changed.

## 5. Review, commit and push

From the repository root, review the diff. Replace the example path and commit message with your own. Stage only files that belong to this change.

```sh
git status --short
git diff
git add app/backend/tests/test_health.py
git diff --cached
git diff --cached --check
git commit -m "Test the API health response"
git push -u origin HEAD
```

## 6. Open a pull request

Click **Compare & pull request** on GitHub. Choose `ch-yousufali/department-portal` and `main` as the base, then select your branch as the head. Fork users can choose **compare across forks**. Use a descriptive title and complete this outline.

```md
Closes #1

## Changes
What changed and who benefits?

## Verification
Which commands did you run and what passed? What remains untested?

## Screenshots
For visual changes, include phone and desktop views.
```

Replace #1 with your issue number. Use `Refs #1` for partial work so the issue stays open. Choose a draft pull request if you want early feedback.

## 7. Respond to review

Make requested edits on the same branch, rerun the relevant checks, commit and run `git push`. The existing pull request updates automatically. After merge, switch to `main` and repeat the sync steps in section 3 before starting another task.

## Protect student privacy

- Review the [faculty and student requirements](PRD.md) for role and audience rules. Keep sample records fictional. Never include credentials, private contact details, database files or real class lists in commits, screenshots or issue descriptions.
