// app.js
const express = require('express');
const swaggerUi = require('swagger-ui-express');
const specs = require('./swagger.config');
const todosRouter = require('./routes/todos');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());

// Page Swagger UI
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs, { explorer: true }));
//show all paths
app.get('/swagger.json', (req, res) => res.json(specs));

app.use('/todos', todosRouter);

// Démarrer
app.listen(port, () => {
  console.log(`Server started on http://localhost:${port}`);
  console.log(`Swagger UI -> http://localhost:${port}/api-docs`);
});
