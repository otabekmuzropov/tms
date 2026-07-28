const testimonials = [
  {
    name: "Akmal T.",
    city: "Toshkent",
    text: "TMS qozonidan 3 yildan beri foydalanamiz. Gaz sarfi sezilarli kamaydi va isitish sifati juda yuqori.",
  },
  {
    name: "Jasur M.",
    city: "Samarqand",
    text: "Montaj juda oson bo'ldi. TMS qozoni butun binoni qisqa vaqt ichida isitadi.",
  },
  {
    name: "Dilshod R.",
    city: "Buxoro",
    text: "Mahsulot sifati juda yaxshi. Servis xizmati ham tezkor va professional.",
  },
];


export default function Testimonials() {
  return (

    
    <section className="relative max-w-7xl mx-auto px-8 py-36">

      {/* Background Glow */}

      <div className="absolute inset-0 -z-10 overflow-hidden">

        <div className="absolute left-20 top-20 w-[400px] h-[400px] bg-yellow-500/5 rounded-full blur-[170px]" />

        <div className="absolute right-0 bottom-0 w-[350px] h-[350px] bg-yellow-500/10 rounded-full blur-[170px]" />

      </div>

      <div className="text-center">

        <span className="uppercase tracking-[5px] text-yellow-500">
          Testimonials
        </span>

        <h2 className="text-6xl font-bold mt-5">
          Mijozlar
          <span className="text-yellow-500"> fikri</span>
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg leading-8">
          Bizning eng katta yutug'imiz — mijozlarning ishonchi.
        </p>

      </div>

      <div className="grid lg:grid-cols-3 gap-10 mt-24">

        {testimonials.map((item, index) => (

          <div
            key={index}
            className="group relative overflow-hidden rounded-[30px]
            border border-zinc-800
            bg-white/5
            backdrop-blur-xl
            p-10
            transition-all duration-700
            hover:-translate-y-4
            hover:border-yellow-500
            hover:shadow-[0_0_70px_rgba(234,179,8,0.18)]"
          >

            <div className="absolute right-6 top-2 text-[90px] text-yellow-500/10 font-serif">
              ❝
            </div>

            <div className="text-yellow-500 text-xl tracking-widest">
              ★★★★★
            </div>

            <p className="mt-8 text-gray-300 leading-8 italic relative z-10">
              {item.text}
            </p>

            <div className="mt-10 flex items-center">

              <div
                className="w-16 h-16 rounded-full
                bg-gradient-to-br
                from-yellow-400
                to-yellow-600
                flex items-center justify-center
                text-black
                text-xl
                font-bold"
              >
                {item.name.charAt(0)}
              </div>

              <div className="ml-4">

                <h3 className="text-xl font-bold">
                  {item.name}
                </h3>

                <p className="text-gray-500">
                  {item.city}
                </p>

              </div>

            </div>

          </div>

        ))}

      </div>

    </section>
    
  );
}