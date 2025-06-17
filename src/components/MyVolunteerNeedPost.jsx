import React, { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";
import { Link } from "react-router";

const MyVolunteerNeedPost = () => {
  const { user } = useContext(AuthContext);
  const [myPosts, setMyPosts] = useState([]);

  useEffect(() => {
    if (user?.email) {
      fetch(`https://volunteer-management-server-three.vercel.app/volunteers/email/${user.email}`)
        .then((res) => res.json())
        .then((data) => {
          setMyPosts(data);
        });
    }
  }, [user?.email]);

  const handleDelete = (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "You won't be able to revert this!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then((result) => {
      if (result.isConfirmed) {
        fetch(`https://volunteer-management-server-three.vercel.app/volunteers/${id}`, {
          method: "DELETE",
        })
          .then((res) => res.json())
          .then((data) => {
            if (data.deletedCount > 0) {
              Swal.fire("Deleted!", "Your post has been deleted.", "success");

              const remaining = myPosts.filter((post) => post._id !== id);
              setMyPosts(remaining);
            }
          });
      }
    });
  };

  return (
    <div className="w-11/12 mx-auto">
      <h2 className="text-xl font-bold my-4">📋 My Volunteer Need Posts</h2>

      {myPosts.length === 0 ? (
        <div className="p-6 text-center bg-warning/10 rounded-xl">
          <p className="text-lg font-medium text-warning">
            ❌ You haven't added any volunteer posts yet.
          </p>
          <p className="text-sm mt-1 text-warning/80">
            📢 Add your first post and create an opportunity for volunteering!
          </p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-xl shadow-lg border border-base-200 bg-base-100">
          <table className="table table-zebra">
            <thead className="bg-primary text-white text-base">
              <tr>
                <th>SL</th>
                <th>📌 Title</th>
                <th>📂 Category</th>
                <th>⏳ Deadline</th>
                <th className="text-center">⚙️ Actions</th>
              </tr>
            </thead>
            <tbody>
              {myPosts.map((post, index) => (
                <tr key={post._id} className="hover">
                  <td>{index + 1}</td>
                  <td className="font-semibold text-primary">{post.title}</td>
                  <td className="text-secondary">{post.category}</td>
                  <td className="text-error">{post.dateline}</td>
                  <td>
                    <div className="flex gap-2 justify-center">
                      <Link to={`/updateVolunteers/${post._id}`}>
                        <button className="btn btn-xs btn-outline btn-primary">
                          Update
                        </button>
                      </Link>

                      <button
                        onClick={() => handleDelete(post._id)}
                        className="btn btn-xs btn-outline btn-error"
                      >
                        Delete
                      </button>
                    </div>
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

export default MyVolunteerNeedPost;
