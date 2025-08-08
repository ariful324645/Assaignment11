Volunteer Management Website
Project Overview
This project is a Volunteer Management Website that allows users to create, update, and delete volunteer need posts. Users can also volunteer for others' posts by submitting requests. The platform includes role-based authentication, private routes, and secure data handling. The design is fully responsive and includes features such as dynamic titles, dark/light mode toggle, and smooth user experience with loaders and toast notifications.

Live Project Link
https://volunteer-management-d715f.web.app/

Technologies Used
Frontend: React.js, React Router, Tailwind CSS, DaisyUI, React Datepicker, Framer Motion (for animations)

Backend: Node.js, Express.js, MongoDB, Mongoose

Authentication: Firebase Authentication (Email/Password & Google Login)

Security: JWT Authentication with token stored client-side

Deployment: Firebase Hosting (frontend), Vercel (backend)

Other Libraries: React Toastify (for notifications), React Hook Form (for form handling)

Core Features
User Authentication (Email/Password and Google)

Role-based access control and private routes

CRUD operations for volunteer need posts (Create, Read, Update, Delete)

Volunteer requests on posts with automatic decrement of required volunteers

Responsive Navbar with dynamic login/logout and user profile dropdown

Home page with banner slider, upcoming volunteer needs, and extra creative sections

Search functionality on "All Volunteer Need Posts" page based on post title

Two different layouts (card and table) toggle for volunteer needs page

Dynamic website title based on current route

404 Not Found page for unmatched routes

Dark and Light theme toggle

Toast notifications for all CRUD operations and authentication status

Loading spinners during data fetches

Confirmation modals before deleting or canceling posts/requests

Dependencies
react, react-dom, react-router-dom

firebase

axios

react-toastify

react-hook-form

react-datepicker

framer-motion

express, mongoose, jsonwebtoken

dotenv



cors
