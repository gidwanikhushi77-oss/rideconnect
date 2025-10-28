import React from 'react';
import { Link } from 'react-router-dom';

function RequestRide() {
  return (
    <div className="page">
      <h2>📍 Request a Ride</h2>
      <p>Enter your pickup and drop location:</p>

      <form>
        <input type="text" placeholder="Pickup Location" /><br />
        <input type="text" placeholder="Drop Location" /><br />
        <input type="time" placeholder="Preferred Time" /><br />
      </form>

      <Link to="/rider">
        <button style={{ marginTop: '1rem' }}>Next: Rider Info</button>
      </Link>
    </div>
  );
}

export default RequestRide;
