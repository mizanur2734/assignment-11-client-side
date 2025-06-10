import React, { Component } from 'react';
import {
  createBrowserRouter,
} from "react-router";
import RootLayouts from '../layouts/RootLayouts';
import HomePage from '../pages/HomePage';
import SignIn from '../pages/SignIn';
import SignUp from '../pages/SignUp';


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    children: [
      {
        index: true,
        Component: HomePage
      },
      {
        path:"/signUp",
        Component: SignUp
      },
      {
        path: "/signIn",
        Component: SignIn,
      },
    ]
  },
]);

export default router;