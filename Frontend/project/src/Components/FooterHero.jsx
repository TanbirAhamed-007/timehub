import React from "react";

const FooterHero = () => {
  return (
    <footer className="bg-gradient-to-r from-[#090700] via-[#171000] to-[#090700] border-t border-yellow-400/30 shadow-[0_-10px_40px_rgba(234,179,8,0.08)]">

      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">

        <div className="text-sm text-gray-400">
          © 2026{" "}
          <span className="text-yellow-400 font-semibold drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]">
            TIME VERSE
          </span>{" "}
          . All rights reserved.
        </div>

        <div className="flex items-center gap-6 text-sm">

          <a
            href="#"
            className="text-gray-400 hover:text-yellow-400 hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.4)] transition"
          >
            Privacy policy
          </a>

          <a
            href="#"
            className="text-gray-400 hover:text-yellow-400 hover:drop-shadow-[0_0_8px_rgba(234,179,8,0.4)] transition"
          >
            Changelog
          </a>

        </div>

      </div>

    </footer>
  );
};

export default FooterHero;