const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());
app.use(express.json());

const products = [
  { id: 1, name: "Ultraboost All-Terrain", price: "$180", category: "Running", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=600", description: "Ultimate cushioning and comfort." },
  { id: 2, name: "Adizero Boston 12", price: "$160", category: "Performance", image: "https://images.unsplash.com/photo-1587563871167-1ee9c731aefb?auto=format&fit=crop&q=80&w=600", description: "Built for fast training runs." },
  { id: 3, name: "NMD_R1 V3", price: "$140", category: "Originals", image: "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?auto=format&fit=crop&q=80&w=600", description: "Futuristic streetwear style." },
  { id: 4, name: "Superstar Classic", price: "$100", category: "Lifestyle", image: "https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&q=80&w=600", description: "The iconic shell-toe design." }
];

app.get('/api/products', (req, res) => {
  res.json(products);
});

app.listen(PORT, () => {
  console.log(`🚀 Backend server is running on http://localhost:${PORT}`);
});