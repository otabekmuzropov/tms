import Image from "next/image";

export default function Gallery() {
  return (
    
    <section className="max-w-7xl mx-auto px-8 py-36">

      <div className="text-center mb-20">

        <span className="uppercase tracking-[5px] text-yellow-500">
          Gallery
        </span>

        <h2 className="text-6xl font-bold mt-5">
          Premium
          <span className="text-yellow-500"> Galereya</span>
        </h2>

      </div>

      <div className="grid grid-cols-12 gap-6">

        {/* Katta */}

        <div className="col-span-12 lg:col-span-8 overflow-hidden rounded-3xl group">

          <Image
            src="/images/factory1.jpg"
            alt=""
            width={1200}
            height={700}
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />

        </div>

        {/* O'ng */}

        <div className="col-span-12 lg:col-span-4 overflow-hidden rounded-3xl group">

          <Image
            src="/images/boiler1.png"
            alt=""
            width={700}
            height={700}
            className="w-full h-full object-contain bg-zinc-900 transition duration-700 group-hover:scale-110"
          />

        </div>

        {/* Past chap */}

        <div className="col-span-12 md:col-span-6 overflow-hidden rounded-3xl group">

          <Image
            src="/images/welding.jpg"
            alt=""
            width={700}
            height={500}
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />

        </div>

        {/* Past o'ng */}

        <div className="col-span-12 md:col-span-6 overflow-hidden rounded-3xl group">

          <Image
            src="/images/factory2.jpg"
            alt=""
            width={700}
            height={500}
            className="w-full h-full object-cover transition duration-700 group-hover:scale-110"
          />

        </div>

      </div>

    </section>
    
  );
}