import './App.css';

import React, { useState } from 'react';

function App() {
  const [form, setForm] = useState({
    distance: '',
    price: '',
    efficiency: '',
    passengers: ''
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm((prevForm) => ({
      ...prevForm,
      [e.target.name]: e.target.value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/split', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      setResult(data.perPerson);
    } catch (error) {
      console.error('Error:', error);
      setResult('Something went wrong!');
    }
  };

  return (
    <div style={{ padding: '2rem', fontFamily: 'sans-serif' }}>
      <h2>🚗 Fuel Split Calculator</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="distance"
          placeholder="Distance (km)"
          value={form.distance}
          onChange={handleChange}
        /><br /><br />
        <input
          name="price"
          placeholder="Fuel Price (₹/L)"
          value={form.price}
          onChange={handleChange}
        /><br /><br />
        <input
          name="efficiency"
          placeholder="Mileage (km/L)"
          value={form.efficiency}
          onChange={handleChange}
        /><br /><br />
        <input
          name="passengers"
          placeholder="No. of Passengers"
          value={form.passengers}
          onChange={handleChange}
        /><br /><br />
        <button type="submit">Calculate</button>
      </form>

      {result && (
        <h3 style={{ marginTop: '2rem' }}>
          Per Person Cost: ₹{result}
        </h3>
      )}
    </div>
  );
}

export default App;
