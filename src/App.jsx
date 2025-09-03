import React, { useState } from "react";
import data from "./components/data";
import TourCard from "./components/TourCard";
import './App.css';


const App = () => {
  const [tours, setTours] = useState(data);

  const handleDelete = (id) => {
    const updatedTours = tours.filter((tour) => tour.id !== id);
    setTours(updatedTours);
  };

  const handleRefresh = () => {
    setTours(data);
  };

  if (tours.length === 0) {
    return (
      <div className="container text-center mt-5">
        <h2>No Tours Left</h2>
        <button className="btn btn-primary mt-3" onClick={handleRefresh}>
          Refresh Tours
        </button>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <h1 className="text-center mb-4">Tour Explorer ✈️</h1>

      <div className="row">
        {tours.map((tour) => (
          <div key={tour.id} className="col-md-6 col-lg-4 mb-4">
            <TourCard tour={tour} onDelete={handleDelete} />
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;
