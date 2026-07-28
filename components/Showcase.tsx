import Image from "next/image";

export default function Showcase() {
  return (
    
    <section className="relative max-w-7xl mx-auto px-8 py-36">

      <div className="text-center mb-20">

        <span className="uppercase tracking-[6px] text-yellow-500">
          Premium Showcase
        </span>

        <h2 className="text-6xl font-bold mt-5">
          Har bir detal
          <span className="text-yellow-500"> mukammallik uchun</span>
        </h2>

        <p className="text-gray-400 mt-6 text-lg max-w-3xl mx-auto">
          TMS mahsulotlari ishlab chiqarish jarayoni, sifat nazorati
          va tayyor mahsulotlarning premium taqdimoti.
        </p>

      </div>

      {/* MAIN VIDEO */}

      <div className="group relative overflow-hidden rounded-[35px] border border-zinc-800">

        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full object-cover transition duration-700 group-hover:scale-105"
        >
          <source src="/videos/showcase.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent"></div>

      </div>

      {/* GRID */}

      <div className="grid md:grid-cols-2 gap-8 mt-10">

        <Card
          image="/images/boiler1.png"
          title="Premium Boiler"
        />

        <Card
          image="/images/factory1.jpg"
          title="Factory"
        />

        <Card
          image="/images/welding.jpg"
          title="Precision Welding"
        />

        <Card
          image="/images/quality.jpg"
          title="Quality Control"
        />

      </div>

    </section>
    
  );
}

function Card({
  image,
  title,
}: {
  image: string;
  title: string;
}) {
  return (
    <div className="group relative overflow-hidden rounded-3xl border border-zinc-800">

      <Image
        src={image}
        alt={title}
        width={900}
        height={700}
        className="w-full h-[320px] object-cover transition duration-700 group-hover:scale-110"
      />

      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/10 to-transparent" />

      <h3 className="absolute bottom-8 left-8 text-3xl font-bold">
        {title}
      </h3>

    </div>
  );
}