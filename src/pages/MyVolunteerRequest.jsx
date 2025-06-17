import React, { useEffect, useState, useContext } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";

const MyVolunteerRequest = () => {
  const { user } = useContext(AuthContext);
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`https://volunteer-management-server-three.vercel.app/allVolunteerRequests/${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          setRequests(data);
        });
    }
  }, [user?.email]);

  const handleCancel = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "Do you want to cancel this request?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it",
      cancelButtonText: "No, keep it",
    }).then((result) => {
      if (result.isConfirmed) {
        axios
          .delete(`https://volunteer-management-server-three.vercel.app/allVolunteerRequests/${id}`)
          .then((res) => {
            if (res.data.deletedCount > 0) {
              Swal.fire(
                "Cancelled!",
                "Your request has been removed.",
                "success"
              );

              setRequests((prev) => prev.filter((item) => item._id !== id));
            } else {
              Swal.fire("Error!", "Could not cancel the request.", "error");
            }
          })
          .catch((err) => {
            console.error("Delete error:", err);
            Swal.fire("Error!", "Failed to cancel the request.", "error");
          });
      }
    });
  };

  return (
    <div className="overflow-x-auto p-4">
      {requests.length === 0 ? (
        <div className="text-center text-gray-500 py-10 bg-base-200 rounded-lg">
          <p className="text-xl font-semibold">No Volunteer Requests Found</p>
          <p className="text-sm mt-2">Submit a request to see them here.</p>
        </div>
      ) : (
        <div className="bg-white shadow-lg rounded-lg p-4">
          <h2 className="text-2xl font-bold text-center mb-6 text-primary">
            My Volunteer Requests
          </h2>
          <table className="table table-zebra w-full text-sm">
            <thead className="bg-base-200 text-base font-semibold">
              <tr>
                <th>SL</th>
                <th>Title</th>
                <th>Volunteer</th>
                <th>Category</th>
                <th>Deadline</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {requests.map((req, index) => (
                <tr key={req._id}>
                  <td>{index + 1}</td>
                  <td className="font-medium">{req.postTitle}</td>
                  <td>{req.volunteerName}</td>
                  <td>
                    <span className="badge badge-info">{req.postCategory}</span>
                  </td>
                  <td>
                    <span className="badge badge-outline">
                      {req.postDeadline}
                    </span>
                  </td>
                  <td>
                    <button
                      onClick={() => handleCancel(req._id)}
                      className="btn btn-sm btn-error"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default MyVolunteerRequest;
