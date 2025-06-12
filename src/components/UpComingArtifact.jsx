import React from 'react';
import { motion } from "motion/react";
import ancientImg from '../assets/image/ancien.jpg';
import antiqueImg from '../assets/image/antique.jpg';
import vintageImg from '../assets/image/vintage.jpg';

const UpComingArtifact = () => {
  return (
    <div className="mb-16 px-4 md:px-8">
      {/* Title and Description */}
      <div className="text-center">
        <motion.h2
          animate={{
            color: ['#00ffffc5', '#AFEEEE', '#48D1CC', '#FFFFFF'],
            transition: { duration: 5, repeat: Infinity },
          }}
          className="text-3xl md:text-5xl font-bold"
        >
          Our Upcoming Artifacts Collection
        </motion.h2>
        <p className="w-full md:w-8/12 mx-auto mt-4">
          Explore a fascinating collection of artifacts from different eras of history, each telling a unique story of cultures, civilizations, and events that shaped the world.
        </p>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-14">
        {/* Card 1 */}
        <div className="hover:scale-105 transition-transform duration-500 ease-in-out bg-white rounded-2xl shadow-md hover:shadow-xl ">
          <img src={ancientImg} alt="Ancient Vase" className="w-full h-64 object-cover rounded-t-2xl" />
          <div className="p-5 text-center">
            <h2 className="text-xl font-semibold text-cyan-700">Ancient Vase</h2>
            <p className="text-gray-500">A beautiful vase from the Ming dynasty.</p>
          </div>
        </div>

        {/* Card 2 */}
        <div className="hover:scale-105 transition-transform duration-500 ease-in-out bg-white rounded-2xl shadow-md hover:shadow-xl ">
          <img src={antiqueImg} alt="Golden Coin" className="w-full h-64 object-cover rounded-t-2xl" />
          <div className="p-5 text-center">
            <h2 className="text-xl font-semibold text-cyan-700">Golden Coin</h2>
            <p className="text-gray-500">A rare coin from the Roman Empire.</p>
          </div>
        </div>

        {/* Card 3 */}
        <div className="hover:scale-105 transition-transform duration-500 ease-in-out bg-white rounded-2xl shadow-md hover:shadow-xl ">
          <img src={vintageImg} alt="Vintage Compass" className="w-full h-64 object-cover rounded-t-2xl" />
          <div className="p-5 text-center">
            <h2 className="text-xl font-semibold text-cyan-700">Vintage Compass</h2>
            <p className="text-gray-500">A navigation tool from the 18th century.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpComingArtifact;
