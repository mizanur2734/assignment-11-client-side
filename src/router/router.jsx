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


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    errorElement: <ErrorPage/>,
    children: [
      {
        index: true,
        Component: HomePage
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
         Component: AddArtifacts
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