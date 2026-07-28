"use client";

import { useEffect, useState } from "react";

export default function Loader() {
  const [hide, setHide] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setHide(true);
    }, 2800);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black flex items-center justify-center transition-all duration-1000 ${
        hide
          ? "opacity-0 pointer-events-none"
          : "opacity-100"
      }`}
    >
      {/* Glow */}

      <div className="absolute w-[700px] h-[700px] rounded-full bg-yellow-500/10 blur-[220px]" />

      {/* Lines */}

      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(234,179,8,0.05),transparent_70%)]" />

      <div className="text-center relative">

        <h1 className="text-8xl font-black tracking-[14px] text-yellow-500 animate-logoGlow">
          TMS
        </h1>

        <p className="uppercase tracking-[10px] text-zinc-400 mt-5">
          Heating Systems
        </p>

        <div className="mt-16 w-80 h-[3px] bg-zinc-800 rounded-full overflow-hidden">

          <div className="h-full bg-gradient-to-r from-yellow-400 via-yellow-500 to-yellow-300 animate-loader rounded-full"></div>

        </div>

      </div>
    </div>
  );
}