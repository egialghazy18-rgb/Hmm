# Mary Celeste — render di GitHub Actions
1. Buat repo baru, upload SEMUA isi folder ini ke root repo (termasuk folder `.github`).
2. Tab Actions → "Render Mary Celeste" → Run workflow.
3. Setelah selesai, unduh artifact `mary-celeste-final` (final.mp4, 1080x1920, 30 fps).

Kalau folder `.github` tidak ikut ter-upload lewat browser: Add file → Create new file,
ketik nama `.github/workflows/render.yml`, lalu tempel isinya.

Lihat cuplikan di komputer sendiri: `npm i playwright@1.55.0 && npx playwright install chromium && node render.js sheet`
