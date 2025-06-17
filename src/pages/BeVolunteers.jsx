import React, { useState, useContext } from "react";
import Swal from "sweetalert2";
import { AuthContext } from "../context/AuthContext";
import axios from "axios";
import { useLoaderData } from "react-router";
import { Helmet } from "react-helmet";

const BeVolunteers = () => {
  const loadedPost = useLoaderData();
  const { user } = useContext(AuthContext);
  const [post, setPost] = useState(loadedPost);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const suggestion = form.suggestion.value.trim();

    if (!suggestion) {
      Swal.fire({
        icon: "warning",
        title: "Suggestion is required!",
      });
      return;
    }

    const volunteerRequest = {
      postId: post._id,
      postTitle: post.title,
      postThumbnail: post.thumbnail,
      postDescription: post.description,
      postCategory: post.category,
      postLocation: post.location,
      postDeadline: post.dateline,
      organizerName: post.name,
      organizerEmail: post.email,
      volunteerName: user?.displayName,
      volunteerEmail: user?.email,
      suggestion,
      volunteersNeeded: post.no_of_volunteer,
      status: "requested",
    };
    console.log("Sending data:", volunteerRequest);

    try {
      const res = await axios.post(
        "https://volunteer-management-server-three.vercel.app/volunteerRequests",
        volunteerRequest
      );

      if (res.data.insertedId || res.data.acknowledged) {
        const patchRes = await axios.patch(
          `https://volunteer-management-server-three.vercel.app/volunteers/${post._id}/decrease`
        );
        Swal.fire({
          icon: "success",
          title: "Volunteer Request Submitted!",
          timer: 1500,
          showConfirmButton: false,
        });

        if (patchRes.data.modifiedCount > 0) {
          setPost((prev) => ({
            ...prev,
            no_of_volunteer: prev.no_of_volunteer - 1,
          }));

          Swal.fire({
            icon: "success",
            title: "Volunteer Request Submitted!",
            timer: 1500,
            showConfirmButton: false,
          });

          form.reset();
        } else {
          Swal.fire({
            icon: "warning",
            title: "Volunteer count is already 0!",
          });
        }
      }
    } catch (error) {
      console.error("Error:", error);
      Swal.fire({
        icon: "error",
        title: "Failed!",
        text: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <div className="max-w-3xl mx-auto my-10 bg-white p-6 rounded-xl shadow">
      <Helmet>
        <meta charSet="utf-8" />
        <title>Be a Volunteer</title>
        <link rel="canonical" href="http://mysite.com/example" />
      </Helmet>
      <h2 className="text-2xl font-bold mb-4 text-center">Be a Volunteer</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        {[
          ["Post Title", post.title],
          ["Thumbnail", post.thumbnail],

          ["Description", post.description],
          ["Category", post.category],
          ["Location", post.location],
          ["Volunteers Needed", post.no_of_volunteer],
          ["Deadline", post.dateline],
          ["Organizer Name", post.name],
          ["Organizer Email", post.email],
        ].map(([label, value]) => (
          <div key={label}>
            <label className="block text-gray-600 font-medium mb-1">
              {label}
            </label>
            <input
              className="input input-bordered w-full bg-gray-100"
              defaultValue={value || ""}
              readOnly
            />
          </div>
        ))}

        <div className="grid md:grid-cols-2 gap-4">
          <div>
            <label className="block text-gray-600 font-medium mb-1">
              Volunteer Name
            </label>
            <input
              name="volunteerName"
              className="input input-bordered w-full bg-gray-100"
              defaultValue={user?.displayName || ""}
              readOnly
            />
          </div>
          <div>
            <label className="block text-gray-600 font-medium mb-1">
              Volunteer Email
            </label>
            <input
              name="volunteerEmail"
              className="input input-bordered w-full bg-gray-100"
              defaultValue={user?.email || ""}
              readOnly
            />
          </div>
        </div>

        <div>
          <label className="block text-gray-600 font-medium mb-1">
            Your Suggestion <span className="text-red-500">*</span>
          </label>
          <textarea
            name="suggestion"
            className="textarea textarea-bordered w-full"
            placeholder="Any additional info or request"
            rows={3}
            required
          ></textarea>
        </div>

        <div className="text-center">
          <button type="submit" className="btn btn-success px-6">
            Request
          </button>
        </div>
      </form>
    </div>
  );
};

export default BeVolunteers;
