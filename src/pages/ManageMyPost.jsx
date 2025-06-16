import React from "react";
import MyVolunteerNeedPost from "../components/MyVolunteerNeedPost";
import MyVolunteerRequest from "./MyVolunteerRequest";

const ManageMyPost = () => {
  return (
    <div>
      <MyVolunteerNeedPost></MyVolunteerNeedPost>

      <div className="w-11/12 mx-auto mt-10">
        <MyVolunteerRequest></MyVolunteerRequest>
      </div>
    </div>
  );
};

export default ManageMyPost;
