import React from "react";
import { Link } from "react-router";

const AllVolunt = ({ allVol }) => {
  const { thumbnail, dateline, title, category ,_id} = allVol;
  return (
    <div>
      <div className="card bg-base-100 shadow-sm">
        <figure className="px-10 pt-10">
          <img
            src={thumbnail}
            alt="Shoes"
            className="rounded-xl object-cover"
          />
        </figure>
        <div className="card-body items-center text-center">
          <h2 className="card-title">{title}</h2>
          <p>{category}</p>
          <p>{dateline}</p>
          <div className="card-actions">
            <Link to={`/volunteer/${_id}`}>
              {" "}
              <button className="btn btn-primary">View Details</button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AllVolunt;
