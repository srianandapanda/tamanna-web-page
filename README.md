# Valentine Page 💕

A mobile-friendly Valentine’s question page: “Will you be my Valentine?” with Yes / No. The No button runs away when she tries to click it; Yes shows a thank-you message signed by Sriananda.

## Deploy to Vercel

1. **Push this folder to GitHub** (if you haven’t already):
   - Create a new repo on GitHub.
   - In this folder run:
   ```bash
   git init
   git add .
   git commit -m "Valentine page"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com) and sign in (or use GitHub).
   - Click **Add New…** → **Project**.
   - Import your GitHub repo (the one you just pushed).
   - Leave **Build Command** and **Output Directory** empty (Vercel will use the root as static files).
   - Click **Deploy**.

3. Your page will be live at `https://your-project.vercel.app`. Share that link with her.

## Run locally

Open `index.html` in a browser, or use a simple server:

```bash
npx serve .
```

Then open the URL shown (e.g. http://localhost:3000).
