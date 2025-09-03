import React from 'react';

const GamesList = () => {
  const games = [
    {
      name: "Mobile Legends",
      image: "/images/mobile-legends.png", // ganti dengan path/gambar yang sesuai
      description: "Top up Diamond dengan harga spesial"
    },
    {
      name: "Free Fire",
      image: "/assest/ff.png",
      description: "Top up Diamond dan item exclusive"
    },
    {
      name: "PUBG Mobile",
      image: "/images/pubg-mobile.png",
      description: "UC top up dengan proses instan"
    },
    {
      name: "Genshin Impact",
      image: "/images/genshin-impact.png",
      description: "Genesis Crystal top up mudah"
    }
  ];

  return (
    <section id="games" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Game Populer</h2>
          <p className="text-xl text-gray-600">Pilih game favoritmu dan lakukan top up dengan mudah</p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {games.map((game, index) => (
            <div key={index} className="game-card p-6 card-hover">
              <div className="w-16 h-16 rounded-full flex items-center justify-center mb-4 mx-auto overflow-hidden">
                <img src={game.image} alt={game.name} className="object-contain w-full h-full" />
              </div>
              <h3 className="text-xl font-semibold text-center mb-2">{game.name}</h3>
              <p className="text-gray-600 text-center mb-4">{game.description}</p>
              <button className="btn-primary w-full py-3 rounded-lg font-semibold">
                Top Up Now
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default GamesList;