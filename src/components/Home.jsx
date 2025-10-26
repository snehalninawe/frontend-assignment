import React, { useState, useRef } from "react";

function Home() {
  const [activeTab, setActiveTab] = useState("About Me");
  const [images, setImages] = useState([
    "https://images.unsplash.com/photo-1501594907352-04cda38ebc29?auto=format&fit=crop&w=500&q=60",
    "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=500&q=60",
    "https://images.unsplash.com/photo-1492724441997-5dc865305da7?auto=format&fit=crop&w=500&q=60",
  ]);

  const galleryRef = useRef(null);

  const scrollGallery = (direction) => {
    if (galleryRef.current) {
      const scrollAmount = 250; 
      galleryRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const handleAddImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      const newImg = URL.createObjectURL(file);
      setImages((prev) => [...prev, newImg]);
    }
  };

  return (
    <div className="flex justify-end w-full min-h-screen bg-[#1a1d23] p-10">
      <div className="flex flex-col gap-1 w-[700px] mr-12 text-gray-200"> 
        {/* ============ ABOUT ME CARD ============ */}
        <div className="bg-[#33373f] rounded-3xl p-8 relative "> 
{/* Tabs */}
<div className="flex bg-[#040405] rounded-xl overflow-hidden mb-6 shadow-[0_12px_25px_rgba(0,0,0,1)]"> 
  {["About Me", "Experiences", "Recommended"].map((tab) => (
    <button
      key={tab}
      onClick={() => setActiveTab(tab)}
      className={`flex-1 py-4 px-4 ml-1 rounded-xl text-base font-semibold transition-all duration-300 cursor-pointer transform ${
        activeTab === tab
          ? "bg-[#3a3f47] text-white scale-105 m-2 ml-4"
          : "text-gray-400 hover:bg-[#2f3339] hover:scale-105 hover:m-2 hover:ml-4"
      }`}
    >
      {tab}
    </button>
  ))}
</div>





          {/* Scrollable content */}
          <div className="relative max-h-60 overflow-hidden pr-3"> 
            <div className="text-[16px] leading-relaxed text-gray-400">
              <p className="mb-3">
                Hello! I’m Dave, your sales rep here from Salesforce. I’ve been
                working at this awesome company for 3 years now.
              </p>
              <p>
                I was born and raised in Albany, NY & have been living in Santa
                Carla for the past 10 years with my wife Tiffany and my 4-year-old
                twin daughters – Emma and Ella. Both of them are just starting
                school, so my calendar is usually blocked between 9–10 AM.
              </p>
              <p className="mt-3">
                In my free time, I love hiking, photography, and exploring new
                restaurants around the city.
              </p>
            </div>

            <div className="pointer-events-none absolute bottom-0 left-0 w-full h-20 bg-gradient-to-t from-[#2a2d33] to-transparent"></div>
          </div>
        </div>

        {/* 3D Horizontal Line */}
        <div className="w-[700px] h-1 bg-[#2a2d33] rounded-full shadow-[0_6px_15px_rgba(0,0,0,0.7)] my-6 mx-auto"></div>

        {/* ============ GALLERY CARD ============ */}
        <div className="bg-[#2a2d33] rounded-3xl shadow-[0_0_25px_rgba(0,0,0,0.7)] p-8"> 
          <div className="flex justify-between items-center mb-6">
            <h2 className="bg-[#040405] text-white px-8 py-4 rounded-2xl font-semibold text-lg">
              Gallery
            </h2>

            <div className="flex items-center gap-3">
              <label className="flex items-center gap-2 bg-[#3a3f47] text-sm font-semibold px-4 py-2 rounded-lg hover:bg-[#4a4f57] cursor-pointer transition">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                </svg>
                ADD IMAGE
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleAddImage}
                  className="hidden"
                />
              </label>

              <button
                onClick={() => scrollGallery("left")}
                className="bg-[#3a3f47] p-3 rounded-full hover:bg-[#4a4f57] transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>

              <button
                onClick={() => scrollGallery("right")}
                className="bg-[#3a3f47] p-3 rounded-full hover:bg-[#4a4f57] transition"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </div>
          </div>

          <div
            ref={galleryRef}
            className="flex gap-5 overflow-x-auto scrollbar-thin scrollbar-thumb-gray-700 scroll-smooth"
          >
            {images.map((src, i) => (
              <div
                key={i}
                className="w-44 h-44 bg-[#3a3f47] rounded-xl overflow-hidden flex-shrink-0" 
              >
                <img
                  src={src}
                  alt={`Gallery ${i + 1}`}
                  className="w-full h-full object-cover filter grayscale hover:grayscale-0 transition-all duration-500 transform hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>

        {/* 3D Horizontal Line after Gallery */}
        <div className="w-[700px] h-1 bg-[#2a2d33] rounded-full shadow-[0_6px_15px_rgba(0,0,0,0.7)] my-6 mx-auto"></div>
      </div>
    </div>
  );
}

export default Home;
