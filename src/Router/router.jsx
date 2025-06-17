import { createBrowserRouter } from "react-router";
import RootLayout from "../LayOut/RootLayout";
import Home from "../pages/Home";
import Login from "../pages/Login";
import Register from "../pages/Register";
import AddVolunteerNewPost from "../pages/AddVolunteerNewPost";
import VolunteerDetails from "../pages/VolunteerDetails";
import AllVolunteer from "../pages/AllVolunteer";

import UpdateVolunteers from "../pages/UpdateVolunteers";
import ErrorPage from "../pages/ErrorPage";
import PrivateRoute from "../context/PrivateRoute";
import ManageMyPost from "../pages/ManageMyPost";
import BeVolunteers from "../pages/BeVolunteers";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout,
    errorElement: <ErrorPage></ErrorPage>,
    children: [
      {
        index: true,
        path: "/",
        loader: () =>
          fetch(
            "https://volunteer-management-server-three.vercel.app/volunteers"
          ),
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
        element: (
          <PrivateRoute>
            <AddVolunteerNewPost></AddVolunteerNewPost>
          </PrivateRoute>
        ),
      },
      {
        path: "volunteer/:id",
        loader: ({ params }) =>
          fetch(
            `https://volunteer-management-server-three.vercel.app/volunteers/${params.id}`
          ),
        element: (
          <PrivateRoute>
            <VolunteerDetails></VolunteerDetails>
          </PrivateRoute>
        ),
      },
      {
        path: "/allVolunteer",
        loader: () =>
          fetch(
            `https://volunteer-management-server-three.vercel.app/allVolunteers`
          ),
        Component: AllVolunteer,
      },
      {
        path: "/beVolunteer/:id",
        loader: ({ params }) =>
          fetch(
            `https://volunteer-management-server-three.vercel.app/volunteers/${params.id}`
          ),
        element: (
          <PrivateRoute>
            {" "}
            <BeVolunteers></BeVolunteers>{" "}
          </PrivateRoute>
        ),
      },
      {
        path: "/manageMyPost",

        element: (
          <PrivateRoute>
            <ManageMyPost></ManageMyPost>
          </PrivateRoute>
        ),
      },
      {
        path: "updateVolunteers/:id",
        loader: ({ params }) =>
          fetch(
            `https://volunteer-management-server-three.vercel.app/volunteers/${params.id}`
          ),
        Component: UpdateVolunteers,
      },
    ],
  },
]);
export default router;
