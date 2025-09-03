import React, { useState } from "react";

const TourCard = ({ tour, onDelete }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const toggleInfo = () => {
    setIsExpanded((prev) => !prev);
  };

  const isLongText = tour.info.length > 150;
  const displayedText = isExpanded ? tour.info : tour.info.slice(0, 150) + (isLongText ? "..." : "");

  return (
    <div className="card h-100 shadow-sm">
      <img
        src={tour.image}
        className="card-img-top"
        alt={tour.name}
        style={{ height: "200px", objectFit: "cover" }}
      />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{tour.name}</h5>
        <p className="card-text text-muted" style={{ fontSize: "0.9rem" }}>
          {displayedText}
          {isLongText && (
            <button
              onClick={toggleInfo}
              className="btn btn-link p-0 ms-1"
              style={{ fontSize: "0.9rem" }}
            >
              {isExpanded ? "Read Less" : "Read More"}
            </button>
          )}
        </p>
        <p className="card-text fw-bold">Price: ₹{tour.price}</p>
        <button
          className="btn btn-danger mt-auto"
          onClick={() => onDelete(tour.id)}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default TourCard;
