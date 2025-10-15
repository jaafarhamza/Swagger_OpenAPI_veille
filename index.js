const express = require('express');
const app = express();
const port = 3000;

app.use(express.json());


let todos = [
  { id: 1, title: "Cours", done: false },
  { id: 2, title: "Document", done: false }
];


// GET /todos 
app.get('/todos', (req, res) => {
  res.json(todos);
});

// GET /todos/:id 
app.get('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = todos.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ message: "Tâche non trouvée" });
  }
  res.json(task);
});

// POST /todos 
app.post('/todos', (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ message: "Le champ title est requis" });
  }
  const newId = todos.length > 0 ? todos[todos.length - 1].id + 1 : 1;
  const newTask = { id: newId, title, done: false };
  todos.push(newTask);
  res.status(201).json(newTask);
});

// PUT /todos/:id
app.put('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const task = todos.find(t => t.id === id);
  if (!task) {
    return res.status(404).json({ message: "Tâche non trouvée" });
  }
  const { title, done } = req.body;
  if (title !== undefined) task.title = title;
  if (done !== undefined) task.done = done;
  res.json(task);
});

// DELETE /todos/:id
app.delete('/todos/:id', (req, res) => {
  const id = parseInt(req.params.id);
  const index = todos.findIndex(t => t.id === id);
  if (index === -1) {
    return res.status(404).json({ message: "Tâche non trouvée" });
  }
  const removed = todos.splice(index, 1);
  res.json(removed[0]);
});

// Lancer le serveur
app.listen(port, () => {
  console.log(`Serveur démarré sur http://localhost:${port}`);
});
