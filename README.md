# ebd bn'b | Labs 5–8

Use Node.js 22.12 or newer. Run each server in its own terminal from the repository root.

1. In `backend`, run `npm ci`. If needed, copy `.env.example` to `.env` and set your private `MONGODB_URI`. Keep this file local. Mongoose uses the database `ebd-bnb`.
2. Run `npm run dev` there and wait for MongoDB to connect. Check http://localhost:3000/api/health for `{"status":"ok"}`.
3. In `frontend`, run `npm ci` and `npm run dev`. Open http://localhost:5173.

## Checks

With the API running, use `npm test` in backend against a development database. The test creates, updates and removes a uniquely named listing. In frontend, run `npm run build`.

Lab 7 introduced routes, controlled inputs and a tab count. Lab 8 replaces the sample array with MongoDB. Add a listing at `/add`, open its title, reload the detail page and return home. Delete your test listing and reload to verify removal. Save toggles are local to each card and reset when it unmounts. Unknown IDs and unknown routes have separate messages. Stop the API and refresh to check the error, then restart it and refresh.
