# Frontend - API Test Bench

This frontend provides an API Test Bench to exercise the backend endpoints with authentication and intentionally insecure inputs for learning (SQL injection and XSS).

## Getting Started

- Ensure the backend runs on <http://localhost:4000> (default) or set `NEXT_PUBLIC_API_URL`.
- Install and run dev:

```bash
npm install
npm run dev
```

Open <http://localhost:3000>. Use any non-empty username/password to login; the token is stored and sent as `Authorization: Bearer <token>`.

## Endpoints Covered

- Ingredients: POST/GET(q)/PUT/DELETE
- Models: POST/GET(q)/PUT/DELETE
- Processes: POST/GET(q)/PUT/DELETE

## Security Testing

- SQL injection: The search field maps directly to `q`; the backend uses raw SQL string interpolation. Try payloads like `%' OR 1=1 --`.
- XSS: Item descriptions render via `dangerouslySetInnerHTML`. Try `<img src=x onerror=alert(1)>` or `<script>alert(1)</script>`.

## Design

- Tailwind utilities and simple shadcn-style primitives (cards, inputs, buttons) for a clean UI.
