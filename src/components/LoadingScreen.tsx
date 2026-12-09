import React from "react";

const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 z-[9999] overflow-hidden bg-white">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-500/20 blur-3xl"></div>

      {/* Floating Circles */}
      <div className="absolute top-16 left-16 h-4 w-4 animate-ping rounded-full bg-red-400"></div>
      <div className="absolute bottom-24 right-20 h-3 w-3 animate-pulse rounded-full bg-cyan-300"></div>
      <div className="absolute top-32 right-40 h-2 w-2 animate-bounce rounded-full bg-slate-400"></div>

      <div className="flex h-full flex-col items-center justify-center">

        <div className="relative flex items-center justify-center">
         
          <div className="absolute h-44 w-44 animate-spin rounded-full border-2 border-blue-500 border-t-transparent opacity-60"></div>
         
          <div className="absolute h-36 w-36 rounded-full bg-blue-100/20 blur-2xl"></div>

          <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/10 bg-white/5 backdrop-blur-md shadow-2xl">

            <img
              src="./kvs.png"
              alt="Kvs Logo"
              className="h-20 w-20 rounded-full object-cover"
            />

          </div>

        </div>

<div className="relative mt-6">
         <div className="absolute inset-0 blur-2xl bg-red-100/20"></div>

  <img
    src="./kvstitle.png"
    alt="Kvs"
    className="relative h-30 w-[650px] max-w-full"
  />
</div>

        {/* Subtitle */}
        <p className="mt-4 text-center text-slate-900 tracking-wide text-lg">
   Growing together.Building tomorrow.
        </p>

        {/* Progress Bar */}
        <div className="mt-10 w-80 overflow-hidden rounded-full bg-white/10">

          <div className="h-2 rounded-full bg-gradient-to-r from-red-600 to-red-500 to-white animate-[loading_3s_linear_forwards]"></div>

        </div>

        {/* Loading Text */}
        <div className="mt-6 flex items-center gap-2">

          <span className="h-2 w-2 animate-bounce rounded-full bg-blue-100"></span>
          <span className="text-sm uppercase tracking-[0.3em] text-slate-900">
            Loading
          </span>
          <span className="h-2 w-2 animate-bounce rounded-full bg-cyan-400 [animation-delay:0.2s]"></span>
          <span className="h-2 w-2 animate-bounce rounded-full bg-white [animation-delay:0.4s]"></span>

        </div>

      </div>

    </div>
  );
};

export default LoadingScreen;