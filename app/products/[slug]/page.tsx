import { products } from "@/lib/products";
import {
  Gauge,
  ShieldCheck,
  Hammer,
  Cpu,
  Leaf,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        Mahsulot topilmadi
      </div>
    );
  }

  const icons = [
  Gauge,
  ShieldCheck,
  Hammer,
  Cpu,
  Leaf,
];

  return (
    <main className="bg-black text-white min-h-screen">

      <section className="max-w-7xl mx-auto px-6 py-24">

        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* LEFT */}

          <div className="relative flex justify-center">

            <div className="absolute w-80 h-80 rounded-full bg-yellow-500/10 blur-[130px]" />

            <Image
              src={product.image}
              alt={product.name}
              width={500}
              height={600}
              className="relative z-10"
            />

          </div>

          {/* RIGHT */}

          <div>

            <span className="uppercase tracking-[5px] text-yellow-500">
              TMS Heating Systems
            </span>

            <h1 className="text-6xl font-bold mt-6">
              {product.name}
            </h1>

            <p className="text-yellow-500 text-3xl mt-4">
              {product.power}
            </p>

            <p className="text-gray-400 text-lg leading-8 mt-8">
              {product.description}
            </p>

            <div className="flex gap-5 mt-12">

              <button className="rounded-xl bg-yellow-500 text-black px-8 py-4 font-bold hover:scale-105 transition">
                Buyurtma berish
              </button>

              <button className="rounded-xl border border-yellow-500 px-8 py-4 text-yellow-500 hover:bg-yellow-500 hover:text-black transition">
                PDF yuklash
              </button>

            </div>

          </div>

        </div>






      </section>

{/* FEATURES */}

<section className="max-w-7xl mx-auto px-6 py-24">

  <div className="text-center">

    <span className="uppercase tracking-[5px] text-yellow-500">
      Premium Features
    </span>

    <h2 className="text-5xl font-bold mt-5">
      Afzalliklari
    </h2>

  </div>

  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mt-20">

    {product.features.map((feature, index) => {

  const Icon = icons[index % icons.length];

  return (

      <div
        key={feature}
        className="rounded-3xl border border-zinc-800 bg-zinc-900/60 backdrop-blur-xl p-8 hover:border-yellow-500 transition duration-500"
      >

        <div className="w-14 h-14 rounded-2xl bg-yellow-500/10 flex items-center justify-center">
  <Icon className="w-7 h-7 text-yellow-500" />
</div>

        <h3 className="text-xl font-semibold mt-8">
          {feature}
        </h3>

      </div>

);

})}

  </div>

</section>


{/* SPECIFICATIONS */}

<section className="max-w-5xl mx-auto px-6 py-24">

  <div className="text-center mb-16">

    <span className="uppercase tracking-[5px] text-yellow-500">
      Specifications
    </span>

    <h2 className="text-5xl font-bold mt-4">
      Texnik xususiyatlari
    </h2>

  </div>

  <div className="rounded-[32px] overflow-hidden border border-zinc-800">

    {Object.entries(product.specs).map(([key, value]) => (

      <div
        key={key}
        className="flex justify-between items-center px-8 py-6 border-b last:border-none border-zinc-800 hover:bg-zinc-900 transition"
      >

        <span className="text-gray-400">
          {key}
        </span>

        <span className="font-semibold text-yellow-500">
          {value}
        </span>

      </div>

    ))}

  </div>

</section>


    </main>
  );
}