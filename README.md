# Portfolio
Needs Node.js 18+.

    npm install
    npm run dev      # http://localhost:5173
    npm run build

## Deploy on Vercel
Push this folder to a GitHub repo, then in Vercel: Add New > Project > import the repo > Deploy (Vite is detected automatically).

## Structure
    index.html            title and SEO metadata
    src/main.jsx          page sections
    src/data.js           your content (edit here)
    src/Certificates.jsx  gallery and lightbox
    src/ui.jsx            shared components
    public/certificates/  original certificate files
