const express = require('express');
const cors = require('cors');
const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

let items = [
  {
    id: 1,
    name: 'Laptop Pro',
    description: 'High-performance laptop with 16GB RAM and 512GB SSD',
    price: 1299.99,
    image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400'
  },
  {
    id: 2,
    name: 'Wireless Mouse',
    description: 'Ergonomic wireless mouse with long battery life',
    price: 29.99,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91c51c87b?w=400'
  },
  {
    id: 3,
    name: 'Mechanical Keyboard',
    description: 'RGB mechanical keyboard with blue switches',
    price: 89.99,
    image: 'https://images.unsplash.com/photo-1598916104492-b8c5b6d9c5c2?w=400'
  },
  {
    id: 4,
    name: 'USB-C Hub',
    description: '7-in-1 USB-C hub with HDMI and SD card reader',
    price: 49.99,
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=400'
  },
  {
    id: 5,
    name: 'Monitor Stand',
    description: 'Adjustable monitor stand with storage drawer',
    price: 39.99,
    image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400'
  }
];

app.get('/api/items', (req, res) => {
  res.json(items);
});

app.get('/api/items/:id', (req, res) => {
  const item = items.find(item => item.id === parseInt(req.params.id));
  if (!item) {
    return res.status(404).json({ error: 'Item not found' });
  }
  res.json(item);
});

app.post('/api/items', (req, res) => {
  const { name, description, price, image } = req.body;
  
  if (!name || !description || !price) {
    return res.status(400).json({ error: 'Name, description, and price are required' });
  }
  
  const newItem = {
    id: items.length + 1,
    name,
    description,
    price: parseFloat(price),
    image: image || 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400'
  };
  
  items.push(newItem);
  res.status(201).json(newItem);
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});