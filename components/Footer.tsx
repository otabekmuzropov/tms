import {
  FaFacebookF,
  FaInstagram,
  FaTelegramPlane,
  FaYoutube,
} from "react-icons/fa";

import { ArrowUp } from "lucide-react";


export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-zinc-800 bg-black mt-32">
        <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[700px] h-[700px] bg-yellow-500/5 blur-[220px] rounded-full"></div>

      <div className="max-w-7xl mx-auto px-8 py-20">

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-14">

          {/* Logo */}

          <div>

            <h2 className="text-4xl font-bold text-yellow-500">
              TMS
            </h2>

            <p className="text-gray-400 mt-6 leading-8">
              Premium isitish qozonlari ishlab chiqaruvchi
              zamonaviy O'zbekiston kompaniyasi.
            </p>

          </div>

          {/* Menu */}

          <div>

            <h3 className="text-white font-bold text-xl mb-6">
              Menu
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>
                <a href="#home" className="hover:text-yellow-500 transition">
                  Bosh sahifa
                </a>
              </li>

              <li>
                <a href="#products" className="hover:text-yellow-500 transition">
                  Mahsulotlar
                </a>
              </li>

              <li>
                <a href="#about" className="hover:text-yellow-500 transition">
                  Biz haqimizda
                </a>
              </li>

              <li>
                <a href="#contact" className="hover:text-yellow-500 transition">
                  Kontakt
                </a>
              </li>

            </ul>

          </div>

          {/* Contact */}

          <div>

            <h3 className="text-white font-bold text-xl mb-6">
              Kontakt
            </h3>

            <ul className="space-y-4 text-gray-400">

              <li>📞 +998 88 244 00 04</li>

              <li>📞 +998 90 890 61 21</li>

              <li>✉ info@tms.uz</li>

              <li>📍 O'zbekiston</li>

            </ul>

          </div>

          {/* Social */}

         <div className="flex gap-4">

  <a
    href="https://facebook.com"
    target="_blank"
    className="group w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center hover:border-yellow-500 transition"
  >
    <FaFacebookF size={20} />
  </a>

  <a
    href="https://instagram.com"
    target="_blank"
    className="group w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center hover:border-yellow-500 transition"
  >
    <FaInstagram size={20} />
  </a>

  <a
    href="https://t.me/"
    target="_blank"
    className="group w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center hover:border-yellow-500 transition"
  >
    <FaTelegramPlane size={20} />
  </a>

  <a
    href="https://youtube.com"
    target="_blank"
    className="group w-12 h-12 rounded-full border border-zinc-700 flex items-center justify-center hover:border-yellow-500 transition"
  >
    <FaYoutube size={20} />
  </a>

</div>

        {/* Bottom */}

        <div className="border-t border-zinc-800 mt-16 pt-8 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">

          <p>
            © 2026 TMS Heating Systems. Barcha huquqlar himoyalangan.
          </p>

          <p className="mt-4 md:mt-0">
            Made with ❤️ in Uzbekistan
          </p>

        </div>

      </div>

<a
  href="#home"
  className="fixed bottom-8 right-8 w-14 h-14 rounded-full bg-yellow-500 text-black flex items-center justify-center shadow-[0_0_40px_rgba(234,179,8,0.4)] hover:scale-110 transition z-50"
>
  <ArrowUp size={24} />
</a>

</div> 
    </footer>
  );
}