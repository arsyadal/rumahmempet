# Project Name: RumahMampet Modern Landing Page
# Client: PT Rumah Mampet Indonesia
# Dev Brand: VVUAT (Minimalist, Elegant, Monochrome)

## 1. Project Overview
Membangun ulang landing page untuk jasa plumbing & cleaning service profesional. Fokus utama adalah "Trust" (Kepercayaan) dan "Urgency" (Konversi Cepat). Desain harus terlihat premium namun tetap fungsional untuk pengguna yang sedang mengalami masalah pipa bocor/mampet.

## 2. Tech Stack (Recommended)
- **Framework:** Next.js 14/15 (App Router)
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Animations:** Framer Motion (Subtle)
- **Deployment:** Vercel / Netlify

## 3. Core Features & Requirements

### A. Design Aesthetic (The "VVUAT" Touch)
- **Color Palette:** Pure White (#FFFFFF), Deep Black (#111111), Dark Gray (#333333).
- **Typography:** Sans-serif modern (Inter atau Geist) dengan font-weight yang kontras untuk hierarki informasi.
- **Layout:** Minimalist grid, ample whitespace, high-quality monochrome photography/icons.

### B. Conversion Engine
- **Floating WhatsApp Button:** Selalu ada di pojok kanan bawah dengan teks "Darurat? Chat Sekarang".
- **Sticky Call-to-Action (Mobile):** Tombol "Telepon Sekarang" yang menempel di bawah layar pada versi mobile.
- **Dynamic Hero Section:** Headline yang lugas ("Beres Tuntas, Tanpa Bongkar") dan sub-headline yang menjelaskan area cakupan (Karawang, Cikampek, dsb).

### C. Services & Trust Signals
- **Service Cards:** Grid minimalis untuk kategori: Saluran Pipa, Cleaning AC, Kuras Toren, dsb.
- **Trust Badges:** Area khusus menampilkan legalitas (NIB, BPJS, Sertifikat) dalam bentuk icon minimalis.
- **Google Reviews Widget:** Mockup bagian ulasan yang menampilkan rating 4.5+ dengan gaya elegan.
- **Before/After Gallery:** Slider sederhana untuk menunjukkan hasil kerja teknisi.

## 4. Page Structure (One-Page Navigation)
1. **Hero:** Problem-solution statement + Primary CTA.
2. **Key Benefits:** 3 kolom (Respon Cepat, Harga Jujur, Bergaransi).
3. **Services:** Daftar layanan lengkap dengan icon Lucide.
4. **Social Proof:** Testimoni klien + Badge Legalitas.
5. **Coverage Area:** List wilayah (Karawang & sekitarnya).
6. **FAQ:** Pertanyaan umum seputar harga dan jadwal.
7. **Footer:** Kontak detail, alamat kantor (Bengle, Karawang), dan watermark "Powered by VVUAT".

## 5. Mobile-First Optimization
- Loading speed harus di bawah 2 detik (LCP < 2.5s).
- Klik nomor telepon langsung membuka dial pad.
- Klik alamat langsung membuka Google Maps.

## 6. Execution Instructions for Code Agent
- Gunakan Tailwind untuk sistem grid dan spacing yang konsisten.
- Implementasikan Framer Motion untuk efek "Fade In" saat user scroll ke bawah.
- Pastikan semua aset gambar menggunakan format WebP untuk performa maksimal.
- Buat komponen `ContactForm` yang mengirim data ke WhatsApp secara otomatis.