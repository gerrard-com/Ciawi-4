import React, { useEffect, useMemo, useState } from 'react';
import { ArrowUp, ArrowUpRight, Calendar, Check, Clock, Copy, Mail, MessageCircle, Plus, RotateCcw, Search, UserCheck, Users, X } from 'lucide-react';
import { ACTIVITIES_DATA, ADVISOR_DATA, INITIAL_MEMBERS, JURUSAN_LIST, JURUSAN_NAMES, STORAGE_KEY, TINGKAT_LIST } from './data/content.js';
import { FloatingDock } from './components/FloatingDock.jsx';
import { FramelessAdvisorStage, LiquidWaveCanvas } from './components/AdvisorSection.jsx';
import { BlurText, CountUp, Magnet } from './components/Effects.jsx';
import { FlowingMenu } from './components/FlowingMenu.jsx';
import { SoftSpotlightItem } from './components/MemberSpotlight.jsx';
import { ConcernForm } from './components/ConcernForm.jsx';

export default function App() {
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
        if (Array.isArray(parsed) && parsed.length > 0) {
          const correctedMembers = parsed.map((member) =>
            member.nis === '12511311' && member.nama !== 'Rafizal Ray'
              ? { ...member, nama: 'Rafizal Ray' }
              : member
          );
          setMembers(correctedMembers);
          if (correctedMembers.some((member, index) => member !== parsed[index])) {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(correctedMembers));
          }
        }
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
      showToast(`NIS ${cleanNis} sudah terdaftar di Rayon Ciawi 4.`);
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
    showToast(`${cleanNama} (${rombelLabel}) berhasil ditambahkan ke Rayon Ciawi 4.`);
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
    { id: 'aktivitas', label: 'Aktivitas', icon: Calendar, onClick: () => scrollTo('aktivitas') },
    { id: 'aspirasi', label: 'Aspirasi', icon: MessageCircle, onClick: () => scrollTo('aspirasi') }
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
      <LiquidWaveCanvas />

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
          <span>Rayon Ciawi 4.</span>
        </a>

        <div className="flex items-center gap-6 sm:gap-9 text-sm text-[#4B6284]">
          <nav className="hidden md:flex items-center gap-7 px-5 py-2 rounded-full bg-[#F6FAFF]/90 border border-[#DBE7F8]/80">
            <a href="#beranda" className="font-medium text-[#091B3A] hover:text-[#135BEC] transition-colors">Beranda</a>
            <a href="#pembimbing" className="hover:text-[#135BEC] transition-colors">Pembimbing</a>
            <a href="#anggota" className="hover:text-[#135BEC] transition-colors">Anggota</a>
            <a href="#aktivitas" className="hover:text-[#135BEC] transition-colors">Aktivitas</a>
            <a href="#aspirasi" className="hover:text-[#135BEC] transition-colors">Aspirasi</a>
          </nav>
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
                <BlurText text="Ciawi 4." delayStep={75} />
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
          rippleMode="halus"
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
                  <BlurText text="Anggota Rayon Ciawi 4" />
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
                Arahkan kursor atau klik baris program di bawah untuk membaca catatan dokumentasi kegiatan Rayon Ciawi 4.
              </p>
            </div>

            <FlowingMenu items={ACTIVITIES_DATA} />
          </div>
        </section>

        <ConcernForm advisorEmail={ADVISOR_DATA.kontak} />

        {/* ================================================================ */}
        {/* 5. FOOTER MINIMALIS BIRU PUTIH                                   */}
        {/* ================================================================ */}
        <footer className="pt-12 pb-32 px-6 sm:px-10">
          <div className="max-w-6xl mx-auto pt-10 border-t border-[#DBE7F8] flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div className="space-y-1.5">
              <p className="text-xl font-bold tracking-[-0.03em] text-[#091B3A]">
                Rayon Ciawi 4
              </p>
              <p className="text-xs sm:text-sm text-[#4B6284]">
                Ruang Rayon 403 · Gedung Pajajaran 1 · Lantai 4 &copy; 2026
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
                  Warga Rayon Ciawi 4 &middot; Tingkat {selectedMember.tingkat}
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
                Terdaftar aktif sebagai warga <strong className="text-[#091B3A]">Rayon Ciawi 4</strong>, SMK Wikrama Bogor.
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
