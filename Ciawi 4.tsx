import React, { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import {
  UserCheck,
  Users,
  Calendar,
  Plus,
  Search,
  ArrowUpRight,
  ArrowRight,
  ArrowUp,
  X,
  Clock,
  MapPin,
  Mail,
  Check,
  Copy,
  RotateCcw,
  ChevronDown,
  Waves
} from 'lucide-react';

// DATA PEMBIMBING SISWA TUNGGAL: ELVIA ROZA, S.PD.
const ADVISOR_DATA = {
  id: 'ADV-ELVIA',
  nama: 'Elvia Roza, S.Pd.',
  peran: 'Pembimbing Siswa Rayon Ciawi Empat',
  bidang: 'Pembinaan Karakter, Kedisiplinan & Pendampingan Akademik',
  kutipan:
    'Kedisiplinan yang tumbuh dari rasa saling peduli akan membuat setiap pagi di rayon terasa ringan, hangat, dan bermakna.',
  jadwal: 'Senin – Jumat · 07.00 – 07.45 WIB & 12.15 WIB · Ruang Bimbingan 204',
  kontak: 'elvia.roza@rayonciawi4.sch.id',
  biografi:
    'Pembimbing Siswa Rayon Ciawi Empat SMK Wikrama Bogor. Mendampingi 41 siswa lintas enam kompetensi keahlian (PPLG, PMN, MPLB, DKV, TJKT, dan KLN) dalam pembinaan karakter, ketertiban apel pagi, kesiapan PKL, serta komunikasi aktif bersama orang tua siswa.',
  prinsip: [
    'Mendengarkan dengan jernih sebelum menilai setiap kendala belajar siswa.',
    'Menjaga keteraturan ruang rayon sebagai cerminan ketenangan berpikir.',
    'Merawat budaya saling menghargai dan kolaborasi antara kelas X, XI, dan XII.'
  ],
  sesiKonsultasi: [
    { waktu: 'Setiap Jumat · 16.00 – 17.00 WIB', agenda: 'Kumpul Rayon, evaluasi kedisiplinan & target belajar pekanan' },
    { waktu: 'Selasa & Kamis · 12.15 – 13.00 WIB', agenda: 'Sesi bincang personal, konsultasi akademik & kesiapan PKL' },
    { waktu: 'Akhir Semester · Jadwal Khusus', agenda: 'Sapa warga, pendampingan semesteran & pembagian raport' }
  ]
};

// DATA RESMI 41 ANGGOTA RAYON CIAWI EMPAT (NIS, NAMA, ROMBEL, JURUSAN, TINGKAT)
const INITIAL_MEMBERS = [
  { nis: '12511180', nama: 'Muhammad Gerrard Habibie', rombel: 'PPLG XI-3', jurusan: 'PPLG', tingkat: 'XI' },
  { nis: '12511287', nama: 'Putri Salsa Pebrian', rombel: 'MPLB XI-1', jurusan: 'MPLB', tingkat: 'XI' },
  { nis: '12510950', nama: 'Febby Almira Renatha', rombel: 'MPLB XI-1', jurusan: 'MPLB', tingkat: 'XI' },
  { nis: '12510943', nama: 'Faiz Alin Nuha', rombel: 'PPLG XI-3', jurusan: 'PPLG', tingkat: 'XI' },
  { nis: '12511014', nama: 'Khairi Nizar Setiawan', rombel: 'MPLB XI-1', jurusan: 'MPLB', tingkat: 'XI' },
  { nis: '12612072', nama: 'Zivana Maulidya Putri', rombel: 'DKV X-3', jurusan: 'DKV', tingkat: 'X' },
  { nis: '12511248', nama: 'Naufal Abdilah', rombel: 'KLN XI-2', jurusan: 'KLN', tingkat: 'XI' },
  { nis: '12511212', nama: 'Muhammad Safa Naufal Fashih', rombel: 'DKV XI-2', jurusan: 'DKV', tingkat: 'XI' },
  { nis: '12410171', nama: 'Alisha Futri Nur Oktaviani', rombel: 'PPLG XII-4', jurusan: 'PPLG', tingkat: 'XII' },
  { nis: '12511424', nama: 'Zulfiah Ramadhono', rombel: 'KLN XI-2', jurusan: 'KLN', tingkat: 'XI' },
  { nis: '12611956', nama: 'RIdho Oktapia Rahman', rombel: 'PPLG X-3', jurusan: 'PPLG', tingkat: 'X' },
  { nis: '12410694', nama: 'Sayla Aryani', rombel: 'PMN XII-2', jurusan: 'PMN', tingkat: 'XII' },
  { nis: '12511128', nama: 'Muhamad Regga', rombel: 'TJKT XI-3', jurusan: 'TJKT', tingkat: 'XI' },
  { nis: '12612046', nama: 'Wahyuda Pratama', rombel: 'TJKT X-2', jurusan: 'TJKT', tingkat: 'X' },
  { nis: '12510795', nama: 'Adrian Herliansyah Ramadhan', rombel: 'PPLG XI-1', jurusan: 'PPLG', tingkat: 'XI' },
  { nis: '12511278', nama: 'Park Su Jin', rombel: 'PMN XI-1', jurusan: 'PMN', tingkat: 'XI' },
  { nis: '12612034', nama: 'Trian Emilio Izani', rombel: 'PPLG X-3', jurusan: 'PPLG', tingkat: 'X' },
  { nis: '12511230', nama: 'Nada Zalfa Hersya Zahirah', rombel: 'PMN XI-1', jurusan: 'PMN', tingkat: 'XI' },
  { nis: '12510926', nama: 'Dyandra Kinanti Hapsari', rombel: 'PMN XI-2', jurusan: 'PMN', tingkat: 'XI' },
  { nis: '12511023', nama: 'Khayla Alifia ramadhani', rombel: 'PMN XI-1', jurusan: 'PMN', tingkat: 'XI' },
  { nis: '12511129', nama: 'Muhamad Ridho Abdurohman', rombel: 'PMN XI-2', jurusan: 'PMN', tingkat: 'XI' },
  { nis: '12511327', nama: 'Rayfa Rakha Fadillah', rombel: 'TJKT XI-3', jurusan: 'TJKT', tingkat: 'XI' },
  { nis: '12410237', nama: 'Daffa Zhafran Khairy', rombel: 'TJKT XII-2', jurusan: 'TJKT', tingkat: 'XII' },
  { nis: '12511152', nama: 'Muhammad Ananda Vian Maulidan', rombel: 'TJKT XI-3', jurusan: 'TJKT', tingkat: 'XI' },
  { nis: '12410262', nama: 'Eko Satrio Nova Saputra', rombel: 'PPLG XII-5', jurusan: 'PPLG', tingkat: 'XII' },
  { nis: '12410336', nama: 'Irin Indriyani', rombel: 'MPLB XII-1', jurusan: 'MPLB', tingkat: 'XII' },
  { nis: '12410389', nama: 'M. Rafa Alfareza', rombel: 'PPLG XII-1', jurusan: 'PPLG', tingkat: 'XII' },
  { nis: '12410654', nama: 'Ratu Asha', rombel: 'KLN XII-1', jurusan: 'KLN', tingkat: 'XII' },
  { nis: '12612027', nama: 'Tanesya Maulida', rombel: 'PMN X-1', jurusan: 'PMN', tingkat: 'X' },
  { nis: '12510918', nama: 'Dimas Ryhan Santoso', rombel: 'DKV XI-2', jurusan: 'DKV', tingkat: 'XI' },
  { nis: '12611838', nama: 'M Rakha Dzakwan D', rombel: 'KLN X-1', jurusan: 'KLN', tingkat: 'X' },
  { nis: '12611837', nama: 'Muhammad Rafi Alfarixi', rombel: 'KLN X-2', jurusan: 'KLN', tingkat: 'X' },
  { nis: '12410168', nama: 'Alinta Tazma Falah', rombel: 'DKV XII-1', jurusan: 'DKV', tingkat: 'XII' },
  { nis: '12410351', nama: 'Karisa', rombel: 'MPLB XII-1', jurusan: 'MPLB', tingkat: 'XII' },
  { nis: '12611815', nama: 'Muhammad Fatihudin Qusnainy', rombel: 'TJKT X-4', jurusan: 'TJKT', tingkat: 'X' },
  { nis: '12410759', nama: 'Vinza Piyanti', rombel: 'MPLB XII-1', jurusan: 'MPLB', tingkat: 'XII' },
  { nis: '12410676', nama: 'Risky Ari Irawan', rombel: 'PPLG XII-4', jurusan: 'PPLG', tingkat: 'XII' },
  { nis: '12410150', nama: 'Ahtar Maulana Gurning', rombel: 'PPLG XII-4', jurusan: 'PPLG', tingkat: 'XII' },
  { nis: '12410677', nama: 'Risna', rombel: 'DKV XII-3', jurusan: 'DKV', tingkat: 'XII' },
  { nis: '12511311', nama: 'rafizalray', rombel: 'KLN XI-1', jurusan: 'KLN', tingkat: 'XI' },
  { nis: '12410581', nama: 'Nadzira Maulani Azzahra', rombel: 'DKV XII-1', jurusan: 'DKV', tingkat: 'XII' }
];

const JURUSAN_NAMES = {
  PPLG: 'Pengembangan Perangkat Lunak dan Gim',
  PMN: 'Pemasaran',
  MPLB: 'Manajemen Perkantoran dan Layanan Bisnis',
  DKV: 'Desain Komunikasi Visual',
  TJKT: 'Teknik Jaringan Komputer dan Telekomunikasi',
  KLN: 'Kuliner'
};

// DATA 5 AKTIVITAS RAYON (FLOWING MENU INTERAKTIF)
const ACTIVITIES_DATA = [
  {
    id: 'ACT-01',
    nomor: '01',
    judul: 'Kumpul Rayon',
    marquee: 'Kumpul Rayon · Setiap Hari Jumat Pukul 16.00 – 17.00 WIB · Evaluasi & Kebersamaan',
    tanggal: 'Setiap Hari Jumat · 16.00 – 17.00 WIB',
    lokasi: 'Ruang Bimbingan 204 · Gedung Utama Lt. 2',
    koordinator: 'Ibu Elvia Roza, S.Pd.',
    peserta: '41 Anggota Aktif Rayon Ciawi Empat',
    catatan:
      'Pertemuan rutin pekanan setiap hari Jumat pukul 16.00 hingga 17.00 WIB bersama Ibu Elvia Roza, S.Pd. untuk mengevaluasi kehadiran, menyampaikan pengumuman sekolah, membahas kendala belajar, serta mempererat kekompakan seluruh siswa kelas X, XI, dan XII.'
  },
  {
    id: 'ACT-02',
    nomor: '02',
    judul: 'Sapa Warga',
    marquee: 'Sapa Warga · Agenda Akhir Semester · Silaturahmi Lingkungan Wilayah Ciawi',
    tanggal: 'Akhir Semester',
    lokasi: 'Lingkungan Masyarakat Wilayah Ciawi',
    koordinator: 'Ibu Elvia Roza, S.Pd. & Pengurus Rayon',
    peserta: 'Seluruh Warga Rayon Ciawi Empat',
    catatan:
      'Kegiatan silaturahmi dan tegur sapa bersama warga sekitar wilayah Ciawi di penghujung semester sebagai bentuk kepedulian sosial, menjaga hubungan harmonis antara siswa dengan masyarakat sekitar, serta berbagi kebaikan bersama.'
  },
  {
    id: 'ACT-03',
    nomor: '03',
    judul: 'Bakti Lingkungan',
    marquee: 'Bakti Lingkungan · Kerja Bakti & Penghijauan Wilayah Ciawi · Peduli Kebersihan',
    tanggal: 'Program Rutin & Akhir Semester',
    lokasi: 'Koridor Ciawi & Area Ruang Rayon',
    koordinator: 'Ibu Elvia Roza, S.Pd. & Tim Kebersihan Rayon',
    peserta: '41 Anggota & Pembimbing Rayon',
    catatan:
      'Aksi nyata menjaga kelestarian dan kebersihan lingkungan melalui kerja bakti membersihkan ruang rayon, merawat tanaman penghijauan di selasar lantai dua, serta menata kebersihan area sekitar koridor Ciawi.'
  },
  {
    id: 'ACT-04',
    nomor: '04',
    judul: 'Semesteran',
    marquee: 'Semesteran · Akhir Semester · Kesiapan Ujian & Evaluasi Akademik Lintas Jurusan',
    tanggal: 'Akhir Semester',
    lokasi: 'Ruang Bimbingan 204 & Kelas Ujian',
    koordinator: 'Ibu Elvia Roza, S.Pd.',
    peserta: 'Siswa Tingkat X, XI & XII Rayon Ciawi Empat',
    catatan:
      'Pendampingan kesiapan penilaian akhir semester bersama Ibu Elvia Roza, S.Pd., mencakup pengecekan kelengkapan tugas seluruh mata pelajaran, pemantauan jadwal ujian, serta sesi belajar bersama lintas enam kompetensi keahlian.'
  },
  {
    id: 'ACT-05',
    nomor: '05',
    judul: 'Bagi Raport',
    marquee: 'Bagi Raport · Akhir Semester · Laporan Hasil Belajar & Komunikasi Orang Tua Siswa',
    tanggal: 'Akhir Semester',
    lokasi: 'Ruang Bimbingan 204 · Gedung Utama Lt. 2',
    koordinator: 'Ibu Elvia Roza, S.Pd.',
    peserta: 'Orang Tua / Wali Murid & Anggota Rayon',
    catatan:
      'Agenda penutup akhir semester berupa penyerahan laporan hasil belajar (raport) oleh Pembimbing Siswa Ibu Elvia Roza, S.Pd. kepada orang tua/wali murid sekaligus refleksi capaian akademik dan karakter siswa selama satu semester.'
  }
];

const JURUSAN_LIST = ['Semua', 'PPLG', 'PMN', 'MPLB', 'DKV', 'TJKT', 'KLN'];
const TINGKAT_LIST = ['Semua Tingkat', 'X', 'XI', 'XII'];
const STORAGE_KEY = 'rayon_ciawi_empat_v2_41';

// ============================================================================
// 1. KOMPONEN INTERAKTIF REACT BITS (BLURTEXT, COUNTUP, MAGNET)
// ============================================================================
const BlurText = ({ text, delayStep = 55, className = '' }) => {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) {
      setVisible(true);
      return;
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const words = useMemo(() => String(text).split(' '), [text]);

  return (
    <span ref={ref} className={`inline-flex flex-wrap gap-x-[0.28em] ${className}`}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          style={{
            opacity: visible ? 1 : 0,
            filter: visible ? 'blur(0px)' : 'blur(10px)',
            transform: visible ? 'translateY(0px)' : 'translateY(10px)',
            transition: `opacity 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${idx * delayStep}ms, filter 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${idx * delayStep}ms, transform 0.65s cubic-bezier(0.22, 1, 0.36, 1) ${idx * delayStep}ms`
          }}
          className="inline-block will-change-transform"
        >
          {word}
        </span>
      ))}
    </span>
  );
};

const CountUp = ({ target, duration = 900 }) => {
  const [value, setValue] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    let rafId;
    let startTime = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setValue(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      }
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, [target, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {value < 10 ? `0${value}` : value}
    </span>
  );
};

const Magnet = ({ children, strength = 0.22, className = '' }) => {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  const handleMouseMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  return (
    <div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0)`,
        transition: offset.x === 0 && offset.y === 0
          ? 'transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)'
          : 'transform 0.12s ease-out'
      }}
      className={`inline-block ${className}`}
    >
      {children}
    </div>
  );
};

// ============================================================================
// 2. DUA POTRET CUTOUT EDITORIAL ELVIA ROZA, S.PD. (TRANSISI HOVER DISTORTION)
// ============================================================================
const ElviaPhotoOneSVG = () => (
  <svg viewBox="0 0 440 500" className="w-full h-full overflow-visible" aria-hidden="true">
    {/* Bayangan lembut di dasar figur */}
    <ellipse cx="220" cy="472" rx="134" ry="15" fill="#0B3B99" fillOpacity="0.09" />
    {/* Bentuk organik Ice Blue di belakang */}
    <path
      d="M88 314 C 66 208, 142 112, 234 122 C 330 134, 368 232, 342 328 C 316 412, 126 418, 88 314 Z"
      fill="#E6F0FF"
      fillOpacity="0.92"
    />
    {/* Garis orbit halus */}
    <ellipse
      cx="222"
      cy="275"
      rx="148"
      ry="112"
      transform="rotate(-14 222 275)"
      stroke="#135BEC"
      strokeOpacity="0.16"
      strokeWidth="1.5"
      fill="none"
    />
    {/* Blazer Deep Navy / Royal Blue Formal */}
    <path
      d="M76 466 C 86 352, 136 306, 220 306 C 304 306, 354 352, 364 466 C 316 478, 124 478, 76 466 Z"
      fill="#0B3B99"
    />
    {/* Kemeja dalam putih bersih */}
    <path d="M168 308 C 194 348, 246 348, 272 308 L 256 472 L 184 472 Z" fill="#FFFFFF" />
    {/* Kerah blazer rapi */}
    <path d="M166 308 L 194 378 L 176 392 L 146 334 Z" fill="#091B3A" />
    <path d="M274 308 L 246 378 L 264 392 L 294 334 Z" fill="#091B3A" />
    {/* Leher */}
    <rect x="200" y="252" width="40" height="58" rx="18" fill="#E6C4AE" />
    {/* Kerudung drape Cobalt Blue */}
    <path
      d="M142 216 C 142 126, 298 126, 298 216 C 298 278, 272 318, 220 326 C 168 318, 142 278, 142 216 Z"
      fill="#135BEC"
    />
    {/* Lipatan kerudung */}
    <path d="M158 242 C 176 286, 204 308, 224 322" stroke="#0B3B99" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.55" />
    {/* Wajah */}
    <ellipse cx="220" cy="210" rx="46" ry="56" fill="#F1D3BF" />
    {/* Alis, mata ramah & senyum tenang */}
    <path d="M192 194 Q 202 189, 211 193" stroke="#091B3A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    <path d="M229 193 Q 238 189, 248 194" stroke="#091B3A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    <circle cx="202" cy="206" r="3.2" fill="#091B3A" />
    <circle cx="238" cy="206" r="3.2" fill="#091B3A" />
    <path d="M220 206 L 217 222 L 223 223" stroke="#C5987E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    <path d="M204 236 Q 220 247, 236 236" stroke="#9B6754" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    {/* Map / Agenda Pembimbing di tangan kanan */}
    <rect x="236" y="378" width="84" height="66" rx="10" transform="rotate(-7 236 378)" fill="#FFFFFF" stroke="#C7DFFF" strokeWidth="2" />
    <line x1="250" y1="398" x2="302" y2="392" stroke="#135BEC" strokeWidth="2.5" strokeLinecap="round" />
    <line x1="252" y1="412" x2="292" y2="407" stroke="#93C5FD" strokeWidth="2.5" strokeLinecap="round" />
  </svg>
);

const ElviaPhotoTwoSVG = () => (
  <svg viewBox="0 0 440 500" className="w-full h-full overflow-visible" aria-hidden="true">
    {/* Bayangan lembut */}
    <ellipse cx="220" cy="472" rx="138" ry="15" fill="#135BEC" fillOpacity="0.11" />
    {/* Bentuk organik dinamis Sky Blue saat hover (Foto ke-2) */}
    <path
      d="M78 298 C 62 184, 156 106, 252 124 C 348 142, 376 244, 336 336 C 296 420, 112 414, 78 298 Z"
      fill="#DBEAFE"
      fillOpacity="0.95"
    />
    <circle cx="328" cy="166" r="26" fill="#135BEC" fillOpacity="0.14" />
    <circle cx="104" cy="212" r="18" fill="#135BEC" fillOpacity="0.18" />

    {/* Outer Modern Cobalt Blue (Pose 2: lebih ekspresif & hangat menyapa) */}
    <path
      d="M74 466 C 86 348, 138 304, 222 304 C 306 304, 354 348, 366 466 C 316 478, 124 478, 74 466 Z"
      fill="#135BEC"
    />
    {/* Atasan dalam putih cerah */}
    <path d="M172 306 C 198 346, 246 346, 272 306 L 258 472 L 186 472 Z" fill="#FFFFFF" />
    {/* Leher */}
    <rect x="202" y="250" width="40" height="58" rx="18" fill="#E6C4AE" />
    {/* Kerudung drape Deep Navy elegan (kontras dengan Foto 1) */}
    <path
      d="M144 214 C 144 124, 300 124, 300 214 C 300 278, 274 318, 222 326 C 170 318, 144 278, 144 214 Z"
      fill="#091B3A"
    />
    {/* Aksen tepi kerudung biru cerah */}
    <path
      d="M164 236 C 180 284, 206 308, 228 322"
      stroke="#3B82F6"
      strokeWidth="3"
      strokeLinecap="round"
      fill="none"
    />
    {/* Wajah sedikit miring ramah */}
    <ellipse cx="222" cy="208" rx="46" ry="56" fill="#F1D3BF" />
    {/* Alis ekspresif & mata tersenyum */}
    <path d="M194 191 Q 204 185, 213 190" stroke="#091B3A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    <path d="M231 190 Q 240 185, 250 191" stroke="#091B3A" strokeWidth="2.4" strokeLinecap="round" fill="none" />
    <path d="M198 206 Q 204 201, 210 206" stroke="#091B3A" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    <path d="M234 206 Q 240 201, 246 206" stroke="#091B3A" strokeWidth="2.6" strokeLinecap="round" fill="none" />
    <path d="M222 205 L 219 221 L 225 222" stroke="#C5987E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    {/* Senyum cerah terbuka */}
    <path d="M204 233 Q 222 249, 240 233" stroke="#9B6754" strokeWidth="2.8" strokeLinecap="round" fill="none" />
    {/* Gestur tangan menyapa / membimbing */}
    <path
      d="M112 436 C 122 392, 148 370, 174 374 C 188 376, 194 390, 184 402 L 154 446 Z"
      fill="#F1D3BF"
    />
    <path
      d="M92 466 L 120 404 L 164 422 L 146 468 Z"
      fill="#0B3B99"
    />
  </svg>
);

// ============================================================================
// 3. LIQUID WAVE CANVAS (HTML5 CANVAS BIRU PUTIH MODERN INTERAKTIF)
// ============================================================================
const LiquidWaveCanvas = ({ intensity = 'halus' }) => {
  const canvasRef = useRef(null);
  const intensityRef = useRef(intensity);

  useEffect(() => {
    intensityRef.current = intensity;
  }, [intensity]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const pointer = {
      x: width * 0.7,
      y: height * 0.35,
      tx: width * 0.7,
      ty: height * 0.35,
      vy: 0
    };

    const ripples = [];

    const onMove = (e) => {
      const cx = e.touches ? e.touches[0].clientX : e.clientX;
      const cy = e.touches ? e.touches[0].clientY : e.clientY;
      const dx = cx - pointer.tx;
      const dy = cy - pointer.ty;
      pointer.vy = Math.max(-34, Math.min(34, dy));
      pointer.tx = cx;
      pointer.ty = cy;

      if (Math.hypot(dx, dy) > 30) {
        if (ripples.length > 5) ripples.shift();
        ripples.push({
          x: cx,
          y: cy,
          r: 14,
          alpha: intensityRef.current === 'kuat' ? 0.24 : 0.14
        });
      }
    };

    window.addEventListener('resize', resize);
    window.addEventListener('mousemove', onMove, { passive: true });
    window.addEventListener('touchmove', onMove, { passive: true });

    const layers = [
      { baseY: 0.2, amp: 38, freq: 0.0012, speed: 0.00036, phase: 0.4, fill: 'rgba(230, 240, 255, 0.55)' },
      { baseY: 0.4, amp: 48, freq: 0.0011, speed: 0.0003, phase: 1.9, fill: 'rgba(246, 250, 255, 0.75)' },
      { baseY: 0.62, amp: 44, freq: 0.0014, speed: 0.0004, phase: 3.3, fill: 'rgba(199, 223, 255, 0.26)' },
      { baseY: 0.82, amp: 36, freq: 0.00125, speed: 0.00032, phase: 5.1, fill: 'rgba(255, 255, 255, 0.82)' }
    ];

    let t = 0;

    const draw = () => {
      t += 16;
      const mult = intensityRef.current === 'kuat' ? 1.5 : 1;

      pointer.x += (pointer.tx - pointer.x) * 0.055;
      pointer.y += (pointer.ty - pointer.y) * 0.055;
      pointer.vy *= 0.92;

      const bg = ctx.createLinearGradient(0, 0, width, height);
      bg.addColorStop(0, '#FFFFFF');
      bg.addColorStop(0.55, '#F6FAFF');
      bg.addColorStop(1, '#EEF5FF');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, width, height);

      // Sapuan biru es lembut mengikuti kursor
      const wash = ctx.createRadialGradient(pointer.x, pointer.y, 10, pointer.x, pointer.y, 380 * mult);
      wash.addColorStop(0, 'rgba(199, 223, 255, 0.48)');
      wash.addColorStop(0.55, 'rgba(230, 240, 255, 0.2)');
      wash.addColorStop(1, 'rgba(255, 255, 255, 0)');
      ctx.fillStyle = wash;
      ctx.fillRect(0, 0, width, height);

      const mousePull = (pointer.y / Math.max(height, 1) - 0.5) * 30 * mult;

      layers.forEach((layer, idx) => {
        ctx.beginPath();
        const startY = height * layer.baseY;
        ctx.moveTo(0, height);
        ctx.lineTo(0, startY);

        const step = Math.max(24, Math.floor(width / 44));
        for (let x = 0; x <= width + step; x += step) {
          const w1 = Math.sin(x * layer.freq + t * layer.speed + layer.phase) * layer.amp * mult;
          const w2 = Math.cos(x * layer.freq * 0.62 - t * layer.speed * 0.7 + idx) * (layer.amp * 0.38);
          const near = Math.exp(-Math.pow((x - pointer.x) / 340, 2));
          const pull = near * (mousePull + pointer.vy * 0.8) * (idx % 2 === 0 ? 0.75 : -0.5);
          ctx.lineTo(x, startY + w1 + w2 + pull);
        }

        ctx.lineTo(width, height);
        ctx.closePath();
        ctx.fillStyle = layer.fill;
        ctx.fill();
      });

      for (let i = ripples.length - 1; i >= 0; i--) {
        const rp = ripples[i];
        rp.r += 3.2;
        rp.alpha *= 0.962;
        if (rp.alpha < 0.008) {
          ripples.splice(i, 1);
          continue;
        }
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(19, 91, 236, ${rp.alpha})`;
        ctx.lineWidth = 1.25;
        ctx.stroke();
      }

      animId = requestAnimationFrame(draw);
    };

    draw();
    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
      window.removeEventListener('touchmove', onMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-0"
    />
  );
};

// ============================================================================
// 4. FRAMELESS ADVISOR STAGE (2-PHOTO HOVER TRANSITION + LIQUID DISTORTION)
// ============================================================================
const FramelessAdvisorStage = ({
  advisor,
  rippleMode,
  onOpenProfile
}) => {
  const [isHovered, setIsHovered] = useState(false);

  const turbRef = useRef(null);
  const dispRef = useRef(null);
  const currentScaleRef = useRef(0);
  const targetScaleRef = useRef(0);
  const hoverRef = useRef(false);
  const modeRef = useRef(rippleMode);
  const pointerOffsetRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    hoverRef.current = isHovered;
  }, [isHovered]);

  useEffect(() => {
    modeRef.current = rippleMode;
  }, [rippleMode]);

  useEffect(() => {
    let rafId;
    let phase = 0;

    const tick = () => {
      phase += 0.032;
      const mult = modeRef.current === 'kuat' ? 1.85 : 1;
      const hoverSustained = hoverRef.current ? 16 * mult : 0;
      const desired = Math.max(targetScaleRef.current, hoverSustained);

      currentScaleRef.current += (desired - currentScaleRef.current) * 0.12;
      targetScaleRef.current *= 0.89;

      if (turbRef.current && dispRef.current) {
        const px = pointerOffsetRef.current.x * 0.004;
        const py = pointerOffsetRef.current.y * 0.004;
        const bfX = Math.max(0.005, 0.014 + Math.sin(phase) * 0.0035 + px);
        const bfY = Math.max(0.005, 0.022 + Math.cos(phase * 0.85) * 0.004 + py);
        turbRef.current.setAttribute('baseFrequency', `${bfX.toFixed(4)} ${bfY.toFixed(4)}`);
        dispRef.current.setAttribute('scale', currentScaleRef.current.toFixed(2));
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const triggerLiquidMorph = useCallback((power = 54) => {
    const mult = modeRef.current === 'kuat' ? 1.75 : 1;
    targetScaleRef.current = Math.min(95, power * mult);
  }, []);

  const handleMouseEnter = () => {
    setIsHovered(true);
    triggerLiquidMorph(58);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    pointerOffsetRef.current = { x: 0, y: 0 };
    triggerLiquidMorph(46);
  };

  const handleMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / Math.max(rect.width, 1) - 0.5) * 2;
    const ny = ((e.clientY - rect.top) / Math.max(rect.height, 1) - 0.5) * 2;
    pointerOffsetRef.current = { x: nx, y: ny };
    if (hoverRef.current) {
      const mult = modeRef.current === 'kuat' ? 1.65 : 1;
      targetScaleRef.current = Math.max(targetScaleRef.current, 24 * mult);
    }
  };

  const handleToggleTouch = () => {
    setIsHovered((prev) => !prev);
    triggerLiquidMorph(58);
  };

  return (
    <section id="pembimbing" className="scroll-mt-14 py-24 sm:py-32 px-6 sm:px-10 select-none">
      <div className="max-w-6xl mx-auto">
        {/* Filter SVG Liquid Distortion untuk Transisi 2 Foto */}
        <svg className="absolute w-0 h-0 pointer-events-none" aria-hidden="true">
          <defs>
            <filter id="elvia-liquid-transition" x="-20%" y="-20%" width="140%" height="140%">
              <feTurbulence
                ref={turbRef}
                type="fractalNoise"
                baseFrequency="0.014 0.022"
                numOctaves="2"
                seed="14"
                result="noise"
              />
              <feDisplacementMap
                ref={dispRef}
                in="SourceGraphic"
                in2="noise"
                scale="0"
                xChannelSelector="R"
                yChannelSelector="G"
              />
            </filter>
          </defs>
        </svg>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Kolom Kiri: Panggung Cutout Khusus Bu Elvia Roza, S.Pd. (Transisi 2 Foto Hover) */}
          <div className="lg:col-span-6 flex flex-col items-center">
            <div
              role="button"
              tabIndex={0}
              aria-label="Potret Ibu Elvia Roza, S.Pd. — arahkan kursor untuk melihat transisi foto kedua dengan distorsi cair"
              onMouseEnter={handleMouseEnter}
              onMouseLeave={handleMouseLeave}
              onMouseMove={handleMouseMove}
              onClick={handleToggleTouch}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleToggleTouch();
                }
              }}
              className="relative w-full max-w-[480px] h-[400px] sm:h-[470px] flex items-center justify-center cursor-pointer focus:outline-none group"
            >
              {/* Angka Latar Halus Penanda Foto 01 / 02 */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-2 right-2 font-bold tracking-[-0.05em] text-[110px] sm:text-[148px] leading-none text-[#135BEC]/[0.06] tabular-nums select-none transition-transform duration-500"
              >
                {isHovered ? '02' : '01'}
              </span>

              {/* Kontainer Berfilter Liquid Distortion dengan 2 Lapisan Foto */}
              <div
                style={{
                  filter: 'url(#elvia-liquid-transition)',
                  transform: `scale(${isHovered ? 1.03 : 1})`,
                  transition: 'transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)'
                }}
                className="relative w-[330px] sm:w-[410px] h-[385px] sm:h-[455px] will-change-transform"
              >
                {/* Foto 1: Pose Formal Pembimbing */}
                <div
                  style={{
                    opacity: isHovered ? 0 : 1,
                    transform: `scale(${isHovered ? 1.05 : 1})`,
                    transition: 'opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                  className="absolute inset-0 w-full h-full"
                >
                  <ElviaPhotoOneSVG />
                </div>

                {/* Foto 2: Pose Ramah Membimbing (Muncul saat Hover + Distorsi Cair) */}
                <div
                  style={{
                    opacity: isHovered ? 1 : 0,
                    transform: `scale(${isHovered ? 1 : 0.95})`,
                    transition: 'opacity 0.52s cubic-bezier(0.22, 1, 0.36, 1), transform 0.65s cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                  className="absolute inset-0 w-full h-full"
                >
                  <ElviaPhotoTwoSVG />
                </div>
              </div>
            </div>

            <div className="w-full max-w-[440px] pt-3 border-t border-[#DBE7F8] flex items-center justify-between text-xs text-[#4B6284]">
              <span>Arahkan kursor ke foto untuk melihat pose kedua</span>
              <span className="font-semibold text-[#135BEC] tabular-nums">
                {isHovered ? 'Foto 02 · Aktif' : 'Foto 01 · Formal'}
              </span>
            </div>
          </div>

          {/* Kolom Kanan: Narasi Editorial Khusus Pembimbing Siswa */}
          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-2">
              <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#135BEC]">
                {advisor.peran}
              </p>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-[-0.04em] leading-[0.98] text-[#091B3A]">
                <BlurText text={advisor.nama} delayStep={55} />
              </h2>
              <p className="text-sm sm:text-base font-medium text-[#135BEC] pt-1">
                {advisor.bidang}
              </p>
            </div>

            <blockquote className="text-lg sm:text-xl font-medium text-[#091B3A] leading-relaxed border-l-2 border-[#135BEC] pl-5">
              “{advisor.kutipan}”
            </blockquote>

            <p className="text-sm sm:text-base text-[#4B6284] leading-relaxed">
              {advisor.biografi}
            </p>

            <div className="pt-4 border-t border-[#DBE7F8] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="text-xs sm:text-sm text-[#4B6284] space-y-1">
                <p className="font-semibold text-[#091B3A]">Jadwal Kumpul Rayon</p>
                <p>Setiap Hari Jumat · Pukul 16.00 – 17.00 WIB</p>
              </div>

              <Magnet strength={0.2}>
                <button
                  type="button"
                  onClick={onOpenProfile}
                  className="inline-flex items-center gap-2 text-sm sm:text-base font-semibold text-[#135BEC] hover:text-[#0B3B99] border-b border-[#135BEC] pb-0.5 transition-colors"
                >
                  <span>Lihat Profil Lengkap</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </Magnet>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// ============================================================================
// 5. SOFT SPOTLIGHT ITEM (DIREKTORI ANGGOTA FRAMELESS)
// ============================================================================
const ORGANIC_SHAPES = [
  '62% 38% 46% 54% / 58% 45% 55% 42%',
  '48% 52% 62% 38% / 44% 58% 42% 56%',
  '56% 44% 39% 61% / 52% 48% 52% 48%',
  '44% 56% 54% 46% / 60% 42% 58% 40%'
];

const SoftSpotlightItem = ({ member, index, onSelect }) => {
  const ref = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);

  const initials = useMemo(() => {
    const parts = member.nama.trim().split(/\s+/);
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }, [member.nama]);

  const onMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div
      ref={ref}
      role="button"
      tabIndex={0}
      onClick={() => onSelect(member)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(member);
        }
      }}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="relative py-7 px-3 sm:px-4 border-b border-[#DBE7F8] cursor-pointer group focus:outline-none overflow-hidden transition-colors"
    >
      {/* Sapuan cahaya biru muda lembut mengikuti kursor */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: hovered ? 1 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(199, 223, 255, 0.55), rgba(230, 240, 255, 0.22) 55%, transparent 80%)`
        }}
      />

      <div className="relative z-10 flex items-start gap-4 sm:gap-5">
        {/* Nomor Urut Editorial & Avatar Organik */}
        <div className="flex items-center gap-3 shrink-0 pt-0.5">
          <span className="text-xs font-bold text-[#135BEC] tabular-nums w-5">
            {String(index + 1).padStart(2, '0')}
          </span>
          <div
            style={{ borderRadius: ORGANIC_SHAPES[index % ORGANIC_SHAPES.length] }}
            className="w-12 h-12 bg-[#E6F0FF] text-[#0B3B99] flex items-center justify-center font-bold text-sm tracking-[-0.02em] transition-transform duration-500 group-hover:scale-105"
          >
            {initials}
          </div>
        </div>

        <div className="flex-1 min-w-0">
          <div className="flex items-baseline justify-between gap-2">
            <span className="text-xs font-semibold text-[#135BEC] tabular-nums tracking-wide">
              NIS {member.nis}
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#135BEC] opacity-0 group-hover:opacity-100 -translate-x-1 group-hover:translate-x-0 transition-all shrink-0" />
          </div>

          <h3 className="text-base sm:text-lg font-bold tracking-[-0.02em] text-[#091B3A] group-hover:text-[#135BEC] transition-colors mt-0.5 leading-snug">
            {member.nama}
          </h3>

          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs sm:text-sm text-[#4B6284] mt-1">
            <span className="font-medium text-[#091B3A]">{member.rombel}</span>
            <span>&middot;</span>
            <span>{member.jurusan}</span>
            <span>&middot;</span>
            <span>Tingkat {member.tingkat}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// 6. FLOWING MENU AKTIVITAS (PITA TEKS KINETIK BIRU COBALT & PUTIH)
// ============================================================================
const FlowingMenu = ({ items }) => {
  const [openId, setOpenId] = useState(items[0]?.id || null);
  const [hoveredId, setHoveredId] = useState(null);

  return (
    <div className="border-t border-[#DBE7F8]">
      {items.map((item) => {
        const isOpen = openId === item.id;
        const isHovered = hoveredId === item.id;

        return (
          <div
            key={item.id}
            onMouseEnter={() => setHoveredId(item.id)}
            onMouseLeave={() => setHoveredId(null)}
            className="relative border-b border-[#DBE7F8] overflow-hidden"
          >
            {/* Pita teks kinetik biru cobalt (#135BEC) & putih saat hover */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-0 top-0 h-[82px] sm:h-[92px] bg-[#135BEC] text-white flex items-center overflow-hidden transition-all duration-300 ${
                isHovered && !isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
              }`}
            >
              <div className="flex whitespace-nowrap animate-[flowingMarquee_18s_linear_infinite] font-semibold tracking-[-0.02em] text-lg sm:text-2xl">
                <span className="mx-8">{item.marquee}</span>
                <span className="mx-8">{item.marquee}</span>
                <span className="mx-8">{item.marquee}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setOpenId(isOpen ? null : item.id)}
              aria-expanded={isOpen}
              className="relative z-10 w-full text-left py-6 sm:py-7 px-2 sm:px-4 flex flex-col md:flex-row md:items-center justify-between gap-3 focus:outline-none"
            >
              <div className="flex items-baseline gap-4 sm:gap-7">
                <span className="text-sm sm:text-base font-semibold text-[#135BEC] tabular-nums">
                  {item.nomor}
                </span>
                <h3 className="text-xl sm:text-3xl font-bold tracking-[-0.03em] text-[#091B3A]">
                  {item.judul}
                </h3>
              </div>

              <div className="flex items-center gap-6 pl-8 md:pl-0 text-xs sm:text-sm text-[#4B6284]">
                <span>{item.tanggal}</span>
                <ChevronDown
                  className={`w-4 h-4 text-[#135BEC] transition-transform duration-300 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </div>
            </button>

            {/* Laporan Ringkas Kegiatan Tanpa Kotak Berat */}
            {isOpen && (
              <div className="px-2 sm:px-4 pb-8 pt-2 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
                <div className="lg:col-span-4 space-y-2 text-xs sm:text-sm text-[#4B6284]">
                  <p className="flex items-center gap-2">
                    <MapPin className="w-3.5 h-3.5 text-[#135BEC] shrink-0" />
                    <span>{item.lokasi}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <UserCheck className="w-3.5 h-3.5 text-[#135BEC] shrink-0" />
                    <span>Koordinator: {item.koordinator}</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Users className="w-3.5 h-3.5 text-[#135BEC] shrink-0" />
                    <span>{item.peserta}</span>
                  </p>
                </div>

                <div className="lg:col-span-8">
                  <p className="text-sm sm:text-base text-[#091B3A] leading-relaxed">
                    {item.catatan}
                  </p>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

// ============================================================================
// 7. FLOATING DOCK (KACA BENING PUTIH + BAYANGAN BIRU SANGAT HALUS)
// ============================================================================
const FloatingDock = ({ items }) => {
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const getScale = (idx) => {
    if (hoveredIdx === null) return 1;
    const d = Math.abs(hoveredIdx - idx);
    if (d === 0) return 1.16;
    if (d === 1) return 1.06;
    return 1;
  };

  return (
    <nav
      aria-label="Navigasi Cepat"
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-40 px-4 py-2 rounded-full bg-white/85 backdrop-blur-xl border border-[#DBE7F8]/80 shadow-[0_14px_38px_-12px_rgba(19,91,236,0.18)] flex items-center gap-2 sm:gap-3"
    >
      {items.map((item, idx) => {
        const Icon = item.icon;
        const active = hoveredIdx === idx;
        return (
          <button
            key={item.id}
            type="button"
            onClick={item.onClick}
            onMouseEnter={() => setHoveredIdx(idx)}
            onMouseLeave={() => setHoveredIdx(null)}
            style={{
              transform: `scale(${getScale(idx)}) translateY(${active ? '-3px' : '0px'})`,
              transition: 'transform 0.24s cubic-bezier(0.22, 1, 0.36, 1)'
            }}
            className="px-3 py-2 rounded-full text-xs font-medium text-[#091B3A] hover:text-[#135BEC] flex items-center gap-1.5 transition-colors"
          >
            <Icon className="w-4 h-4 text-[#135BEC]" />
            <span className="hidden sm:inline">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};

// ============================================================================
// KOMPONEN UTAMA APLIKASI RAYON CIAWI EMPAT
// ============================================================================
export default function App() {
  const [rippleMode, setRippleMode] = useState('halus');
  const [isAdvisorDrawerOpen, setIsAdvisorDrawerOpen] = useState(false);

  const [members, setMembers] = useState(INITIAL_MEMBERS);
  const [selectedJurusan, setSelectedJurusan] = useState('Semua');
  const [selectedTingkat, setSelectedTingkat] = useState('Semua Tingkat');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMember, setSelectedMember] = useState(null);
  const [isAddFormOpen, setIsAddFormOpen] = useState(false);
  const [copiedNis, setCopiedNis] = useState(false);
  const [toast, setToast] = useState('');

  const [formState, setFormState] = useState({
    nis: '',
    nama: '',
    jurusan: 'PPLG',
    tingkat: 'XI',
    rombelNumber: '1'
  });

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) setMembers(parsed);
      }
    } catch {
      // Gunakan data awal jika penyimpanan tidak tersedia
    }
  }, []);

  useEffect(() => {
    setCopiedNis(false);
  }, [selectedMember]);

  useEffect(() => {
    const onEsc = (e) => {
      if (e.key === 'Escape') {
        setIsAdvisorDrawerOpen(false);
        setSelectedMember(null);
        setIsAddFormOpen(false);
      }
    };
    window.addEventListener('keydown', onEsc);
    return () => window.removeEventListener('keydown', onEsc);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 3400);
  };

  const scrollTo = (id) => {
    if (id === 'beranda') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const filteredMembers = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return members.filter((m) => {
      const okJur = selectedJurusan === 'Semua' || m.jurusan === selectedJurusan;
      const okTing = selectedTingkat === 'Semua Tingkat' || m.tingkat === selectedTingkat;
      const okQ =
        q === '' ||
        m.nama.toLowerCase().includes(q) ||
        m.nis.toLowerCase().includes(q) ||
        m.rombel.toLowerCase().includes(q) ||
        m.jurusan.toLowerCase().includes(q);
      return okJur && okTing && okQ;
    });
  }, [members, selectedJurusan, selectedTingkat, searchQuery]);

  const handleCopyNis = (nis) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(nis).catch(() => {});
    }
    setCopiedNis(true);
    showToast(`NIS ${nis} berhasil disalin.`);
    setTimeout(() => setCopiedNis(false), 2500);
  };

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const cleanNis = formState.nis.trim();
    const cleanNama = formState.nama.trim();
    if (!cleanNis || !cleanNama) return;

    if (members.some((m) => m.nis === cleanNis)) {
      showToast(`NIS ${cleanNis} sudah terdaftar di Rayon Ciawi Empat.`);
      return;
    }

    const rombelLabel = `${formState.jurusan} ${formState.tingkat}-${formState.rombelNumber.trim() || '1'}`;
    const entry = {
      nis: cleanNis,
      nama: cleanNama,
      rombel: rombelLabel,
      jurusan: formState.jurusan,
      tingkat: formState.tingkat
    };

    const next = [...members, entry];
    setMembers(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Abaikan jika penyimpanan terbatas
    }

    setFormState({
      nis: '',
      nama: '',
      jurusan: 'PPLG',
      tingkat: 'XI',
      rombelNumber: '1'
    });
    setIsAddFormOpen(false);
    showToast(`${cleanNama} (${rombelLabel}) berhasil ditambahkan ke Rayon Ciawi Empat.`);
  };

  const handleResetMembers = () => {
    setMembers(INITIAL_MEMBERS);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // Abaikan jika penyimpanan terbatas
    }
    showToast('Daftar anggota dikembalikan ke 41 data awal.');
  };

  const currentAdvisor = ADVISOR_DATA;
  const hasCustomMembers = members.length !== INITIAL_MEMBERS.length;

  const dockItems = [
    { id: 'beranda', label: 'Atas', icon: ArrowUp, onClick: () => scrollTo('beranda') },
    { id: 'pembimbing', label: 'Pembimbing', icon: UserCheck, onClick: () => scrollTo('pembimbing') },
    { id: 'anggota', label: `Anggota (${members.length})`, icon: Users, onClick: () => scrollTo('anggota') },
    { id: 'aktivitas', label: 'Aktivitas', icon: Calendar, onClick: () => scrollTo('aktivitas') }
  ];

  return (
    <div
      style={{ fontFamily: '"Helvetica Neue", Helvetica, Arial, sans-serif' }}
      className="min-h-screen bg-[#FFFFFF] text-[#091B3A] antialiased selection:bg-[#135BEC] selection:text-white relative"
    >
      <style>{`
        @keyframes flowingMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
      `}</style>

      {/* Latar Belakang Gelombang Cair Biru Putih */}
      <LiquidWaveCanvas intensity={rippleMode} />

      {/* 1. NAVIGASI ATAS MINIMALIS */}
      <header className="relative z-30 max-w-6xl mx-auto px-6 sm:px-10 pt-7 pb-4 flex flex-wrap items-center justify-between gap-4">
        <a
          href="#beranda"
          onClick={(e) => {
            e.preventDefault();
            scrollTo('beranda');
          }}
          className="inline-flex items-center gap-2.5 text-lg sm:text-xl font-bold tracking-[-0.04em] text-[#091B3A]"
        >
          <span className="w-5 h-5 rounded-full border-[3.5px] border-[#091B3A] inline-block" aria-hidden="true" />
          <span>Rayon Ciawi Empat.</span>
        </a>

        <div className="flex items-center gap-6 sm:gap-9 text-sm text-[#4B6284]">
          <nav className="hidden md:flex items-center gap-7 px-5 py-2 rounded-full bg-[#F6FAFF]/90 border border-[#DBE7F8]/80">
            <a href="#beranda" className="font-medium text-[#091B3A] hover:text-[#135BEC] transition-colors">Beranda</a>
            <a href="#pembimbing" className="hover:text-[#135BEC] transition-colors">Pembimbing</a>
            <a href="#anggota" className="hover:text-[#135BEC] transition-colors">Anggota</a>
            <a href="#aktivitas" className="hover:text-[#135BEC] transition-colors">Aktivitas</a>
          </nav>

          <button
            type="button"
            onClick={() => setRippleMode((prev) => (prev === 'halus' ? 'kuat' : 'halus'))}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#091B3A] hover:text-[#135BEC] border-b border-[#135BEC] pb-0.5 transition-colors"
          >
            <Waves className="w-3.5 h-3.5 text-[#135BEC]" />
            <span>Distorsi Cair: {rippleMode === 'halus' ? 'Halus' : 'Kuat'}</span>
          </button>
        </div>
      </header>

      <main className="relative z-10">
        {/* ================================================================ */}
        {/* 2. HERO TYPOGRAPHY RAKSASA MENUTUPI SATU LAYAR PENUH             */}
        <section
          id="beranda"
          className="min-h-[calc(100vh-84px)] flex flex-col justify-between pt-6 sm:pt-10 pb-14 sm:pb-20 px-6 sm:px-10"
        >
          <div className="max-w-7xl mx-auto w-full my-auto space-y-8 sm:space-y-10">
            <p className="text-xs sm:text-sm font-semibold tracking-wide uppercase text-[#135BEC]">
              SMK Wikrama Bogor &middot; Komunitas Rayon
            </p>

            {/* Judul Utama Raksasa Edge-to-Edge dengan Line-Spacing Ekstra Rapat */}
            <h1 className="font-bold tracking-[-0.056em] text-[#091B3A] leading-[0.86] select-none">
              <span className="block text-[15vw] sm:text-[14.2vw] lg:text-[13.4vw] xl:text-[176px]">
                <BlurText text="Rayon" delayStep={45} />
              </span>
              <span className="block text-[14.5vw] sm:text-[13.6vw] lg:text-[12.8vw] xl:text-[168px] text-[#135BEC]">
                <BlurText text="Ciawi Empat." delayStep={75} />
              </span>
            </h1>

            {/* Baris Bawah Hero: Deskripsi, Tombol Kapsul & Statistik */}
            <div className="pt-6 sm:pt-8 border-t border-[#DBE7F8] grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
              <div className="lg:col-span-7 space-y-6">
                <p className="text-base sm:text-xl text-[#4B6284] leading-[1.5] max-w-2xl font-normal">
                  Wadah pembinaan karakter, kedisiplinan, dan kolaborasi bagi {members.length} siswa lintas enam kompetensi keahlian bersama pembimbing{' '}
                  <span className="font-semibold text-[#091B3A]">Ibu Elvia Roza, S.Pd.</span>
                </p>

                <div className="flex flex-wrap items-center gap-6">
                  <Magnet strength={0.2}>
                    <button
                      type="button"
                      onClick={() => scrollTo('anggota')}
                      className="group inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-full bg-[#091B3A] hover:bg-[#135BEC] text-white text-sm sm:text-base font-semibold transition-colors duration-300 shadow-[0_14px_30px_-10px_rgba(9,27,58,0.28)]"
                    >
                      <span>Direktori {members.length} Anggota</span>
                      <span className="w-9 h-9 rounded-full bg-white text-[#091B3A] flex items-center justify-center transition-transform duration-300 group-hover:rotate-45">
                        <ArrowUpRight className="w-4 h-4" />
                      </span>
                    </button>
                  </Magnet>

                  <div className="flex items-center gap-3">
                    <div className="flex -space-x-2.5" aria-hidden="true">
                      {['MG', 'PS', 'FA', 'ZM'].map((ini, idx) => (
                        <span
                          key={ini}
                          className={`w-9 h-9 rounded-full border-2 border-white flex items-center justify-center text-[11px] font-bold ${
                            idx % 2 === 0
                              ? 'bg-[#E6F0FF] text-[#0B3B99]'
                              : 'bg-[#135BEC] text-white'
                          }`}
                        >
                          {ini}
                        </span>
                      ))}
                    </div>
                    <div className="text-xs leading-tight">
                      <span className="font-bold text-[#091B3A] block">{members.length} Siswa Aktif</span>
                      <span className="text-[#4B6284]">PPLG · PMN · MPLB · DKV · TJKT · KLN</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ringkasan Angka CountUp (Tanpa Kotak) */}
              <div className="lg:col-span-5 grid grid-cols-3 gap-6">
                <div>
                  <div className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#091B3A]">
                    <CountUp target={members.length} />
                  </div>
                  <p className="text-xs text-[#4B6284] mt-1">Anggota Aktif</p>
                </div>
                <div>
                  <div className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#091B3A]">
                    <CountUp target={6} />
                  </div>
                  <p className="text-xs text-[#4B6284] mt-1">Kompetensi</p>
                </div>
                <div>
                  <div className="text-3xl sm:text-5xl font-bold tracking-[-0.04em] text-[#091B3A]">
                    <CountUp target={5} />
                  </div>
                  <p className="text-xs text-[#4B6284] mt-1">Agenda Rayon</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* 2B. BAGIAN KHUSUS PEMBIMBING SISWA (BU ELVIA ROZA + 2 FOTO)      */}
        {/* ================================================================ */}
        <FramelessAdvisorStage
          advisor={ADVISOR_DATA}
          rippleMode={rippleMode}
          onOpenProfile={() => setIsAdvisorDrawerOpen(true)}
        />

        {/* 3. PERKENALAN ANGGOTA (DIREKTORI EDITORIAL TERBUKA 41 ANGGOTA)   */}
        <section id="anggota" className="scroll-mt-14 py-20 sm:py-28 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#135BEC]">
                  Direktori Resmi &middot; {filteredMembers.length} dari {members.length} Siswa
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#091B3A]">
                  <BlurText text="Anggota Rayon Ciawi Empat" />
                </h2>
              </div>

              <div className="flex items-center gap-6 text-sm">
                {hasCustomMembers && (
                  <button
                    type="button"
                    onClick={handleResetMembers}
                    className="inline-flex items-center gap-1.5 text-[#4B6284] hover:text-[#135BEC] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset ke 41 Data</span>
                  </button>
                )}
                <Magnet strength={0.2}>
                  <button
                    type="button"
                    onClick={() => setIsAddFormOpen((prev) => !prev)}
                    aria-expanded={isAddFormOpen}
                    className="inline-flex items-center gap-1.5 font-semibold text-[#135BEC] hover:text-[#0B3B99] border-b border-[#135BEC] pb-0.5 transition-colors"
                  >
                    <Plus className={`w-4 h-4 transition-transform duration-300 ${isAddFormOpen ? 'rotate-45' : ''}`} />
                    <span>{isAddFormOpen ? 'Tutup Form' : 'Tambah Anggota'}</span>
                  </button>
                </Magnet>
              </div>
            </div>

            {/* Form Inline Terbuka Tanpa Kotak Card */}
            {isAddFormOpen && (
              <form
                onSubmit={handleAddSubmit}
                className="mb-10 pb-8 border-b border-[#135BEC]/40 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-5 items-end"
              >
                <div className="lg:col-span-2">
                  <label className="text-xs font-medium text-[#4B6284] block mb-1">NIS</label>
                  <input
                    type="text"
                    required
                    inputMode="numeric"
                    value={formState.nis}
                    onChange={(e) => setFormState({ ...formState, nis: e.target.value })}
                    placeholder="12511..."
                    className="w-full bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] py-2 text-sm text-[#091B3A] tabular-nums focus:outline-none"
                  />
                </div>

                <div className="lg:col-span-4">
                  <label className="text-xs font-medium text-[#4B6284] block mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    value={formState.nama}
                    onChange={(e) => setFormState({ ...formState, nama: e.target.value })}
                    placeholder="Nama lengkap siswa"
                    className="w-full bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] py-2 text-sm text-[#091B3A] focus:outline-none"
                  />
                </div>

                <div className="lg:col-span-2">
                  <label className="text-xs font-medium text-[#4B6284] block mb-1">Kompetensi</label>
                  <select
                    value={formState.jurusan}
                    onChange={(e) => setFormState({ ...formState, jurusan: e.target.value })}
                    className="w-full bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] py-2 text-sm text-[#091B3A] focus:outline-none"
                  >
                    <option value="PPLG">PPLG</option>
                    <option value="PMN">PMN</option>
                    <option value="MPLB">MPLB</option>
                    <option value="DKV">DKV</option>
                    <option value="TJKT">TJKT</option>
                    <option value="KLN">KLN</option>
                  </select>
                </div>

                <div className="lg:col-span-2 flex gap-3">
                  <div className="flex-1">
                    <label className="text-xs font-medium text-[#4B6284] block mb-1">Tingkat</label>
                    <select
                      value={formState.tingkat}
                      onChange={(e) => setFormState({ ...formState, tingkat: e.target.value })}
                      className="w-full bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] py-2 text-sm text-[#091B3A] focus:outline-none"
                    >
                      <option value="X">X</option>
                      <option value="XI">XI</option>
                      <option value="XII">XII</option>
                    </select>
                  </div>
                  <div className="w-16">
                    <label className="text-xs font-medium text-[#4B6284] block mb-1">Rombel</label>
                    <input
                      type="text"
                      required
                      maxLength={2}
                      value={formState.rombelNumber}
                      onChange={(e) => setFormState({ ...formState, rombelNumber: e.target.value })}
                      placeholder="1"
                      className="w-full bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] py-2 text-sm text-[#091B3A] tabular-nums focus:outline-none"
                    />
                  </div>
                </div>

                <div className="lg:col-span-2 flex items-center justify-end gap-4 pb-1">
                  <button
                    type="submit"
                    className="text-sm font-semibold text-[#135BEC] hover:text-[#0B3B99] border-b-2 border-[#135BEC] pb-0.5 transition-colors"
                  >
                    Simpan ke Daftar
                  </button>
                </div>
              </form>
            )}

            {/* Filter Underline Tabs & Pencarian Garis Bawah Tunggal */}
            <div className="space-y-6 pb-8 border-b border-[#DBE7F8]">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
                {/* Tab Jurusan */}
                <div className="flex flex-wrap items-center gap-5 sm:gap-7" role="tablist" aria-label="Filter Kompetensi Keahlian">
                  {JURUSAN_LIST.map((jur) => {
                    const active = selectedJurusan === jur;
                    return (
                      <button
                        key={jur}
                        type="button"
                        role="tab"
                        aria-selected={active}
                        onClick={() => setSelectedJurusan(jur)}
                        className={`pb-1.5 text-sm transition-colors border-b-2 ${
                          active
                            ? 'text-[#091B3A] font-semibold border-[#135BEC]'
                            : 'text-[#4B6284] border-transparent hover:text-[#091B3A]'
                        }`}
                      >
                        {jur}
                      </button>
                    );
                  })}
                </div>

                {/* Kolom Pencarian Garis Bawah Tunggal */}
                <div className="relative w-full lg:w-72">
                  <Search className="w-4 h-4 text-[#4B6284] absolute left-0 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Cari nama, NIS, atau rombel..."
                    className="w-full bg-transparent border-b border-[#C7DFFF] focus:border-[#135BEC] pl-7 pr-12 py-2 text-sm text-[#091B3A] placeholder-[#4B6284]/70 focus:outline-none transition-colors"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="absolute right-0 top-1/2 -translate-y-1/2 text-xs font-medium text-[#135BEC]"
                    >
                      Hapus
                    </button>
                  )}
                </div>
              </div>

              {/* Tab Tingkat Kelas */}
              <div className="flex flex-wrap items-center gap-6 text-xs sm:text-sm" role="tablist" aria-label="Filter Tingkat Kelas">
                {TINGKAT_LIST.map((tkt) => {
                  const active = selectedTingkat === tkt;
                  return (
                    <button
                      key={tkt}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setSelectedTingkat(tkt)}
                      className={`pb-1 transition-colors border-b ${
                        active
                          ? 'text-[#135BEC] font-semibold border-[#135BEC]'
                          : 'text-[#4B6284] border-transparent hover:text-[#091B3A]'
                      }`}
                    >
                      {tkt === 'Semua Tingkat' ? tkt : `Tingkat ${tkt}`}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Grid Editorial Terbuka 2 Kolom (Tanpa Card) */}
            {filteredMembers.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12">
                {filteredMembers.map((member, idx) => (
                  <SoftSpotlightItem
                    key={member.nis}
                    member={member}
                    index={idx}
                    onSelect={setSelectedMember}
                  />
                ))}
              </div>
            ) : (
              <div className="py-16 text-center space-y-2">
                <p className="text-xl font-bold text-[#091B3A]">Tidak ada anggota yang sesuai</p>
                <p className="text-sm text-[#4B6284]">
                  Coba ubah kata kunci pencarian NIS, nama, rombel, atau pilih tab jurusan lainnya.
                </p>
              </div>
            )}
          </div>
        </section>

        {/* 4. AKTIVITAS RAYON (FLOWING MENU INTERAKTIF)                     */}
        {/* ================================================================ */}
        <section id="aktivitas" className="scroll-mt-14 py-20 sm:py-28 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
              <div className="space-y-2">
                <p className="text-xs sm:text-sm font-semibold uppercase tracking-wide text-[#135BEC]">
                  Program & Dokumentasi
                </p>
                <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#091B3A]">
                  <BlurText text="Aktivitas Rayon" />
                </h2>
              </div>
              <p className="text-sm text-[#4B6284] max-w-md">
                Arahkan kursor atau klik baris program di bawah untuk membaca catatan dokumentasi kegiatan Rayon Ciawi Empat.
              </p>
            </div>

            <FlowingMenu items={ACTIVITIES_DATA} />
          </div>
        </section>

        {/* ================================================================ */}
        {/* 5. FOOTER MINIMALIS BIRU PUTIH                                   */}
        {/* ================================================================ */}
        <footer className="pt-12 pb-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto pt-10 border-t border-[#DBE7F8] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xl font-bold tracking-[-0.03em] text-[#091B3A]">
                Rayon Ciawi Empat
              </p>
              <p className="text-xs sm:text-sm text-[#4B6284]">
                Ruang Bimbingan 204 · Gedung Utama Lt. 2 · Koridor Ciawi &copy; 2026
              </p>
            </div>

            <Magnet strength={0.24}>
              <button
                type="button"
                onClick={() => scrollTo('beranda')}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#135BEC] hover:text-[#0B3B99] border-b border-[#135BEC] pb-0.5 transition-colors"
              >
                <span>Kembali ke Atas</span>
                <ArrowUp className="w-4 h-4" />
              </button>
            </Magnet>
          </div>
        </footer>
      </main>

      {/* Floating Dock Navigasi Bawah */}
      <FloatingDock items={dockItems} />

      {/* ================================================================== */}
      {/* SLIDE-OVER DRAWER 1: PROFIL LENGKAP PEMBIMBING                     */}
      {/* ================================================================== */}
      {isAdvisorDrawerOpen && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setIsAdvisorDrawerOpen(false);
          }}
          className="fixed inset-0 z-50 bg-[#091B3A]/20 backdrop-blur-sm flex justify-end"
        >
          <div className="w-full max-w-md h-full bg-white p-8 sm:p-10 overflow-y-auto shadow-[0_0_50px_rgba(9,27,58,0.12)] space-y-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#135BEC]">
                  {currentAdvisor.peran}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#091B3A] mt-1">
                  {currentAdvisor.nama}
                </h3>
                <p className="text-xs sm:text-sm text-[#4B6284] mt-1">{currentAdvisor.bidang}</p>
              </div>
              <button
                type="button"
                onClick={() => setIsAdvisorDrawerOpen(false)}
                aria-label="Tutup profil pembimbing"
                className="p-2 text-[#4B6284] hover:text-[#091B3A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-base font-medium text-[#091B3A] leading-relaxed border-l-2 border-[#135BEC] pl-4">
              “{currentAdvisor.kutipan}”
            </p>

            <p className="text-sm text-[#4B6284] leading-relaxed">{currentAdvisor.biografi}</p>

            <div className="space-y-2.5 pt-4 border-t border-[#DBE7F8] text-sm text-[#091B3A]">
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-[#135BEC] shrink-0" />
                <span>{currentAdvisor.jadwal}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#135BEC] shrink-0" />
                <span>{currentAdvisor.kontak}</span>
              </div>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#DBE7F8]">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#135BEC]">
                Prinsip Pembinaan
              </p>
              <ul className="space-y-2 text-sm text-[#4B6284]">
                {currentAdvisor.prinsip.map((item, idx) => (
                  <li key={idx} className="leading-relaxed">
                    {idx + 1}. {item}
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3 pt-4 border-t border-[#DBE7F8]">
              <p className="text-xs font-semibold uppercase tracking-wide text-[#135BEC]">
                Jadwal Konsultasi
              </p>
              {currentAdvisor.sesiKonsultasi.map((sesi, idx) => (
                <div key={idx} className="space-y-0.5">
                  <p className="text-sm font-semibold text-[#091B3A]">{sesi.waktu}</p>
                  <p className="text-xs sm:text-sm text-[#4B6284]">{sesi.agenda}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ================================================================== */}
      {/* SLIDE-OVER DRAWER 2: DETAIL ANGGOTA + SALIN NIS                    */}
      {/* ================================================================== */}
      {selectedMember && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedMember(null);
          }}
          className="fixed inset-0 z-50 bg-[#091B3A]/20 backdrop-blur-sm flex justify-end"
        >
          <div className="w-full max-w-md h-full bg-white p-8 sm:p-10 overflow-y-auto shadow-[0_0_50px_rgba(9,27,58,0.12)] space-y-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-[#135BEC]">
                  Warga Rayon Ciawi Empat &middot; Tingkat {selectedMember.tingkat}
                </p>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] text-[#091B3A] mt-1">
                  {selectedMember.nama}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedMember(null)}
                aria-label="Tutup detail anggota"
                className="p-2 text-[#4B6284] hover:text-[#091B3A]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="py-5 border-y border-[#DBE7F8] space-y-5 text-sm">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <span className="text-xs text-[#4B6284] block">Nomor Induk Siswa (NIS)</span>
                  <span className="text-xl font-bold text-[#091B3A] tabular-nums mt-0.5 block">
                    {selectedMember.nis}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopyNis(selectedMember.nis)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#135BEC] hover:text-[#0B3B99] border-b border-[#135BEC] pb-0.5 transition-colors"
                >
                  {copiedNis ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedNis ? 'Tersalin' : 'Salin NIS'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-6 pt-2">
                <div>
                  <span className="text-xs text-[#4B6284] block">Rombongan Belajar</span>
                  <span className="font-semibold text-[#091B3A] mt-1 block">
                    {selectedMember.rombel}
                  </span>
                </div>
                <div>
                  <span className="text-xs text-[#4B6284] block">Tingkat Kelas</span>
                  <span className="font-semibold text-[#091B3A] mt-1 block">
                    Kelas {selectedMember.tingkat}
                  </span>
                </div>
              </div>

              <div>
                <span className="text-xs text-[#4B6284] block">Kompetensi Keahlian</span>
                <span className="font-semibold text-[#091B3A] mt-1 block">
                  {selectedMember.jurusan} — {JURUSAN_NAMES[selectedMember.jurusan] || selectedMember.jurusan}
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-wide text-[#135BEC] block">
                Status Keanggotaan
              </span>
              <p className="text-sm text-[#4B6284] leading-relaxed border-l-2 border-[#135BEC] pl-4">
                Terdaftar aktif sebagai warga <strong className="text-[#091B3A]">Rayon Ciawi Empat</strong>, SMK Wikrama Bogor.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Notifikasi Status Biru Putih */}
      {toast && (
        <div
          role="status"
          className="fixed top-6 right-6 z-50 bg-white/95 backdrop-blur-md px-5 py-3 rounded-full border border-[#DBE7F8] shadow-[0_12px_30px_-10px_rgba(19,91,236,0.2)] flex items-center gap-2.5 text-xs sm:text-sm text-[#091B3A]"
        >
          <Check className="w-4 h-4 text-[#135BEC]" />
          <span>{toast}</span>
        </div>
      )}
    </div>
  );
}