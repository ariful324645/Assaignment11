import { createBrowserRouter } from "react-router";
import RootLayout from "../LayOut/RootLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AddVolunteerNewPost from "../pages/AddVolunteerNewPost";
import VolunteerDetails from "../pages/VolunteerDetails";
import AllVolunteer from "../pages/AllVolunteer";
import BeVolunteers from "../pages/BeVolunteers";
import ManageMyPost from "../pages/ManageMyPost";
import UpdateVolunteers from "../pages/UpdateVolunteers";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    children: [
      {
        index: true,
        path: "/",
        loader: () => fetch(`http://localhost:3000/volunteers`),
        Component: Home,
      },
      {
        path: "/login",
        Component: Login,
      },
      {
        path: "/register",
        Component: Register,
      },
      {
        path: "/addVolunteer",
        element: <AddVolunteerNewPost></AddVolunteerNewPost>,
      },
      {
        path: "volunteer/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/volunteers/${params.id}`),
        element: <VolunteerDetails></VolunteerDetails>,
      },
      {
        path: "/allVolunteer",
        loader: () => fetch("http://localhost:3000/allVolunteers"),
        Component: AllVolunteer,
      },
      {
        path: "/beVolunteer",
        Component: BeVolunteers,
      },
      {
        path: "/manageMyPost",

        Component: ManageMyPost,
      },
      {
        path: "updateVolunteers/:id",
        loader: ({ params }) =>
          fetch(`http://localhost:3000/volunteers/${params.id}`),
        Component: UpdateVolunteers,
      },
    ],
  },
]);
export default router;
