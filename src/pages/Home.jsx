import React from "react";
import Hero from "../components/Hero";
import { Link, useLoaderData } from "react-router";
import VolunteerNeedsNow from "../components/VolunteerNeedsNow";
import { FaArrowRight } from "react-icons/fa6";
import ExtraSection1 from "../components/ExtraSection1";
import Faq from "../components/Faq";

const Home = () => {
  const Volunteers = useLoaderData();
  // console.log(Volunteers);
  return (
    <div>
      <Hero></Hero>
      <div className="w-11/12 mx-auto">
        <h1 className="text-2xl mt-10 mb-6 font-bold">Volunteer Needs Now </h1>
        <div className="grid grid-cols-1 gap-10 md:grid-cols-3 ">
          {Volunteers.map((volunteer) => (
            <VolunteerNeedsNow
              key={volunteer._id}
              volunteer={volunteer}
            ></VolunteerNeedsNow>
          ))}
        </div>
        <div className="mt-8 ">
          <Link to="/allVolunteer">
            <button className="btn text-xl  btn-success">
              See All
              <FaArrowRight />
            </button>
          </Link>
        </div>
      </div>
      <div>
        <ExtraSection1></ExtraSection1>
      </div>
      <div>
        <Faq></Faq>
      </div>
    </div>
  );
};

export default Home;
