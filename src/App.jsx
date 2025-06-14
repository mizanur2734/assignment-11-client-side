import React from 'react';
import { RouterProvider } from 'react-router';
import router from './router/router';
import 'aos/dist/aos.css'

function App() {
  return (
    <>
      <RouterProvider router={router} />
    </>
  );
}

export default App;
