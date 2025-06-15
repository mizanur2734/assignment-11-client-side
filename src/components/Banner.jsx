import React, { useContext } from "react";
import image1 from "../assets/image/Img3.jpg";
import image2 from "../assets/image/Img1.jpg";
import image3 from "../assets/image/Img5.jpg";
import image4 from "../assets/image/Img4.jpg";
import Loading from "./Loading";
import { AuthContext } from "../context/AuthContext";

const Banner = () => {
    const {loading} = useContext(AuthContext)
    if(loading){
        return <Loading/>
    }
  return (
    <div className="w-full px-4 md:px-6 lg:px-8">
      <div className="carousel w-full rounded-xl overflow-hidden">
        {/* Slide 1 */}
        <div id="slide1" className="hover:scale-105 transition-transform duration-500 carousel-item relative w-full">
           <div className="relative w-full h-56 md:h-80 lg:h-[420px]">
            <img
              src={image3}
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-opacity-40 px-4 text-center">
              <h2 className="text-cyan-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2">
                Timeless Artifacts That Shaped Civilizations
              </h2>
              <p className="text-white text-sm sm:text-base md:text-lg max-w-3xl">
                From the Rosetta Stone to the Terracotta Army, witness the
                impact of iconic artifacts that transformed societies and
                recorded human history.
              </p>
              <a href="#_" className="lg:mt-6 mt-2 rounded-md px-6 py-3 m-1 overflow-hidden relative group cursor-pointer border-2 font-medium bg-[#0080db4f] border-cyan-600 text-white">
              <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-cyan-600 top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
             <span className="relative text-white transition duration-300 group-hover:text-white ease">Learn More</span>
             </a>
            </div>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide4" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide2" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>

        {/* Slide 2 */}
        <div id="slide2" className="carousel-item relative w-full">
          <div className="relative w-full h-56 md:h-80 lg:h-[420px]">
            <img
              src={image2}
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-opacity-40 px-4 text-center">
              <h2 className="text-cyan-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2">
                Exploring the Legacy of Ancient Artifacts
              </h2>
              <p className="text-white text-sm sm:text-base md:text-lg max-w-3xl">
                Journey through time as we uncover how ancient tools, symbols,
                and structures continue to shape modern knowledge and culture.
              </p>
              <a href="#_" className="lg:mt-6 mt-2 rounded-md px-6 py-3 m-1 overflow-hidden relative group cursor-pointer border-2 font-medium bg-[#0080db4f] border-cyan-600 text-white">
              <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-cyan-600 top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
             <span className="relative text-white transition duration-300 group-hover:text-white ease">Learn More</span>
             </a>
            </div>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide1" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide3" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>

        {/* Slide 3 */}
        <div id="slide3" className="carousel-item relative w-full">
          <div className="relative w-full h-56 md:h-80 lg:h-[420px]">
            <img
              src={image1}
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-opacity-40 px-4 text-center">
              <h2 className="text-cyan-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2">
                Exploring the Wonders of Ancient Artifacts
              </h2>
              <p className="text-white text-sm sm:text-base md:text-lg max-w-3xl">
                Discover the hidden stories and extraordinary craftsmanship
                behind relics that defined ancient civilizations and still
                inspire curiosity today.
              </p>
              <a href="#_" className="lg:mt-6 mt-2 rounded-md px-6 py-3 m-1 overflow-hidden relative group cursor-pointer border-2 font-medium bg-[#0080db4f] border-cyan-600 text-white">
              <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-cyan-600 top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
             <span className="relative text-white transition duration-300 group-hover:text-white ease">Learn More</span>
             </a>
            </div>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide2" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide4" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>

        {/* Slide 4 */}
        <div id="slide4" className="carousel-item relative w-full">
          <div className="relative w-full h-56 md:h-80 lg:h-[420px]">
            <img
              src={image4}
              className="w-full h-full object-cover rounded-xl"
            />
            <div className="absolute inset-0 flex flex-col items-center justify-center  bg-opacity-40 px-4 text-center">
              <h2 className="text-cyan-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2">
                The Significance of Artifacts in History
              </h2>
              <p className="text-white text-sm sm:text-base md:text-lg max-w-3xl">
                Understand how artifacts serve as vital clues in piecing
                together humanity's past, shedding light on ancient traditions,
                beliefs, and innovation.
              </p>
              <a href="#_" className="lg:mt-6 mt-2 rounded-md px-6 py-3 m-1 overflow-hidden relative group cursor-pointer border-2 font-medium bg-[#0080db4f] border-cyan-600 text-white">
              <span className="absolute w-64 h-0 transition-all duration-300 origin-center rotate-45 -translate-x-20 bg-cyan-600 top-1/2 group-hover:h-64 group-hover:-translate-y-32 ease"></span>
             <span className="relative text-white transition duration-300 group-hover:text-white ease">Learn More</span>
             </a>
            </div>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide3" className="btn btn-circle">
              ❮
            </a>
            <a href="#slide1" className="btn btn-circle">
              ❯
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
