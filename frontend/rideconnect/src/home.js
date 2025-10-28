import React from 'react';
import { Link } from 'react-router-dom';

function Home() {
  return (
    <div className="page">
      <h1>Welcome to RideConnect 🚗</h1>
      <p>Plan your ride, split fuel cost, and travel smart!</p>
      <Link to="/request">
        <button>Request a Ride</button>
      </Link>
    </div>
  );
}

export default Home;
