import Image from "next/image";


export default function Hero() {
  return (
    <>
      {/* HERO */}

      <section 
      id="home"
      className="relative min-h-screen max-w-7xl mx-auto px-5 md:px-8 pt-32 md:pt-24 pb-20 flex items-center">
      
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      
          {/* Chap tomon */}
      
          <div>
      
            <span className="text-yellow-500 uppercase tracking-[4px]">
              TMS Heating Systems
            </span>
      
            <h2 className="text-4xl md:text-6xl font-bold mt-6 leading-tight">
              Premium
              <span className="text-yellow-500"> Isitish</span>
              <br />
              Qozonlari
            </h2>
      
            <p className="text-gray-400 text-base md:text-xl mt-6 md:mt-8 leading-8 max-w-xl">
              Zamonaviy texnologiyalar asosida ishlab chiqarilgan,
              energiya tejamkor va uzoq muddat xizmat qiladigan
              isitish qozonlari.
            </p>
      
            <div className="flex flex-col sm:flex-row gap-4 mt-10">
      
              <button className="w-full sm:w-auto bg-yellow-500 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
                Mahsulotlar
              </button>
      
              <button className="w-full sm:w-auto border border-yellow-500 px-8 py-4 rounded-xl hover:bg-yellow-500 hover:text-black transition">
                Bog'lanish
              </button>
      
            </div>
      {/* Premium Stats */}

<div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-12 max-w-xl">

  <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 text-center hover:border-yellow-500 transition-all duration-500">

    <div className="text-3xl mb-3">🏆</div>

    <h3 className="text-4xl font-bold text-yellow-500">
      15+
    </h3>

    <p className="text-gray-400 mt-2">
      Yillik tajriba
    </p>

  </div>

  <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 text-center hover:border-yellow-500 transition-all duration-500">

    <div className="text-3xl mb-3">🔥</div>

    <h3 className="text-4xl font-bold text-yellow-500">
      5000+
    </h3>

    <p className="text-gray-400 mt-2">
      Mamnun mijozlar
    </p>

  </div>

  <div className="group rounded-2xl border border-zinc-800 bg-zinc-900/70 p-6 text-center hover:border-yellow-500 transition-all duration-500">

    <div className="text-3xl mb-3">🛡️</div>

    <h3 className="text-4xl font-bold text-yellow-500">
      3
    </h3>

    <p className="text-gray-400 mt-2">
      Yil kafolat
    </p>

  </div>

</div>
          </div>
      
          {/* O'ng tomon */}
      
          <div className="relative flex justify-center items-center">
      
        <div className="absolute w-[500px] h-[500px] bg-yellow-500/20 blur-[120px] rounded-full"></div>
      
        <Image
        src="/images/boiler.png"
        alt="TMS Boiler"
        width={450}
        height={550}
        className="relative z-10 object-contain w-[280px] sm:w-[380px] lg:w-[520px] hover:scale-105 transition duration-700 animate-float"
      />
      
      </div>
      
        </div>
      {/* Scroll Down */}
      
      <div className="absolute w-[260px] h-[260px] sm:w-[400px] sm:h-[400px] lg:w-[500px] lg:h-[500px] bg-yellow-500/20 blur-[120px] rounded-full">
      
        <span className="text-gray-500 text-sm tracking-[5px] uppercase mb-3">
          Scroll
        </span>
      
        <div className="w-8 h-14 border-2 border-yellow-500 rounded-full flex justify-center">
      
          <div className="w-1.5 h-3 bg-yellow-500 rounded-full mt-2 animate-pulse"></div>
      
        </div>
      
      </div>
      
      </section>

    </>
  );
}