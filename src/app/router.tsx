import {
  createBrowserRouter,
} from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import HomePage from "../pages/Home/HomePage";
import CollegesPage from "../pages/Colleges/CollegesPage";
import CollegeDetailsPage from "../pages/CollegeDetails/CollegeDetailsPage";
import ComparePage from "../pages/Compare/ComparePage";
import SavedPage from "../pages/Saved/SavedPage";
import LoginPage from "../pages/Login/LoginPage";
import SignupPage from "../pages/Signup/SignupPage";
import NotFoundPage from "../pages/NotFound/NotFoundPage";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    errorElement: <NotFoundPage />,

    children: [
      {
        index: true,
        element: <HomePage />,
      },

      {
        path: "colleges",
        element: <CollegesPage />,
      },

      {
        path: "colleges/:id",
        element: <CollegeDetailsPage />,
      },

      {
        path: "compare",
        element: <ComparePage />,
      },

      {
        path: "saved",
        element: <SavedPage />,
      },

      {
        path: "login",
        element: <LoginPage />,
      },

      {
        path: "signup",
        element: <SignupPage />,
      },
    ],
  },
]);

export default router;