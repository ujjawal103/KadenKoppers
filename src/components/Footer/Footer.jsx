import {
  ArrowUpRight,
  Mail,
  MapPin,
  Phone,
} from "lucide-react";

const Footer = () => {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-br from-[#FDF2F8] via-[#FCE7F3] to-[#FBCFE8] text-gray-800">

      {/* Glow */}

      <div className="absolute -top-32 left-1/2 h-96 w-96 -translate-x-1/2 rounded-full bg-pink-400/20 blur-[120px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">

        {/* CTA */}

        <div className="py-24 text-center border-b border-pink-200">

          <p className="font-script text-5xl text-pink-500">
            Let's Create
          </p>

          <h2 className="mt-3 font-clash text-4xl md:text-6xl font-bold leading-tight">
            Something Extraordinary
          </h2>

          <p className="mt-6 max-w-2xl mx-auto text-gray-600 leading-8">
            From luxury residences to large commercial developments,
            we're ready to transform your vision into reality.
          </p>

          <button className="group mt-10 rounded-full bg-pink-500 px-8 py-4 text-white transition hover:bg-pink-600">
            <span className="flex items-center gap-3">
              Contact Us
              <ArrowUpRight className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </span>
          </button>

        </div>

        {/* Footer Content */}

        <div className="grid gap-14 py-16 lg:grid-cols-2">

          {/* About */}

          <div>

            <img
              src="/logo.png"
              alt="Logo"
              className="h-14"
            />

            <h3 className="mt-6 font-clash text-3xl font-bold">
              KADEN KOPPERS
            </h3>

            <p className="mt-6 max-w-xl leading-8 text-gray-600">
              KADEN KOPPERS INDIA PVT. LTD. is a B&K Group Company with
              over 20 years of expertise in construction, interiors and
              premium architectural solutions, delivering excellence
              through innovation, craftsmanship and customer-focused
              execution.
            </p>

          </div>

          {/* Contact */}

          <div>

            <h3 className="font-clash text-3xl font-bold">
              Contact Us
            </h3>

            <div className="mt-8 space-y-8">

              <div className="flex items-start gap-4">

                <MapPin className="mt-1 text-pink-500" />

                <p className="leading-7 text-gray-600">
                  108, First Floor, DLF Galleria Mall,
                  Mayur Vihar Phase-1 Extension,
                  Near Metro Mayur Vihar Extension,
                  New Delhi – 110091
                </p>

              </div>

              <div className="flex items-center gap-4">

                <Phone className="text-pink-500" />

                <a
                  href="tel:+919311826565"
                  className="hover:text-pink-600"
                >
                  +91 93118 26565
                </a>

              </div>

              <div className="flex items-center gap-4">

                <Mail className="text-pink-500" />

                <a
                  href="mailto:info@kadenkoppers.com"
                  className="hover:text-pink-600"
                >
                  info@kadenkoppers.com
                </a>

              </div>

            </div>

          </div>

        </div>

      </div>

      {/* Watermark */}

      <div className="pointer-events-none absolute bottom-20 left-1/2 -translate-x-1/2 whitespace-nowrap font-clash text-[12vw] font-bold uppercase text-pink-200/40">
        KADEN KOPPERS
      </div>

      {/* Bottom Bar */}

      <div className="relative z-10 border-t border-pink-200">

        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 py-6 text-sm text-gray-600 md:flex-row">

          <p>
            © 2026 KADEN KOPPERS INDIA PVT. LTD. All Rights Reserved.
          </p>

          <p>
            Designed & Developed by{" "}
            <span className="font-semibold text-pink-600">
              Ujjawal Jaiswal
            </span>
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;