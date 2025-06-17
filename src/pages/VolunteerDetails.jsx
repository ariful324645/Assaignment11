import React from "react";
import { Helmet } from "react-helmet";
import { Link, useLoaderData } from "react-router";

const VolunteerDetails = () => {
  const volunteer = useLoaderData();

  const {
    thumbnail,
    title,
    category,
    description,
    location,
    no_of_volunteer,
    dateline,
    _id,
  } = volunteer;

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white shadow-lg rounded-lg mt-10">
      <Helmet>
        <meta charSet="utf-8" />
        <title>Volunteer Details</title>
        <link rel="canonical" href="http://mysite.com/example" />
      </Helmet>
      <img
        className="w-full max-h-max object-cover rounded-md"
        src={thumbnail}
        alt={title}
      />

      <div className="mt-6 space-y-3">
        <h2 className="text-3xl font-bold">{title}</h2>
        <p className="text-lg text-gray-600">{description}</p>
        <div className="text-gray-700 space-y-1">
          <p>
            <strong>📂 Category:</strong> {category}
          </p>
          <p>
            <strong>📍 Location:</strong> {location}
          </p>
          <p>
            <strong>👥 Volunteers Needed:</strong> {no_of_volunteer}
          </p>
          <p>
            <strong>⏰ Deadline:</strong> {dateline}
          </p>
        </div>
        <Link to={`/beVolunteer/${_id}`}>
          {" "}
          <button className="btn btn-info">Be a volunteer</button>
        </Link>
      </div>
    </div>
  );
};

export default VolunteerDetails;
