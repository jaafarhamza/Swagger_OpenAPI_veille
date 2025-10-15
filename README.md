## Todo API with Swagger (OpenAPI 3.0)

This project is a minimal Express API exposing CRUD endpoints for todos, documented with Swagger/OpenAPI and served via Swagger UI.

### Quick start

1. Install dependencies
```bash
npm install 
or "npm install swagger-jsdoc swagger-ui-express"
```

2. Run the API with Swagger UI
```bash
npm run dev
# or
npm start
```

3. Open the docs
- Swagger UI: `http://localhost:3000/api-docs`
- Raw spec: `http://localhost:3000/swagger.json`

### Project structure

```
.
├─ app.js                # Main server: mounts Swagger UI and routes
├─ index.js              # Standalone Postman-friendly server (no Swagger)
├─ routes/
│  └─ todos.js          # Todos router + OpenAPI annotations (JSDoc)
├─ swagger.config.js     # swagger-jsdoc configuration
├─ package.json
└─ README.md
```

### How it works

- `app.js`
  - Creates the Express app, enables JSON, mounts Swagger UI at `/api-docs` using `swagger-ui-express`, exposes the raw OpenAPI JSON at `/swagger.json`, and mounts the todos router at `/todos`.
- `routes/todos.js`
  - Implements CRUD handlers for todos and contains `@openapi` JSDoc annotations that swagger-jsdoc reads to build the OpenAPI spec.
- `swagger.config.js`
  - Configures swagger-jsdoc (OpenAPI 3.0.3, API info, servers, and the `apis` glob pointing to router files with annotations).
- `index.js`
  - A self-contained Express server exposing the same todos endpoints directly on the root paths. Useful to test with Postman quickly, without Swagger.

### Using Postman

You have two options:

1) With Swagger (recommended)
- Start via `npm run dev` or `npm start` (this runs `app.js`).
- Import from URL in Postman: `http://localhost:3000/swagger.json` to get all endpoints pre-documented.
- Or hit endpoints directly:
  - GET `http://localhost:3000/todos`
  - GET `http://localhost:3000/todos/1`
  - POST `http://localhost:3000/todos` (Body raw JSON: `{ "title": "my task" }`)
  - PUT `http://localhost:3000/todos/1` (Body raw JSON: `{ "done": true }`)
  - DELETE `http://localhost:3000/todos/1`

2) Without Swagger (Postman-only quick server)
- Run `node index.js`.
- Endpoints are identical but mounted at the root because the server has no router prefix:
  - GET `http://localhost:3000/todos`
  - GET `http://localhost:3000/todos/1`
  - POST `http://localhost:3000/todos`
  - PUT `http://localhost:3000/todos/1`
  - DELETE `http://localhost:3000/todos/1`

### Difference: `index.js` vs `routes/todos.js`

- `index.js`
  - Monolithic example showing todos endpoints directly on an Express app.
  - Intended for quick Postman testing or learning; no Swagger UI, no modular routing.
  - Not used by `npm start`; it is separate from the main Swagger setup.

- `routes/todos.js`
  - Modular Express Router mounted by `app.js` at `/todos`.
  - Contains OpenAPI annotations (`@openapi`) so endpoints appear in Swagger UI.
  - Preferred for maintainability and documentation.

### Swagger/OpenAPI best practices applied here

- Keep the spec as source-of-truth: JSDoc `@openapi` annotations live next to the code in `routes/todos.js`.
- Use components/schemas: The `Todo` schema is defined once and referenced across responses.
- Tag operations consistently: All endpoints are under the `Todos` tag for easy navigation.
- Expose both UI and JSON: `/api-docs` for human-friendly docs and `/swagger.json` for tools/clients.
- Version your API: Info section has `version`, and `servers` reflects the running base URL.
- Validate request bodies: The spec marks `title` as required on POST; match validations in code.

### Extending the API safely

1. Create a new route file in `routes/` and add `@openapi` blocks for each operation.
2. Export an Express Router and mount it in `app.js` with a clear base path.
3. Update response codes and schemas in your annotations.
4. Check the live docs at `/api-docs` and try requests.

### Scripts

```json
{
  "start": "node app.js",
  "dev": "nodemon app.js"
}
```

Use `dev` during development to auto-restart on changes.

### Requirements

- Node.js 18+
- npm 9+

### Notes

- The in-memory `todos` array is for demo purposes only. Use a database for persistence.
- If you change the port via `PORT=xxxx`, both the server and the OpenAPI `servers[0].url` will align automatically via `swagger.config.js`.


