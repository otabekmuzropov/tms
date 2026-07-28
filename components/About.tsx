import Image from "next/image";

export default function About() {
  return (
    
    <section 
    id="about"
    className="max-w-7xl mx-auto px-8 py-32">

      <div className="grid lg:grid-cols-2 gap-20 items-center">

        {/* Left */}

        <div className="relative">

          <div className="absolute -inset-5 rounded-3xl bg-yellow-500/10 blur-3xl"></div>

          <div className="relative overflow-hidden rounded-3xl">

  <video
    autoPlay
    muted
    loop
    playsInline
    className="w-full h-full object-cover"
  >
    <source src="/videos/factory.mp4" type="video/mp4" />
  </video>

  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent"></div>

</div>

        </div>

        {/* Right */}

        <div>

          <span className="uppercase tracking-[5px] text-yellow-500">
            Biz haqimizda
          </span>

          <h2 className="text-5xl font-bold mt-5 leading-tight">
            TMS —
            <span className="text-yellow-500">
              {" "}Mahalliy ishlab chiqaruvchi
            </span>
          </h2>

          <p className="text-gray-400 mt-8 text-lg leading-8">

            TMS zamonaviy isitish qozonlarini ishlab chiqaruvchi
            kompaniya bo'lib, mahsulotlarimiz yuqori sifat,
            energiya tejamkorlik va uzoq muddat xizmat qilish
            uchun ishlab chiqilgan.

          </p>

          <div className="space-y-5 mt-10">

            <div className="flex items-center gap-4">
              <span className="text-yellow-500 text-2xl">✓</span>
              Premium metall korpus
            </div>

            <div className="flex items-center gap-4">
              <span className="text-yellow-500 text-2xl">✓</span>
              Energiya tejamkor texnologiya
            </div>

            <div className="flex items-center gap-4">
              <span className="text-yellow-500 text-2xl">✓</span>
              3 yil rasmiy kafolat
            </div>

          </div>

          <button className="mt-10 bg-yellow-500 text-black px-8 py-4 rounded-xl font-bold hover:scale-105 transition">
            Batafsil →
          </button>

        </div>

      </div>

    </section>
    
  );
}