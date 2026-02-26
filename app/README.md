# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is currently not compatible with SWC. See [this issue](https://github.com/vitejs/vite-plugin-react/issues/428) for tracking the progress.

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

---

### Connecting to the backend

This project is paired with an Express/MongoDB server under the `server/` directory. During development the React app proxies any request beginning with `/api` to `http://localhost:5000` (see `vite.config.js`). You can also override that URL with the `VITE_API_URL` environment variable in `.env`.

1. **Start backend**
   ```sh
   cd server
   npm install        # if you haven't already
   npm run dev        # uses nodemon, requires PORT and MONGO_URI in .env
   ```

2. **Start frontend**
   ```sh
   cd app
   npm install        # first time only
   npm run dev
   ```

Alternatively, from the workspace root you can run both at once:

```sh
npm run dev   # runs server and client concurrently (requires `concurrently`)
```

Once the server is running, the login/register forms will make POST requests to `/api/auth/*`. Successful logins store the user object in `localStorage` and redirect to `/`.
