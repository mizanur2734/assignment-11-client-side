import React, { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';
import logoImg from "../assets/image/logo.png";
import { Link } from 'react-router-dom';

const Footer = () => {
  useEffect(() => {
    AOS.init({
      duration: 1000,
      once: true,
    });
  }, []);

  return (
    <footer className="bg-gray-800 text-white py-10 px-4">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div data-aos="zoom-in">
          <Link to="/" className="flex items-center gap-2 mb-2">
            <img className="w-10 h-10 object-contain" src={logoImg} alt="Logo" />
            <h2 className="text-xl md:text-2xl lg:text-3xl font-bold [text-shadow:_7px_5px_9px_rgb(20,133,135)]">
              <span className="bg-gradient-to-r from-[#336bff] to-[#335cff] bg-clip-text text-transparent">Li</span>Quest
            </h2>
          </Link>
          <p className="text-sm text-gray-300">
            Preserve and showcase your digital artifacts in a beautiful and secure space.
          </p>
        </div>

        <div data-aos="fade-up" className="md:ml-6 lg:ml-40">
          <h3 className="text-xl font-semibold mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><a href="/" className="hover:underline">Home</a></li>
            <li><a href="/all-artifacts" className="hover:underline">All Artifacts</a></li>
            <li><a href="/add-artifact" className="hover:underline">Add Artifact</a></li>
            <li><a href="/my-artifacts" className="hover:underline">My Artifacts</a></li>
          </ul>
        </div>

        <div data-aos="fade-left" className="md:ml-4 lg:ml-20">
          <h3 className="text-xl font-semibold mb-3">Contact & Social</h3>
          <p className="text-gray-300 text-sm">Email: info@artifactgallery.com</p>
          <div className="flex gap-4 mt-3">
            <a
              href="https://www.facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-blue-400"
            >
              Facebook
            </a>

            <a
              href="https://x.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-sky-400"
            >
              Twitter
            </a>

            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pink-400"
            >
              Instagram
            </a>
          </div>

        </div>
      </div>

      <div className="border-t border-gray-600 mt-10 pt-4 text-center text-gray-400 text-sm">
        © {new Date().getFullYear()} Artifact Gallery. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
