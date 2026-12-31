# C4 Creations website (first draft)

Static, dependency-free site for C4 Creations Custom Patches. Open `index.html` or deploy the folder as-is on Vercel (framework preset: Other, no build command, output directory: `.`).

## Structure
- `index.html`: all pages as hash-routed views (`#home`, `#patches`, `#industries`, `#picker`, `#quote`, `#about`)
- `assets/style.css`: brand theme (red, white and black gradients), layout and animations
- `assets/app.js`: content data, patch illustrations (inline SVG), logo loader, AI patch picker, multi-step quote funnel
- `assets/logo.webp`, favicons: made from the client's badge
- `assets/video/`: two short silent branded clips cut from the client's factory video (keychain close-up, embroidery machine line)
- `assets/video/c4-hero.mp4`: 30s banner montage mixing the client's floor videos with the process illustrations; `c4-stitch`, `c4-lamb`, `c4-backpatch`: feature clips
- `assets/video/c4-how-*.mp4`: AI-made illustrations of how PVC, chenille, woven and sublimated patches are made (labelled as illustrations on the page, not customer footage)
- `assets/ai/`: AI-made product and industry photos
- `assets/art/`: showcase artwork (reused from the agency's earlier patch project) and stills from the client's videos
- `#keychains`: keychains page (PVC, embroidered, woven); keychain option in the quote form

## Placeholder content to replace before launch
- Stats, star rating, testimonials, client logos and UGC videos are marked "Sample" on the page
- Contact details in the footer (WhatsApp number, email)
- Offer details to confirm with the client: free proof, low minimums, rush option, worldwide shipping, Pantone matching, facility capabilities
- The quote form and patch picker run in the browser only and send nothing. Connect the form to email, WhatsApp or a CRM before launch.
