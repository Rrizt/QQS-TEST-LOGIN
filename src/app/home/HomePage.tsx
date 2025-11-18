'use client';

import { useState, useEffect, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import ProtectedRoute, { useSession } from '@/components/ProtectedRoute';

export default function HomePage() {
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [visibleSections, setVisibleSections] = useState(new Set());
  const audioRef = useRef<HTMLAudioElement>(null);
  const { session, logout } = useSession();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    const sections = document.querySelectorAll('.fade-up');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  const toggleMusic = () => {
    if (!audioRef.current) return;

    if (!isMusicPlaying) {
      audioRef.current.play().catch(() => {});
      setIsMusicPlaying(true);
    } else {
      if (audioRef.current.paused) {
        audioRef.current.play();
        setIsMusicPlaying(true);
      } else {
        audioRef.current.pause();
        setIsMusicPlaying(false);
      }
    }
  };

  const toggleTheme = () => {
    setIsDarkMode(!isDarkMode);
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/auth/logout', { method: 'POST' });
      logout();
    } catch (error) {
      console.error('Logout error:', error);
      // Fallback logout
      logout();
    }
  };

  const DownloadButton = ({ href, color, hoverColor, children }: { 
    href: string; 
    color: string; 
    hoverColor: string; 
    children: React.ReactNode 
  }) => (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-2 ${color} hover:${hoverColor} text-white font-bold py-2 px-4 rounded transition duration-300`}
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
      </svg>
      {children}
    </a>
  );

  return (
    <ProtectedRoute>
      <div className={`min-h-screen ${isDarkMode ? 'bg-gray-900 text-white' : 'bg-gray-100 text-gray-900'} font-sans transition duration-300`}>
        {/* Hidden Audio Element */}
        <audio ref={audioRef} loop src="https://files.catbox.moe/aoaagd.mp3" />

        {/* Music Button */}
        <button
          onClick={toggleMusic}
          className="fixed top-4 left-4 bg-cyan-600 p-2 rounded-full z-50 hover:bg-cyan-700 transition-colors"
        >
          {isMusicPlaying ? (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 9v6m4-6v6M5 5h14v14H5z" />
            </svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-6.518-3.77A1 1 0 007 8.26v7.48a1 1 0 001.234.97l6.518-1.856A1 1 0 0016 13.83v-3.66a1 1 0 00-1.248-.997z" />
            </svg>
          )}
        </button>

        {/* Theme Toggle */}
        <button
          onClick={toggleTheme}
          className="fixed top-4 right-4 bg-gray-700 p-2 rounded-full z-50 hover:bg-gray-600 transition-colors"
        >
          {isDarkMode ? (
            <img src="https://cdn-icons-png.flaticon.com/512/6714/6714978.png" alt="dark mode" className="w-5 h-5" />
          ) : (
            <img src="https://cdn-icons-png.flaticon.com/512/869/869869.png" alt="light mode" className="w-5 h-5" />
          )}
        </button>

        {/* User Info & Logout */}
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 flex items-center gap-2 bg-gray-800/90 backdrop-blur-sm px-4 py-2 rounded-full">
          <span className="text-cyan-300 text-sm">
            👋 {session?.user?.name || session?.user?.username}
          </span>
          <Button
            onClick={handleLogout}
            variant="outline"
            size="sm"
            className="bg-red-600 hover:bg-red-700 text-white border-red-500 h-8"
          >
            Logout
          </Button>
        </div>

        {/* Main Content */}
        <div className="max-w-4xl mx-auto py-12 px-4 space-y-10">
          {/* Header */}
          <header className={`text-center fade-up ${visibleSections.has('header') ? 'show' : ''}`} id="header">
            <h1 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">
              Download Source Code Silence
            </h1>
            <p className="mt-2 text-sm md:text-base text-gray-400">
              Source code open-source untuk bot multi-device yang mudah dikembangkan.
            </p>
          </header>

          {/* Video Demo */}
          <section className={`fade-up ${visibleSections.has('video') ? 'show' : ''}`} id="video">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-xl text-cyan-400">🎥 QQS SILENCE BY OMHC</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="aspect-video">
                  <iframe
                    className="rounded-lg shadow-lg w-full h-full"
                    src="https://www.youtube.com/embed/S2kymv60ndQ"
                    allowFullScreen
                    title="QQS Silence Demo"
                  />
                </div>
              </CardContent>
            </Card>
          </section>

          {/* Fitur Utama */}
          <section className={`fade-up ${visibleSections.has('features') ? 'show' : ''}`} id="features">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg text-cyan-400">🔧 Fitur Utama:</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc pl-5 text-gray-300">
                  <li>Autoresponder otomatis untuk pesan masuk</li>
                  <li>Multi-device support (WA Web & Mobile)</li>
                  <li>Anti-spam dan filter chat cerdas</li>
                  <li>Integrasi database lokal & cloud</li>
                  <li>Custom command mudah ditambahkan</li>
                  <li>Dokumentasi sederhana untuk pemula</li>
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* Dokumentasi Singkat */}
          <section className={`fade-up ${visibleSections.has('docs') ? 'show' : ''}`} id="docs">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg text-cyan-400">📘 Dokumentasi Singkat</CardTitle>
              </CardHeader>
              <CardContent>
                <pre className="bg-gray-900 p-4 rounded-md overflow-x-auto text-sm text-green-400">
{`
# Protext System Silence ⚙️:
•1 Not Sebar Funct 
•2 Not Jual Funct
•3 Not Share Funct To Patners
•4 Not Sebar Link Web Ini!!
•5 Not Screenshot Web!!

Ngeyel? 
List Dampak Yang Akan Terjadi 
•1 Ketahuan Kesebar Kick All Mem No Reff!!
•2 Anda Akan Terkena Sangsi Berupa, bertanggung Jawab Untuk Semua Member QQS
•3 Web Ini Di Lengkapi Security Detektor IP Device Anda, Kami Akan Sangat Mudah Bertidak Jika Anda Melakukan Pelangaran 
•4 Kami Bisa Melacak Location Anda Dan Juga Melakukan Tindakan Seperti Serangan Dari Dalam Atau Bisa Di Sebut Malware
  
# Sekian TerimaKasih
`}
                </pre>
              </CardContent>
            </Card>
          </section>

          {/* Changelog */}
          <section className={`fade-up ${visibleSections.has('changelog') ? 'show' : ''}`} id="changelog">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg text-cyan-400">🆕 Changelog</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-4 text-sm text-gray-300 list-disc pl-5">
                  <li><strong>v Beta</strong>: Rilis awal source code Silence</li>
                  <li><strong>v1.0.1</strong>: Tambah fitur custom command dan anti-spam dasar</li>
                  <li><strong>v1.1.0</strong>: Integrasi database lokal, fix bug WA connection</li>
                  <li><strong>v1.2.0</strong>: Support multi-device (WA Web + Mobile), UI lebih responsif</li>
                  <li><strong>v1.2.1</strong>: Perbaikan dokumentasi dan update lisensi</li>
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* Download Sections */}
          <div className="space-y-6">
            {/* QQS DELAY INVIS */}
            <section className={`fade-up ${visibleSections.has('download1') ? 'show' : ''}`} id="download1">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-xl text-cyan-400">🚀 QQS DELAY INVIS</CardTitle>
                  <CardDescription className="text-gray-400">
                    Versi beta dari Silence dengan fitur eksperimental. Cocok untuk testing & pengembangan lanjutan.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DownloadButton
                    href="https://download1530.mediafire.com/5xi1110gb7wgjk9-AINgIw36xkr4irXNB98IL9Xf9-AOnN4TAqqTFZUEynihLjSSUjM2r_DTzyLKzVP5eNPV9cNwQ5Mh50I3_SQZXnu6j1eYnw3JKbqR6au-w5iH59iWIUCHTdZaMd_aH4Gb48Zhny3TqwersO8R9bN_wF8sZOJ05g/1fs4l8chluc5olc/AsuMaa.zip"
                    color="bg-cyan-500"
                    hoverColor="bg-cyan-600"
                  >
                    Download Script vBeta
                  </DownloadButton>
                </CardContent>
              </Card>
            </section>

            {/* Base Silence */}
            <section className={`fade-up ${visibleSections.has('download2') ? 'show' : ''}`} id="download2">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-xl text-green-400">⚡ Base Silence</CardTitle>
                  <CardDescription className="text-gray-400">
                    Versi terbaru dari script Base dengan peningkatan performa & modularisasi lebih rapi. Di-host langsung dari GitHub resmi.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DownloadButton
                    href="https://api.github.com/repos/ditss-dev/asuma/zipball"
                    color="bg-green-500"
                    hoverColor="bg-green-600"
                  >
                    Download Base Gen2
                  </DownloadButton>
                </CardContent>
              </Card>
            </section>

            {/* QQS BLANK BETA */}
            <section className={`fade-up ${visibleSections.has('download3') ? 'show' : ''}`} id="download3">
              <Card className="bg-gray-800 border-gray-700">
                <CardHeader>
                  <CardTitle className="text-xl text-purple-400">🧩 QQS BLANK BETA</CardTitle>
                  <CardDescription className="text-gray-400">
                    Versi dasar dari Silence. Direkomendasikan untuk pengguna yang baru belajar dengan sistem yang ringan.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <DownloadButton
                    href="https://download2263.mediafire.com/x2vk9poj136gS_xxBdCY1aXL_jwqVfVM_tAIvxzpEe-XeqbZeE91-ff8wzESA0AHp0UwvpZ0leXUn1pAbvCA0-MnYhfuMm0JA43qxWEMi_WKEP-vFQlKbPMlIgIPFnK5UR1UkOTGNW1lYQVxeMqnBbKSfftuiGvYnfdSsPR9ZdYJjx0/8h4y1tjqbn6da10/asumaBotPlerr%F0%9F%97%BF.zip"
                    color="bg-purple-500"
                    hoverColor="bg-purple-600"
                  >
                    Download Functions
                  </DownloadButton>
                </CardContent>
              </Card>
            </section>
          </div>

          {/* Info Update */}
          <section className={`fade-up ${visibleSections.has('update') ? 'show' : ''}`} id="update">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-xl text-cyan-400">📢 Info Update Terbaru</CardTitle>
                <CardDescription className="text-gray-400">
                  Dapatkan berita terbaru, pembaruan kode, dan info penting seputar Silence langsung dari comunitas resmi kami.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href="https://t.me/QQSSILENCE"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                >
                  📲 Kunjungi comunitas
                </a>
              </CardContent>
            </Card>
          </section>

          {/* Review Bot */}
          <section className={`fade-up ${visibleSections.has('bot') ? 'show' : ''}`} id="bot">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-xl text-green-400">🧪 Coba & Review Bot</CardTitle>
                <CardDescription className="text-gray-400">
                  Langsung uji dan rasakan fitur-fitur Silence. Klik tombol di bawah untuk mencoba menu utamanya!
                </CardDescription>
              </CardHeader>
              <CardContent>
                <a
                  href="https://t.me/Jpmbot_bot"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-4 rounded transition duration-300"
                >
                  🤖 Buka Bot di Telegram
                </a>
              </CardContent>
            </Card>
          </section>

          {/* Rules Penggunaan */}
          <section className={`fade-up ${visibleSections.has('rules') ? 'show' : ''}`} id="rules">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg text-red-400">⚠️ Rules Menggunakan Website</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc pl-5 text-gray-300">
                  <li>Jangan menyebarluaskan source code tanpa izin resmi dari developer.</li>
                  <li>Tidak boleh digunakan untuk perjual belikan, atau aktivitas ilegal lainnya.</li>
                  <li>Kami tidak bertanggung jawab atas penggunaan kode yang melanggar ketentuan WhatsApp.</li>
                  <li>Anda diperbolehkan memodifikasi source code untuk keperluan pribadi maupun komersial.</li>
                  <li>Pastikan Anda membaca dan mematuhi lisensi MIT yang terlampir.</li>
                  <li className="text-red-400 font-medium">
                    JANGAN menggunakan Base abal-abal karena berisiko tinggi terhadap keamanan! 
                    Banyak Base Gratisan mengandung backdoor yang bisa merusak sistem bot Anda dan menyebabkan Attack System kode. 
                    Gunakan selalu layanan hosting atau jasa buat base yang terpercaya.
                  </li>
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* Thanks To */}
          <section className={`fade-up ${visibleSections.has('thanks') ? 'show' : ''}`} id="thanks">
            <Card className="bg-gray-800 border-gray-700">
              <CardHeader>
                <CardTitle className="text-lg text-cyan-400">🙌 Thanks To (Tqto)</CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm list-disc pl-5 text-gray-300">
                  <li><strong>Omhc</strong> – Developer utama</li>
                  <li><strong>Jessica</strong> – Support infrastruktur dan ide</li>
                  <li><strong>WhatsApp Community</strong> – Inspirasi fitur dan feedback</li>
                  <li><strong>You</strong> – Yang setia mendukung dan menggunakan my kode!</li>
                </ul>
              </CardContent>
            </Card>
          </section>

          {/* Footer */}
          <footer className={`text-center text-xs text-gray-500 fade-up ${visibleSections.has('footer') ? 'show' : ''}`} id="footer">
            <p>powered by <strong>Omhc</strong> © 2025</p>
          </footer>
        </div>

        {/* Custom Styles */}
        <style jsx>{`
          .fade-up {
            opacity: 0;
            transform: translateY(20px);
            transition: all 0.6s ease;
          }

          .fade-up.show {
            opacity: 1;
            transform: translateY(0);
          }
        `}</style>
      </div>
    </ProtectedRoute>
  );
}