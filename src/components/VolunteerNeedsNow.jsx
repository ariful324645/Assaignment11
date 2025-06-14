import React from "react";
import { Link } from "react-router";

const VolunteerNeedsNow = ({volunteer}) => {
                const { thumbnail, dateline, category, title } = volunteer;
  return (
    <div>
      <div className="card bg-base-100 shadow-sm">
        <figure>
          <img className="object-cover" src={thumbnail} alt="Shoes" />
        </figure>
        <div className="card-body">
          <h2 className="card-title">{title}</h2>
          <p>{category}</p>
          <p>{dateline}</p>
          <div className="card-actions justify-end">
            <button className="btn btn-primary">View Details</button>
          </div>
        </div>
      </div>
    
    </div>
  );
};

export default VolunteerNeedsNow;
