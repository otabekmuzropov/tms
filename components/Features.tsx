import Image from "next/image";


export default function Features() {
    return (

      

<section className="max-w-7xl mx-auto px-8 py-32">
    <div className="absolute inset-0 -z-10 overflow-hidden">

  <div className="absolute left-0 top-20 w-[450px] h-[450px] rounded-full bg-yellow-500/5 blur-[170px]" />

  <div className="absolute right-0 bottom-0 w-[350px] h-[350px] rounded-full bg-yellow-500/10 blur-[170px]" />

</div>

  <div className="text-center">

    <span className="text-yellow-500 uppercase tracking-[5px]">
      Nega aynan TMS?
    </span>

    <h2 className="text-5xl font-bold mt-5">
      Siz uchun
      <span className="text-yellow-500"> eng yaxshi tanlov</span>
    </h2>

    <p className="text-gray-400 mt-6 max-w-3xl mx-auto text-lg leading-8">
      TMS isitish qozonlari zamonaviy texnologiyalar asosida ishlab
      chiqariladi va uzoq yillar davomida yuqori samaradorlik bilan
      xizmat qiladi.
    </p>

  </div>


  <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 mt-20">

    {/* Card 1 */}

    <div className="group rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black backdrop-blur-xl p-10 text-center transition-all duration-500 hover:-translate-y-3 hover:border-yellow-500 hover:shadow-[0_0_60px_rgba(234,179,8,0.18)]">

      <div className="text-6xl mb-6 transition duration-500 group-hover:scale-125 group-hover:rotate-6">
        ⚡
      </div>

      <h3 className="text-2xl font-bold">
        Energiya tejamkor
      </h3>

      <p className="text-gray-400 mt-4 leading-7">
        Kam yoqilg'i sarfi bilan maksimal issiqlik beradi.
      </p>

    </div>


    {/* Card 2 */}

    <div className="group rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black backdrop-blur-xl p-10 text-center transition-all duration-500 hover:-translate-y-3 hover:border-yellow-500 hover:shadow-[0_0_60px_rgba(234,179,8,0.18)]">

      <div className="text-6xl mb-6 transition duration-500 group-hover:scale-125 group-hover:rotate-6">
        🔥
      </div>

      <h3 className="text-2xl font-bold">
        Yuqori samaradorlik
      </h3>

      <p className="text-gray-400 mt-4 leading-7">
        Issiqlikni maksimal darajada saqlaydi va tez isitadi.
      </p>

    </div>


    {/* Card 3 */}

    <div className="group rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black backdrop-blur-xl p-10 text-center transition-all duration-500 hover:-translate-y-3 hover:border-yellow-500 hover:shadow-[0_0_60px_rgba(234,179,8,0.18)]">

      <div className="text-6xl mb-6 transition duration-500 group-hover:scale-125 group-hover:rotate-6">
        🛡️
      </div>

      <h3 className="text-2xl font-bold">
        3 yil kafolat
      </h3>

      <p className="text-gray-400 mt-4 leading-7">
        Sifatli materiallar va rasmiy kafolat xizmati.
      </p>

    </div>


    {/* Card 4 */}

    <div className="group rounded-3xl border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black backdrop-blur-xl p-10 text-center transition-all duration-500 hover:-translate-y-3 hover:border-yellow-500 hover:shadow-[0_0_60px_rgba(234,179,8,0.18)]">

      <div className="text-6xl mb-6 transition duration-500 group-hover:scale-125 group-hover:rotate-6">
        🏭
      </div>

      <h3 className="text-2xl font-bold">
        O'zbekistonda ishlab chiqarilgan
      </h3>

      <p className="text-gray-400 mt-4 leading-7">
        Mahalliy ishlab chiqarish va doimiy servis xizmati.
      </p>

    </div>

  </div>

</section>

    );
}

