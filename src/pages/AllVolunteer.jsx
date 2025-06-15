import { useLoaderData } from "react-router";
import AllVolunt from "./AllVolunt";

const AllVolunteer = () => {
  const allVolunteers = useLoaderData();
  console.log(allVolunteers);

  return (
    <div className="w-11/12 mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
        {allVolunteers.map((allVol) => (
          <AllVolunt key={allVol._id} allVol={allVol}></AllVolunt>
        ))}
      </div>
    </div>
  );
};

export default AllVolunteer;
