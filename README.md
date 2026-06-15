# DavisDev Developer Portfolio

A sleek, premium, and fully responsive developer portfolio website built using vanilla HTML5, CSS3, and interactive JavaScript. Designed specifically to showcase capabilities in **mobile app development**, **web development**, and **web app development**.

## Features

- **Glassmorphism Theme**: High-end visual hierarchy with deep dark backgrounds and neon gradient accents (Cyan & Purple).
- **Background Animations**: Slow-floating organic background blobs.
- **Dynamic Projects Showcase**: Easily configurable projects array with smooth, animated category filters.
- **Dynamic Skills Tabs**: Organizes your expertise by domains (Mobile, Web, Web Apps, Tools).
- **Hero Typing Carousel**: Micro-animated scrolling titles to draw attention.
- **Fully Responsive**: Flawless layouts from mobile devices up to large screen sizes.
- **GitHub Pages Ready**: Zero build pipelines or compile steps. Simple push and serve setup.

---

## Folder Structure

```
developer-portfolio/
│
├── index.html       # Main HTML entry document
├── styles.css       # Core layout and aesthetics design system
├── projects.js      # Data source file containing projects and skills data
├── script.js        # Event handlers, animations, and renderers
└── README.md        # Setup and hosting instructions
```

---

## Local Development

Since this is a static website, you can view it in two ways:

### Option 1: Direct Open
Double-click `index.html` on your computer to open it directly in any web browser.

### Option 2: Local Server (Recommended)
Running a local development server helps avoid potential CORS issues and mimics a production environment.

**Using Python (pre-installed on macOS):**
Run the following command in your terminal inside the `developer-portfolio` folder:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your web browser.

**Using Node.js (if installed):**
Run:
```bash
npx serve .
```
Then visit `http://localhost:3000` or the port output in the terminal.

---

## Customizing Your Content

1. **Personal Information**: Open [index.html](file:///Users/davisdev/.gemini/antigravity-ide/scratch/developer-portfolio/index.html) and search for "DavisDev" or "davisdavy96@gmail.com" to replace with your name, bio, email, location, and social links.
2. **Projects & Skills**: Open [projects.js](file:///Users/davisdev/.gemini/antigravity-ide/scratch/developer-portfolio/projects.js). Edit the `projects` array and the `skills` object directly to reflect your work. The user interface will update automatically.

---

## Hosting on GitHub Pages (Step-by-Step)

Because this website does not require compilation, publishing it is extremely fast:

1. **Initialize a Git Repository**:
   Open a terminal, navigate to this project's directory, and run:
   ```bash
   git init
   git add .
   git commit -m "feat: initial portfolio project setup"
   ```

2. **Create a GitHub Repository**:
   - Go to your GitHub account and create a new repository (e.g., `developer-portfolio`).
   - Leave the options to add a README, `.gitignore`, or license unchecked.

3. **Link and Push Your Code**:
   Copy the commands from your new GitHub repository page to link your local code and push it. Example:
   ```bash
   git branch -M main
   git remote add origin https://github.com/YOUR_GITHUB_USERNAME/YOUR_REPO_NAME.git
   git push -u origin main
   ```

4. **Enable GitHub Pages**:
   - Go to your repository on github.com.
   - Click on **Settings** (gear icon) in the top tabs.
   - On the left sidebar, click **Pages** (under the "Code and automation" section).
   - Under **Build and deployment** -> **Source**, choose **Deploy from a branch**.
   - Under **Branch**, select **main** (or your active branch) and select `/ (root)` folder.
   - Click **Save**.

Within a few minutes, your site will be published at:
`https://YOUR_GITHUB_USERNAME.github.io/YOUR_REPO_NAME/`
