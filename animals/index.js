const express = require('express');
const app = express();
app.use(express.json());

var data = [
  {
    id: 1,
    name: "Barsik",
    type: "Cat",
    age: 3,
    owner: "Alex",
    vetId: 2
  },
  {
    id: 2,
    name: "Rex",
    type: "Dog",
    age: 5,
    owner: "Maria",
    vetId: 1
  },
  {
    id: 3,
    name: "Kesha",
    type: "Parrot",
    age: 2,
    owner: "Ion",
    vetId: 3
  },
  {
    id: 4,
    name: "Marsik",
    type: "Cat",
    age: 3,
    owner: "Semion",
    vetId: 1
  }
];

app.get('/animals', (req, res) => {
  res.json(data);
})

app.get('/animals/:id', (req, res) => {
  const animal = data.find(item => item.id === Number(req.params.id));
  if (!animal) return res.status(404).json({ error: 'Animal not found' });
  res.json(animal);
})

app.post('/animals', (req, res) => {
  data.push(req.body);
  res.json(data);
})

app.put('/animals/:id', (req, res) => {
  const index = data.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Animal not found' });
  data[index] = { ...req.body, id: Number(req.params.id) };
  res.json(data[index]);
})

app.patch('/animals/:id', (req, res) => {
  const index = data.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Animal not found' });
  Object.assign(data[index], req.body, { id: data[index].id });
  res.json(data[index]);
})

app.delete('/animals/:id', (req, res) => {
  const index = data.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Animal not found' });
  data.splice(index, 1);
  res.json(data);
})

app.listen(3000, () => {
  console.log('Server is running on port 3000');
})



app.get('/animals/vets/:id', async (req, res) => {
  const animal = data.find(item => item.id === Number(req.params.id));
  if (!animal) return res.status(404).json({ error: 'Animal not found' });

  const vetResponse = await fetch(`http://vets:3001/vets/${animal.vetId}`);
  const vet = await vetResponse.json();

  res.json({ animal, vet });
});