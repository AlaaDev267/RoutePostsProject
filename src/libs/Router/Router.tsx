
import { createBrowserRouter } from "react-router";
import { Navigate } from "react-router";

//
import LandingPage from "../../layouts/LandingPage/LandingPage.tsx";
import AuthLanding from "../../components/AuthLanding/AuthLanding.tsx";
import Login from "../../pages/Auth/Login/Login.tsx";
import Register from "../../pages/Auth/Register/Register.tsx";
import MainLayouts from "../../layouts/MainLayouts/MainLayouts.tsx";
import Feed from "../../pages/Feed/Feed.tsx";
import Profile from "../../pages/Profile/Profile.tsx";
import Notifications from "../../pages/Notifications/Notifications.tsx";
import Saved from "../../pages/userPages/Saved/Saved.tsx";
import Setting from "../../pages/userPages/Setting/Setting.tsx";
import NotFound from "../../components/NotFound/NotFound.tsx";
import AppProductRoutes from "../ProtectedRoutes/AppProductRoutes.tsx";
import AuthProductRoutes from "../ProtectedRoutes/AuthProductRoutes.tsx";
import FeedLayouts from "../../layouts/FeedLayouts/FeedLayouts.tsx";
import Community from "../../pages/userPages/community/Community.tsx";
import MyPosts from "../../pages/MyPosts/MyPosts.tsx";
//import PostsDetails from "../../components/Post/PostDetails/PostDetails.tsx";


//--------------------------------------------------------------------------------------///

const router = createBrowserRouter(
  [
  {
    path: "/",
    element:<AuthProductRoutes>  <LandingPage /></AuthProductRoutes> ,
    children: [
      {
        index: true,
        element: <Navigate to="/auth" replace />,
      },
      {
        path: "auth",
        element: (

            <AuthLanding />

        ),
        children: [
          {
            index: true,
            element: <Navigate to="login" replace />,
          },
          {
            path: "login",
            element: <Login />,
          },
          {
            path: "register",
            element: <Register />,
          },
        ],
      },
    ],
  },


{
  path: "/app",
  element: (
    <AppProductRoutes>
      <MainLayouts />
    </AppProductRoutes>
  ),
  children: [
    {
      index: true,
      element: <Navigate to="feedLayouts" replace />,
    },
    {
      path: "feedLayouts",
      element: <FeedLayouts />,
      children: [
        {
          index: true,
          element: <Navigate to="feed" replace />,
        },
        {
          path: "feed",
          element: <Feed />,
        },
        {
          path: "myPosts",
          element: <MyPosts />,
        },
        {
          path: "Community",
          element: <Community />,
        },
        {
          path: "saved",
          element: <Saved />,
        },
      ],
    },
    {
      path: "profile",
      element: <Profile />,
    },
    {
      path: "notification",
      element: <Notifications />,
    },
    {
      path: "setting",
      element: <Setting />,
    },

    {
      path: "*",
      element: <NotFound />,
    },
  ],
}
],
  {
  basename: "/RoutePostsProject"
}

)

export default router;
