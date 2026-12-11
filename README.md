# Mani Sharma M — Portfolio

Personal portfolio website for a Java Full Stack Developer. Plain HTML, CSS and JavaScript, so there is nothing to install or build.

## Project structure

```
portfolio/
├── index.html        Page structure: nav, hero, about, sections, footer
├── css/
│   └── style.css     All styling: colors, fonts, layout, animations
├── js/
│   └── script.js     Your data (CONFIG, PROJECTS, SKILLS) and page behavior
└── assets/           Profile photo and downloadable resume
```

## 1. Open it in VS Code

1. Unzip the folder.
2. In VS Code, go to **File → Open Folder** and choose `portfolio`.
3. Install the **Live Server** extension (by Ritwick Dey) from the Extensions tab (Ctrl+Shift+X).
4. Right-click `index.html` and choose **Open with Live Server**.
   The site opens at `http://127.0.0.1:5500` and refreshes every time you save.

## 2. Add your real details

Open `js/script.js`. Everything you need to edit is at the top, between the
`EDIT YOUR DETAILS HERE` lines.

```js
const CONFIG = {
  email: "manisharma1906@gmail.com",
  phone: "+91 8072633086",
  linkedin: "https://www.linkedin.com/in/sharma1906/",
  github: "https://github.com/Sharma1906",
  resumeUrl: "assets/Mani-Sharma-Resume.docx",
  photo: "assets/profile.png"           // current profile photo
};
```

**Photo:** the portfolio currently uses `assets/profile.png` in a portrait frame. Replace that file to use another photo.

**Resume:** your DOCX is included at `assets/Mani-Sharma-Resume.docx`, and the Download Resume button downloads it. Replace this file and update `resumeUrl` if you want to use another version. If `resumeUrl` is left empty, the button shows a short resume summary instead.

## 3. Certificates

The Certificates and Offer Letters section groups the Power BI Workshop certificate in a Certificates panel and the Besant Campus Connect and Codveda Technologies documents in an Offer Letters panel. Expand either panel to reveal its document names with a staggered zigzag animation, then select a name to roll its preview into the center. The certificate links to its official verification, the Besant letter to the issuer website, and the Codveda card previews/downloads the original PDF from `assets/Mani-Sharma-M.pdf`.

## 4. Link each project to its code

In the `PROJECTS` list, fill in `repo` with the GitHub link to that project's code, and `demo` once it is live:

```js
{ id:"bank", name:"Online Banking Management System", ...
  repo:"https://github.com/Sharma1906/online-banking-system",
  demo:"" },
```

- If `repo` is empty, the button opens your GitHub profile instead.
- If `demo` is empty, the card shows "Demo coming soon".
- Projects appear in a keyboard-navigable carousel with previous/next buttons, arrow keys, and slide indicators.

**To add a new project**, copy one `{ ... }` block, change the values, and add a short name to `SHORT`
(for example `chat:"Chat"`). Skill tags update by themselves: any skill whose name matches one of the
project's technologies gets the project's tag.

## 5. Send contact-form messages by email (optional)

The form validates the message and creates a prefilled draft using the visitor's default email app.
The visitor must review and press **Send**; a static website cannot deliver email by itself.
To receive submissions directly without relying on the visitor's email app, connect a service such as **Formspree**:

1. Sign up at formspree.io and create a form. You get an endpoint like `https://formspree.io/f/abcdwxyz`.
2. In `js/script.js`, replace the `form.addEventListener('submit', ...)` block with:

```js
form.addEventListener('submit', async e => {
  e.preventDefault();
  let ok = true, first = null;
  for (const [k, test] of Object.entries(rules)) {
    const el = form.elements[k], res = test(el.value), f = el.closest('.field');
    const bad = res !== true;
    f.classList.toggle('invalid', bad);
    f.querySelector('.err').textContent = bad ? res : '';
    if (bad) { ok = false; first = first || el; }
  }
  if (!ok) { first.focus(); return; }

  const btn = form.querySelector('button[type="submit"]');
  btn.disabled = true;
  try {
    const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
      method: 'POST',
      headers: { 'Accept': 'application/json' },
      body: new FormData(form)
    });
    if (!res.ok) throw new Error();
    $('#resultText').textContent = 'Thanks! Your message has been sent. I will reply soon.';
    $('#resultBody').hidden = true;
    form.reset();
  } catch {
    $('#resultText').textContent = 'The message could not be sent. Please email me directly at ' + CONFIG.email + '.';
  }
  $('#formResult').hidden = false;
  btn.disabled = false;
});
```

3. In `index.html`, change **Create email draft** to **Send message** and delete the `form-note` paragraph.
   The contact fields already start empty.

## 6. Change colors or fonts

All colors and fonts are variables at the top of `css/style.css`:

```css
--blue:#3d8bff;     /* main accent */
--violet:#8b5cf6;   /* second accent */
--bg:#05070f;       /* page background */
--f-display:"Outfit", ...;   /* headings */
--f-body:"Inter", ...;       /* body text */
```

Change a value once and the whole site updates.

The recruiter-snapshot ticker highlights the core stack, education, internship, and availability. It can be paused with its control and stops when reduced motion is enabled. Section content reveals as you scroll.

## 7. Put it online free with GitHub Pages

1. On GitHub, create a new **public** repository named `Sharma1906.github.io`.
2. In VS Code, open the terminal (Ctrl+`) inside the project folder and run:

```bash
git init
git add .
git commit -m "Add portfolio website"
git branch -M main
git remote add origin https://github.com/Sharma1906/Sharma1906.github.io.git
git push -u origin main
```

3. On GitHub, open the repository's **Settings → Pages**. Under *Branch*, choose `main` and `/ (root)`, then click **Save**.
4. After 1–2 minutes your site is live at **https://sharma1906.github.io**.

To update the site later, run:

```bash
git add .
git commit -m "Update projects"
git push
```

Put the live link on your resume and LinkedIn.

## Checklist before sharing

- [x] Real email and phone in `CONFIG`
- [ ] Profile photo added
- [x] `Mani-Sharma-Resume.docx` added
- [ ] `repo` link filled for each project
- [ ] Contact form connected to an email service (optional)
- [ ] Tested on your phone (Chrome DevTools → Toggle device toolbar, Ctrl+Shift+M)
