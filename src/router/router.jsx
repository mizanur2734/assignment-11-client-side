import React from 'react';
import {
  createBrowserRouter,
} from "react-router";
import RootLayouts from '../layouts/RootLayouts';
import HomePage from '../pages/HomePage';


const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayouts,
    children: [
      {
        index: true,
        Component: HomePage
      }
    ]
  },
]);

export default router;