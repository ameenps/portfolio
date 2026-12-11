# Ameen P S — Developer Portfolio

A responsive React + Vite portfolio with a dark black-and-violet theme.

## 1. Requirements
- Node.js (LTS recommended)
- npm
- VS Code or another code editor

## 2. Run locally

Open this project folder in VS Code, then run:

```bash
npm install
npm run dev
```

Open the local URL printed in the terminal (usually http://localhost:5173).

## 3. Add your profile photo

1. Choose a clear, professional headshot.
2. Copy it into `public/images/`.
3. Name it `ameen.jpg`.
4. In `src/App.jsx`, find the `photo-placeholder` div inside the hero section.
5. Replace that entire div with:

```jsx
<img
  className="profile-photo"
  src="/images/ameen.jpg"
  alt="Ameen P S"
/>
```

6. Add this CSS to `src/styles.css`:

```css
.profile-photo {
  position: relative;
  z-index: 1;
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 11px;
}
```

Keep the `photo-caption` element after the image.

## 4. Update contact links

In `src/App.jsx`, edit the `profile` object at the top:
- Replace `YOUR_EMAIL@example.com` with your real email.
- Replace the GitHub placeholder URL with your GitHub profile URL.
- Confirm your LinkedIn URL.

Do not publish the site with placeholder contact details.

## 5. Add your resume

Put your latest resume PDF in the `public` folder, for example `Ameen-PS-Resume.pdf`.
You can then add a resume link in the hero actions:

```jsx
<a className="button button-secondary" href="/Ameen-PS-Resume.pdf" download>
  Download CV <Download size={16} />
</a>
```

The Download icon is already imported in `App.jsx`.

## 6. Build for deployment

```bash
npm run build
```

Vite creates the production website in the `dist` folder.

## 7. Deploy
Push the project to GitHub and import the repository into Vercel.
Use the default Vite settings:
- Build command: `npm run build`
- Output directory: `dist`

## Before publishing
- Add your real photo.
- Update email and GitHub URL.
- Verify internship dates and descriptions.
- Add repository/demo links only for projects that are publicly available.
- Add your current resume PDF.
