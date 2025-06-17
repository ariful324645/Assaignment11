import React, { use, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import Swal from "sweetalert2";
import DatePicker from "react-datepicker";
import { useLoaderData } from "react-router";

const UpdateVolunteers = () => {
  const {
    title,
    location,
    category,
    no_of_volunteer,
    thumbnail,
    description,
    dateline,
    name,
    email,
  } = useLoaderData();

  const { user } = use(AuthContext);

  const [selectedDate, setSelectedDate] = useState(new Date());

  const handleUpdateForm = (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const NewVolunteer = Object.fromEntries(formData.entries());
    // console.log(NewVolunteer);
    fetch("https://volunteer-management-server-three.vercel.app/volunteers", {
      method: "POST",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(NewVolunteer),
    })
      .then((res) => res.json())
      .then((data) => {
        console.log("after adding volunteer to db", data);
        if (data.insertedId) {
          Swal.fire({
            position: "center",
            icon: "success",
            title: "Volunteer post updated added successfully!",
            showConfirmButton: false,
            timer: 1500,
          });
        }
      });
  };

  return (
    <div>
      <div className="min-h-screen my-6 mx-auto flex items-center justify-center px-4">
        <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl overflow-hidden">
          <div className="bg-gradient-to-r from-[#00B894] to-[#00CEC9] py-6 px-8">
            <h1 className="text-white text-3xl font-bold text-center">
              Updated Volunteer Post
            </h1>
          </div>

          <form onSubmit={handleUpdateForm} className="p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Post Title
                </label>
                <input
                  type="text"
                  name="title"
                  defaultValue={title}
                  className="input input-bordered w-full"
                  placeholder="Enter post title"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  defaultValue={location}
                  className="input input-bordered w-full"
                  placeholder="Enter location"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Category
                </label>
                <select
                  defaultValue="category"
                  name="category"
                  className="select select-bordered w-full"
                >
                  <option disabled>Category</option>
                  <option>HealthCare</option>
                  <option>Education</option>
                  <option>Social Service</option>
                  <option>Animal Welfare</option>
                </select>
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  No. of Volunteers Needed
                </label>
                <input
                  type="number"
                  name="no_of_volunteer"
                  defaultValue={no_of_volunteer}
                  className="input input-bordered w-full"
                  placeholder="e.g. 10"
                />
              </div>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Thumbnail URL
              </label>
              <input
                type="text"
                name="thumbnail"
                defaultValue={thumbnail}
                className="input input-bordered w-full"
                placeholder="Paste image URL"
              />
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Description
              </label>
              <textarea
                name="description"
                defaultValue={description}
                className="textarea textarea-bordered w-full"
                placeholder="Describe the post"
                rows={4}
              ></textarea>
            </div>

            <div>
              <label className="block text-gray-700 font-semibold mb-1">
                Deadline
              </label>
              <DatePicker
                selected={selectedDate}
                onChange={(date) => setSelectedDate(date)}
                showIcon
                dateFormat="yyyy-MM-dd"
                placeholderText="Select deadline"
                name="dateline"
                defaultValue={dateline}
                className="input input-bordered w-full"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Organizer Email
                </label>
                <input
                  type="email"
                  name="email"
                  defaultValue={email}
                  readOnly
                  className="input input-bordered w-full"
                  placeholder="Enter your email"
                />
              </div>
              <div>
                <label className="block text-gray-700 font-semibold mb-1">
                  Organizer Name
                </label>
                <input
                  type="text"
                  name="name"
                  defaultValue={name}
                  readOnly
                  className="input input-bordered w-full"
                  placeholder="Your name"
                />
              </div>
            </div>

            <div className="text-center pt-4">
              <button
                type="submit"
                className="btn btn-wide bg-[#00B894] hover:bg-[#00a183] text-white font-semibold"
              >
                Updated Post
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateVolunteers;
