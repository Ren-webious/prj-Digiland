import React, { useRef } from "react";

const brands = [
  "brand1.png", "apple.png", "samsung.png", "xiaomi.png", "jbl.png", "nokia.png",
  "sandisk.png", "anker.png", "promate.png", "harman.png", "sony.png",
];

const BrandScroll = () => {
  const marqueeRef = useRef(null);

  // Pause animation on hover
  const handleMouseEnter = () => {
    if (marqueeRef.current) {
      marqueeRef.current.style.animationPlayState = "paused";
    }
  };

  // Resume animation on mouse leave
  const handleMouseLeave = () => {
    if (marqueeRef.current) {
      marqueeRef.current.style.animationPlayState = "running";
    }
  };

  return (
    <div className="overflow-hidden w-full bg-white py-10 px-10">
      {/* Title */}
      <div className="flex items-center justify-center gap-3 mb-6">
        <img src="/media/linered.svg" width={32} height={3} alt="" />
        <span className="text-semi_dark text-lg font-bold">برندهای برتر</span>
        <img src="/media/linered.svg" width={32} height={3} alt="" />
      </div>

      {/* Scrolling container */}
      <div className="relative w-full overflow-hidden">
        <div
          className="flex animate-scroll whitespace-nowrap gap-16"
          ref={marqueeRef}
        >
          {[...brands, ...brands].map((brand, i) => (
            <div
              key={i}
              className="flex-shrink-0 w-32 h-20 flex items-center justify-center border border-transparent rounded-xl transition duration-300 ease-in-out hover:border-black hover:rounded-xl hover:bg-white"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
            >
                
              <img
                src={`${brand}`}
                alt={brand}
                className="object-contain h-full grayscale hover:grayscale-0 transition duration-300 ease-in-out "
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default BrandScroll;
