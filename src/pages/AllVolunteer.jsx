import AllVolunt from "./AllVolunt";
import { useState } from "react";
import axios from "axios";
import { useLoaderData } from "react-router";
import { Helmet } from "react-helmet";

const AllVolunteer = () => {
  const [isTable, setIsTable] = useState(false);
  const allVolunteers = useLoaderData();

  const [searchTitle, setSearchTitle] = useState("");
  const [results, setResults] = useState([]);
  const [noMatch, setNoMatch] = useState(false);

  const handleSearch = async () => {
    try {
      const res = await axios.get(
        `https://volunteer-management-server-three.vercel.app/allVolunteers/search?title=${searchTitle}`
      );
      setResults(res.data);
      setNoMatch(res.data.length === 0);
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

  const handleChange = () => {
    setIsTable(!isTable);
  };

  return (
    <div className="w-11/12 mx-auto  min-h-screen mt-14">
      <Helmet>
        <title>All Volunteer Posts</title>
      </Helmet>

      <div className="flex justify-between items-center mb-6">
        <h2 className="text-2xl font-bold">All Volunteer Need Posts</h2>
        <button onClick={handleChange} className="btn btn-primary">
          Change to {isTable ? "Card" : "Table"} View
        </button>
      </div>

      {/* Search Section */}
      <div className="w-full flex flex-col items-center justify-center mb-8">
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
        {noMatch && (
          <p className="text-red-500 font-medium mt-4 text-center">
            No matching volunteer posts found.
          </p>
        )}
      </div>

      {/* Conditional Layout Rendering */}
      {isTable ? (
        <div className="overflow-x-auto rounded-lg shadow-md border border-base-300">
          <table className="table w-full table-zebra table-pin-rows">
            {/* Table Header */}
            <thead className="bg-gradient-to-r from-primary to-secondary text-black text-base">
              <tr>
                <th>SL</th>
                <th>Thumbnail</th>
                <th>Title</th>
                <th>Category</th>
                <th>Deadline</th>
                <th>Location</th>
              </tr>
            </thead>

            {/* Table Body */}
            <tbody className="text-sm">
              {displayedPosts.map((post, index) => (
                <tr
                  key={post._id}
                  className="hover:bg-base-200 transition duration-300"
                >
                  <td className="font-bold">{index + 1}</td>

                  {/* Thumbnail Cell */}
                  <td>
                    <div className="w-16 h-16 rounded-lg overflow-hidden border border-gray-300 shadow-sm">
                      <img
                        src={post.thumbnail || "https://via.placeholder.com/64"}
                        alt="Thumbnail"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </td>

                  {/* Title */}
                  <td>
                    <p className="font-semibold text-primary">
                      {post.title || "N/A"}
                    </p>
                  </td>

                  {/* Category */}
                  <td>
                    <span className="badge badge-outline badge-info px-3 py-1">
                      {post.category || "Unknown"}
                    </span>
                  </td>

                  {/* Deadline */}
                  <td>
                    <span className="badge badge-outline badge-warning px-3 py-1">
                      {post.deadline || "N/A"}
                    </span>
                  </td>

                  {/* Location */}
                  <td className="text-gray-600">
                    {post.location || "Not provided"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {displayedPosts.map((allVol) => (
            <AllVolunt key={allVol._id} allVol={allVol} />
          ))}
        </div>
      )}
    </div>
  );
};

export default AllVolunteer;
