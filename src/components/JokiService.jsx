import React from 'react';

const JokiService = () => {
  const features = [
    {
      icon: "fas fa-shield-check",
      color: "green",
      title: "Aman & Terpercaya",
      description: "Akun kamu dijamin aman dengan sistem keamanan berlapis"
    },
    {
      icon: "fas fa-bolt",
      color: "blue",
      title: "Proses Cepat",
      description: "Pengerjaan sesuai timeline yang disepakati"
    },
    {
      icon: "fas fa-users",
      color: "purple",
      title: "Player Profesional",
      description: "Dilakukan oleh player berpengalaman dengan win rate tinggi"
    }
  ];

  return (
    <section id="joki" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">Layanan Joki Profesional</h2>
          <p className="text-xl text-gray-600">Naik rank dengan bantuan player profesional</p>
        </div>
        
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <img 
              src="https://storage.googleapis.com/workspace-0f70711f-8b4e-4d94-86f1-2a93ccde5887/image/d00829ca-808c-49ab-a535-1d44206a52fa.png" 
              alt="Ilustrasi layanan joki gaming profesional dengan tampilan rank dan medal" 
              className="rounded-2xl w-full"
            />
          </div>
          <div>
            <h3 className="text-2xl font-semibold mb-6">Kenapa Pilih Joki NextPlay?</h3>
            
            <div className="space-y-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className={`w-12 h-12 bg-${feature.color}-100 rounded-full flex items-center justify-center flex-shrink-0`}>
                    <i className={`${feature.icon} text-${feature.color}-600`}></i>
                  </div>
                  <div>
                    <h4 className="font-semibold text-lg mb-2">{feature.title}</h4>
                    <p className="text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
            
            <button className="btn-primary px-8 py-4 rounded-full text-lg font-semibold mt-8">
              Pesan Joki Sekarang
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default JokiService;