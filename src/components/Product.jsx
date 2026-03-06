import React from "react";

import img1 from "../assets/wallpaper1.jpg";
import img2 from "../assets/wallpaper2.jpg";
import img3 from "../assets/wallpaper3.jpg";

const Gallery = () => {

  const wallpapers = [img1, img2, img3];

  return (
    <div className="p-10 bg-gray-100 flex items-center justify-center">

      

      <div className="grid grid-cols-3 gap-10 justify-items-center">

        {wallpapers.map((img, index) => (
          <div key={index} className="flex flex-col items-center">

            <img
              src={img}
              className="w-40 h-40 object-cover rounded-xl shadow-md"
            />

            <button className="mt-3 bg-teal-400 px-6 py-1 rounded-lg hover:bg-teal-500 transition">
              Download
            </button>

          </div>
        ))}

      </div>
    </div>
  );
};

export default Gallery;