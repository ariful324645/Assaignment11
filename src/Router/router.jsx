import { createBrowserRouter } from "react-router";
import RootLayout from "../LayOut/RootLayout";
import Home from "../pages/Home";
export const router = createBrowserRouter([
  {
    path: "/",
   Component:RootLayout,
   children:[
                {
                                index:true,
                                path:'/',
                                Component:Home
                }
   ]
  },
]);
export default router;