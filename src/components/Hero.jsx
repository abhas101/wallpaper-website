// import React from "react";

// const Hero = () => {
//   return (
//     <>
//       <div className="heroWrapper">
//         <div className="hero bg-red-500 flex items-center justify-center ">
//           <h1 className="text-5xl mt-40 mb-40"><span className="text-[#e94ee2] block"> High Quality </span> Wallpaper</h1>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Hero;


import React from "react";

const Hero = () => {
  return (
    <div className="min-h-[70vh] flex items-center justify-center ">
      
      <div className="text-center px-6">

        <h1 className="text-6xl font-bold text-white leading-tight">
          <span className="block text-[#e94ee2]">
            High Quality
          </span>
          <span className="block text-black">
            Wallpapers
          </span>
        </h1>

        <p className="text-gray-800 mt-6 text-lg">
          Download stunning wallpapers for desktop and mobile
        </p>

        <button className="mt-8 bg-blue-300 text-[#6367FF] px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
          Explore Wallpapers
        </button>

      </div>

    </div>
  );
};

export default Hero;