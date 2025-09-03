import React from 'react';

const Header = () => {
   return (
        <header className="gradient-bg text-white sticky top-0 z-50 shadow-lg">
          <nav className="flex items-center gap-3 px-4 py-2 bg-blue">
            <i className="fas fa-gamepad text-blue-600 text-xl"></i>
            <div className="flex-1">
              <input
                className="w-full rounded-md bg-[#A9D1FF] text-[#004080] placeholder-[#004080] py-2 px-3 text-sm focus:outline-none"
                placeholder="Cari Game atau Voucher"
                type="search"
              />
            </div>
           
          </nav>
          <nav className="flex items-center gap-6 px-4 py-2 bg-blue border-b border-[#7FBFFF] text-sm font-semibold text-[#004080]">
           
            <a className="flex items-center gap-1 hover:text-[#0059b3] transition-colors" href="#home"> 
              <i className="fas fa-house"></i> Beranda
            </a>
            <a className="flex items-center gap-1 hover:text-[#0059b3] transition-colors" href="#games">
              <i className="fas fa-gamepad"></i> Game
            </a>
            <a className="flex items-center gap-1 hover:text-[#0059b3] transition-colors" href="#topup">
              <i className="fas fa-wallet"></i> Top Up
            </a>
            <a className="flex items-center gap-1 hover:text-[#0059b3] transition-colors" href="#joki">
              <i className="fas fa-trophy"></i> Joki
            </a>
            <a className="flex items-center gap-1 hover:text-[#0059b3] transition-colors" href="#about">
              <i className="fas fa-user-circle"></i> Tentang
            </a>
            <a className="ml-auto hover:text-[#0059b3] transition-colors" href="#">
              Masuk
            </a>
            <a className="flex items-center gap-1 hover:text-[#0059b3] transition-colors" href="#">
              Daftar
            </a>
          </nav>
        </header>
      );
};

export default Header;