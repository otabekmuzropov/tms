

export default function Contact() {
  return (

    
    <section 
    id="contact"
    className="max-w-7xl mx-auto px-8 py-32">

      <div className="text-center mb-20">

        <span className="uppercase tracking-[5px] text-yellow-500">
          Kontakt
        </span>

        <h2 className="text-5xl font-bold mt-5">
          Biz bilan
          <span className="text-yellow-500"> bog'laning</span>
        </h2>

        <p className="text-gray-400 mt-6 max-w-2xl mx-auto">
          Savollaringiz bormi? Biz sizga eng yaxshi yechimni taklif qilamiz.
        </p>

      </div>

      <div className="grid lg:grid-cols-2 gap-12">

        {/* CHAP TOMON */}

        <div className="space-y-6">

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-xl font-bold text-yellow-500">
              📍 Manzil
            </h3>

            <p className="text-gray-400 mt-3">
              Qarshi tumani, Qashqadaryo viloyati, O'zbekiston
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-xl font-bold text-yellow-500">
              📞 Telefon
            </h3>

            <p className="text-gray-400 mt-3">
              +998 88 244 00 04
            </p>

            <p className="text-gray-400">
              +998 90 890 61 21
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-xl font-bold text-yellow-500">
              ✉️ Email
            </h3>

            <p className="text-gray-400 mt-3">
              info@tms.uz
            </p>
          </div>

          <div className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-6">
            <h3 className="text-xl font-bold text-yellow-500">
              🕒 Ish vaqti
            </h3>

            <p className="text-gray-400 mt-3">
              Dushanba - Shanba
            </p>

            <p className="text-gray-400">
              09:00 - 18:00
            </p>
          </div>

        </div>

        {/* O'NG TOMON */}

        <form className="rounded-3xl border border-zinc-800 bg-zinc-900/50 p-8 space-y-6">

          <input
            type="text"
            placeholder="Ismingiz"
            className="w-full rounded-xl bg-black border border-zinc-700 px-5 py-4 outline-none focus:border-yellow-500"
          />

          <input
            type="tel"
            placeholder="Telefon"
            className="w-full rounded-xl bg-black border border-zinc-700 px-5 py-4 outline-none focus:border-yellow-500"
          />

          <textarea
            rows={6}
            placeholder="Xabaringiz..."
            className="w-full rounded-xl bg-black border border-zinc-700 px-5 py-4 outline-none focus:border-yellow-500"
          />

          <button
            className="w-full rounded-xl bg-yellow-500 text-black py-4 font-bold hover:bg-yellow-400 transition"
          >
            Xabar yuborish
          </button>

        </form>

      </div>

<section className="my-24">

  <div className="rounded-[40px] bg-gradient-to-r from-yellow-500 to-yellow-400 text-black px-12 py-16 flex flex-col lg:flex-row justify-between items-center gap-8">

    <div>

      <h2 className="text-5xl font-bold">
        Loyihangiz uchun
        <br />
        eng yaxshi qozonni tanlang
      </h2>

      <p className="mt-6 text-xl max-w-2xl">
        Mutaxassislarimiz sizga bepul maslahat beradi va
        mos modelni tanlashda yordam beradi.
      </p>

    </div>

    <button className="bg-black text-white px-10 py-5 rounded-2xl text-lg font-bold hover:scale-105 transition">
      Qo'ng'iroq qilish
    </button>

  </div>

</section>
{/* GOOGLE MAP */}

<div className="mt-20">

  <div className="mb-8 text-center">

    <span className="text-yellow-500 uppercase tracking-[5px]">
      Bizning manzil
    </span>

    <h2 className="text-4xl font-bold mt-4">
      TMS
      <span className="text-yellow-500"> Factory</span>
    </h2>

  </div>

  <div className="overflow-hidden rounded-[30px] border border-zinc-800 shadow-[0_0_60px_rgba(234,179,8,0.12)]">

    <iframe
      src="https://www.google.com/maps?q=38.8212463,65.6589549&z=16&output=embed"
      width="100%"
      height="500"
      loading="lazy"
      allowFullScreen
      className="grayscale hover:grayscale-0 transition-all duration-700"
    ></iframe>

  </div>

</div>
    </section>

    

    
  );
}

