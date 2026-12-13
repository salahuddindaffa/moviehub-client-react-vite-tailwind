# MovieHub Client (Public + CMS)

Frontend MovieHub yang terdiri dari dua aplikasi React: `client-public` (situs publik) dan `client-cms` (dashboard admin).

## Tech Stack
- React 19 + Vite
- React Router
- Tailwind CSS + DaisyUI
- Axios
- Toastify & Lottie

## Cara Menjalankan
### Public site
```bash
cd client-public
npm install
npm run dev
```

### CMS site
```bash
cd client-cms
npm install
npm run dev
```

API base default: `http://localhost:3000` (dapat dioverride lewat `VITE_API_URL`).
