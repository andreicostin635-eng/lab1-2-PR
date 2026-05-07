const express = require('express');
const app = express();
app.use(express.json());

var data = [
  {
    id: 1,
    name: "Ivan Petrov",
    specialization: "Surgery",
    experience: 10,
    petId: [2, 4]
  },
  {
    id: 2,
    name: "Maria Ivanova",
    specialization: "Dentistry",
    experience: 5,
    petId: 3
  },
  {
    id: 3,
    name: "Alex Sidorov",
    specialization: "Therapy",
    experience: 8,
    petId: 1
  }
];

app.get('/vets', (req, res) => {
  res.json(data);
})

app.get('/vets/:id', (req, res) => {
  const vet = data.find(item => item.id === Number(req.params.id));
  if (!vet) return res.status(404).json({ error: 'Veterinarian not found' });
  res.json(vet);
})

app.post('/vets', (req, res) => {
  data.push(req.body);
  res.json(data);
})

app.put('/vets/:id', (req, res) => {
  const index = data.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Veterinarian not found' });
  data[index] = { ...req.body, id: Number(req.params.id) };
  res.json(data[index]);
})

app.patch('/vets/:id', (req, res) => {
  const index = data.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Veterinarian not found' });
  Object.assign(data[index], req.body, { id: data[index].id });
  res.json(data[index]);
})

app.delete('/vets/:id', (req, res) => {
  const index = data.findIndex(item => item.id === Number(req.params.id));
  if (index === -1) return res.status(404).json({ error: 'Veterinarian not found' });
  data.splice(index, 1);
  res.json(data);
})

app.listen(3001, () => {
  console.log('Server is running on port 3001');
})

app.get('/vets/animals/:id', async (req, res) => {
  const vet = data.find(item => item.id === Number(req.params.id));
  if (!vet) return res.status(404).json({ error: 'Veterinarian not found' });

  let animals = [];
  for (const petId of vet.petId) {
    const animalResponse = await fetch(`http://animals:3000/animals/${petId}`);
    const animal = await animalResponse.json();
    animals.push(animal);
  }
  res.json({ vet, animals });
});