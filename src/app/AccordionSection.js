"use client";

import React from "react";
import AccordionItem from "./AccordionItem";
import {
  User,
  GraduationCap,
  Briefcase,
  Code2,
  Brain,
} from "lucide-react";

const AccordionSection = () => {
  return (
    <section className="bg-gradient-to-b from-stone-50 to-white py-20 px-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <header className="text-center mb-14">
          <h2 className="text-4xl font-bold text-gray-900">
            Tentang Saya
          </h2>

          <div className="w-24 h-1 bg-blue-600 rounded-full mx-auto mt-4"></div>

          <p className="mt-6 text-gray-600 leading-8 max-w-2xl mx-auto">
            Halo, saya Andreas Novky Ramadani.
Lulusan S1 Teknik Informatika yang memiliki minat pada pengembangan website modern menggunakan React.js, Next.js, dan Tailwind CSS. Saya senang mempelajari teknologi baru serta membangun aplikasi web yang responsif, menarik, dan mudah digunakan.
          </p>
        </header>

        {/* Accordion */}
        <div className="space-y-5">

          {/* About */}
          <AccordionItem
            title={
              <div className="flex items-center gap-3">
                <User size={20} />
                <span>About Me</span>
              </div>
            }
            defaultExpanded={true}
            content={
              <p className="leading-8 text-gray-600">
                Saya merupakan lulusan S1 Teknik Informatika Universitas Putra Indonesia YPTK Padang dengan ketertarikan yang besar pada bidang pengembangan web. Selama masa perkuliahan, saya mempelajari berbagai teknologi seperti HTML, CSS, JavaScript, React.js, Next.js, Tailwind CSS, dan SQL melalui perkuliahan maupun proyek pribadi.
Saya adalah pribadi yang disiplin, mudah beradaptasi, memiliki rasa ingin tahu yang tinggi, dan senang mempelajari teknologi baru. Saya menikmati proses mengembangkan aplikasi web yang tidak hanya berfungsi dengan baik, tetapi juga memiliki tampilan yang responsif dan memberikan pengalaman pengguna yang nyaman.
Sebagai seorang fresh graduate, saya siap untuk terus belajar, berkembang, dan memberikan kontribusi terbaik dalam lingkungan kerja yang profesional.
              </p>
            }
          />

          {/* Pendidikan */}
          <AccordionItem
            title={
              <div className="flex items-center gap-3">
                <GraduationCap size={20} />
                <span>Pendidikan</span>
              </div>
            }
            content={
              <div className="space-y-6">

                <div className="border-l-4 border-blue-500 pl-4">
                  <h3 className="font-semibold text-lg">
                    Universitas Putra Indonesia YPTK Padang
                  </h3>

                  <p className="text-sm text-gray-500">
                    S1 Teknik Informatika • 2020 - 2024
                  </p>

                  <p className="mt-2 text-gray-600">
                    Lulus dengan IPK <b>3.59</b>. Selama masa perkuliahan
                    mempelajari pengembangan aplikasi web, basis data,
                    pemrograman, analisis sistem, dan rekayasa perangkat
                    lunak.
                  </p>
                </div>

                <div className="border-l-4 border-green-500 pl-4">
                  <h3 className="font-semibold text-lg">
                    SMAN 1 Lubuk Basung
                  </h3>

                  <p className="text-sm text-gray-500">
                    Jurusan MIPA • 2017 - 2020
                  </p>

                  <p className="mt-2 text-gray-600">
                    Mempelajari dasar matematika, logika, dan ilmu
                    pengetahuan alam yang membantu kemampuan analitis.
                  </p>
                </div>

              </div>
            }
          />

          {/* Pengalaman */}
          <AccordionItem
            title={
              <div className="flex items-center gap-3">
                <Briefcase size={20} />
                <span>Pengalaman Kerja</span>
              </div>
            }
            content={
              <div className="space-y-6">

                {/* Ganti sesuai pengalaman */}
                <div className="border-l-4 border-orange-500 pl-4">
                  <h3 className="font-semibold text-lg">
                    RTC Staff
                  </h3>

                  <p className="text-sm text-gray-500">
                    Elnusa Petrofin • Mei 2025 - Saat ini
                  </p>

                  <ul className="list-disc pl-5 mt-3 text-gray-600 space-y-1">
                    <li>Memantau pergerakan armada secara real-time melalui aplikasi monitoring/GPS.</li>
                    <li>Memastikan kendaraan berangkat dari depot sesuai jadwal operasional.</li>
                    <li>Mengawasi perjalanan armada dari depot hingga lokasi tujuan dan kembali ke depot.</li>
                    <li>Memastikan armada mengikuti rute yang telah ditentukan.</li>
                    <li>Berkoordinasi dengan pengemudi terkait kondisi perjalanan dan kendala di lapangan.</li>
                    <li>Menangani dan mengeskalasi kendala operasional.</li>
                    <li>Mencatat dan memperbarui status perjalanan armada pada sistem monitoring.</li>
                    <li>Menyusun laporan harian aktivitas armada.</li>
                    <li>Berkoordinasi dengan tim operasional untuk kelancaran distribusi.</li>
                    <li>Memastikan operasional armada berjalan aman, tepat waktu, dan sesuai prosedur.</li>
                  </ul>
                </div>

                {/* Tambahkan jika ada */}
                {/* 
                <div className="border-l-4 border-indigo-500 pl-4">
                  <h3 className="font-semibold text-lg">
                    Freelance Web Developer
                  </h3>

                  <p className="text-sm text-gray-500">
                    2024 - Sekarang
                  </p>

                  <ul className="list-disc pl-5 mt-3 text-gray-600 space-y-1">
                    <li>Membuat website company profile.</li>
                    <li>Membuat landing page UMKM.</li>
                    <li>Maintenance website.</li>
                  </ul>
                </div>
                */}

              </div>
            }
          />

          {/* Hard Skill */}
          <AccordionItem
            title={
              <div className="flex items-center gap-3">
                <Code2 size={20} />
                <span>Hard Skills</span>
              </div>
            }
            content={
              <div className="space-y-6">

                <div>
                  <h3 className="font-semibold mb-3">
                    Frontend Development
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "HTML",
                      "CSS",
                      "JavaScript",
                      "React.js",
                      "Next.js",
                      "Tailwind CSS",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">
                    Database
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {["MySQL", "SQL"].map((skill) => (
                      <span
                        key={skill}
                        className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold mb-3">
                    Tools
                  </h3>

                  <div className="flex flex-wrap gap-2">
                    {[
                      "VS Code",
                      "Git",
                      "GitHub",
                      "Microsoft Office",
                    ].map((skill) => (
                      <span
                        key={skill}
                        className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            }
          />

          {/* Soft Skill */}
          <AccordionItem
            title={
              <div className="flex items-center gap-3">
                <Brain size={20} />
                <span>Soft Skills</span>
              </div>
            }
            content={
              <div className="grid md:grid-cols-2 gap-3">

                {[
                  "Pekerja keras",
                  "Cepat belajar",
                  "Komunikatif",
                  "Mampu bekerja dalam tim",
                  "Berpikir kritis",
                  "Mudah beradaptasi",
                  "Problem Solving",
                  "Manajemen Waktu",
                ].map((item) => (
                  <div
                    key={item}
                    className="bg-gray-100 rounded-lg p-3"
                  >
                    ✅ {item}
                  </div>
                ))}

              </div>
            }
          />
        </div>
      </div>
    </section>
  );
};

export default AccordionSection;