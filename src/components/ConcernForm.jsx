import React, { useState } from 'react';
import { ArrowUpRight, Mail, MessageCircle } from 'lucide-react';

const REPORT_TYPES = [
  'Keluhan',
  'Kendala belajar',
  'Masalah pertemanan',
  'Perundungan',
  'Kesehatan dan keamanan',
  'Saran atau ide',
  'Lainnya'
];

export const ConcernForm = ({ advisorEmail }) => {
  const [form, setForm] = useState({
    category: REPORT_TYPES[0],
    name: '',
    grade: '',
    message: ''
  });

  const handleSubmit = (event) => {
    event.preventDefault();
    const subject = encodeURIComponent(`[Aspirasi Rayon Ciawi 4] ${form.category}`);
    const body = encodeURIComponent(
      [
        `Jenis aspirasi: ${form.category}`,
        `Nama: ${form.name.trim() || 'Tidak dicantumkan'}`,
        `Tingkat: ${form.grade || 'Tidak dicantumkan'}`,
        '',
        form.message.trim()
      ].join('\n')
    );

    window.location.href = `mailto:${advisorEmail}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="aspirasi" className="scroll-mt-14 py-20 sm:py-28 px-6 sm:px-10">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
        <div className="lg:col-span-5 space-y-5">
          <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#135BEC]">
            Butuh bantuan?
          </p>
          <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#091B3A]">
            Sampaikan aspirasi
          </h2>
          <p className="text-sm sm:text-base text-[#4B6284] leading-relaxed">
            Ceritakan keluhan, kendala, atau ide untuk rayon. Pilih kategori dan tulis hal yang perlu
            diketahui pembimbing.
          </p>
          <a
            href={`mailto:${advisorEmail}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#135BEC] hover:text-[#0B3B99] transition-colors"
          >
            <Mail className="w-4 h-4" />
            <span>{advisorEmail}</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label htmlFor="aspirasi-category" className="text-xs font-medium text-[#4B6284] block mb-1">
                  Jenis aspirasi
                </label>
                <select
                  id="aspirasi-category"
                  value={form.category}
                  onChange={(event) => setForm({ ...form, category: event.target.value })}
                  className="w-full bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] py-2 text-sm text-[#091B3A] focus:outline-none"
                >
                  {REPORT_TYPES.map((type) => (
                    <option key={type} value={type}>{type}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="aspirasi-name" className="text-xs font-medium text-[#4B6284] block mb-1">
                  Nama (opsional)
                </label>
                <input
                  id="aspirasi-name"
                  type="text"
                  maxLength={80}
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  placeholder="Boleh dikosongkan"
                  className="w-full bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] py-2 text-sm text-[#091B3A] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="aspirasi-grade" className="text-xs font-medium text-[#4B6284] block mb-1">
                  Tingkat / kelas (opsional)
                </label>
                <input
                  id="aspirasi-grade"
                  type="text"
                  maxLength={40}
                  value={form.grade}
                  onChange={(event) => setForm({ ...form, grade: event.target.value })}
                  placeholder="Contoh: XI PPLG"
                  className="w-full bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] py-2 text-sm text-[#091B3A] focus:outline-none"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="aspirasi-message" className="text-xs font-medium text-[#4B6284] block mb-1">
                  Ceritakan keluhan atau kebutuhanmu
                </label>
                <textarea
                  id="aspirasi-message"
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  placeholder="Jelaskan masalahnya dan bantuan yang kamu harapkan..."
                  className="w-full resize-y bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] py-2 text-sm text-[#091B3A] placeholder-[#4B6284]/70 focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-full bg-[#091B3A] px-5 py-3 text-sm font-semibold text-white hover:bg-[#135BEC] transition-colors"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Lanjutkan lewat email</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <p className="text-xs text-[#4B6284] leading-relaxed">
              Pesan tidak disimpan atau dikirim otomatis oleh situs. Tombol akan membuka aplikasi email
              agar kamu bisa meninjau dan mengirimnya sendiri. Hindari mencantumkan data pribadi yang
              tidak diperlukan. Untuk keadaan darurat, segera temui pembimbing atau guru secara langsung.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
};
