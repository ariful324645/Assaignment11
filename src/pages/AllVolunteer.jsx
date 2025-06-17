import AllVolunt from "./AllVolunt";
import { useState } from "react";
import axios from "axios";
import { useLoaderData } from "react-router";
import { Helmet } from "react-helmet";

const AllVolunteer = () => {
  const allVolunteers = useLoaderData();

  const [searchTitle, setSearchTitle] = useState("");
  const [results, setResults] = useState([]);
  const [noMatch, setNoMatch] = useState(false);

  const handleSearch = async () => {
    try {
      const res = await axios.get(
        `http://localhost:3000/allVolunteers/search?title=${searchTitle}`
      );
      setResults(res.data);
      setNoMatch(res.data.length === 0); // check if no results
    } catch (error) {
      console.error("Search failed", error);
    }
  };

  const handleClear = () => {
    setSearchTitle("");
    setResults([]);
    setNoMatch(false);
  };

  const displayedPosts = results.length > 0 ? results : allVolunteers;

  return (
    <div className="w-11/12 mx-auto mt-14">
      <h2 className="text-2xl text-center font-bold mb-4">
        Search Volunteer Posts
      </h2>

      {/* search bar container */}
      <div className="w-full flex flex-col items-center justify-center mb-8">
        <Helmet>
          <meta charSet="utf-8" />
          <title>Manage My Post</title>
          <link rel="canonical" href="http://mysite.com/example" />
        </Helmet>
        <div className="flex flex-col md:flex-row items-center gap-3 w-full md:w-2/3 lg:w-1/2">
          <input
            type="text"
            placeholder="Search by title"
            className="input input-bordered w-full text-center"
            value={searchTitle}
            onChange={(e) => setSearchTitle(e.target.value)}
          />
          <button className="btn btn-primary" onClick={handleSearch}>
            Search
          </button>
          {results.length > 0 && (
            <button className="btn btn-outline" onClick={handleClear}>
              Clear Search
            </button>
          )}
        </div>

        {/* no match message */}
        {noMatch && (
          <p className="text-red-500 font-medium mt-4 text-center">
            No matching volunteer posts found.
          </p>
        )}
      </div>

      {/* display posts */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {displayedPosts.map((allVol) => (
          <AllVolunt key={allVol._id} allVol={allVol} />
        ))}
      </div>
    </div>
  );
};

export default AllVolunteer;
