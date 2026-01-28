import React from "react";

const Page = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black relative overflow-hidden">

      {/* Background Glow */}
      <div className="absolute top-10 left-10 w-72 h-72 bg-purple-600/40 rounded-full blur-3xl"></div>
      <div className="absolute bottom-10 right-10 w-72 h-72 bg-cyan-500/40 rounded-full blur-3xl"></div>

      {/* Card */}
      <figure className="relative z-10 flex flex-col md:flex-row items-center 
        bg-white/10 backdrop-blur-xl border border-cyan-400/30 
        rounded-2xl shadow-lg max-w-5xl overflow-hidden">

        {/* Left Image */}
        <img
          src="/nazia-khan.jpeg"
          alt="AI Left"
          className="w-full md:w-56 h-56 md:h-full object-cover"
        />

        {/* Content */}
        <div className="p-8 text-center space-y-4 max-w-xl">
          <p className="text-cyan-300 text-lg font-medium">
            “Tailwind CSS is the only framework that I've seen scale on
            large teams. It’s easy to customize, adapts to any design,
            and the build size is tiny.”
          </p>

          <div>
            <div className="text-purple-400 font-bold text-lg">
              Naziz Malik
            </div>
            <div className="text-slate-300 text-sm">
              Staff Engineer · Algolia
            </div>
          </div>
        </div>

        {/* Right Image */}
        <img
          src="/nazia-khan.jpeg"
          alt="AI Right"
          className="w-full md:w-56 h-56 md:h-full object-cover"
        />
      </figure>
    </div>
  );
};

export default Page;
