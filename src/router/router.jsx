import React, { Component } from 'react';
import {
  createBrowserRouter,
} from "react-router";
import RootLayouts from '../layouts/RootLayouts';
import HomePage from '../pages/HomePage';
import SignIn from '../pages/SignIn';
import SignUp from '../pages/SignUp';
import ErrorPage from '../pages/ErrorPage';
import AllArtifacts from '../pages/AllArtifacts';
import AddArtifacts from '../pages/AddArtifacts';
import ArtifactsDetails from '../pages/ArtifactsDetails';
import PrivateRoute from '../routes/PrivateRoute';
import MyArtifacts from '../pages/MyArtifacts';
import MyUpdate from '../pages/MyUpdate';
import LikedArtifacts from '../pages/LikedArtifacts';


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    errorElement: <ErrorPage/>,
    children: [
      {
        index: true,
        Component: HomePage,
      },
      {
        path: '/artifacts/:id',
        element: <PrivateRoute><ArtifactsDetails></ArtifactsDetails></PrivateRoute>
      },
      {
       path:'/allArtifacts',
       Component: AllArtifacts
      },
      {
         path: "/addArtifact",
         element: <PrivateRoute><AddArtifacts></AddArtifacts></PrivateRoute>
      },
      {
        path: "/myArtifacts",
        element: <PrivateRoute><MyArtifacts></MyArtifacts></PrivateRoute>
      },
      {
        path:"/myUpdate/:id",
        element:<PrivateRoute><MyUpdate></MyUpdate></PrivateRoute>,
        loader: ({params})=> fetch(`https://historical-artifacts-tracker-server-ten.vercel.app/artifacts/${params.id}`)
      },
      {
        path:"/likeArtifacts",
        Component: LikedArtifacts,
      },
      {
        path:"/signUp",
        Component: SignUp
      },
      {
        path: "/signIn",
        Component: SignIn,
      },
      
    ],
    
  },
  
]);

export default router;