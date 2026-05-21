import React, { useState } from 'react';

const App = () => {
  // State untuk menangani input email di footer
  const [promoEmail, setPromoEmail] = useState('');

  const menuList = [
    { name: "Rujak Uleg", desc: "Cita rasa khas dengan bumbu petis tradisional.", img: "https://i.pinimg.com/736x/ad/18/2e/ad182e5f1355c3ea379b6851a30f0fbf.jpg" },
    { name: "Asinan Buah", desc: "Kesegaran buah dalam kuah pedas asam manis.", img: "https://i.pinimg.com/1200x/e0/d5/1c/e0d51c42903bfa1969c7b8162d8fd402.jpg" },
    { name: "Karedok", desc: "Sayuran mentah segar dengan siraman bumbu kacang.", img: "https://i.pinimg.com/736x/0f/62/99/0f62993a509a380e2c216d4b21740727.jpg" },
    { name: "Ketoprak", desc: "Tahu, tauge, dan ketupat dengan bumbu kacang gurih.", img: "https://i.pinimg.com/736x/71/20/24/7120249d7e007134f8769623651cca42.jpg" },
    { name: "Rujak Coel", desc: "Buah potong renyah dicocol bumbu gula merah kental.", img: "https://i.pinimg.com/736x/b7/fb/dc/b7fbdc687a17584290a05f71b895ae33.jpg" },
    { name: "Rujak Serut", desc: "Serutan buah segar yang menyatu dengan bumbu.", img: "https://i.pinimg.com/736x/05/14/63/051463116b1ed1f0c940a4f8b3c2f1df.jpg" },
  ];

  const handlePromoSubmit = (e) => {
    e.preventDefault();
    alert(`Selamat! Email ${promoEmail} telah terdaftar untuk promo eksklusif Kedai Pinky.`);
    setPromoEmail('');
  };

  return (
    <div className="min-h-screen bg-white font-sans text-cyan-900 select-none">
      
      {/* --- HEADER --- */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-pink-100">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-black tracking-tighter text-cyan-900">
            KEDAI<span className="text-pink-500">PINKY.</span>
          </h1>
          <nav className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-cyan-800">
            <a href="#home" className="hover:text-pink-500 transition">Beranda</a>
            <a href="#about" className="hover:text-pink-500 transition">Tentang</a>
            <a href="#menu" className="hover:text-pink-500 transition">Katalog</a>
            <a href="#contact" className="hover:text-pink-500 transition">Kontak</a>
          </nav>
          <button className="bg-pink-200 px-6 py-2 rounded-full font-bold text-sm hover:bg-cyan-900 hover:text-white transition duration-300">
            Order Now
          </button>
        </div>
      </header>

      {/* --- HERO SECTION --- */}
      <section id="home" className="relative h-[80vh] flex items-center overflow-hidden bg-cyan-900">
        <div className="absolute inset-0 opacity-40">
          <img 
            src="https://i.pinimg.com/1200x/e7/a8/c3/e7a8c3800438436190221c626af2637a.jpg" 
            className="w-full h-full object-cover" 
            alt="Hero Background"
          />
        </div>
        <div className="container mx-auto px-6 relative z-10 text-white text-center md:text-left">
          <h2 className="text-6xl md:text-8xl font-black leading-none mb-6">
          RASA LOKAL <br/>
          <span className="text-pink-200">GAYA MODERN</span>
          </h2>
          <p className="max-w-xl text-lg opacity-80 mb-10">
            Buah-buahan segar pilihan dipadukan bumbu rujak rahasia turun-temurun. Setiap porsi dibuat dengan cinta, disajikan dalam hitungan menit.
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center md:justify-start">
            <a href="#menu" className="bg-pink-200 text-cyan-900 px-10 py-4 rounded-full font-black uppercase text-sm tracking-widest hover:scale-105 transition transform shadow-xl">
              Lihat Menu Kami
            </a>
          </div>
        </div>
      </section>

      {/* --- SECTION TENTANG KAMI (TAMBAHAN SESUAI SCREENSHOT) --- */}
      <section id="about" className="flex flex-col lg:flex-row bg-cyan-900 text-white overflow-hidden">
        {/* Gambar Nanas Segar Sesuai Contoh */}
        <div className="lg:w-1/2 h-[400px] lg:h-auto">
          <img 
            src="https://i.pinimg.com/736x/05/40/dc/0540dcc48c7ca249d5d3127bf60383b5.jpg" 
            className="w-full h-full object-cover" 
            alt="Fresh Pineapple" 
          />
        </div>
        
        {/* Konten Teks Sesuai Contoh dengan warna Cyan & Pink */}
        <div className="lg:w-1/2 p-12 lg:p-24 flex flex-col justify-center bg-cyan-950">
          <span className="bg-pink-200/10 text-pink-200 text-[10px] font-black uppercase tracking-[0.3em] px-4 py-2 rounded-full w-fit mb-8">
            Tentang Kami
          </span>
          <h3 className="text-4xl md:text-6xl font-black mb-8 leading-tight">
            Dibuat dengan <span className="text-pink-200 italic font-serif">Cinta</span> sejak 2018
          </h3>
          <p className="text-white/60 mb-12 leading-relaxed text-lg">
            Kedai Pinky lahir dari semangat seorang ibu yang ingin menyajikan cita rasa rujak otentik yang sehat, segar, dan terjangkau untuk semua kalangan.
            <br/><br/>
            Bumbu rahasia kami diracik dari rempah-rempah pilihan dan telah menemani ribuan pelanggan setia.
          </p>
          
          {/* Fitur Poin-Poin */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-pink-200 font-black text-xl">01</span>
                <h5 className="font-bold text-sm uppercase tracking-wider">Buah Segar Harian</h5>
              </div>
              <p className="text-xs text-white/40 ml-8">Dipilih langsung dari pasar setiap pagi tanpa pengawet.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-pink-200 font-black text-xl">02</span>
                <h5 className="font-bold text-sm uppercase tracking-wider">Bumbu Rahasia</h5>
              </div>
              <p className="text-xs text-white/40 ml-8">Resep turun-temurun yang tidak ada duanya.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-pink-200 font-black text-xl">03</span>
                <h5 className="font-bold text-sm uppercase tracking-wider">Cepat & Higienis</h5>
              </div>
              <p className="text-xs text-white/40 ml-8">Proses bersih, pesanan siap dalam hitungan menit.</p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center gap-3">
                <span className="text-pink-200 font-black text-xl">04</span>
                <h5 className="font-bold text-sm uppercase tracking-wider">Antar ke Rumah</h5>
              </div>
              <p className="text-xs text-white/40 ml-8">Tersedia di MaximFood & siap antar setiap hari.</p>
            </div>
          </div>
        </div>
      </section>

      {/* --- MENU GRID --- */}
      <section id="menu" className="py-24 container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
          <div className="max-w-lg text-left">
            <h3 className="text-4xl font-black mb-4">PILIHAN <span className="text-pink-500">TERBAIK</span></h3>
            <p className="text-gray-500 font-medium">Variasi menu tradisional yang kami olah dengan bumbu rahasia Kedai Pinky untuk menjaga keaslian rasa.</p>
          </div>
          <div className="bg-pink-100 px-6 py-3 rounded-2xl text-cyan-900 font-bold">
            6 Menu Spesial
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {menuList.map((item, index) => (
            <div key={index} className="group bg-white rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-2xl transition duration-500 border border-gray-100">
              <div className="relative h-64 overflow-hidden">
                <img src={item.img} className="w-full h-full object-cover group-hover:scale-110 transition duration-700" alt={item.name} />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur px-4 py-1 rounded-full font-black text-xs">
                  FAVORIT
                </div>
              </div>
              <div className="p-8">
                <h4 className="text-2xl font-black mb-2">{item.name}</h4>
                <p className="text-gray-400 text-sm font-medium leading-relaxed mb-6">{item.desc}</p>
                <div className="w-12 h-1 bg-pink-200 group-hover:w-full transition-all duration-500"></div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* --- CONTACT FORM --- */}
      <section id="contact" className="py-24 bg-cyan-950 text-white overflow-hidden relative">
        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center gap-20">
          <div className="lg:w-1/2">
            <h3 className="text-5xl font-black mb-8 leading-tight">BUTUH KATERING <br/>UNTUK <span className="text-pink-200">EVENT?</span></h3>
            <p className="text-white/60 text-lg mb-12">Kami melayani pesanan besar untuk acara kampus, kantor, atau hajatan. Hubungi tim kami untuk konsultasi menu.</p>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-pink-200 flex items-center justify-center text-cyan-900 font-bold">📍</div>
                <p className="font-bold">Jl. Raya Saketi Malingping Kp. Cikeusik Masjid</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-pink-200 flex items-center justify-center text-cyan-900 font-bold">💬</div>
                <p className="font-bold">WhatsApp: +62 877-7235-0299</p>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-pink-200 flex items-center justify-center text-cyan-900 font-bold italic font-black text-[10px]">JAM</div>
                <p className="font-bold">Setiap Hari, 08.00 - 17.00 WIB</p>
              </div>
            </div>
          </div>

          <div className="lg:w-1/2 w-full">
            <form className="bg-white p-10 rounded-[3rem] shadow-2xl space-y-6 text-cyan-900" onSubmit={(e) => { e.preventDefault(); alert('Pesan Anda telah terkirim!'); }}>
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Nama Lengkap</label>
                  <input required type="text" className="w-full bg-gray-50 p-4 rounded-2xl border-none focus:ring-2 focus:ring-pink-200 outline-none font-bold" placeholder="Widya Tri..." />
                </div>
                <div>
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Alamat Email</label>
                  <input required type="email" className="w-full bg-gray-50 p-4 rounded-2xl border-none focus:ring-2 focus:ring-pink-200 outline-none font-bold" placeholder="widya@gmail.com" />
                </div>
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Judul Pesanan</label>
                <input required type="text" className="w-full bg-gray-50 p-4 rounded-2xl border-none focus:ring-2 focus:ring-pink-200 outline-none font-bold" placeholder="Misal: Pesan Rujak Serut 50 Porsi" />
              </div>
              <div>
                <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-2">Detail Pesan</label>
                <textarea required className="w-full bg-gray-50 p-4 rounded-2xl border-none focus:ring-2 focus:ring-pink-200 outline-none font-bold h-32 resize-none" placeholder="Tuliskan alamat pengantaran atau pertanyaan Anda..."></textarea>
              </div>
              <button type="submit" className="w-full bg-cyan-900 text-white py-5 rounded-2xl font-black uppercase tracking-widest hover:bg-pink-500 transition duration-300 shadow-xl">
                Kirim Sekarang
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* --- FOOTER --- */}
      <footer className="bg-cyan-950 text-white/80 py-16 px-6">
        <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-12 text-left">
          <div className="space-y-6">
            <h2 className="text-3xl font-black italic text-pink-200 tracking-tighter">KEDAI PINKY</h2>
            <p className="text-sm leading-relaxed max-w-xs text-white/60 font-medium">
              Rujak segar dengan bumbu rahasia turun-temurun. Berdiri sejak 2018, melayani ribuan pelanggan setia setiap harinya di Malingping Lebak Banten.
            </p>
            <div className="flex gap-4">
              {['Instagram', 'Facebook', 'TikTok'].map((social) => (
                <a key={social} href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-pink-200 hover:text-cyan-900 transition-all duration-300 text-xs font-bold uppercase tracking-tighter">
                  {social[0]}
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white mb-6">Navigasi</h4>
              <ul className="space-y-3 text-sm font-semibold">
                <li><a href="#home" className="hover:text-pink-200 transition">Beranda</a></li>
                <li><a href="#about" className="hover:text-pink-200 transition">Tentang</a></li>
                <li><a href="#menu" className="hover:text-pink-200 transition">Katalog</a></li>
                <li><a href="#contact" className="hover:text-pink-200 transition">Kontak</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white mb-6">Partner</h4>
              <ul className="space-y-3 text-sm font-semibold text-white/50">
                <li>MaximFood</li>
                <li>Pesan via WhatsApp</li>
                <li>Catering Event</li>
              </ul>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="text-xs font-black uppercase tracking-[0.2em] text-white">Dapatkan Info Promo</h4>
            <p className="text-sm text-white/60 font-medium">Daftarkan email kamu untuk mendapatkan diskon khusus setiap minggunya.</p>
            <form onSubmit={handlePromoSubmit} className="flex bg-white/10 p-1 rounded-2xl border border-white/20 focus-within:border-pink-200 transition-all overflow-hidden">
              <input 
                required
                type="email" 
                value={promoEmail}
                onChange={(e) => setPromoEmail(e.target.value)}
                placeholder="Email kamu..." 
                className="bg-transparent flex-grow p-4 outline-none text-sm font-bold text-white placeholder-white/40"
              />
              <button type="submit" className="bg-pink-200 text-cyan-900 px-6 py-2 rounded-xl font-black text-xs uppercase hover:bg-white transition-all duration-300">
                Daftar
              </button>
            </form>
          </div>
        </div>

        <div className="container mx-auto mt-20 pt-8 border-t border-white/5 text-center">
          <p className="text-[10px] font-bold text-white/30 uppercase tracking-[0.25em] leading-relaxed">
            &copy; 2026 WIDYA TRI MAULANI • TEKNOLOGI REKAYASA PERANGKAT LUNAK • POLBIS
          </p>
        </div>
      </footer>

    </div>
  );
};

export default App;