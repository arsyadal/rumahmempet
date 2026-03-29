"use client";

import { motion } from "framer-motion";
import { 
  Phone, 
  MessageCircle, 
  Wrench, 
  Wind, 
  Droplets, 
  MapPin, 
  CheckCircle,
  Star,
  ShieldCheck,
  Clock,
  ArrowUpRight,
  ArrowRight,
  ChevronRight
} from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";

export default function Home() {
  const fadeInUp: any = {
    hidden: { opacity: 0, y: 40, filter: "blur(10px)" },
    visible: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.8, ease: "easeOut" } }
  };

  const staggerContainer: any = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const [activeGallery, setActiveGallery] = useState(0);
  const gallery = [
    { 
      title: "Saluran Pipa Mampet",
      before: "Wastafel Tersumbat & Meluap kotor", 
      after: "Sistem Aliran Air Lancar & Bersih Total", 
      img: "/plumbing_service.png" 
    },
    { 
      title: "Maintenance AC",
      before: "AC Kotor, Berdebu & Tidak Dingin", 
      after: "Sirkulasi Udara Optimal, Sejuk & Higienis", 
      img: "/ac_service.png" 
    },
    { 
      title: "Kuras Toren Air",
      before: "Toren Berlumut Tebal & Air Keruh", 
      after: "Air Sejernih Kristal, Toren Bebas Kuman", 
      img: "/toren_service.png" 
    }
  ];

  return (
    <div className="min-h-screen flex flex-col w-full bg-slate-50 text-slate-900 pb-24 md:pb-0 font-sans selection:bg-blue-600 selection:text-white overflow-x-hidden">
      
      {/* HEADER / NAV */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur-xl z-50 border-b border-slate-200 transition-all shadow-sm">
        <div className="max-w-[1400px] mx-auto px-6 h-24 flex items-center justify-between">
          <div className="text-2xl font-bold flex items-center gap-3 group cursor-pointer">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center rounded-xl shadow-lg shadow-blue-500/20 group-hover:scale-110 group-hover:rotate-6 transition-all">
               <Droplets className="w-5 h-5 text-white" />
            </div>
            <span className="text-slate-900 tracking-tight">Rumah<span className="text-blue-600 font-extrabold">Mampet</span></span>
          </div>
          <nav className="hidden lg:flex gap-10 text-sm font-bold text-slate-500">
            <Link href="#layanan" className="hover:text-blue-600 transition-colors">Layanan</Link>
            <Link href="#keunggulan" className="hover:text-blue-600 transition-colors">Keunggulan</Link>
            <Link href="#galeri" className="hover:text-blue-600 transition-colors">Portofolio</Link>
            <Link href="#testimoni" className="hover:text-blue-600 transition-colors">Ulasan</Link>
          </nav>
          <a href="https://wa.me/6281234567890" target="_blank" rel="noopener noreferrer" className="bg-slate-900 text-white px-8 py-3.5 rounded-full text-sm font-bold hover:bg-blue-600 hover:shadow-lg hover:shadow-blue-500/30 transition-all flex items-center gap-2 hover:-translate-y-1">
             <span className="hidden sm:inline">Hubungi Kami</span> <Phone className="w-4 h-4 ml-1" />
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="relative pt-40 pb-32 md:pt-52 md:pb-40 px-6 w-full flex flex-col items-center justify-center min-h-[95vh] text-center overflow-hidden">
        {/* Background Gradients & Textures */}
        <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-blue-100/50 rounded-full blur-[120px] pointer-events-none -z-10 translate-x-1/3 -translate-y-1/3"></div>
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-cyan-100/50 rounded-full blur-[120px] pointer-events-none -z-10 -translate-x-1/3 translate-y-1/3"></div>
        
        {/* Texture image but blend it subtly */}
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-multiply">
          <Image src="/hero_texture.png" alt="texture" fill className="object-cover" priority unoptimized/>
        </div>
        
        <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="max-w-[1100px] mx-auto z-10 relative">
          <motion.div variants={fadeInUp} className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full border border-blue-200 bg-blue-50/80 backdrop-blur-md text-xs font-bold uppercase tracking-widest mb-8 text-blue-700 shadow-sm">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-500"></span>
            </span>
            Tim Teknisi Siaga Meluncur 24/7
          </motion.div>
          
          <motion.h1 variants={fadeInUp} className="text-[3.5rem] md:text-[6.5rem] lg:text-[7.5rem] font-extrabold tracking-tighter mb-8 leading-[1.05] text-slate-900 drop-shadow-sm">
            Tuntas Cepat.<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Tanpa Bongkar.</span>
          </motion.h1>
          
          <motion.p variants={fadeInUp} className="text-lg md:text-2xl text-slate-600 mb-14 max-w-3xl mx-auto tracking-tight font-medium leading-relaxed">
            Solusi premium dan profesional untuk segala permasalahan saluran pipa mampet, maintenance AC paripurna, dan sterilisasi toren air di Karawang & sekitarnya.
          </motion.p>
          
          <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row items-center justify-center gap-5">
            <a href="https://wa.me/6281234567890" className="w-full sm:w-auto bg-gradient-to-r from-blue-600 to-cyan-600 text-white px-10 py-5 rounded-full font-bold hover:shadow-xl hover:shadow-blue-500/20 transition-all flex items-center justify-center gap-3 text-lg hover:-translate-y-1 hover:brightness-110">
              <MessageCircle className="w-6 h-6" /> Konsultasi WhatsApp
            </a>
            <a href="tel:+6281234567890" className="w-full sm:w-auto bg-white border-2 border-slate-200 text-slate-800 px-10 py-5 rounded-full font-bold hover:border-blue-300 hover:bg-blue-50 transition-all flex items-center justify-center gap-3 text-lg hover:-translate-y-1">
              <Phone className="w-5 h-5 text-blue-600" /> 0812-3456-7890
            </a>
          </motion.div>

          <motion.div variants={fadeInUp} className="mt-20 pt-10 flex flex-wrap justify-center gap-8 md:gap-16 opacity-80 border-t border-slate-200">
             <div className="flex items-center gap-3 text-slate-700 bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-slate-100 shadow-sm"><ShieldCheck className="w-5 h-5 text-blue-600"/> <span className="text-sm font-bold tracking-widest uppercase">Bergaransi 100%</span></div>
             <div className="flex items-center gap-3 text-slate-700 bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-slate-100 shadow-sm"><Clock className="w-5 h-5 text-blue-600"/> <span className="text-sm font-bold tracking-widest uppercase">Respon Kilat</span></div>
             <div className="flex items-center gap-3 text-slate-700 bg-white/50 backdrop-blur-sm px-6 py-2 rounded-full border border-slate-100 shadow-sm"><MapPin className="w-5 h-5 text-blue-600"/> <span className="text-sm font-bold tracking-widest uppercase">Area Karawang</span></div>
          </motion.div>
        </motion.div>
      </section>

      {/* BENTO GRID: BENEFITS */}
      <section id="keunggulan" className="py-32 px-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="mb-20">
            <h2 className="text-4xl md:text-6xl font-extrabold tracking-tighter mb-4 text-slate-900 border-l-8 border-blue-600 pl-6">
              Standar <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Tertinggi.</span>
            </h2>
            <p className="text-xl text-slate-500 font-medium pl-8 max-w-2xl mt-6">Bukan sekadar janji, kami membuktikan kualitas pelayanan tiada tanding sejak panggilan pertama.</p>
          </div>
          
          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-4 gap-6 grid-rows-[auto]"
          >
            {/* Bento Item 1 - Large */}
            <motion.div variants={fadeInUp} className="md:col-span-2 md:row-span-2 bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] p-12 rounded-[2.5rem] border border-slate-100 flex flex-col justify-between group overflow-hidden relative">
              <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-gradient-to-br from-blue-100/50 to-transparent rounded-full blur-[60px] -z-10 group-hover:scale-110 transition-transform duration-700"></div>
              <div className="w-20 h-20 bg-blue-50 rounded-3xl flex items-center justify-center mb-24 border border-blue-100 shadow-sm group-hover:-translate-y-2 transition-transform duration-500">
                <Wrench className="w-10 h-10 text-blue-600" />
              </div>
              <div>
                <h3 className="text-4xl font-extrabold tracking-tight mb-4 text-slate-900">Peralatan Modern</h3>
                <p className="text-xl text-slate-600 font-medium leading-relaxed">Kami berinvestasi pada teknologi dan instrumen canggih terkini sehingga dapat menyelesaikan sumbatan atau instalasi krusial tanpa perlu merusak lantai atau dinding properti Anda sama sekali.</p>
              </div>
            </motion.div>
            
            {/* Bento Item 2 */}
            <motion.div variants={fadeInUp} className="md:col-span-2 bg-gradient-to-br from-blue-600 to-cyan-600 text-white p-10 rounded-[2.5rem] shadow-xl shadow-blue-500/20 group relative overflow-hidden">
               <div className="absolute inset-0 bg-white/10 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 skew-x-12"></div>
               <div className="flex gap-6 items-start h-full flex-col justify-center">
                 <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center shrink-0 border border-white/30">
                    <CheckCircle className="w-8 h-8 text-white" />
                 </div>
                 <div>
                    <h3 className="text-3xl font-bold tracking-tight mb-3">Transparansi Harga Total</h3>
                    <p className="text-blue-50 text-lg leading-relaxed font-medium">Perhitungan tarif yang sangat jujur dan wajar. Detail rincian disepakati sebelum pengerjaan. Bebas jebakan biaya tersembunyi.</p>
                 </div>
               </div>
            </motion.div>

            {/* Bento Item 3 */}
            <motion.div variants={fadeInUp} className="md:col-span-2 bg-white shadow-[0_20px_60px_-15px_rgba(0,0,0,0.05)] text-slate-900 p-10 rounded-[2.5rem] border border-slate-100 group hover:border-blue-200 transition-colors">
               <div className="flex gap-6 items-start h-full flex-col justify-center">
                 <div className="w-16 h-16 bg-cyan-50 rounded-2xl flex items-center justify-center shrink-0 border border-cyan-100 group-hover:bg-cyan-100 transition-colors">
                    <Clock className="w-8 h-8 text-cyan-600" />
                 </div>
                 <div>
                    <h3 className="text-3xl font-bold tracking-tight mb-3">Tepat Waktu & Kilat</h3>
                    <p className="text-slate-600 text-lg leading-relaxed font-medium">Kami paham masalah kebocoran atau AC mati sangat mengganggu. Tim teknisi akan tiba serta menangani kendala dalam hitungan menit.</p>
                 </div>
               </div>
            </motion.div>

          </motion.div>
        </div>
      </section>

      {/* HIGH-END SERVICES WITH BRIGHT CARDS */}
      <section id="layanan" className="py-32 px-6 max-w-[1400px] mx-auto w-full">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-10">
          <div>
            <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-6 relative inline-block text-slate-900">
              Layanan Utama.
            </h2>
            <p className="text-2xl text-slate-500 max-w-2xl font-medium tracking-tight">Dedikasi paripurna pada setiap jengkal pekerjaan di hunian rumah tangga maupun fasilitas industri.</p>
          </div>
          <a href="#galeri" className="text-sm font-bold tracking-widest uppercase text-blue-600 hover:text-blue-800 transition-colors flex items-center gap-3 bg-blue-50 px-6 py-3 rounded-full hover:bg-blue-100">
             Lihat Portofolio <ArrowRight className="w-5 h-5" />
          </a>
        </div>
        
        <motion.div 
          initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Service Card 1 */}
          <motion.div variants={fadeInUp} className="group relative h-[650px] rounded-[3rem] overflow-hidden bg-white border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
            <div className="relative h-[280px] w-full overflow-hidden">
              <Image src="/plumbing_service.png" alt="Plumbing" fill className="object-cover group-hover:scale-105 transition-transform duration-700" unoptimized/>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              <div className="absolute top-6 left-6 w-14 h-14 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center text-blue-600">
                <Wrench className="w-8 h-8" />
              </div>
            </div>
            
            <div className="p-10 flex flex-col flex-1 justify-between bg-white z-10">
              <div>
                <h3 className="text-3xl font-extrabold tracking-tight mb-4 text-slate-900">Plumbing Service</h3>
                <p className="text-slate-600 font-medium leading-relaxed text-lg">
                  Spesialisasi pelancaran pipa buntu, wastafel tersumbat, saluran pembuangan air kotor, dan perbaikan pipa bocor tanpa metode pembongkaran dinding atau lantai.
                </p>
              </div>
              <a href="https://wa.me/6281234567890" className="inline-flex items-center text-sm font-bold uppercase tracking-widest gap-3 text-blue-600 group-hover:text-blue-700 transition-colors mt-8">
                Pesan Teknisi <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Service Card 2 */}
          <motion.div variants={fadeInUp} className="group relative h-[650px] rounded-[3rem] overflow-hidden bg-white border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
            <div className="relative h-[280px] w-full overflow-hidden">
              <Image src="/ac_service.png" alt="AC Maintenance" fill className="object-cover group-hover:scale-105 transition-transform duration-700" unoptimized/>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              <div className="absolute top-6 left-6 w-14 h-14 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center text-blue-600">
                <Wind className="w-8 h-8" />
              </div>
            </div>
            
            <div className="p-10 flex flex-col flex-1 justify-between bg-white z-10">
              <div>
                <h3 className="text-3xl font-extrabold tracking-tight mb-4 text-slate-900">AC Maintenance</h3>
                <p className="text-slate-600 font-medium leading-relaxed text-lg">
                  Layanan terpadu AC Split/Inverter. Meliputi cuci besar, isi ulang freon asli, bongkar pasang unit, dan penanganan AC tidak dingin dengan sirkulasi udara optimal.
                </p>
              </div>
              <a href="https://wa.me/6281234567890" className="inline-flex items-center text-sm font-bold uppercase tracking-widest gap-3 text-blue-600 group-hover:text-blue-700 transition-colors mt-8">
                Pesan Teknisi <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </motion.div>

          {/* Service Card 3 */}
          <motion.div variants={fadeInUp} className="group relative h-[650px] rounded-[3rem] overflow-hidden bg-white border border-slate-200 shadow-xl shadow-slate-200/50 flex flex-col hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500">
            <div className="relative h-[280px] w-full overflow-hidden">
              <Image src="/toren_service.png" alt="Kuras Toren" fill className="object-cover group-hover:scale-105 transition-transform duration-700" unoptimized/>
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 to-transparent"></div>
              <div className="absolute top-6 left-6 w-14 h-14 bg-white/90 backdrop-blur-md rounded-2xl shadow-lg flex items-center justify-center text-blue-600">
                <Droplets className="w-8 h-8" />
              </div>
            </div>
            
            <div className="p-10 flex flex-col flex-1 justify-between bg-white z-10">
              <div>
                <h3 className="text-3xl font-extrabold tracking-tight mb-4 text-slate-900">Kuras Toren Air</h3>
                <p className="text-slate-600 font-medium leading-relaxed text-lg">
                  Sterilisasi total toren penampungan. Sikat tuntas plak lumut membandel dan bakteri, memastikan air yang mengalir ke perabot rumah tetap jernih, higienis, dan tiada bau.
                </p>
              </div>
              <a href="https://wa.me/6281234567890" className="inline-flex items-center text-sm font-bold uppercase tracking-widest gap-3 text-blue-600 group-hover:text-blue-700 transition-colors mt-8">
                Pesan Teknisi <ArrowRight className="w-5 h-5 transform group-hover:translate-x-2 transition-transform" />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* GALLERY / BEFORE AFTER (VIBRANT & BRIGHT) */}
      <section id="galeri" className="py-32 px-6 bg-white border-y border-slate-100 shadow-[0_0_100px_rgba(0,0,0,0.02)] relative">
        <div className="max-w-[1400px] mx-auto z-10 relative">
          <div className="text-center mb-20 text-slate-900">
            <h2 className="text-5xl md:text-6xl font-extrabold tracking-tighter mb-6">Bukti Kualitas Asli.</h2>
            <p className="text-2xl text-slate-500 font-medium tracking-tight">Perbandingan nyata performa kerja luar biasa dari tim teknisi terbaik kami.</p>
          </div>
          
          <div className="bg-slate-50 p-8 md:p-12 rounded-[3.5rem] border border-slate-200 shadow-xl shadow-slate-200/50">
            {/* Gallery Tabs (Colorful buttons) */}
            <div className="flex flex-wrap justify-center gap-4 mb-14">
              {gallery.map((item, i) => (
                <button 
                  key={i} 
                  onClick={() => setActiveGallery(i)}
                  className={`px-8 py-4 rounded-full text-sm font-extrabold tracking-widest uppercase transition-all shadow-sm \${activeGallery === i ? 'bg-blue-600 text-white shadow-blue-500/20' : 'bg-white text-slate-500 hover:bg-slate-100 hover:text-slate-900'}`}
                >
                  {item.title}
                </button>
              ))}
            </div>

            {/* Content Display: Fixed minimum height */}
            <motion.div 
              key={activeGallery}
              initial={{ opacity: 0, scale: 0.98, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="flex flex-col md:flex-row gap-8 w-full min-h-[400px] md:min-h-[500px]"
            >
              {/* Before Card */}
              <div className="flex-1 w-full h-[350px] md:h-auto relative rounded-[2.5rem] overflow-hidden group border-2 border-slate-200 shadow-md">
                {/* No grayscale! Let the vibrant colors shine, maybe just a vignette overlay */}
                <Image src={gallery[activeGallery].img} alt="Before" fill className="object-cover transition-all duration-[2s] group-hover:scale-105" unoptimized/>
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 via-transparent to-black/30 flex flex-col items-center justify-end p-10 text-center">
                  <span className="px-6 py-2 rounded-full bg-red-500/90 text-white shadow-xl shadow-red-500/20 text-xs font-bold tracking-[0.2em] uppercase mb-4 backdrop-blur-md">Kondisi Awal</span>
                  <p className="text-white text-2xl md:text-3xl font-bold tracking-tighter">{gallery[activeGallery].before}</p>
                </div>
              </div>

              {/* Arrow */}
              <div className="flex items-center justify-center shrink-0 py-4 md:py-0">
                <div className="w-16 h-16 rounded-full bg-white border border-slate-200 flex items-center justify-center shadow-xl shadow-slate-200/50">
                  <ArrowRight className="text-blue-600 w-8 h-8 hidden md:block" />
                  <ArrowRight className="text-blue-600 w-8 h-8 rotate-90 md:hidden" />
                </div>
              </div>

              {/* After Card (Glowing Border) */}
              <div className="flex-1 w-full h-[400px] md:h-auto relative rounded-[2.5rem] overflow-hidden group border-4 border-white shadow-2xl ring-4 ring-blue-500/30">
                <Image src={gallery[activeGallery].img} alt="After" fill className="object-cover transition-transform duration-[2s] group-hover:scale-105" unoptimized/>
                <div className="absolute inset-0 flex flex-col items-center justify-end p-10 text-center bg-gradient-to-t from-blue-900/80 via-transparent to-black/30">
                  <span className="px-6 py-2 rounded-full bg-green-500/90 text-white shadow-xl shadow-green-500/20 text-xs font-bold tracking-[0.2em] uppercase mb-4 backdrop-blur-md animate-pulse">Hasil Bersih Tuntas</span>
                  <p className="text-white text-3xl font-bold tracking-tighter">{gallery[activeGallery].after}</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* REVIEWS -> LIGHT CLEAN STYLE */}
      <section id="testimoni" className="py-32 px-6 bg-slate-50">
        <div className="max-w-[1400px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-12">
            <div className="max-w-3xl">
              <h2 className="text-5xl md:text-7xl font-extrabold tracking-tighter mb-8 leading-[1.05] text-slate-900 border-l-8 border-cyan-500 pl-6">
                Testimoni <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Meyakinkan.</span>
              </h2>
              <p className="text-2xl text-slate-500 font-medium tracking-tight pl-8">Kami melayani dengan hati, dan ini adalah pendapat tulus pelanggan atas senyum kepuasan mereka.</p>
            </div>
            <div className="flex flex-col items-start md:items-end p-8 bg-white shadow-lg shadow-slate-200/50 rounded-[2rem] border border-slate-200">
              <div className="flex gap-2 mb-4 text-yellow-400">
                <Star className="w-8 h-8 fill-current drop-shadow-sm" />
                <Star className="w-8 h-8 fill-current drop-shadow-sm" />
                <Star className="w-8 h-8 fill-current drop-shadow-sm" />
                <Star className="w-8 h-8 fill-current drop-shadow-sm" />
                <Star className="w-8 h-8 fill-current drop-shadow-sm" />
              </div>
              <div className="text-sm text-slate-800 font-extrabold tracking-[0.2em] uppercase">Tingkat Kepuasan 4.9/5 </div>
            </div>
          </div>

          <motion.div 
            initial="hidden" whileInView="visible" viewport={{ once: true }}
            variants={staggerContainer}
            className="grid grid-cols-1 md:grid-cols-3 gap-8"
          >
            {[
              { name: "Budi Santoso", clientType: "Residensial", text: "Pelayanan sangat top! WC mampet langsung disedot dan ditiup bersih tanpa harus merusak lantai keramik kesayangan saya." },
              { name: "Siti Aminah", clientType: "Manajemen Kos", text: "AC puluhan kamar diatur ulang dan dicuci bersih. Tarif borongannya sangat masuk akal, tagihan listrik kami bahkan jauh lebih efisien sekarang!" },
              { name: "Deni Pratama", clientType: "Pemilik Kafe", text: "Saluran minyak dan lemak dapur bersih seketika. Teknisi ramah, memberi edukasi agar mampet tidak terulang. Rekomendasi wajib bagi bisnis F&B." }
            ].map((testi, i) => (
              <motion.div key={i} variants={fadeInUp} className="p-12 rounded-[2.5rem] bg-white border border-slate-200 shadow-xl shadow-slate-200/40 hover:border-blue-300 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-500 hover:-translate-y-2 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-50 to-transparent rounded-bl-full -z-0"></div>
                <div className="mb-10 text-blue-200 group-hover:text-blue-500 transition-colors relative z-10 w-16 h-16">
                  <MessageCircle className="w-full h-full" />
                </div>
                <p className="text-2xl text-slate-700 font-semibold leading-relaxed tracking-tight mb-14 relative z-10">
                  "{testi.text}"
                </p>
                <div className="flex justify-between items-center border-t border-slate-100 pt-8 relative z-10">
                  <div>
                    <div className="font-extrabold text-xl mb-2 text-slate-900">{testi.name}</div>
                    <div className="text-xs font-bold tracking-widest text-slate-400 uppercase">{testi.clientType}</div>
                  </div>
                  <CheckCircle className="w-8 h-8 text-blue-500" />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* FOOTER & COVERAGE (BRIGHT & STUNNING) */}
      <footer className="w-full relative py-32 mt-20 bg-white border-t border-slate-200 overflow-hidden text-slate-900">
        <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <div className="text-4xl font-extrabold tracking-tight flex items-center gap-4 mb-10 text-slate-900">
              <div className="w-14 h-14 bg-blue-600 flex items-center justify-center rounded-2xl shadow-xl shadow-blue-500/30">
                 <Droplets className="w-7 h-7 text-white" />
              </div>
              <span className="tracking-tighter">Rumah<span className="text-blue-600 font-black">Mampet</span></span>
            </div>
            <p className="text-xl text-slate-600 font-medium max-w-md mb-12 leading-relaxed">
              Tim sanitasi eksklusif terdepan di Karawang. Kinerja profesional, perbaikan efektif, kepuasan maksimal tanpa janji fiktif.
            </p>
            <div className="flex flex-wrap gap-4">
               {["Karawang Barat", "Telukjambe Timur", "Cikampek"].map((area, i) => (
                 <div key={i} className="px-5 py-2.5 rounded-full bg-slate-100 border border-slate-200 text-xs font-bold tracking-widest uppercase text-slate-600 shadow-sm flex items-center gap-2">
                   <MapPin className="w-3.5 h-3.5 text-blue-500" /> {area}
                 </div>
               ))}
            </div>
          </div>
          
          <div className="flex flex-col justify-start lg:justify-end lg:items-end">
            <h4 className="text-3xl font-extrabold tracking-tighter mb-8 bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600">Terbuka 24 Jam Penuh?</h4>
            <a href="https://wa.me/6281234567890" className="inline-flex items-center gap-4 bg-gradient-to-r from-slate-900 to-slate-800 text-white px-10 py-5 rounded-full text-lg font-bold hover:shadow-2xl hover:-translate-y-1 transition-all mb-6 group">
              <Phone className="w-5 h-5 group-hover:rotate-12 transition-transform"/> Segera Panggil 0812-3456-7890
            </a>
            <div className="flex items-center gap-4 text-slate-500 font-extrabold uppercase tracking-widest text-[11px] mt-6 bg-slate-50 px-6 py-3 rounded-full border border-slate-200">
               <ShieldCheck className="w-4 h-4 text-blue-600"/> Terverifikasi Profesional & Bergaransi
            </div>
          </div>
        </div>
        
        <div className="max-w-[1400px] mx-auto px-6 border-t border-slate-200 mt-20 pt-10 flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-xs font-extrabold tracking-widest text-slate-400 uppercase">&copy; {new Date().getFullYear()} PT Rumah Mampet Indonesia.</div>
          <div className="text-[10px] font-black tracking-[0.3em] text-white bg-blue-600 px-6 py-3 rounded-full uppercase shadow-lg shadow-blue-500/20">Design Concept by VVUAT</div>
        </div>
      </footer>

      {/* FLOATING WHATSAPP BUTTON */}
      <a 
        href="https://wa.me/6281234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-28 md:bottom-12 right-6 md:right-12 z-[100] bg-gradient-to-tr from-[#128C7E] to-[#25D366] text-white p-5 rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all flex items-center justify-center group border-[3px] border-white ring-4 ring-[#25D366]/30"
      >
        <MessageCircle className="w-8 h-8 drop-shadow-md" />
        <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-[200px] group-hover:ml-4 group-hover:pr-2 transition-all duration-500 ease-[cubic-bezier(0.19,1,0.22,1)] font-extrabold tracking-tight text-lg">
          Hubungi Kami
        </span>
      </a>

      {/* STICKY MOBILE CTA */}
      <div className="fixed bottom-0 left-0 w-full z-[90] bg-white/95 backdrop-blur-2xl border-t border-slate-200 p-4 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.05)] md:hidden pb-safe">
        <a href="tel:+6281234567890" className="w-full bg-blue-600 text-white flex items-center justify-center gap-3 py-4 rounded-2xl font-extrabold tracking-wide text-lg shadow-xl shadow-blue-600/30 active:scale-95 transition-transform">
          <Phone className="w-5 h-5" /> Telepon Sekarang Juga
        </a>
      </div>
    </div>
  );
}
