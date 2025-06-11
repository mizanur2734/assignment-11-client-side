import React from "react";
import image1 from "../assets/image/Img3.jpg";
import image2 from "../assets/image/Img1.jpg";
import image3 from "../assets/image/Img5.jpg";
import image4 from "../assets/image/Img4.jpg";

const Banner = () => {
  return (
    <div className="w-full px-4 md:px-6 lg:px-8">
      <div className="carousel w-full rounded-xl overflow-hidden">
        {/* Slide 1 */}
        <div id="slide1" className="carousel-item relative w-full">
          <div className="relative w-full h-64 md:h-96 lg:h-[500px]">
            <img src={image1} className="w-full h-full object-cover rounded-xl" />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-opacity-40 px-4 text-center">
              <h2 className="text-cyan-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2">
                Exploring the Wonders of Ancient Artifacts
              </h2>
              <p className="text-white text-sm sm:text-base md:text-lg max-w-3xl">
                Discover the hidden stories and extraordinary craftsmanship behind relics that defined ancient civilizations and still inspire curiosity today.
              </p>
            </div>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide4" className="btn btn-circle">❮</a>
            <a href="#slide2" className="btn btn-circle">❯</a>
          </div>
        </div>

        {/* Slide 2 */}
        <div id="slide2" className="carousel-item relative w-full">
          <div className="relative w-full h-64 md:h-96 lg:h-[500px]">
            <img src={image2} className="w-full h-full object-cover rounded-xl" />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-opacity-40 px-4 text-center">
              <h2 className="text-cyan-600 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2">
                Exploring the Legacy of Ancient Artifacts
              </h2>
              <p className="text-white text-sm sm:text-base md:text-lg max-w-3xl">
                Journey through time as we uncover how ancient tools, symbols, and structures continue to shape modern knowledge and culture.
              </p>
            </div>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide1" className="btn btn-circle">❮</a>
            <a href="#slide3" className="btn btn-circle">❯</a>
          </div>
        </div>

        {/* Slide 3 */}
        <div id="slide3" className="carousel-item relative w-full">
          <div className="relative w-full h-64 md:h-96 lg:h-[500px]">
            <img src={image3} className="w-full h-full object-cover rounded-xl" />
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-opacity-40 px-4 text-center">
              <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2">
                Timeless Artifacts That Shaped Civilizations
              </h2>
              <p className="text-white text-sm sm:text-base md:text-lg max-w-3xl">
                From the Rosetta Stone to the Terracotta Army, witness the impact of iconic artifacts that transformed societies and recorded human history.
              </p>
            </div>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide2" className="btn btn-circle">❮</a>
            <a href="#slide4" className="btn btn-circle">❯</a>
          </div>
        </div>

        {/* Slide 4 */}
        <div id="slide4" className="carousel-item relative w-full">
          <div className="relative w-full h-64 md:h-96 lg:h-[500px]">
            <img src={image4} className="w-full h-full object-cover rounded-xl" />
            <div className="absolute inset-0 flex flex-col items-center justify-center  bg-opacity-40 px-4 text-center">
              <h2 className="text-white text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold mb-2">
                The Significance of Artifacts in History
              </h2>
              <p className="text-white text-sm sm:text-base md:text-lg max-w-3xl">
                Understand how artifacts serve as vital clues in piecing together humanity's past, shedding light on ancient traditions, beliefs, and innovation.
              </p>
            </div>
          </div>
          <div className="absolute left-5 right-5 top-1/2 flex -translate-y-1/2 transform justify-between">
            <a href="#slide3" className="btn btn-circle">❮</a>
            <a href="#slide1" className="btn btn-circle">❯</a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Banner;
