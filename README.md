# Roshen Geo Philip – Portfolio Website

A personal portfolio built with plain **HTML5, CSS3 and vanilla JavaScript**. It has no frameworks or libraries.

## 1. Folder structure

Create a folder and arrange the files like this:

```
portfolio/
├── index.html          ← page structure and all your content
├── css/
│   └── style.css       ← colours, layout, animations
├── js/
│   └── script.js       ← menu, theme toggle, filters, form validation…
├── images/             ← (optional) profile.jpg, certificate images, screenshots
└── resume.pdf          ← (optional) your resume for the Download button
```

Steps:
1. Make a folder called `portfolio`.
2. Inside it, make two folders: `css` and `js` (and `images` if you have photos).
3. Save `index.html` in `portfolio`, `style.css` in `css`, and `script.js` in `js`.

## 2. Running the website

- **Easiest:** double-click `index.html`. It opens in your browser with no server needed.
- **While editing (recommended):** in VS Code, install the **Live Server** extension, right-click `index.html`, and choose **Open with Live Server**. The page reloads every time you save.
- **To publish online for free:** push the folder to a GitHub repository, then turn on **Settings → Pages → Deploy from branch (main)**. Your site will be at `https://your-username.github.io/repo-name/`.

## 3. Customizing

Everything you need to edit lives in `index.html`. Search (Ctrl+F) for `EDIT` to find every spot that needs your details.

| What | Where | How |
|---|---|---|
| Name, logo initials | `index.html` → navbar + hero | Change the text in `.logo-mark`, `.logo-text`, `.hero-title` |
| Typing words in the hero | `js/script.js` → `typingWords` | Edit the list of phrases |
| Profile photo | `images/profile.jpg` | Just add the file. Until then, the initials "RGP" show |
| Resume | `resume.pdf` in the main folder | The Download Resume button links to it |
| GitHub / LinkedIn / email | Hero social links + Contact section | Replace `your-username` and `your.email@example.com` |
| Email for the contact form | `js/script.js` → `MY_EMAIL` | Your real address |
| Colours | `css/style.css` → `:root` (dark) and `[data-theme="light"]` | Change the hex values |

### Skills
Each skill is one `<li class="skill" data-level="60">…</li>`.
- **Remove** a skill you haven't learned by deleting its whole `<li>`.
- **Change the bar length** with `data-level` (0–100) and update the label (Beginner / Learning / Comfortable).
- Tools are simple tags: `<li>Git</li>`.

### Achievements (most important section)
Every card is a **sample placeholder**. Replace each one with something you really did, or delete it.

```html
<article class="achievement-card reveal" data-category="programming">
  <img class="proof-img" src="images/hackerrank.jpg" alt="HackerRank Python badge">
  <div class="achievement-body">
    <div class="achievement-meta"><span class="cat cat-programming">Programming</span></div>
    <h3>Earned 5-star Python badge on HackerRank</h3>
    <p>Solved 80+ problems covering strings, lists and OOP.</p>
    <div class="achievement-footer"><time>Jan 2027</time><a href="https://..." class="link-arrow" target="_blank" rel="noopener">Profile →</a></div>
  </div>
</article>
```

- `data-category` must be one of `academic`, `programming`, `project`, `event`, `learning`, `leadership`. The filter buttons and counters use it automatically.
- Remove `<span class="sample-tag">Sample</span>` once an entry is real.
- Change `cat-programming` to match the category colour (`cat-academic`, `cat-event`, …).

### Projects
Each project is one `<article class="project-card" data-tech="web">`.
- `data-tech="web"` or `data-tech="python"` controls the filter.
- Replace `href="#"` on the **GitHub** and **Live Demo** buttons with real links. Until you do, clicking them shows a "link coming soon" reminder.
- Update the status badge: `status-done` (Completed), `status-progress`, or `status-idea` (Planned).
- To show a real screenshot, replace the `.project-preview` div with `<img src="images/calculator.png" alt="Calculator app screenshot" class="project-preview">`.

### Certifications
Each card has `data-title`, `data-issuer`, `data-date` and `data-img`. Set `data-img="images/cert-python.jpg"` and the **View Certificate** button shows the image in a popup.

### Education & Activities
Both are timelines (`<li class="timeline-item">`). Copy an item to add another, and put the newest entries at the top.

## 4. Features included
Responsive hamburger menu · smooth scrolling · active link highlighting · scroll reveal animations · typing animation · dark/light mode (remembered between visits) · back-to-top button · achievement and project filters with live counters · 3D tilt on project cards · certificate preview popup · contact form validation · reduced-motion support for accessibility.

**About the contact form:** the site has no server, so it doesn't pretend to send messages. When the form is valid, it opens the visitor's email app with the message filled in. To receive messages directly, connect a form service such as Formspree later.
