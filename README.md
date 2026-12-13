# SOLVEIT — Identify a Problem. Think of a Solution.

A beginner-friendly HTML, CSS and JavaScript project for the DTS-HUYE web development final assignment.

## Project idea

SOLVEIT is a front-end demonstration of a platform where people can describe problems in their communities, suggest possible solutions and browse ideas.

## Pages

- `index.html` — homepage and “Our Journey from Problems to Solutions”
- `identify.html` — form to submit a community problem
- `solutions.html` — form to share a possible solution
- `explore.html` — search and filter saved entries
- `about.html` — project background and limitations

## Folder structure

```text
SOLVEIT/
├── index.html
├── identify.html
├── solutions.html
├── explore.html
├── about.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── images/
└── README.md
```

## Run in Visual Studio Code

1. Extract the ZIP file.
2. Open Visual Studio Code.
3. Select **File → Open Folder** and choose the extracted `SOLVEIT` folder.
4. Open `index.html` in your browser. You can also use the VS Code Live Server extension if it is installed.
5. Test the problem form, solution form, search and filter features.

## JavaScript features

1. Browser-side form validation and submission messages.
2. Saving problem and solution entries in browser `localStorage`.
3. Searching and filtering the saved entries.
4. Responsive mobile navigation menu.

## Important limitation

This is a front-end student project. Entries are saved only in the browser and device where they are submitted. There is no shared database, account system, server or moderation. Different visitors will not automatically see each other's submissions.

## Git and GitHub suggested milestones

Run these commands in the VS Code terminal from inside the project folder:

```bash
git init
git add README.md
git commit -m "Initialize project and add README"

git add index.html about.html identify.html solutions.html explore.html
git commit -m "Add website page structure"

git add css/style.css
git commit -m "Style pages and add responsive layout"

git add js/script.js
git commit -m "Add form handling search and navigation"

git add .
git commit -m "Prepare project for deployment"
```

Create an empty repository on GitHub, then follow GitHub's instructions to connect this local folder and push your commits.

## Deploy on Vercel

1. Push your project to GitHub.
2. Sign in at https://vercel.com/ and import the GitHub repository.
3. For this plain HTML/CSS/JavaScript project, no build command is needed.
4. Deploy and open the public URL to test all pages.

## Before submitting

- Replace or personalize the project text so it reflects a real problem you have observed.
- Test all links and forms.
- Add your own images to the `images` folder if you choose to use images.
- Check the site on both desktop and mobile.
- Push your work progressively; do not wait until the end.
