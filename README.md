# Northstar

A folder that tracks the whole thing: applications and their deadlines, referees and supervisors,
projects, skills, documents, and one page that answers "what needs me now".

No build step. No server. No dependencies. Open `index.html` and it runs.

```
northstar/
  index.html          the page
  data.js             ← every fact lives here. This is the only file you edit.
  assets/styles.css
  assets/app.js
  README.md
```

## Look at it

Double-click `index.html`. That is it.

## Put it live (GitHub Pages, about three minutes)

1. Go to github.com, **New repository**, name it `northstar`, set it **Public**, create it.
2. On the new repo page press **uploading an existing file** and drag in `index.html`, `data.js`,
   the `assets` folder and this `README.md`. Commit.
   (Or from a terminal: `git init && git add . && git commit -m "northstar" && git remote add origin <url> && git push -u origin main`.)
3. **Settings → Pages → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save.**
4. Wait a minute. Your board is at `https://<your-username>.github.io/northstar/`.

Bookmark it on the phone. It works offline once loaded.

## Change something

Two ways, both end in the same place.

**In the file.** Open `data.js` in any editor. It is one object with plain names: `applications`,
`referees`, `outreach`, `projects`, `skills`, `credentials`, `documents`, `tasks`, `log`. Change a
value, save, reload the page.

**In the page.** Press **Edit** on anything, or **Add** a task. Your change is held in the browser
so it survives a reload, and a yellow bar appears saying it is not in the file yet. Press
**Download data.js**, then replace the `data.js` in the folder with the download and push. That is
the step that makes it real. **Discard** throws the browser copy away.

## The `confirm` field

Anywhere there is a `confirm` field, the thing is unconfirmed — a question, not a fact. Those show
up on the Now page so they cannot quietly turn into something you rely on. When it is checked,
empty the field.

## How Instinct's edits arrive

Instinct cannot push to your GitHub. When it changes something it sends you an updated `data.js`
and a short list of what changed. Replace the file, commit, push. If you have browser edits you
have not downloaded yet, download them first or they will be overwritten.

## What is deliberately not here

The MediKai 30-run experiment checklist. It is project-specific, the team edits it, and it already
exists as a sheet. This board only records that the seminar is 12 December and what the project
needs next.
