/**
 * SIT AL-KAUTSAR MUKOMUKO - SPMB 2027/2028
 * Pusat Data Pembiayaan, Jalur, Persyaratan, Kontak Admin,
 * dan Interaktivitas UI Global (termasuk Eksplorasi Biaya & Sapaan Mengambang).
 */
window.SPMB_ADMINS = {
  "PAUD IT 1": { label: "Admin PAUD IT 1", phone: "6285253752387" },
  "PAUD IT 2": { label: "Admin PAUD IT 2", phone: "6282298184572" },
  "SD IT":     { label: "Admin SD IT",     phone: "6285282425872" },
  "SMP IT":    { label: "Admin SMP IT",    phone: "6285196889881" },
  "SMA IT":    { label: "Admin SMA IT",    phone: "6282178046049" }
};

// =========================================================================
// DATA FINAL SPMB TP. 2027/2028
// Total biaya dihitung otomatis dari penjumlahan komponen (kecuali opsional).
// =========================================================================
window.SPMB_DATA = {
  "PAUD IT 1": {
    key: "PAUD IT 1",
    nama: "PAUD IT Al-Kautsar 1 Mukomuko",
    shortName: "PAUD IT 1",
    hasProgram: false,
    defaultProgram: "reguler",
    quotaNote: "Kuota terbatas per rombongan belajar.",
    genderLabels: { putra: "Putra (Laki-laki)", putri: "Putri (Perempuan)" },
    programs: {
      reguler: {
        label: "Reguler",
        components: [
          { name: "SPP TK Bulan Juli 2027", putra: 170000, putri: 170000 },
          { name: "Paket Belajar / Tahun", putra: 500000, putri: 500000 },
          { name: "Baju Seragam Lengkap", putra: 1000000, putri: 1035000 },
          { name: "Pembangunan Sekolah", putra: 550000, putri: 550000 },
          { name: "Uang Kegiatan / Tahun", putra: 250000, putri: 250000 },
          { name: "Pengembangan Yayasan", putra: 150000, putri: 150000 },
          { name: "Perlengkapan", putra: 120000, putri: 120000 }
        ]
      }
    },
    jalur: [
      {
        id: "reguler",
        label: "Jalur Reguler",
        badge: "Normal",
        discountType: "none",
        discountValue: 0,
        summary: "Pembiayaan daftar ulang normal sesuai rincian komponen PAUD IT 1.",
        syarat: "Mengisi formulir pendaftaran online/offline dan melengkapi berkas administrasi."
      }
    ],
    requirements: [
      "Mengisi formulir pendaftaran (online melalui portal ini atau langsung di sekolah)",
      "Fotokopi Kartu Keluarga (KK)",
      "Fotokopi Akta Kelahiran calon murid",
      "Berkas pendukung lain sesuai arahan panitia saat verifikasi"
    ],
    mapColor: null
  },
  "PAUD IT 2": {
    key: "PAUD IT 2",
    nama: "PAUD IT Al-Kautsar 2 Mukomuko",
    shortName: "PAUD IT 2",
    hasProgram: false,
    defaultProgram: "reguler",
    quotaNote: "Kuota terbatas per rombongan belajar.",
    genderLabels: { putra: "Putra (Laki-laki)", putri: "Putri (Perempuan)" },
    programs: {
      reguler: {
        label: "Reguler",
        components: [
          { name: "SPP TK Bulan Juli 2027", putra: 150000, putri: 150000 },
          { name: "Paket Belajar / Tahun", putra: 550000, putri: 550000 },
          { name: "Baju Seragam Lengkap", putra: 1000000, putri: 1035000 },
          { name: "Pembangunan Sekolah", putra: 500000, putri: 500000 },
          { name: "Uang Kegiatan / Tahun", putra: 250000, putri: 250000 },
          { name: "Pengembangan Yayasan", putra: 150000, putri: 150000 },
          { name: "Perlengkapan", putra: 120000, putri: 120000 }
        ]
      }
    },
    jalur: [
      {
        id: "reguler",
        label: "Jalur Reguler",
        badge: "Normal",
        discountType: "none",
        discountValue: 0,
        summary: "Pembiayaan daftar ulang normal sesuai rincian komponen PAUD IT 2.",
        syarat: "Mengisi formulir pendaftaran online/offline dan melengkapi berkas administrasi."
      }
    ],
    requirements: [
      "Mengisi formulir pendaftaran (online melalui portal ini atau langsung di sekolah)",
      "Fotokopi Kartu Keluarga (KK)",
      "Fotokopi Akta Kelahiran calon murid",
      "Berkas pendukung lain sesuai arahan panitia saat verifikasi"
    ],
    mapColor: null
  },
  "SD IT": {
    key: "SD IT",
    nama: "SDIT Al-Kautsar Mukomuko",
    shortName: "SD IT",
    hasProgram: false,
    defaultProgram: "reguler",
    quotaNote: "Potongan jalur bersifat tidak akumulatif (hanya dapat memilih salah satu).",
    genderLabels: { putra: "Putra / Aulad", putri: "Putri / Banat" },
    programs: {
      reguler: {
        label: "Full Day School",
        components: [
          { name: "Dana Pengembangan Sekolah", putra: 2000000, putri: 2000000 },
          { name: "Dana Pengembangan Yayasan", putra: 300000, putri: 300000 },
          { name: "SPP", putra: 250000, putri: 250000 },
          { name: "Buku Paket 1 Tahun", putra: 1200000, putri: 1200000 },
          { name: "Meubeler", putra: 600000, putri: 600000 },
          { name: "Perlengkapan", putra: 300000, putri: 300000 },
          { name: "Program Kegiatan 1 Tahun", putra: 500000, putri: 500000 },
          {
            name: "Pakaian 5 Stel Lengkap",
            note: "Merah Putih, Pramuka, Olahraga JSIT, Olahraga Sekolah, Batik JSIT",
            putra: 1800000,
            putri: 1850000
          }
        ]
      }
    },
    jalur: [
      {
        id: "reguler",
        label: "Jalur Reguler",
        badge: "Potongan s.d. Rp 1.000.000 • s.d. 30 Jan 2027",
        discountType: "fixed",
        discountValue: 1000000,
        summary: "Potongan Dana Pengembangan hingga Rp 1.000.000 (berlaku s.d. 30 Januari 2027). Setelah periode promo kembali ke biaya daftar ulang normal.",
        syarat: "Mendaftar pada periode promo s.d. 30 Januari 2027 dan melengkapi berkas persyaratan umum SDIT.",
        promoEnd: "2027-01-30T23:59:59+07:00",
        expiredFallback: {
          badge: "Normal",
          discountType: "none",
          discountValue: 0,
          summary: "Pembiayaan daftar ulang normal (jadwal menyesuaikan gelombang).",
          syarat: "Melengkapi berkas persyaratan umum SDIT."
        }
      },
      {
        id: "alumni_paud",
        label: "Jalur Alumni PAUD IT Al-Kautsar 1 & 2 (Potongan 50%)",
        badge: "Diskon 50% • Kuota 5",
        discountType: "percent_total",
        discountValue: 50,
        summary: "Potongan 50% biaya daftar ulang khusus kuota 5 pendaftar pertama yang membayar daftar ulang pada 2–30 Januari 2027.",
        syarat: "Alumni PAUD IT Al-Kautsar 1 atau 2 serta melakukan pembayaran daftar ulang pada 2–30 Januari 2027."
      },
      {
        id: "saudara_kandung",
        label: "Jalur Saudara Kandung di SIT Al-Kautsar",
        badge: "Potongan s.d. Rp 1.000.000",
        discountType: "fixed",
        discountValue: 1000000,
        summary: "Potongan Dana Pengembangan hingga 50% (Rp 1.000.000) bagi yang memiliki kakak/adik di SIT Al-Kautsar.",
        syarat: "Mendaftar pada 2–30 Januari 2027 dan melampirkan fotokopi Kartu Keluarga (KK)."
      }
    ],
    requirements: [
      "Mengisi formulir pendaftaran (online melalui portal ini atau di sekolah)",
      "Surat Keterangan NISN dari TK",
      "Fotokopi Kartu Keluarga (1 lembar)",
      "Fotokopi Akta Kelahiran (1 lembar)",
      "Fotokopi KPS / PKH / KIP (jika ada)"
    ],
    mapColor: {
      putra: "Map plastik berlubang warna MERAH",
      putri: "Map plastik berlubang warna HIJAU"
    }
  },
  "SMP IT": {
    key: "SMP IT",
    nama: "SMPIT Al-Kautsar Mukomuko",
    shortName: "SMP IT",
    hasProgram: true,
    defaultProgram: "full_day",
    quotaNote: "Target kuota 96 siswa (Full Day & Boarding). Potongan jalur tidak akumulatif (pilih salah satu).",
    genderLabels: { putra: "Putra / Ikhwan", putri: "Putri / Akhwat" },
    programs: {
      full_day: {
        label: "Full Day",
        components: [
          { name: "SPP", putra: 300000, putri: 300000 },
          { name: "Pengembangan Pembangunan (*1)", putra: 2200000, putri: 2200000 },
          { name: "Meubeler", putra: 1000000, putri: 1000000 },
          { name: "Buku (*2)", putra: 1760000, putri: 1760000 },
          { name: "Kegiatan 1 Tahun", putra: 500000, putri: 500000 },
          { name: "Perlengkapan", putra: 460000, putri: 460000 },
          { name: "Pengembangan Institusi Yayasan", putra: 300000, putri: 300000 },
          { name: "Seragam (5 Stel Lengkap)", putra: 1790000, putri: 2270000 }
        ]
      },
      boarding: {
        label: "Boarding (Asrama)",
        components: [
          { name: "SPP + Makan", putra: 1050000, putri: 1050000 },
          { name: "Pengembangan Pembangunan (*1)", putra: 2200000, putri: 2200000 },
          { name: "Meubeler", putra: 1000000, putri: 1000000 },
          { name: "Buku (*2)", putra: 1760000, putri: 1760000 },
          { name: "Kegiatan 1 Tahun", putra: 500000, putri: 500000 },
          { name: "Perlengkapan", putra: 460000, putri: 460000 },
          { name: "Pengembangan Institusi Yayasan", putra: 300000, putri: 300000 },
          { name: "Seragam (5 Stel Lengkap)", putra: 1790000, putri: 2270000 },
          { name: "Kasur (*3 Pilihan — opsional, belum masuk total)", putra: 0, putri: 0, optional: true },
          { name: "Lemari (*4 Pilihan — opsional, belum masuk total)", putra: 0, putri: 0, optional: true }
        ]
      }
    },
    jalur: [
      {
        id: "reguler",
        label: "Umum Reguler",
        badge: "Porsi 16 Siswa",
        discountType: "none",
        discountValue: 0,
        summary: "Pembiayaan normal untuk calon murid umum (porsi kuota 16 siswa).",
        syarat: "Melengkapi berkas pendaftaran dan mengikuti observasi."
      },
      {
        id: "alumni_sdit",
        label: "Alumni SDIT Al-Kautsar (Potongan 50%)",
        badge: "Diskon 50% • 2–31 Jan 2027",
        discountType: "percent_total",
        discountValue: 50,
        summary: "Keringanan 50% dari Total Biaya untuk Alumni SDIT Al-Kautsar (Reguler & Prestasi) yang mendaftar 2–31 Januari 2027 (estimasi porsi 60 siswa / 62,5%).",
        syarat: "Alumni SDIT Al-Kautsar Mukomuko, mendaftar pada 2–31 Januari 2027."
      },
      {
        id: "prestasi",
        label: "Jalur Prestasi (Sekolah Umum & SIT Lain)",
        badge: "Bebas Uang Bangunan Rp 2.000.000",
        discountType: "fixed",
        discountValue: 2000000,
        summary: "Bebas Uang Bangunan sebesar Rp 2.000.000 (porsi kuota 15 siswa / 15,6%).",
        syarat: "Akademik ranking 1–5 kelas 6 semester ganjil (legger sekolah), Non-akademik (piagam tingkat kabupaten), serta hafalan Al-Qur'an minimal 1 juz (sertifikat tasmik)."
      },
      {
        id: "kakak_beradik",
        label: "Jalur Kakak Beradik (SIT Al-Kautsar)",
        badge: "Potongan 50% Bangunan (Rp 1.000.000)",
        discountType: "fixed",
        discountValue: 1000000,
        summary: "Potongan 50% dari Dana Bangunan sebesar Rp 1.000.000 (1 lembaga / lintas unit SIT Al-Kautsar).",
        syarat: "Melampirkan fotokopi Kartu Keluarga (KK) yang menunjukkan saudara kandung aktif di SIT Al-Kautsar."
      },
      {
        id: "afirmasi",
        label: "Afirmasi Lingkungan / Tidak Mampu",
        badge: "Potongan Rp 3.500.000 • Kuota 5",
        discountType: "fixed",
        discountValue: 3500000,
        summary: "Bebas Uang Bangunan + Uang Kegiatan + Meubeler senilai Rp 3.500.000 (bagian dari kuota afirmasi 5 siswa / 5,20%).",
        syarat: "Surat Keterangan Miskin dari desa asal, bersedia disurvei & dokumentasi rumah oleh panitia."
      },
      {
        id: "yatim_piatu",
        label: "Beasiswa Yatim Piatu (Gratis 100%)",
        badge: "Gratis 100% • Kuota 5",
        discountType: "percent_total",
        discountValue: 100,
        summary: "Beasiswa 100% Gratis (bagian dari kuota afirmasi 5 siswa), dengan ketentuan tinggal di Boarding jika tidak memiliki orang tua.",
        syarat: "Surat keterangan dari desa asal, bersedia disurvei & dokumentasi rumah oleh panitia."
      }
    ],
    requirements: [
      "Mengisi formulir pendaftaran (online melalui portal ini atau di sekolah)",
      "Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran",
      "Berkas pendukung jalur (Legger ranking / piagam kabupaten / sertifikat tasmik min. 1 juz untuk Jalur Prestasi, atau Surat Keterangan Miskin untuk Jalur Afirmasi)",
      "Konfirmasi kelengkapan berkas fisik ke Admin SMPIT saat jadwal observasi"
    ],
    mapColor: null
  },
  "SMA IT": {
    key: "SMA IT",
    nama: "SMAIT Al-Kautsar Mukomuko",
    shortName: "SMA IT",
    hasProgram: true,
    defaultProgram: "full_day",
    quotaNote: "Tersedia skema cicil 6 bulan untuk komponen bertanda khusus & bonus Rp 100.000 jika langsung lunas. Potongan jalur tidak akumulatif.",
    genderLabels: { putra: "Putra / Ikhwan", putri: "Putri / Akhwat" },
    bonusLunas: 100000,
    programs: {
      full_day: {
        label: "Full Day",
        minDaftarUlang: { putra: 4250000, putri: 4450000 },
        components: [
          { name: "SPP", putra: 400000, putri: 400000 },
          { name: "Buku Paket 1 Tahun", putra: 1850000, putri: 1850000, cicil6Bln: true },
          { name: "Dana Pengembangan Sekolah", putra: 2500000, putri: 2500000, cicil6Bln: true },
          { name: "Pengembangan Institusi Yayasan", putra: 300000, putri: 300000, cicil6Bln: true },
          { name: "Meubeler", putra: 700000, putri: 700000 },
          { name: "Perlengkapan", putra: 200000, putri: 200000 },
          { name: "Program dan Mutu 1 Tahun", putra: 750000, putri: 750000 },
          {
            name: "Seragam Lengkap",
            note: "Putih abu-abu lengkap, Pramuka lengkap, Batik JSIT, Olahraga, Batik SIT",
            putra: 2000000,
            putri: 2200000,
            cicil6Bln: true
          }
        ]
      },
      boarding: {
        label: "Boarding (Asrama)",
        minDaftarUlang: { putra: 5100000, putri: 5300000 },
        components: [
          { name: "SPP + Makan 3x", note: "SPP Rp 400.000 & Makan Rp 750.000", putra: 1150000, putri: 1150000 },
          { name: "Transportasi (Bus antar jemput Sukarame)", putra: 300000, putri: 300000 },
          { name: "Kasur (Pilihan — opsional, belum masuk total)", putra: 0, putri: 0, optional: true },
          { name: "Lemari (Pilihan — opsional, belum masuk total)", putra: 0, putri: 0, optional: true },
          { name: "Buku Paket 1 Tahun", putra: 1850000, putri: 1850000, cicil6Bln: true },
          { name: "Dana Pengembangan Sekolah", putra: 2500000, putri: 2500000, cicil6Bln: true },
          { name: "Pengembangan Institusi Yayasan", putra: 300000, putri: 300000, cicil6Bln: true },
          { name: "Meubeler", putra: 1000000, putri: 1000000 },
          { name: "Perlengkapan", putra: 200000, putri: 200000 },
          { name: "Program dan Mutu 1 Tahun", putra: 1000000, putri: 1000000 },
          {
            name: "Seragam Lengkap",
            note: "Putih abu-abu lengkap, Pramuka lengkap, Batik JSIT, Olahraga, Batik SIT",
            putra: 2000000,
            putri: 2200000,
            cicil6Bln: true
          }
        ]
      }
    },
    jalur: [
      {
        id: "reguler",
        label: "Jalur Reguler",
        badge: "Normal • Bisa Cicil 6 Bln",
        discountType: "none",
        discountValue: 0,
        summary: "Pembiayaan reguler (bisa cicil 6 bulan untuk komponen tertentu; bonus langsung Rp 100.000 jika bayar lunas).",
        syarat: "Melengkapi berkas persyaratan umum SMAIT."
      },
      {
        id: "alumni_smpit_50",
        label: "Alumni SMPIT Al-Kautsar – Potongan 50% (Kuota 10 Tercepat)",
        badge: "Diskon 50% • 2–30 Jan 2027",
        discountType: "percent_total",
        discountValue: 50,
        extraNote: "Khusus alumni berprestasi mendapat tambahan bonus Rp 150.000 saat pelunasan daftar ulang.",
        summary: "Potongan 50% biaya daftar ulang (berlaku untuk Full Day maupun Boarding) khusus 10 pendaftar tercepat pada 2–30 Januari 2027.",
        syarat: "Melampirkan Ijazah / raport / kartu pelajar SMPIT Al-Kautsar."
      },
      {
        id: "reguler_alumni_smpit",
        label: "Reguler Alumni SMPIT Al-Kautsar (Kuota 15)",
        badge: "Free Pengembangan Rp 2.000.000",
        discountType: "fixed",
        discountValue: 2000000,
        summary: "Free Dana Pengembangan senilai Rp 2.000.000 untuk kuota 15 orang alumni SMPIT Al-Kautsar.",
        syarat: "Melampirkan Ijazah atau Surat Keterangan Lulus (SKL) SMPIT Al-Kautsar."
      },
      {
        id: "prestasi",
        label: "Jalur Reguler Prestasi (Akademik / Provinsi / Tahfizh 3 Juz)",
        badge: "Potongan Rp 1.000.000",
        discountType: "fixed",
        discountValue: 1000000,
        summary: "Potongan Dana Pengembangan Rp 1.000.000: Juara 1–3 Tingkat Provinsi (kuota 5), Selalu Peringkat 3 Besar Kelas (kuota 5), atau Hafalan Al-Qur'an minimal 3 Juz (kuota 5).",
        syarat: "Melampirkan piagam/sertifikat (juara provinsi atau tahfizh min. 3 juz) atau fotokopi raport SMP/MTs kelas VII sem 1 s.d. IX sem 1."
      },
      {
        id: "alumni_jsit",
        label: "Alumni SIT (Naungan JSIT Indonesia)",
        badge: "Cashback Rp 1.000.000 • Kuota 5",
        discountType: "cashback",
        discountValue: 1000000,
        summary: "Cashback Rp 1.000.000 diberikan saat pelunasan daftar ulang (kuota 5 orang).",
        syarat: "Melampirkan Ijazah atau SKL dari SIT di bawah naungan JSIT Indonesia."
      },
      {
        id: "saudara_kandung",
        label: "Saudara Kandung di SIT Al-Kautsar",
        badge: "Potongan Rp 1.250.000",
        discountType: "fixed",
        discountValue: 1250000,
        summary: "Potongan Dana Pengembangan hingga 50% (Rp 1.250.000).",
        syarat: "Melampirkan fotokopi Kartu Keluarga (KK)."
      },
      {
        id: "beasiswa_dhuafa",
        label: "Beasiswa Kurang Mampu (Yatim / Piatu / Dhuafa)",
        badge: "Keringanan s.d. 100% • Kuota 5",
        discountType: "percent_total",
        discountValue: 100,
        summary: "Keringanan hingga 100% biaya daftar ulang untuk kuota 5 orang (diutamakan memiliki prestasi).",
        syarat: "Foto rumah (tampak depan, dalam, samping), surat keterangan tekad bersekolah, diutamakan memiliki prestasi, dan bersedia disurvei panitia."
      }
    ],
    requirements: [
      "Mengisi formulir pendaftaran (online melalui portal ini atau di sekolah)",
      "Surat Keterangan NISN dari sekolah asal",
      "Fotokopi Kartu Keluarga (1 lembar) & Fotokopi Akta Kelahiran (1 lembar)",
      "Surat Kelulusan & Ijazah (jika sudah ada)",
      "Pas foto 3x4 hitam putih 3 lembar berseragam SMP (putri berhijab)",
      "Fotokopi raport SMP/MTs kelas VII sem 1 s.d. IX sem 1 (khusus jalur prestasi)",
      "Fotokopi KPS/PKH/KIP & piagam penghargaan (jika ada)"
    ],
    mapColor: {
      putra: "Map plastik berlubang warna BIRU",
      putri: "Map plastik berlubang warna KUNING"
    }
  }
};

// =========================================================================
// UTILITAS FORMAT & KALKULASI BIAYA OTOMATIS
// =========================================================================
window.SPMB_UTILS = {
  formatRupiah(amount) {
    return "Rp " + Number(amount || 0).toLocaleString("id-ID");
  },
  getProgramTotal(program, genderKey) {
    if (!program) return 0;
    if (Array.isArray(program.components) && program.components.length > 0) {
      return program.components.reduce((sum, item) => {
        if (item.optional) return sum;
        return sum + Number(item[genderKey] || 0);
      }, 0);
    }
    return Number((program.total && program.total[genderKey]) || 0);
  },
  calculateEstimate(unitKey, programKey, jalurId, gender) {
    const unit = window.SPMB_DATA[unitKey];
    if (!unit) return null;
    const progKey = unit.programs[programKey] ? programKey : unit.defaultProgram;
    const program = unit.programs[progKey];
    const rawJalur = unit.jalur.find((j) => j.id === jalurId) || unit.jalur[0];
    const isPromoExpired =
      rawJalur.promoEnd && Date.now() > new Date(rawJalur.promoEnd).getTime();
    const jalur =
      isPromoExpired && rawJalur.expiredFallback
        ? { ...rawJalur, ...rawJalur.expiredFallback }
        : rawJalur;
    const gKey = gender === "Perempuan" || gender === "putri" ? "putri" : "putra";
    const baseTotal = this.getProgramTotal(program, gKey);
    let discountAmount = 0;
    let finalTotal = baseTotal;
    let discountLabel = "";
    if (jalur.discountType === "percent_total") {
      discountAmount = Math.round((baseTotal * jalur.discountValue) / 100);
      finalTotal = Math.max(0, baseTotal - discountAmount);
      discountLabel = `Potongan ${jalur.discountValue}%`;
    } else if (jalur.discountType === "fixed") {
      discountAmount = jalur.discountValue;
      finalTotal = Math.max(0, baseTotal - discountAmount);
      discountLabel = `Potongan ${this.formatRupiah(discountAmount)}`;
    } else if (jalur.discountType === "cashback") {
      discountAmount = jalur.discountValue;
      finalTotal = Math.max(0, baseTotal - discountAmount);
      discountLabel = `Cashback ${this.formatRupiah(discountAmount)} saat pelunasan`;
    }
    return {
      unit,
      programKey: progKey,
      program,
      jalur,
      genderKey: gKey,
      baseTotal,
      discountAmount,
      finalTotal,
      discountLabel,
      minDaftarUlang: program.minDaftarUlang ? program.minDaftarUlang[gKey] : null
    };
  }
};

// =========================================================================
// INISIALISASI GLOBAL SAAT DOM SIAP
// =========================================================================
document.addEventListener("DOMContentLoaded", () => {
  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }

  // Sembunyikan otomatis elemen promo statis jika melewati batas tanggal
  document.querySelectorAll("[data-promo-end]").forEach((el) => {
    const endMs = new Date(el.getAttribute("data-promo-end")).getTime();
    if (!Number.isNaN(endMs) && Date.now() > endMs) {
      el.classList.add("hidden");
    }
  });

  // Mobile Navigation Toggle
  const mobileMenuBtn = document.getElementById("mobile-menu-btn");
  const mobileMenu = document.getElementById("mobile-menu");
  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
    document.querySelectorAll(".mobile-nav-link").forEach((link) => {
      link.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
      });
    });
  }

  // FAQ Accordion
  const faqTriggers = document.querySelectorAll(".faq-trigger");
  faqTriggers.forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const parent = trigger.closest(".faq-item");
      const content = parent.querySelector(".faq-content");
      const icon = parent.querySelector(".faq-icon");
      const isOpen = !content.classList.contains("hidden");
      document.querySelectorAll(".faq-item").forEach((item) => {
        item.querySelector(".faq-content").classList.add("hidden");
        item.querySelector(".faq-icon").classList.remove("rotate-180");
      });
      if (!isOpen) {
        content.classList.remove("hidden");
        icon.classList.add("rotate-180");
      }
    });
  });

  // Render Floating WA Modal & Balon Sapaan Mengambang
  renderWaAdminList();
  initFloatingWaGreeting();

  // Inisialisasi Eksplorasi Biaya Interaktif di index.html
  if (document.getElementById("cost-explorer")) {
    initCostExplorer();
  }
});

// =========================================================================
// EKSPLORASI BIAYA, JALUR, & PERSYARATAN INTERAKTIF (index.html)
// =========================================================================
function initCostExplorer() {
  const tabsContainer = document.getElementById("cost-unit-tabs");
  const programToggleWrap = document.getElementById("cost-program-toggle");
  const jalurSelect = document.getElementById("cost-jalur-select");
  const genderButtons = document.querySelectorAll("[data-cost-gender]");
  const tableBody = document.getElementById("cost-table-body");
  const summaryBox = document.getElementById("cost-summary-box");
  const jalurInfoBox = document.getElementById("cost-jalur-info");
  const reqListEl = document.getElementById("cost-requirements-list");
  const mapInfoEl = document.getElementById("cost-map-info");
  const unitHeadingEl = document.getElementById("cost-unit-heading");
  const unitQuotaEl = document.getElementById("cost-unit-quota");
  const ctaLinkEl = document.getElementById("cost-cta-daftar");

  const state = {
    unitKey: "SD IT",
    programKey: "reguler",
    jalurId: "reguler",
    gender: "putra"
  };

  function renderTabs() {
    tabsContainer.innerHTML = Object.keys(window.SPMB_DATA)
      .map((key) => {
        const active = key === state.unitKey;
        return `
          <button type="button" data-unit-tab="${key}"
            class="cost-tab-btn px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition whitespace-nowrap ${
              active
                ? "bg-emeraldPrimary text-white shadow-md"
                : "bg-white text-slate-700 border border-slate-200 hover:border-emeraldPrimary/50 hover:text-emeraldPrimary"
            }">
            ${window.SPMB_DATA[key].shortName}
          </button>
        `;
      })
      .join("");
    tabsContainer.querySelectorAll("[data-unit-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.unitKey = btn.dataset.unitTab;
        const unit = window.SPMB_DATA[state.unitKey];
        state.programKey = unit.defaultProgram;
        state.jalurId = unit.jalur[0].id;
        renderAll();
      });
    });
  }

  function renderProgramToggle() {
    const unit = window.SPMB_DATA[state.unitKey];
    if (!unit.hasProgram) {
      programToggleWrap.classList.add("hidden");
      programToggleWrap.innerHTML = "";
      return;
    }
    programToggleWrap.classList.remove("hidden");
    programToggleWrap.innerHTML = Object.entries(unit.programs)
      .map(([pKey, pVal]) => {
        const active = pKey === state.programKey;
        return `
          <button type="button" data-program-btn="${pKey}"
            class="flex-1 py-2.5 px-3 rounded-xl text-xs sm:text-sm font-bold transition ${
              active
                ? "bg-amberAccent text-white shadow-sm"
                : "bg-slate-100 text-slate-700 hover:bg-slate-200"
            }">
            ${pVal.label}
          </button>
        `;
      })
      .join("");
    programToggleWrap.querySelectorAll("[data-program-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.programKey = btn.dataset.programBtn;
        renderAll();
      });
    });
  }

  function renderJalurDropdown() {
    const unit = window.SPMB_DATA[state.unitKey];
    jalurSelect.innerHTML = unit.jalur
      .map(
        (j) =>
          `<option value="${j.id}" ${j.id === state.jalurId ? "selected" : ""}>${j.label}</option>`
      )
      .join("");
  }

  function updateGenderButtons() {
    const unit = window.SPMB_DATA[state.unitKey];
    genderButtons.forEach((btn) => {
      const g = btn.dataset.costGender;
      btn.textContent = unit.genderLabels[g];
      if (g === state.gender) {
        btn.className =
          "flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-emeraldPrimary text-white shadow-sm transition";
      } else {
        btn.className =
          "flex-1 py-2 px-3 rounded-xl text-xs font-bold bg-slate-100 text-slate-700 hover:bg-slate-200 transition";
      }
    });
  }

  function renderDetails() {
    const calc = window.SPMB_UTILS.calculateEstimate(
      state.unitKey,
      state.programKey,
      state.jalurId,
      state.gender
    );
    if (!calc) return;
    const {
      unit,
      program,
      jalur,
      genderKey,
      baseTotal,
      discountAmount,
      finalTotal,
      discountLabel,
      minDaftarUlang
    } = calc;

    unitHeadingEl.textContent = unit.hasProgram
      ? `${unit.nama} — Program ${program.label}`
      : unit.nama;
    unitQuotaEl.textContent = unit.quotaNote;

    tableBody.innerHTML = program.components
      .map((item, idx) => {
        const valPutra = item.optional ? "Pilihan (Opsional)" : window.SPMB_UTILS.formatRupiah(item.putra);
        const valPutri = item.optional ? "Pilihan (Opsional)" : window.SPMB_UTILS.formatRupiah(item.putri);
        const cicilBadge = item.cicil6Bln
          ? `<span class="inline-block ml-1.5 px-2 py-0.5 rounded-full bg-amber-100 text-amberAccent text-[10px] font-bold">Cicil 6 Bln</span>`
          : "";
        const noteHtml = item.note
          ? `<span class="block text-[11px] text-slate-500 mt-0.5">${item.note}</span>`
          : "";
        return `
          <tr class="hover:bg-slate-50/80 transition">
            <td class="px-4 py-3 text-slate-500 font-semibold text-xs">${idx + 1}</td>
            <td class="px-4 py-3 text-slate-800 font-semibold text-xs sm:text-sm">
              ${item.name}${cicilBadge}${noteHtml}
            </td>
            <td class="px-4 py-3 text-right font-semibold text-xs sm:text-sm whitespace-nowrap ${
              genderKey === "putra" ? "text-emeraldPrimary bg-emerald-50/40" : "text-slate-600"
            }">${valPutra}</td>
            <td class="px-4 py-3 text-right font-semibold text-xs sm:text-sm whitespace-nowrap ${
              genderKey === "putri" ? "text-emeraldPrimary bg-emerald-50/40" : "text-slate-600"
            }">${valPutri}</td>
          </tr>
        `;
      })
      .join("");

    const totalPutra = window.SPMB_UTILS.getProgramTotal(program, "putra");
    const totalPutri = window.SPMB_UTILS.getProgramTotal(program, "putri");
    tableBody.innerHTML += `
      <tr class="bg-slate-100/90 font-extrabold text-slate-900 border-t-2 border-slate-300">
        <td colspan="2" class="px-4 py-3.5 text-xs sm:text-sm uppercase tracking-wide">Total Biaya Daftar Ulang (Normal)</td>
        <td class="px-4 py-3.5 text-right text-xs sm:text-sm whitespace-nowrap">${window.SPMB_UTILS.formatRupiah(totalPutra)}</td>
        <td class="px-4 py-3.5 text-right text-xs sm:text-sm whitespace-nowrap">${window.SPMB_UTILS.formatRupiah(totalPutri)}</td>
      </tr>
    `;

    jalurInfoBox.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
        <span class="text-xs font-extrabold text-slate-900">${jalur.label}</span>
        <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amberAccent text-[11px] font-bold">${jalur.badge}</span>
      </div>
      <p class="text-xs text-slate-600 leading-relaxed">${jalur.summary}</p>
      <p class="text-[11px] text-slate-500 mt-1.5"><strong>Syarat:</strong> ${jalur.syarat}</p>
      ${
        jalur.extraNote
          ? `<p class="text-[11px] text-emeraldPrimary font-semibold mt-1">★ ${jalur.extraNote}</p>`
          : ""
      }
    `;

    const isCashback = jalur.discountType === "cashback";
    const smaExtra =
      unit.key === "SMA IT"
        ? `
          <div class="mt-3 pt-3 border-t border-emerald-200/70 space-y-1 text-[11px] text-emerald-900">
            ${
              minDaftarUlang
                ? `<p>• Minimal Pembayaran Daftar Ulang Pertama (Reguler): <strong>${window.SPMB_UTILS.formatRupiah(minDaftarUlang)}</strong></p>`
                : ""
            }
            <p>• <strong>Bonus Pelunasan Langsung:</strong> Bonus <strong>Rp 100.000</strong> bila membayar daftar ulang langsung lunas.</p>
          </div>
        `
        : "";

    summaryBox.innerHTML = `
      <div class="flex items-center justify-between text-xs text-emerald-900 mb-1">
        <span>Biaya Formulir Pendaftaran</span>
        <span class="px-2 py-0.5 rounded-full bg-emeraldPrimary text-white font-extrabold">GRATIS (Rp 0)</span>
      </div>
      <div class="flex items-center justify-between text-xs text-slate-700 mt-2">
        <span>Total Normal (${unit.genderLabels[genderKey]})</span>
        <span class="font-bold ${discountAmount > 0 && !isCashback ? "line-through text-slate-400" : ""}">${window.SPMB_UTILS.formatRupiah(baseTotal)}</span>
      </div>
      ${
        discountAmount > 0
          ? `<div class="flex items-center justify-between text-xs text-amber-800 font-bold mt-1">
              <span>${discountLabel}</span>
              <span>- ${window.SPMB_UTILS.formatRupiah(discountAmount)}</span>
            </div>`
          : ""
      }
      <div class="flex items-baseline justify-between mt-3 pt-3 border-t border-emerald-200">
        <span class="text-xs font-extrabold uppercase text-emeraldPrimary">
          ${isCashback ? "Estimasi Efektif Setelah Cashback" : "Estimasi Daftar Ulang"}
        </span>
        <span class="text-xl sm:text-2xl font-extrabold text-emeraldPrimary">
          ${finalTotal === 0 ? "GRATIS (Rp 0)" : window.SPMB_UTILS.formatRupiah(finalTotal)}
        </span>
      </div>
      ${smaExtra}
    `;

    reqListEl.innerHTML = unit.requirements
      .map(
        (req) => `
          <li class="flex items-start gap-2 text-xs text-slate-700">
            <span class="w-1.5 h-1.5 rounded-full bg-emeraldPrimary mt-1.5 shrink-0"></span>
            <span>${req}</span>
          </li>
        `
      )
      .join("");

    if (unit.mapColor) {
      mapInfoEl.classList.remove("hidden");
      mapInfoEl.innerHTML = `
        <strong class="block text-slate-900 mb-1">Ketentuan Map Berkas Fisik:</strong>
        <span class="block">• Putra: <strong>${unit.mapColor.putra}</strong></span>
        <span class="block">• Putri: <strong>${unit.mapColor.putri}</strong></span>
      `;
    } else {
      mapInfoEl.classList.add("hidden");
    }

    const params = new URLSearchParams({
      jenjang: state.unitKey,
      program: state.programKey,
      jalur: state.jalurId
    });
    ctaLinkEl.href = `daftar.html?${params.toString()}`;
  }

  function renderAll() {
    renderTabs();
    renderProgramToggle();
    renderJalurDropdown();
    updateGenderButtons();
    renderDetails();
  }

  jalurSelect.addEventListener("change", (e) => {
    state.jalurId = e.target.value;
    renderDetails();
  });

  genderButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      state.gender = btn.dataset.costGender;
      updateGenderButtons();
      renderDetails();
    });
  });

  renderAll();
}

// =========================================================================
// FLOATING WHATSAPP MODAL & BALON SAPAAN MENGAMBANG
// =========================================================================
function renderWaAdminList() {
  const container = document.getElementById("wa-admin-list");
  if (!container) return;
  const defaultText = encodeURIComponent(
    "Assalamu'alaikum Admin SPMB SIT Al-Kautsar Mukomuko, saya ingin bertanya mengenai pendaftaran TA 2027/2028."
  );
  container.innerHTML = Object.entries(window.SPMB_ADMINS)
    .map(([jenjang, info]) => {
      const url = `https://wa.me/${info.phone}?text=${defaultText}`;
      return `
        <a href="${url}" target="_blank" rel="noopener noreferrer"
           class="flex items-center justify-between p-2.5 rounded-xl bg-slate-50 hover:bg-emerald-50 border border-slate-200 hover:border-emeraldPrimary/40 transition">
          <div>
            <span class="block font-bold text-slate-800 text-xs">${info.label}</span>
            <span class="block text-[11px] text-slate-500">Jenjang ${jenjang}</span>
          </div>
          <span class="px-2.5 py-1 rounded-lg bg-emerald-600 text-white text-[11px] font-bold">Chat</span>
        </a>
      `;
    })
    .join("");
}

function initFloatingWaGreeting() {
  const waModal = document.getElementById("wa-modal");
  if (!waModal || !waModal.parentElement) return;
  if (!document.getElementById("wa-floating-greeting-style")) {
    const styleEl = document.createElement("style");
    styleEl.id = "wa-floating-greeting-style";
    styleEl.textContent = `
      @keyframes waGentleFloat {
        0%, 100% { transform: translateY(0px); }
        50% { transform: translateY(-6px); }
      }
      @keyframes waGreetingAppear {
        from { opacity: 0; transform: translateY(10px) scale(0.95); }
        to { opacity: 1; transform: translateY(0px) scale(1); }
      }
      .wa-greeting-bubble {
        animation: waGreetingAppear 0.5s ease-out forwards, waGentleFloat 3.4s ease-in-out 0.5s infinite;
      }
      .wa-greeting-bubble:hover {
        animation-play-state: paused;
      }
    `;
    document.head.appendChild(styleEl);
  }
  if (document.getElementById("wa-greeting-bubble")) return;
  const bubble = document.createElement("div");
  bubble.id = "wa-greeting-bubble";
  bubble.className = "wa-greeting-bubble relative ml-auto mb-3.5 w-64 sm:w-72 bg-white/95 backdrop-blur-md border border-emerald-200 rounded-2xl p-3.5 shadow-xl shadow-emerald-950/10 cursor-pointer group transition hover:border-emerald-400";
  bubble.setAttribute("role", "button");
  bubble.setAttribute("tabindex", "0");
  bubble.setAttribute("aria-label", "Buka bantuan WhatsApp Admin SPMB");
  bubble.innerHTML = `
    <button type="button" id="wa-greeting-close" aria-label="Tutup sapaan"
      class="absolute top-2 right-2 w-5 h-5 rounded-full text-slate-400 hover:text-slate-600 hover:bg-slate-100 flex items-center justify-center text-xs font-bold transition">
      &times;
    </button>
    <div class="flex items-start gap-2.5 pr-4">
      <span class="relative flex h-2.5 w-2.5 mt-1.5 shrink-0">
        <span class="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
        <span class="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-600"></span>
      </span>
      <div>
        <p class="text-[11px] font-extrabold text-emeraldPrimary tracking-wide">
          Assalamu'alaikum Ayah/Bunda
        </p>
        <p class="text-xs text-slate-600 leading-relaxed mt-0.5">
          Jangan sungkan menghubungi kami. Tim kami <strong class="text-slate-800 font-semibold">siap membantu</strong> informasi pendaftaran.
        </p>
      </div>
    </div>
    <!-- Ekor balon menunjuk ke tombol Bantuan Admin -->
    <div class="w-3 h-3 bg-white border-r border-b border-emerald-200 rotate-45 absolute -bottom-1.5 right-6 group-hover:border-emerald-400 transition"></div>
  `;
  bubble.addEventListener("click", (e) => {
    if (e.target && e.target.id === "wa-greeting-close") {
      e.stopPropagation();
      bubble.remove();
      return;
    }
    openWaModal();
  });
  bubble.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      openWaModal();
    }
  });
  waModal.insertAdjacentElement("afterend", bubble);
}

function toggleWaModal() {
  const modal = document.getElementById("wa-modal");
  const bubble = document.getElementById("wa-greeting-bubble");
  if (modal) {
    const willOpen = modal.classList.contains("hidden");
    modal.classList.toggle("hidden");
    if (bubble) {
      bubble.classList.toggle("hidden", willOpen);
    }
  }
}

function openWaModal() {
  const modal = document.getElementById("wa-modal");
  const bubble = document.getElementById("wa-greeting-bubble");
  if (modal) {
    modal.classList.remove("hidden");
  }
  if (bubble) {
    bubble.classList.add("hidden");
  }
}

// ==================== SINKRONISASI KUOTA REAL-TIME (ANTI-CACHE) ====================
const SPMB_QUOTA_API = 'https://script.google.com/macros/s/AKfycbwDNWR5TgD1mBj8al4muPEyov_rG1Bs2rW6xesoXWzAi5DytmfzdVm6F6872zpy0EI-zw/exec';

async function syncLiveQuotas() {
  const badges = document.querySelectorAll('[data-kuota-badge]');
  if (!badges.length) return;
  try {
    const res = await fetch(`${SPMB_QUOTA_API}?action=getQuotas&t=${Date.now()}`, {
      cache: 'no-store'
    });
    const data = await res.json();
    if (!data.success || !data.quotas) return;
    window.LIVE_SPMB_QUOTAS = data.quotas;
    badges.forEach((badge) => {
      const unit = badge.getAttribute('data-kuota-badge');
      const info = data.quotas[unit];
      if (!info || typeof info.sisa !== 'number') return;
      if (info.sisa <= 0) {
        badge.textContent = 'Kuota Penuh';
        badge.className = 'px-3 py-1 rounded-full bg-red-50 border border-red-200 text-red-700 text-xs font-extrabold';
        const btn = document.querySelector(`[data-kuota-btn="${unit}"]`);
        if (btn) {
          btn.removeAttribute('href');
          btn.className = 'mt-6 w-full py-3.5 px-5 rounded-xl bg-slate-300 text-slate-600 font-bold text-sm cursor-not-allowed flex items-center justify-center gap-2';
          btn.innerHTML = '<span>Kuota Terpenuhi</span>';
        }
      } else if (info.terverifikasi > 0) {
        badge.textContent = `Sisa Kuota: ${info.sisa} Siswa`;
      } else {
        badge.textContent = `Kuota ${info.sisa} Siswa`;
      }
    });
  } catch (err) {
    console.error('Gagal memuat kuota live:', err);
  }
}

document.addEventListener('DOMContentLoaded', syncLiveQuotas);
