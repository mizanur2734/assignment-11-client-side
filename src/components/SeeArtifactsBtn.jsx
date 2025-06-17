import React from 'react';
import { Link } from 'react-router';

const SeeArtifactsBtn = () => {
    return (
        <Link to="/allArtifacts" className="flex justify-center mt-12 px-4">
  <div className="flex justify-center items-center w-full sm:w-auto px-6 py-3 text-base font-semibold text-white bg-blue-600 border border-transparent rounded-md cursor-pointer transition duration-200 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 text-center gap-2">
    See All
    <svg
      className="w-5 h-5"
      fill="none"
      stroke="currentColor"
      viewBox="0 0 24 24"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  </div>
</Link>

    );
};

export default SeeArtifactsBtn;