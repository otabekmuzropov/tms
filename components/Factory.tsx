

export default function Factory() {
  return (
    
    
    <section className="max-w-7xl mx-auto px-8 py-32">

      <div className="grid lg:grid-cols-2 gap-20 items-center">

        {/* VIDEO */}

        <div className="relative">

          <div className="absolute -inset-5 bg-yellow-500/10 blur-[120px] rounded-3xl"></div>

          <div className="relative overflow-hidden rounded-3xl border border-zinc-800">

            <video
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-full object-cover"
            >
              <source src="/videos/factory.mp4" type="video/mp4" />
            </video>

            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

          </div>

        </div>

        {/* TEXT */}

        <div>

          <span className="uppercase tracking-[5px] text-yellow-500">
            Factory Experience
          </span>

          <h2 className="text-5xl font-bold mt-5 leading-tight">
            Premium ishlab chiqarish
            <span className="text-yellow-500">
              {" "}jarayoni
            </span>
          </h2>

          <p className="text-gray-400 mt-8 leading-8 text-lg">

            Har bir TMS isitish qozoni zamonaviy uskunalarda,
            tajribali mutaxassislar tomonidan ishlab chiqariladi.
            Sifat nazoratining har bir bosqichi qat'iy tekshiruvdan o'tadi.

          </p>

          <div className="grid grid-cols-2 gap-6 mt-12">

            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
              <h3 className="text-4xl font-bold text-yellow-500">
                15+
              </h3>
              <p className="text-gray-400 mt-2">
                Yillik tajriba
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
              <h3 className="text-4xl font-bold text-yellow-500">
                5000+
              </h3>
              <p className="text-gray-400 mt-2">
                Mamnun mijozlar
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
              <h3 className="text-4xl font-bold text-yellow-500">
                10000+
              </h3>
              <p className="text-gray-400 mt-2">
                O'rnatilgan qozon
              </p>
            </div>

            <div className="rounded-2xl bg-zinc-900 border border-zinc-800 p-6">
              <h3 className="text-4xl font-bold text-yellow-500">
                3
              </h3>
              <p className="text-gray-400 mt-2">
                Yil kafolat
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
    
  );
}