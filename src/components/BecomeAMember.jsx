import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

import bgImg from '../assets/image/vase-being-excavating.jpg';

const BecomeAMember = () => {
  const bgStyle = {
    backgroundImage: `url(${bgImg})`,
    backgroundRepeat: 'no-repeat',
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundAttachment: 'fixed',
  };

  useEffect(() => {
    AOS.init({ duration: 1000, once: true });
  }, []);

  return (
    <div className="w-full px-4 md:px-8 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 lg:h-[380px] rounded-xl overflow-hidden shadow-lg">
        {/*Left Background Image */}
        <div
          data-aos="fade-left"
          className="relative group order-1"
          style={bgStyle}
        >
          <div className="w-full h-full absolute bg-[#1b26318a] top-0 left-0 z-20 transition-all duration-500 group-hover:-translate-x-full"></div>
        </div>

        {/* Right Content */}
        <div
          data-aos="fade-right"
          className="bg-gray-900 p-8 md:p-12 flex flex-col justify-center order-2"
        >
          <h2 className="text-3xl lg:text-5xl font-bold text-cyan-600 mb-6">
            Become A Member
          </h2>
          <ul className="text-white text-base md:text-lg space-y-2">
            <li> Unlimited General Access</li>
            <li>Free Entry to Artifact Events</li>
            <li>Members-Only Access Zone</li>
          </ul>
          <div className="mt-8">
            <Link
              to="/signUp"
              className="relative z-10 inline-block px-8 py-3 overflow-hidden font-semibold text-cyan-600 border-2 border-teal-500 group hover:text-white"
            >
              <span className="absolute inset-0 w-full h-full bg-teal-500 transition-transform duration-300 -translate-x-full group-hover:translate-x-0 ease"></span>
              <span className="relative z-10">Become A Member</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BecomeAMember;
