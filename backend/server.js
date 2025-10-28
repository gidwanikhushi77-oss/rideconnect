const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res)=>{
  
})

app.post('/api/split', (req, res) => {
  const { distance, price, efficiency, passengers } = req.body;

  const totalFuel = distance / efficiency;
  const totalCost = totalFuel * price;
  const perPerson = (totalCost / passengers).toFixed(2);

  res.json({ perPerson });
});

app.listen(5000, () => {
  console.log('🚀 Backend running on http://localhost:5000');
});
