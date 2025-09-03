import React from 'react';

const Hero = () => {
  return (
    <section id="home" className="gradient-bg text-white py-20">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold mb-6">Top Up Game Lebih Mudah & Terjamin</h1>
            <p className="text-xl mb-8 text-blue-100">Platform top up game terpercaya dengan harga termurah dan proses instan. Nikmati pengalaman gaming tanpa khawatir!</p>
            <div className="flex space-x-4">
              <button className="btn-primary px-8 py-4 rounded-full text-lg font-semibold">
                Top Up Sekarang
              </button>
              <button className="bg-white text-blue-600 px-8 py-4 rounded-full font-semibold hover:bg-blue-50 transition-colors">
                Lihat Layanan
              </button>
            </div>
          </div>
          <div className="relative">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <img 
                src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/f7a6f106-7167-4e7f-b4b8-e173e5412b28.png" 
                alt="Ilustrasi gamers sedang bermain game online dengan latar biru modern" 
                className="rounded-xl w-full"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;