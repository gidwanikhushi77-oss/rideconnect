import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function FuelSplit() {
  const [form, setForm] = useState({
    distance: '',
    price: '',
    efficiency: '',
    passengers: ''
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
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
    } catch (err) {
      setResult('Something went wrong!');
    }
  };

  return (
    <div className="page">
      <h2>⛽ Fuel Split Calculator</h2>
      <form onSubmit={handleSubmit}>
        <input
          name="distance"
          placeholder="Distance (km)"
          value={form.distance}
          onChange={handleChange}
        /><br />
        <input
          name="price"
          placeholder="Fuel Price (₹/L)"
          value={form.price}
          onChange={handleChange}
        /><br />
        <input
          name="efficiency"
          placeholder="Mileage (km/L)"
          value={form.efficiency}
          onChange={handleChange}
        /><br />
        <input
          name="passengers"
          placeholder="No. of Passengers"
          value={form.passengers}
          onChange={handleChange}
        /><br />
        <button type="submit">Calculate</button>
      </form>

      {result && (
        <h3 style={{ marginTop: '1.5rem' }}>
          Per Person Cost: ₹{result}
        </h3>
      )}

      <Link to="/thankyou">
        <button style={{ marginTop: '2rem' }}>Finish</button>
      </Link>
    </div>
  );
}

export default FuelSplit;
