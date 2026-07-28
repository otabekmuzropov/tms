import Image from "next/image";
import Link from "next/link";
import { products } from "@/lib/products";



export default function Products() {
  return (
    
    <section 
    id="products"
    className="max-w-7xl mx-auto px-5 md:px-8 py-20 md:py-28">

      <div className="text-center">
        <span className="text-yellow-500 tracking-[5px] uppercase">
          Mahsulotlar
        </span>

        <h2 className="text-4xl md:text-5xl font-bold mt-5">
          Bizning <span className="text-yellow-500">Qozonlarimiz</span>
        </h2>

        <p className="text-gray-400 mt-5 max-w-2xl mx-auto text-base md:text-lg leading-8">
          Har xil quvvatdagi zamonaviy, energiya tejamkor va uzoq muddat xizmat qiladigan isitish qozonlari.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mt-16 md:mt-20">

        {products.map((product) => (
          <div
            key={product.slug}
           className="group relative overflow-hidden rounded-[28px] border border-zinc-800 bg-gradient-to-b from-zinc-900 to-black p-6 md:p-8 transition-all duration-700 hover:-translate-y-3 hover:border-yellow-500 hover:shadow-[0_0_60px_rgba(234,179,8,0.25)]"
          >
            <div className="relative flex justify-center h-[240px] md:h-[300px] items-center">

<div
  className="
    absolute
    inset-0
    rounded-[28px]
    border
    border-white/5
    group-hover:border-yellow-400/20
    transition-all
    duration-700
    pointer-events-none
  "
></div>


              <div className="absolute inset-0 rounded-[28px] opacity-0 group-hover:opacity-100 transition duration-500 bg-gradient-to-t from-yellow-500/5 to-transparent pointer-events-none"></div>
            {/* Glass Reflection */}
<div
  className="
    absolute
    top-0
    -left-[140%]
    h-full
    w-[55%]
    rotate-12
    bg-gradient-to-r
    from-transparent
    via-white/15
    to-transparent
    transition-all
    duration-1000
    ease-out
    group-hover:left-[170%]
  "
></div>



              <Image
                src={product.image}
                alt={product.name}
                width={200}
                height={260}
                className="
relative
z-10
object-contain
w-[170px]
md:w-[220px]
transition-all
duration-700
group-hover:scale-110
group-hover:drop-shadow-[0_0_45px_rgba(234,179,8,0.45)]
"
/>

            </div>

            <h3 className="mt-6 md:mt-8 text-xl md:text-2xl font-bold">
              {product.name}
            </h3>

            <p className="mt-2 text-yellow-500 font-semibold">
              {product.power}
            </p>

            <p className="mt-4 text-gray-400 leading-7 text-sm md:text-base">
              {product.description}
            </p>

            <div className="mt-6 flex items-center justify-between">

              <div className="text-yellow-500">
                ★★★★★
              </div>

              <Link
  href={`/products/${product.slug}`}
  className="rounded-xl border border-yellow-500 px-5 py-3 text-sm font-semibold text-yellow-500 hover:bg-yellow-500 hover:text-black transition"
>
  Batafsil →
</Link>
              

            </div>

          </div>
        ))}

      </div>

    </section>
    
  );
}