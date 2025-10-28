import React from 'react';
import { Link } from 'react-router-dom';

function RiderInfo() {
  return (
    <div className="page">
      <h2>👤 Rider Information</h2>
      <p>Enter rider details below:</p>

      <form>
        <input type="text" placeholder="Full Name" /><br />
        <input type="tel" placeholder="Contact Number" /><br />
        <input type="number" placeholder="Age" /><br />
        <select>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select><br />
      </form>

      <Link to="/fuel">
        <button style={{ marginTop: '1rem' }}>Next: Fuel Split</button>
      </Link>
    </div>
  );
}

export default RiderInfo;
