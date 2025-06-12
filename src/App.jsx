import React from 'react';
import { RouterProvider } from 'react-router';
import router from './router/router';
import { ToastContainer } from 'react-toastify';
import 'aos/dist/aos.css'

function App() {
  return (
    <>
      <RouterProvider router={router} />
      <ToastContainer />
    </>
  );
}

export default App;
