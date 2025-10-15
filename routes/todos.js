// routes/todos.js
const express = require('express');
const router = express.Router();

let todos = [
  { id: 1, title: "courses", done: false },
  { id: 2, title: "docs", done: false }
];

/**
 * @openapi
 * /todos:
 *   get:
 *     tags:
 *       - Todos
 *     summary: liste des todos
 *     responses:
 *       '200':
 *         description: Liste des tâches
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Todo'
 */
router.get('/', (req, res) => {
  res.json(todos);
});

/**
 * @openapi
 * /todos/{id}:
 *   get:
 *     tags:
 *       - Todos
 *     summary: tâche par ID
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Objet tâche
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       '404':
 *         description: Tâche non trouvée
 */
router.get('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const t = todos.find(x => x.id === id);
  if (!t) return res.status(404).json({ message: "Tâche non trouvée" });
  res.json(t);
});

/**
 * @openapi
 * /todos:
 *   post:
 *     tags:
 *       - Todos
 *     summary: nouvelle tâche
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - title
 *             properties:
 *               title:
 *                 type: string
 *     responses:
 *       '201':
 *         description: Tâche créée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       '400':
 *         description: Requête invalide
 */
router.post('/', (req, res) => {
  const { title } = req.body;
  if (!title) return res.status(400).json({ message: 'title requis' });
  const id = todos.length ? todos[todos.length - 1].id + 1 : 1;
  const newTodo = { id, title, done: false };
  todos.push(newTodo);
  res.status(201).json(newTodo);
});

/**
 * @openapi
 * /todos/{id}:
 *   put:
 *     tags:
 *       - Todos
 *     summary: update une tâche
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     requestBody:
 *       required: false
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               title:
 *                 type: string
 *               done:
 *                 type: boolean
 *     responses:
 *       '200':
 *         description: Tâche mise à jour
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       '404':
 *         description: Tâche non trouvée
 */
router.put('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const t = todos.find(x => x.id === id);
  if (!t) return res.status(404).json({ message: 'Tâche non trouvée' });
  const { title, done } = req.body;
  if (title !== undefined) t.title = title;
  if (done !== undefined) t.done = done;
  res.json(t);
});

/**
 * @openapi
 * /todos/{id}:
 *   delete:
 *     tags:
 *       - Todos
 *     summary: Del une tâche
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       '200':
 *         description: Tâche supprimée
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Todo'
 *       '404':
 *         description: Tâche non trouvée
 */
router.delete('/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const idx = todos.findIndex(x => x.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Tâche non trouvée' });
  const removed = todos.splice(idx, 1)[0];
  res.json(removed);
});

//optionel

/**
 * @openapi
 * components:
 *   schemas:
 *     Todo:
 *       type: object
 *       required:
 *         - id
 *         - title
 *         - done
 *       properties:
 *         id:
 *           type: integer
 *         title:
 *           type: string
 *         done:
 *           type: boolean
 */

module.exports = router;
