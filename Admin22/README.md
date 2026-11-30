# Medli Enterprise Admin

The admin dashboard reads inquiries and manages catalog products through the
Express backend.

## Run locally

Start each app in a separate terminal:

```sh
cd Backend
npm install
npm run dev
```

```sh
cd Frontend
npm install
npm run dev
```

```sh
cd Admin22
npm install
npm run dev
```

The dashboard uses `http://localhost:5000/api` by default. Set
`VITE_API_URL` in the admin or customer frontend environment to use a different
backend URL.

Inquiries and products are saved in `Backend/data.json`; uploaded product photos
are stored in `Backend/uploads`. Product galleries accept up to eight JPG, PNG,
WEBP, or GIF files, with a 5 MB limit per photo.
