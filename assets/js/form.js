/**
 * FORM.JS - PORTAL PENDAFTARAN & CEK STATUS SPMB 2027/2028
 * SIT AL-KAUTSAR MUKOMUKO
 */
const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwDNWR5TgD1mBj8al4muPEyov_rG1Bs2rW6xesoXWzAi5DytmfzdVm6F6872zpy0EI-zw/exec';

function isAlumniBookingJalur(jalurId) {
  const j = String(jalurId || '').trim().toLowerCase();
  return j.includes('alumni') && j.includes('50%');
}

function getEffectiveJalur(jalurObj) {
  if (!jalurObj) return null;
  const isPromoExpired =
    jalurObj.promoEnd && Date.now() > new Date(jalurObj.promoEnd).getTime();
  return isPromoExpired && jalurObj.expiredFallback
    ? { ...jalurObj, ...jalurObj.expiredFallback }
    : jalurObj;
}

const JALUR_PARAM_MAP = {
  'PAUD IT 1': { reguler: 'Reguler' },
  'PAUD IT 2': { reguler: 'Reguler' },
  'SD IT': {
    reguler: 'Reguler',
    alumni_paud: 'Alumni PAUD IT (50%)',
    saudara_kandung: 'Kakak Beradik'
  },
  'SMP IT': {
    reguler: 'Reguler',
    alumni_sdit: 'Alumni SDIT (50%)',
    prestasi: 'Prestasi Akademik / Tahfizh',
    kakak_beradik: 'Kakak Beradik',
    afirmasi: 'Beasiswa Yatim / Dhuafa',
    yatim_piatu: 'Beasiswa Yatim / Dhuafa'
  },
  'SMA IT': {
    reguler: 'Reguler',
    alumni_smpit_50: 'Alumni SMPIT (50%)',
    prestasi: 'Prestasi / Tahfizh',
    saudara_kandung: 'Kakak Beradik',
    beasiswa_dhuafa: 'Beasiswa Yatim / Dhuafa'
  }
};

const UNIT_DISPLAY_NAMES = {
  'PAUD IT 1': 'PAUD IT 1 Al-Kautsar',
  'PAUD IT 2': 'PAUD IT 2 Al-Kautsar',
  'SD IT': 'SDIT Al-Kautsar',
  'SMP IT': 'SMPIT Al-Kautsar',
  'SMA IT': 'SMAIT Al-Kautsar'
};

const WA_GROUP_LINKS = {
  'SD IT': 'https://chat.whatsapp.com/HXlxzr4yyzL6KnzPNsswlL?s=cl&p=a&iam=2',
  'SMP IT': 'https://chat.whatsapp.com/IPJtpa5bPliC6YwzPvjHKh?s=sw&p=a&iam=2'
};

const UNIT_DATA = {
  'PAUD IT 1': {
    prefix: 'PAUD1',
    kuota: 82,
    hasProgram: false,
    jalur: [
      { id: 'Reguler', label: 'Jalur Reguler (Umum)', info: 'Biaya daftar ulang normal (Putra Rp 2.740.000 / Putri Rp 2.775.000). Formulir pendaftaran GRATIS.', estPutra: 'Rp 2.740.000', estPutri: 'Rp 2.775.000' },
      { id: 'Kakak Beradik', label: 'Jalur Kakak Beradik', info: 'Keringanan khusus bagi calon murid yang memiliki kakak/adik aktif di SIT Al-Kautsar Mukomuko.', estPutra: 'Sesuai Ketentuan Yayasan', estPutri: 'Sesuai Ketentuan Yayasan' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Usia minimal sesuai kelompok bermain / TK',
      'Menyerahkan berkas fisik saat jadwal observasi di sekolah'
    ]
  },
  'PAUD IT 2': {
    prefix: 'PAUD2',
    kuota: 50,
    hasProgram: false,
    jalur: [
      { id: 'Reguler', label: 'Jalur Reguler (Umum)', info: 'Biaya daftar ulang normal (Putra Rp 2.720.000 / Putri Rp 2.755.000). Formulir pendaftaran GRATIS.', estPutra: 'Rp 2.720.000', estPutri: 'Rp 2.755.000' },
      { id: 'Kakak Beradik', label: 'Jalur Kakak Beradik', info: 'Keringanan khusus bagi calon murid yang memiliki Kakak Beradik aktif di SIT Al-Kautsar Mukomuko.', estPutra: 'Sesuai Ketentuan Yayasan', estPutri: 'Sesuai Ketentuan Yayasan' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Menyerahkan berkas fisik saat jadwal observasi di sekolah'
    ]
  },
  'SD IT': {
    prefix: 'SD',
    kuota: 112,
    hasProgram: false,
    jalur: [
      {
        id: 'Reguler',
        label: 'Jalur Reguler (Umum)',
        info: 'Potongan Dana Pengembangan hingga Rp 1.000.000 (berlaku s.d. 30 Januari 2027). Biaya normal Putra Rp 6.950.000 / Putri Rp 7.000.000. Sudah termasuk 5 stel seragam.',
        estPutra: 'Rp 5.950.000',
        estPutri: 'Rp 6.000.000',
        promoEnd: '2027-01-30T23:59:59+07:00',
        expiredFallback: {
          info: 'Biaya daftar ulang normal (Putra Rp 6.950.000 / Putri Rp 7.000.000). Sudah termasuk 5 stel seragam.',
          estPutra: 'Rp 6.950.000',
          estPutri: 'Rp 7.000.000'
        }
      },
      //==={ id: 'Alumni PAUD IT (50%)', label: 'Jalur Alumni PAUD IT Al-Kautsar (Potongan 50%)', info: 'Potongan 50% biaya daftar ulang bagi alumni PAUD IT Al-Kautsar (periode promo 2–30 Jan 2027). Wajib Booking Seat minimal Rp 1.000.000.', estPutra: 'Rp 3.475.000', estPutri: 'Rp 3.500.000' },
      { id: 'Kakak Beradik', label: 'Jalur Kakak Beradik', info: 'Potongan Dana Pengembangan hingga Rp 1.000.000 bagi calon murid yang memiliki Kakak Beradik aktif di SIT Al-Kautsar.', estPutra: 'Rp 5.950.000', estPutri: 'Rp 6.000.000' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Surat Keterangan NISN dari TK/PAUD (jika ada)',
      'Map plastik berlubang warna MERAH (Putra) atau HIJAU (Putri) saat penyerahan berkas fisik'
    ]
  },
  'SMP IT': {
    prefix: 'SMP',
    kuota: 96,
    hasProgram: true,
    jalur: [
      { id: 'Reguler', label: 'Jalur Reguler (Umum)', info: 'Full Day mulai Rp 8.310.000 • Boarding mulai Rp 8.860.000.', estPutra: 'Rp 8.310.000 (FD) / Rp 8.860.000 (BD)', estPutri: 'Rp 8.790.000 (FD) / Rp 9.340.000 (BD)' },
      { id: 'Alumni SDIT (50%)', label: 'Jalur Alumni SDIT Al-Kautsar (Potongan 50%)', info: 'Potongan 50% biaya daftar ulang khusus Alumni SDIT Al-Kautsar (2–31 Jan 2027). Wajib Booking Seat minimal Rp 1.000.000.', estPutra: 'Mulai Rp 4.155.000', estPutri: 'Mulai Rp 4.395.000' },
      { id: 'Prestasi Akademik / Tahfizh', label: 'Jalur Prestasi (Piagam / Tahfizh)', info: 'Bebas Uang Bangunan Rp 2.000.000. Lampirkan piagam kejuaraan kabupaten/provinsi atau sertifikat tahfizh minimal 1 juz.', estPutra: 'Mulai Rp 6.310.000', estPutri: 'Mulai Rp 6.790.000' },
      { id: 'Kakak Beradik', label: 'Jalur Kakak Beradik (SIT Al-Kautsar)', info: 'Potongan 50% Dana Bangunan sebesar Rp 1.000.000 dengan melampirkan fotokopi KK.', estPutra: 'Mulai Rp 7.310.000', estPutri: 'Mulai Rp 7.790.000' },
      { id: 'Beasiswa Yatim / Dhuafa', label: 'Jalur Afirmasi / Beasiswa Yatim Piatu & Dhuafa', info: 'Keringanan Rp 3.500.000 (Afirmasi) hingga Beasiswa 100% (Yatim Piatu) sesuai hasil survei & verifikasi.', estPutra: 'Sesuai Verifikasi Beasiswa', estPutri: 'Sesuai Verifikasi Beasiswa' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Fotokopi Raport kelas 5 & 6 / SKL SD',
      'Sertifikat Prestasi / Tahfizh atau SKTM (khusus jalur prestasi/beasiswa)'
    ]
  },
  'SMA IT': {
    prefix: 'SMA',
    kuota: 60,
    hasProgram: true,
    jalur: [
      { id: 'Reguler', label: 'Jalur Reguler (Umum)', info: 'Full Day mulai Rp 8.700.000 • Boarding mulai Rp 10.300.000 (dapat dicicil 6 bulan, bonus lunas Rp 100.000).', estPutra: 'Rp 8.700.000 (FD) / Rp 10.300.000 (BD)', estPutri: 'Rp 8.900.000 (FD) / Rp 10.500.000 (BD)' },
      { id: 'Alumni SMPIT (50%)', label: 'Jalur Alumni SMPIT Al-Kautsar (Potongan 50%)', info: 'Potongan 50% biaya daftar ulang bagi Alumni SMPIT Al-Kautsar (kuota promo 10 siswa, 2–30 Jan 2027). Wajib Booking Seat minimal Rp 1.000.000.', estPutra: 'Mulai Rp 4.350.000', estPutri: 'Mulai Rp 4.450.000' },
      { id: 'Prestasi / Tahfizh', label: 'Jalur Reguler Prestasi (Provinsi / Peringkat / Tahfizh 3 Juz)', info: 'Potongan Dana Pengembangan Rp 1.000.000 dengan melampirkan piagam/raport/sertifikat tahfizh.', estPutra: 'Mulai Rp 7.700.000', estPutri: 'Mulai Rp 7.900.000' },
      { id: 'Kakak Beradik', label: 'Kakak Beradik di SIT Al-Kautsar', info: 'Potongan Dana Pengembangan Rp 1.250.000 dengan melampirkan fotokopi KK.', estPutra: 'Mulai Rp 7.450.000', estPutri: 'Mulai Rp 7.650.000' },
      { id: 'Beasiswa Yatim / Dhuafa', label: 'Beasiswa Kurang Mampu (Yatim / Piatu / Dhuafa)', info: 'Keringanan hingga 100% biaya daftar ulang untuk kuota 5 orang.', estPutra: 'Sesuai Verifikasi Beasiswa', estPutri: 'Sesuai Verifikasi Beasiswa' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Fotokopi Raport SMP / SKL & Pas foto 3x4 hitam putih 3 lembar',
      'Map plastik berlubang warna BIRU (Putra) atau KUNING (Putri) saat penyerahan berkas fisik'
    ]
  }
};

let currentStep = 1;
let resumeRegId = null;
let resumeRecord = null;

const STEP_LABELS = {
  1: { text: 'Langkah 1 dari 4: Pilihan Jenjang, Program & Jalur', pct: '25%' },
  2: { text: 'Langkah 2 dari 4: Biodata Calon Murid', pct: '50%' },
  3: { text: 'Langkah 3 dari 4: Data Orang Tua / Wali & Domisili', pct: '75%' },
  4: { text: 'Langkah 4 dari 4: Berkas & Konfirmasi Pendaftaran', pct: '100%' }
};

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();
  if (document.getElementById('spmb-form')) {
    initRegistrationPage();
  }
  if (document.getElementById('status-search-form')) {
    initCekStatusPage();
  }
});

/* ==========================================================================
   BAGIAN 1: LOGIKA HALAMAN PENDAFTARAN (daftar.html)
   ========================================================================== */
function lockSelectedJenjang(jenjangValue) {
  const cfg = UNIT_DATA[jenjangValue];
  if (!cfg) return;
  const displayName = UNIT_DISPLAY_NAMES[jenjangValue] || jenjangValue;
  document.getElementById('jenjang-select-wrapper')?.classList.add('hidden');
  const lockedCard = document.getElementById('locked-jenjang-card');
  if (lockedCard) {
    lockedCard.classList.remove('hidden');
    document.getElementById('locked-jenjang-label').textContent = displayName;
    document.getElementById('locked-jenjang-kuota').textContent = `Kuota Awal: ${cfg.kuota} Siswa • Formulir GRATIS`;
  }
  const mainHeading = document.getElementById('main-page-title');
  if (mainHeading) mainHeading.textContent = `Pendaftaran ${displayName} TA 2027/2028`;
  const step1Title = document.getElementById('step1-title');
  const step1Sub = document.getElementById('step1-subtitle');
  if (step1Title) {
    step1Title.textContent = cfg.hasProgram
      ? '1. Pilihan Program & Jalur Pendaftaran'
      : '1. Pilihan Gelombang & Jalur Pendaftaran';
  }
  if (step1Sub) {
    step1Sub.textContent = `Lengkapi pilihan ${cfg.hasProgram ? 'program (Full Day / Boarding), gelombang, dan ' : 'gelombang dan '}jalur pendaftaran untuk ${displayName}.`;
  }
}

function unlockJenjangSelect() {
  document.getElementById('locked-jenjang-card')?.classList.add('hidden');
  document.getElementById('jenjang-select-wrapper')?.classList.remove('hidden');
  const mainHeading = document.getElementById('main-page-title');
  if (mainHeading) mainHeading.textContent = 'Pendaftaran Murid Baru TA 2027/2028';
  const step1Title = document.getElementById('step1-title');
  const step1Sub = document.getElementById('step1-subtitle');
  if (step1Title) step1Title.textContent = '1. Pilihan Jenjang, Program & Jalur';
  if (step1Sub) step1Sub.textContent = 'Pilih jenjang pendidikan untuk memunculkan pilihan program dan jalur potongan yang sesuai.';
}

function initRegistrationPage() {
  const urlParams = new URLSearchParams(window.location.search);
  const regParam = urlParams.get('reg');
  const jenjangParam = urlParams.get('jenjang');
  const programParam = urlParams.get('program');
  const jalurParam = urlParams.get('jalur');
  bindRegistrationListeners();
  if (regParam) {
    loadResumeRegistration(regParam.trim());
    return;
  }
  if (jenjangParam && UNIT_DATA[jenjangParam]) {
    document.getElementById('wa-lookup-card')?.classList.add('hidden');
    document.getElementById('registration-container')?.classList.remove('hidden');
    const jenjangSelect = document.getElementById('jenjang');
    jenjangSelect.value = jenjangParam;
    handleJenjangChange();
    lockSelectedJenjang(jenjangParam);
    if (programParam && document.getElementById('program')) {
      document.getElementById('program').value = programParam;
    }
    const jalurEl = document.getElementById('jalur');
    if (jalurParam && jalurEl) {
      const mappedJalur =
        (JALUR_PARAM_MAP[jenjangParam] && JALUR_PARAM_MAP[jenjangParam][jalurParam]) ||
        jalurParam;
      const hasOption = Array.from(jalurEl.options).some((opt) => opt.value === mappedJalur);
      if (hasOption) {
        jalurEl.value = mappedJalur;
        updateJalurInfo();
      }
    }
    goToStep(1);
  }
}

function bindRegistrationListeners() {
  const btnCheckWa = document.getElementById('btn-check-wa');
  const lookupWaInput = document.getElementById('lookup_wa_input');
  const btnSkipLookup = document.getElementById('btn-skip-lookup');
  if (btnCheckWa) btnCheckWa.addEventListener('click', handleCheckWaLookup);
  if (lookupWaInput) {
    lookupWaInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        handleCheckWaLookup();
      }
    });
  }
  if (btnSkipLookup) {
    btnSkipLookup.addEventListener('click', () => {
      const typedWa = lookupWaInput ? lookupWaInput.value.trim() : '';
      if (typedWa && document.getElementById('no_wa')) {
        document.getElementById('no_wa').value = typedWa;
      }
      document.getElementById('wa-lookup-card')?.classList.add('hidden');
      document.getElementById('registration-container')?.classList.remove('hidden');
      unlockJenjangSelect();
      goToStep(1);
    });
  }
  document.getElementById('btn-change-jenjang')?.addEventListener('click', unlockJenjangSelect);
  document.getElementById('jenjang')?.addEventListener('change', handleJenjangChange);
  document.getElementById('program')?.addEventListener('change', updateJalurInfo);
  document.getElementById('jalur')?.addEventListener('change', updateJalurInfo);
  document.getElementById('btn-prev')?.addEventListener('click', () => {
    if (resumeRegId) return;
    if (currentStep > 1) goToStep(currentStep - 1);
  });
  document.getElementById('btn-next')?.addEventListener('click', () => {
    if (validateStep(currentStep)) {
      goToStep(currentStep + 1);
    }
  });
  document.getElementById('btn-save-draft')?.addEventListener('click', () => {
    submitRegistration(true);
  });
  document.getElementById('spmb-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    submitRegistration(false);
  });
}

async function handleCheckWaLookup() {
  const inputEl = document.getElementById('lookup_wa_input');
  const resultsBox = document.getElementById('wa-lookup-results');
  const btn = document.getElementById('btn-check-wa');
  const waVal = inputEl.value.replace(/\D/g, '');
  if (waVal.length < 9) {
    alert('Masukkan nomor WhatsApp yang valid (minimal 9 digit).');
    inputEl.focus();
    return;
  }
  btn.disabled = true;
  btn.innerHTML = '<span>Mengecek...</span>';
  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?action=checkWa&no_wa=${encodeURIComponent(waVal)}`);
    const data = await res.json();
    if (data.success && data.found && data.records.length > 0) {
      resultsBox.classList.remove('hidden');
      let html = `
        <div class="p-3.5 rounded-xl bg-slate-100 border border-slate-300 text-xs text-slate-800">
          <strong>Ditemukan ${data.records.length} riwayat pendaftaran</strong> yang terhubung dengan nomor WhatsApp ini:
        </div>
      `;
      data.records.forEach((rec) => {
        const statusLower = String(rec.status || '').toLowerCase();
        const isVerified = statusLower.includes('terverifikasi') || statusLower.includes('calon siswa');
        const isRejected = statusLower.includes('ditolak');
        const isAlumni50 = Boolean(rec.is_alumni_booking) || isAlumniBookingJalur(rec.jalur);
        const needsBookingUpload = isAlumni50 && (!rec.has_bukti_tf || isRejected);
        const needsMissingDocs = !rec.has_kk || !rec.has_pendukung;
        let cardBorder = 'border-emerald-300 bg-surface';
        let badgeStyle = 'bg-emeraldPrimary text-white';
        if (isRejected) {
          cardBorder = 'border-2 border-red-500 bg-red-50/40';
          badgeStyle = 'bg-red-600 text-white';
        } else if (!isVerified) {
          cardBorder = 'border-2 border-orange-400 bg-orange-50/50';
          badgeStyle = 'bg-orange-500 text-white';
        }
        let actionHtml = `
          <a
            href="cek-status.html?reg=${encodeURIComponent(rec.no_reg)}"
            class="px-4 py-2.5 rounded-xl border-2 border-emeraldPrimary text-emeraldPrimary hover:bg-emerald-50 text-xs font-bold transition shrink-0 text-center"
          >
            Lihat Detail Status →
          </a>
        `;
        if (needsBookingUpload) {
          actionHtml = `
            <button
              type="button"
              onclick="loadResumeRegistration('${rec.no_reg}')"
              class="px-4 py-2.5 rounded-xl ${isRejected ? 'bg-red-600 hover:bg-red-700' : 'bg-orange-600 hover:bg-orange-700'} text-white text-xs font-extrabold shadow transition shrink-0"
            >
              ${isRejected ? 'Upload Ulang Bukti TF →' : 'Upload Bukti TF (Step 4) →'}
            </button>
          `;
        } else if (needsMissingDocs) {
          actionHtml = `
            <div class="flex flex-col sm:flex-row gap-2 shrink-0">
              <button
                type="button"
                onclick="loadResumeRegistration('${rec.no_reg}')"
                class="px-3.5 py-2 rounded-xl bg-amberAccent hover:bg-amberHover text-white text-xs font-bold shadow transition"
              >
                Lengkapi Berkas →
              </button>
              <a
                href="cek-status.html?reg=${encodeURIComponent(rec.no_reg)}"
                class="px-3.5 py-2 rounded-xl border border-emeraldPrimary text-emeraldPrimary hover:bg-emerald-50 text-xs font-bold transition text-center"
              >
                Cek Status
              </a>
            </div>
          `;
        }
        html += `
          <div class="p-4 rounded-2xl border ${cardBorder} flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-md bg-slate-900 text-white text-xs font-extrabold">${rec.no_reg}</span>
                <span class="px-2.5 py-0.5 rounded-full ${badgeStyle} text-[11px] font-extrabold">${rec.status}</span>
              </div>
              <p class="text-sm font-extrabold text-slate-900 mt-1">${rec.nama_masked} • ${rec.jenjang}</p>
              <p class="text-xs text-slate-600">Jalur: ${rec.jalur} • Estimasi: ${rec.estimasi}</p>
            </div>
            ${actionHtml}
          </div>
        `;
      });
      html += `
        <div class="pt-2 text-right">
          <button type="button" onclick="startNewChildWithSameWa('${waVal}')" class="text-xs font-bold text-emeraldPrimary hover:underline">
            + Daftarkan Anak Lainnya dengan Nomor WA Ini (Mulai Langkah 1)
          </button>
        </div>
      `;
      resultsBox.innerHTML = html;
    } else {
      startNewChildWithSameWa(waVal);
    }
  } catch (err) {
    startNewChildWithSameWa(waVal);
  } finally {
    btn.disabled = false;
    btn.innerHTML = '<i data-lucide="search" class="w-4 h-4"></i><span>Cek &amp; Lanjutkan</span>';
    if (window.lucide) lucide.createIcons();
  }
}

function startNewChildWithSameWa(waVal) {
  resumeRegId = null;
  resumeRecord = null;
  document.getElementById('no_wa').value = waVal;
  document.getElementById('wa-lookup-card')?.classList.add('hidden');
  document.getElementById('registration-container')?.classList.remove('hidden');
  goToStep(1);
}

function showResumeLoadingState(noReg, errorMsg) {
  const loadingCard = document.getElementById('resume-loading-card');
  const titleEl = document.getElementById('resume-loading-title');
  const descEl = document.getElementById('resume-loading-desc');
  const actionsEl = document.getElementById('resume-loading-actions');
  const retryBtn = document.getElementById('btn-retry-resume');
  document.getElementById('wa-lookup-card')?.classList.add('hidden');
  document.getElementById('registration-container')?.classList.add('hidden');
  const mainHeading = document.getElementById('main-page-title');
  if (mainHeading) mainHeading.textContent = `Kelengkapan Berkas (${noReg})`;
  if (loadingCard) loadingCard.classList.remove('hidden');
  if (errorMsg) {
    if (titleEl) titleEl.textContent = 'Gagal Memuat Data Pendaftaran';
    if (descEl) descEl.textContent = errorMsg;
    if (actionsEl) actionsEl.classList.remove('hidden');
    if (retryBtn) retryBtn.onclick = () => loadResumeRegistration(noReg);
  } else {
    if (titleEl) titleEl.textContent = `Memuat Data ID ${noReg}...`;
    if (descEl) descEl.textContent = 'Mohon tunggu sebentar, sistem sedang menyiapkan formulir kelengkapan berkas Anda.';
    if (actionsEl) actionsEl.classList.add('hidden');
  }
}

async function loadResumeRegistration(noReg) {
  showResumeLoadingState(noReg, null);
  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?action=getReg&reg=${encodeURIComponent(noReg)}`);
    const data = await res.json();
    if (!data.success || !data.record) {
      showResumeLoadingState(noReg, data.message || `Data pendaftaran dengan ID ${noReg} tidak ditemukan di server.`);
      return;
    }
    const rec = data.record;
    resumeRegId = rec.no_reg;
    resumeRecord = rec;
    const statusLower = String(rec.status || '').toLowerCase();
    const isVerified = statusLower.includes('terverifikasi') || statusLower.includes('calon siswa');
    const isRejected = statusLower.includes('ditolak');
    const isWaitingAdmin = statusLower.includes('verifikasi admin');
    const banner = document.getElementById('resume-banner');
    const statusNoteEl = document.getElementById('resume-status-note');
    banner.classList.remove('hidden');
    if (isVerified) {
      banner.className = 'mb-6 p-4 sm:p-5 rounded-2xl bg-emerald-50 border-2 border-emeraldPrimary space-y-2';
      document.getElementById('resume-badge-status').className = 'px-3 py-1 rounded-full bg-emeraldPrimary text-white text-xs font-extrabold';
      if (statusNoteEl) {
        statusNoteEl.className = 'text-xs font-semibold text-emerald-900 leading-relaxed pt-1';
        statusNoteEl.textContent = '✓ Alhamdulillah, ananda sudah resmi terverifikasi sebagai Calon Siswa dan kuota kursi telah dikunci.';
      }
    } else if (isRejected) {
      banner.className = 'mb-6 p-4 sm:p-5 rounded-2xl bg-red-50 border-2 border-red-500 space-y-2';
      document.getElementById('resume-badge-status').className = 'px-3 py-1 rounded-full bg-red-600 text-white text-xs font-extrabold';
      if (statusNoteEl) {
        statusNoteEl.className = 'text-xs font-semibold text-red-900 leading-relaxed pt-1';
        statusNoteEl.textContent = '✕ Bukti transfer sebelumnya perlu diperbaiki. Silakan unggah ulang foto/PDF bukti transfer di bawah ini.';
      }
    } else {
      banner.className = 'mb-6 p-4 sm:p-5 rounded-2xl bg-orange-50 border-2 border-orange-500 space-y-2';
      document.getElementById('resume-badge-status').className = 'px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-extrabold';
      if (statusNoteEl) {
        statusNoteEl.className = 'text-xs font-semibold text-orange-950 leading-relaxed pt-1';
        statusNoteEl.textContent = isWaitingAdmin
          ? '⏳ Bukti transfer sudah diterima dan sedang dalam antrean verifikasi Admin SPMB. Anda tidak perlu mengunggah ulang bukti transfer.'
          : '⚠ Kuota promo Alumni 50% belum dikunci. Silakan lakukan transfer Booking Seat (min. Rp 1.000.000) dan unggah buktinya di bawah.';
      }
    }
    document.getElementById('resume-badge-reg').textContent = 'ID: ' + rec.no_reg;
    document.getElementById('resume-badge-status').textContent = rec.status;
    document.getElementById('resume-nama').textContent = `${rec.nama_lengkap || rec.nama_masked} (${rec.jenjang}${rec.program ? ' - ' + rec.program : ''})`;
    document.getElementById('resume-detail').textContent = `Jalur: ${rec.jalur} • Estimasi Daftar Ulang: ${rec.estimasi}`;
    if (rec.catatan_admin) {
      const catBox = document.getElementById('resume-catatan-box');
      catBox.classList.remove('hidden');
      catBox.textContent = 'Catatan Admin: ' + rec.catatan_admin;
    }
    configureResumeStep4(rec);
    renderStep4Requirements(rec.jenjang, rec.jalur);
    goToStep(4);
    document.getElementById('resume-loading-card')?.classList.add('hidden');
    document.getElementById('registration-container')?.classList.remove('hidden');
    if (window.lucide) lucide.createIcons();
  } catch (err) {
    showResumeLoadingState(noReg, 'Gagal terhubung ke server spreadsheet. Periksa koneksi internet Anda lalu coba lagi.');
  }
}

function configureResumeStep4(rec) {
  const statusLower = String(rec.status || '').toLowerCase();
  const isVerified = statusLower.includes('terverifikasi') || statusLower.includes('calon siswa');
  const isRejected = statusLower.includes('ditolak');
  const isAlumni50 = Boolean(rec.is_alumni_booking) || isAlumniBookingJalur(rec.jalur);
  const titleEl = document.getElementById('step4-title');
  const subEl = document.getElementById('step4-subtitle');
  const rekBox = document.getElementById('booking-rekening-box');
  const uploadBox = document.getElementById('booking-upload-box');
  const uploadedInfoBox = document.getElementById('booking-uploaded-info');
  const uploadedInfoIcon = document.getElementById('booking-uploaded-icon');
  const uploadedInfoTitle = document.getElementById('booking-uploaded-title');
  const uploadedInfoDesc = document.getElementById('booking-uploaded-desc');
  const btnDraft = document.getElementById('btn-save-draft');
  const btnSubmit = document.getElementById('btn-submit');
  const btnSubmitText = document.getElementById('btn-submit-text');
  const needsBuktiTf = isAlumni50 && (!rec.has_bukti_tf || isRejected);
  if (isAlumni50) {
    if (needsBuktiTf) {
      if (titleEl) titleEl.textContent = isRejected
        ? '4. Upload Ulang Bukti Transfer Booking Seat'
        : '4. Upload Bukti Transfer Booking Seat Alumni 50%';
      if (subEl) {
        subEl.innerHTML = 'Silakan transfer <strong>Booking Seat minimal Rp 1.000.000</strong> ke rekening resmi di bawah lalu unggah bukti transfernya untuk mengunci kuota promo 50%.';
      }
      rekBox?.classList.remove('hidden');
      uploadBox?.classList.remove('hidden');
      uploadedInfoBox?.classList.add('hidden');
    } else {
      if (titleEl) titleEl.textContent = '4. Status Pembayaran & Kelengkapan Berkas';
      if (subEl) {
        subEl.innerHTML = 'Bukti transfer Booking Seat Anda sudah tersimpan. Anda dapat memantau status verifikasi atau menyusulkan berkas administrasi yang belum diunggah.';
      }
      rekBox?.classList.add('hidden');
      uploadBox?.classList.add('hidden');
      if (uploadedInfoBox) {
        uploadedInfoBox.classList.remove('hidden');
        if (isVerified) {
          uploadedInfoBox.className = 'p-4 sm:p-5 rounded-2xl border-2 border-emeraldPrimary bg-emerald-50 text-emerald-950 mb-5 flex items-start gap-3';
          if (uploadedInfoIcon) {
            uploadedInfoIcon.className = 'shrink-0 mt-0.5 text-emeraldPrimary';
            uploadedInfoIcon.innerHTML = '<i data-lucide="check-circle-2" class="w-6 h-6"></i>';
          }
          if (uploadedInfoTitle) uploadedInfoTitle.textContent = `✓ Bukti Transfer Booking Seat Terverifikasi (${rec.nominal_tf || 'Min. Rp 1.000.000'})`;
          if (uploadedInfoDesc) uploadedInfoDesc.textContent = 'Pembayaran Booking Seat telah dikonfirmasi Admin SPMB dan otomatis menjadi pengurang total biaya daftar ulang.';
        } else {
          uploadedInfoBox.className = 'p-4 sm:p-5 rounded-2xl border-2 border-orange-400 bg-orange-50 text-orange-950 mb-5 flex items-start gap-3';
          if (uploadedInfoIcon) {
            uploadedInfoIcon.className = 'shrink-0 mt-0.5 text-orange-600';
            uploadedInfoIcon.innerHTML = '<i data-lucide="clock" class="w-6 h-6"></i>';
          }
          if (uploadedInfoTitle) uploadedInfoTitle.textContent = `✓ Bukti Transfer Booking Seat Sudah Terunggah (${rec.nominal_tf || 'Min. Rp 1.000.000'})`;
          if (uploadedInfoDesc) uploadedInfoDesc.textContent = 'Form upload bukti pembayaran telah dikunci karena file Anda sudah diterima dan sedang dalam antrean pengecekan mutasi oleh Admin SPMB.';
        }
      }
    }
  } else {
    if (titleEl) titleEl.textContent = '4. Lengkapi Berkas Susulan Pendaftaran';
    if (subEl) {
      subEl.innerHTML = 'Pendaftaran jalur ini <strong>GRATIS &amp; tanpa Booking Seat</strong>. Silakan unggah berkas susulan (Kartu Keluarga / Akta Kelahiran / Berkas Jalur) yang belum terunggah di bawah ini.';
    }
    rekBox?.classList.add('hidden');
    uploadBox?.classList.add('hidden');
    uploadedInfoBox?.classList.add('hidden');
  }
  document.getElementById('wrapper-berkas-menyusul')?.classList.add('hidden');
  const hasKk = Boolean(rec.has_kk);
  const hasPendukung = Boolean(rec.has_pendukung);
  const badgesContainer = document.getElementById('uploaded-docs-badges');
  const kkBadge = document.getElementById('uploaded-kk-info');
  const pendukungBadge = document.getElementById('uploaded-pendukung-info');
  const kkInputWrap = document.getElementById('wrapper-file-kk');
  const pendukungInputWrap = document.getElementById('wrapper-file-pendukung');
  if (badgesContainer) badgesContainer.classList.toggle('hidden', !hasKk && !hasPendukung);
  if (kkBadge) kkBadge.classList.toggle('hidden', !hasKk);
  if (pendukungBadge) pendukungBadge.classList.toggle('hidden', !hasPendukung);
  if (kkInputWrap) kkInputWrap.classList.toggle('hidden', hasKk);
  if (pendukungInputWrap) pendukungInputWrap.classList.toggle('hidden', hasPendukung);
  btnDraft?.classList.add('hidden');
  const hasMissingDocs = !hasKk || !hasPendukung;
  const canUploadAnything = needsBuktiTf || hasMissingDocs;
  const completeBox = document.getElementById('all-docs-complete-box');
  const gotoStatusBtn = document.getElementById('btn-goto-cek-status');
  if (gotoStatusBtn) gotoStatusBtn.href = `cek-status.html?reg=${encodeURIComponent(rec.no_reg)}`;
  if (!canUploadAnything) {
    btnSubmit?.classList.add('hidden');
    document.getElementById('statement-box')?.classList.add('hidden');
    completeBox?.classList.remove('hidden');
  } else {
    btnSubmit?.classList.remove('hidden');
    document.getElementById('statement-box')?.classList.remove('hidden');
    completeBox?.classList.add('hidden');
    if (btnSubmitText) {
      btnSubmitText.textContent = needsBuktiTf
        ? (isRejected ? 'Upload Ulang Bukti Transfer' : 'Upload Bukti Transfer & Konfirmasi')
        : 'Simpan Berkas Susulan';
    }
  }
}

function configureStep4Mode(isAlumni50) {
  const titleEl = document.getElementById('step4-title');
  const subEl = document.getElementById('step4-subtitle');
  const rekBox = document.getElementById('booking-rekening-box');
  const uploadBox = document.getElementById('booking-upload-box');
  const btnDraft = document.getElementById('btn-save-draft');
  const btnSubmit = document.getElementById('btn-submit');
  const btnSubmitText = document.getElementById('btn-submit-text');
  document.getElementById('booking-uploaded-info')?.classList.add('hidden');
  document.getElementById('uploaded-docs-badges')?.classList.add('hidden');
  document.getElementById('wrapper-berkas-menyusul')?.classList.remove('hidden');
  document.getElementById('wrapper-file-kk')?.classList.remove('hidden');
  document.getElementById('wrapper-file-pendukung')?.classList.remove('hidden');
  document.getElementById('all-docs-complete-box')?.classList.add('hidden');
  document.getElementById('statement-box')?.classList.remove('hidden');
  btnSubmit?.classList.remove('hidden');
  if (isAlumni50) {
    if (titleEl) titleEl.textContent = '4. Bukti Transfer Booking Seat Alumni 50% & Berkas';
    if (subEl) {
      subEl.innerHTML = 'Khusus jalur <strong>Alumni Potongan 50%</strong>, lakukan transfer <strong>Booking Seat minimal Rp 1.000.000</strong> (otomatis menjadi pengurang total daftar ulang) untuk mengunci kuota promo.';
    }
    rekBox?.classList.remove('hidden');
    uploadBox?.classList.remove('hidden');
    btnDraft?.classList.remove('hidden');
    if (btnSubmitText) btnSubmitText.textContent = 'Kirim Pendaftaran & Bukti TF';
  } else {
    if (titleEl) titleEl.textContent = '4. Kelengkapan Berkas & Kirim Formulir';
    if (subEl) {
      subEl.innerHTML = 'Biaya formulir pendaftaran <strong>GRATIS (Rp 0)</strong> dan <strong>tidak memerlukan transfer Booking Seat</strong>. Unggah berkas opsional di bawah atau langsung kirim formulir.';
    }
    rekBox?.classList.add('hidden');
    uploadBox?.classList.add('hidden');
    btnDraft?.classList.add('hidden');
    if (btnSubmitText) btnSubmitText.textContent = 'Kirim Formulir Pendaftaran';
  }
}

function handleJenjangChange() {
  const jenjang = document.getElementById('jenjang').value;
  const programWrapper = document.getElementById('program-wrapper');
  const jalurSelect = document.getElementById('jalur');
  const detailCard = document.getElementById('jalur-detail-card');
  const costPreview = document.getElementById('form-cost-preview');
  jalurSelect.innerHTML = '<option value="">-- Pilih Jalur Pendaftaran --</option>';
  detailCard.classList.add('hidden');
  costPreview.classList.add('hidden');
  const cfg = UNIT_DATA[jenjang];
  if (!cfg) {
    programWrapper.classList.add('hidden');
    return;
  }
  programWrapper.classList.toggle('hidden', !cfg.hasProgram);
  cfg.jalur.forEach((j) => {
    const opt = document.createElement('option');
    opt.value = j.id;
    opt.textContent = j.label;
    jalurSelect.appendChild(opt);
  });
  renderStep4Requirements(jenjang, '');
}

function updateJalurInfo() {
  const jenjang = document.getElementById('jenjang').value;
  const jalurId = document.getElementById('jalur').value;
  const detailCard = document.getElementById('jalur-detail-card');
  const costPreview = document.getElementById('form-cost-preview');
  const cfg = UNIT_DATA[jenjang];
  if (!cfg || !jalurId) {
    detailCard.classList.add('hidden');
    costPreview.classList.add('hidden');
    return;
  }
  const foundJalur = getEffectiveJalur(cfg.jalur.find((j) => j.id === jalurId));
  if (!foundJalur) return;
  const isAlumni50 = isAlumniBookingJalur(jalurId);
  detailCard.classList.remove('hidden');
  detailCard.innerHTML = `
    <p class="text-xs font-extrabold text-slate-800 mb-1">Keterangan Jalur (${foundJalur.label}):</p>
    <p class="text-xs text-slate-600 leading-relaxed">${foundJalur.info}</p>
  `;
  costPreview.classList.remove('hidden');
  costPreview.innerHTML = `
    <div class="flex flex-wrap items-center justify-between gap-2 text-xs">
      <div>
        <span class="text-emerald-800 block">Estimasi Biaya Daftar Ulang:</span>
        <strong class="text-sm font-extrabold text-emeraldPrimary">Putra: ${foundJalur.estPutra} • Putri: ${foundJalur.estPutri}</strong>
      </div>
      <span class="px-2.5 py-1 rounded-lg bg-white border ${isAlumni50 ? 'border-orange-300 text-orange-700' : 'border-emerald-200 text-emeraldPrimary'} font-bold">
        ${isAlumni50 ? 'Wajib Booking Seat Min. Rp 1.000.000' : 'Formulir GRATIS • Tanpa Booking Seat'}
      </span>
    </div>
  `;
  renderStep4Requirements(jenjang, jalurId);
}

function renderStep4Requirements(jenjang, jalurId) {
  const box = document.getElementById('step4-requirements-box');
  const cfg = UNIT_DATA[jenjang];
  if (!box || !cfg) return;
  const isAlumni50 = isAlumniBookingJalur(jalurId);
  const items = [...cfg.syarat];
  if (isAlumni50) {
    items.push('Bukti Transfer Booking Seat minimal Rp 1.000.000 (khusus Jalur Alumni Potongan 50%)');
  }
  box.classList.remove('hidden');
  box.innerHTML = `
    <p class="text-xs font-extrabold text-slate-800 mb-2">Persyaratan Unit ${jenjang}:</p>
    <ul class="list-disc list-inside text-xs text-slate-600 space-y-1">
      ${items.map((s) => `<li>${s}</li>`).join('')}
    </ul>
  `;
}

function goToStep(step) {
  hideAlert();
  currentStep = step;
  document.querySelectorAll('.form-step').forEach((el) => {
    el.classList.toggle('hidden', Number(el.dataset.step) !== step);
  });
  if (step === 4 && !resumeRegId) {
    const selectedJalur = document.getElementById('jalur')?.value || '';
    configureStep4Mode(isAlumniBookingJalur(selectedJalur));
  }
  const info = STEP_LABELS[step];
  document.getElementById('step-indicator-text').textContent = info.text;
  document.getElementById('step-percentage').textContent = info.pct;
  document.getElementById('progress-bar').style.width = info.pct;
  document.getElementById('btn-prev')?.classList.toggle('hidden', step === 1 || Boolean(resumeRegId));
  document.getElementById('btn-next')?.classList.toggle('hidden', step === 4);
  document.getElementById('step4-action-group')?.classList.toggle('hidden', step !== 4);
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.lucide) lucide.createIcons();
}

function validateStep(step) {
  hideAlert();
  const stepEl = document.querySelector(`.form-step[data-step="${step}"]`);
  const requiredFields = stepEl.querySelectorAll('[required]');
  for (const field of requiredFields) {
    if (!field.value.trim()) {
      field.focus();
      showAlert('Mohon lengkapi semua kolom wajib bertanda bintang (*) sebelum melanjutkan.');
      return false;
    }
  }
  if (step === 2) {
    const nik = document.getElementById('nik').value.replace(/\D/g, '');
    if (nik.length !== 16) {
      document.getElementById('nik').focus();
      showAlert('NIK Calon Murid harus berjumlah tepat 16 digit angka.');
      return false;
    }
  }
  if (step === 3) {
    const wa = document.getElementById('no_wa').value.replace(/\D/g, '');
    if (wa.length < 9) {
      document.getElementById('no_wa').focus();
      showAlert('Nomor WhatsApp tidak valid. Masukkan minimal 9 digit angka.');
      return false;
    }
  }
  return true;
}

function readFileAsBase64(fileInputId) {
  return new Promise((resolve, reject) => {
    const input = document.getElementById(fileInputId);
    if (!input || !input.files || input.files.length === 0) {
      resolve(null);
      return;
    }
    const file = input.files[0];
    if (file.size > 2 * 1024 * 1024) {
      reject(new Error(`Ukuran file "${file.name}" melebihi batas maksimal 2 MB.`));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const base64Data = reader.result.split(',')[1];
      resolve({
        name: file.name,
        mimeType: file.type,
        base64: base64Data
      });
    };
    reader.onerror = () => reject(new Error('Gagal membaca file ' + file.name));
    reader.readAsDataURL(file);
  });
}

async function submitRegistration(isDraftSave) {
  hideAlert();
  let isAlumni50 = false;
  let needsBuktiTf = false;
  if (resumeRegId && resumeRecord) {
    isAlumni50 = Boolean(resumeRecord.is_alumni_booking) || isAlumniBookingJalur(resumeRecord.jalur);
    const isRejected = String(resumeRecord.status || '').toLowerCase().includes('ditolak');
    needsBuktiTf = isAlumni50 && (!resumeRecord.has_bukti_tf || isRejected);
  } else {
    const selectedJalur = document.getElementById('jalur')?.value || '';
    isAlumni50 = isAlumniBookingJalur(selectedJalur);
    needsBuktiTf = isAlumni50;
  }
  const fileBuktiInput = document.getElementById('file_bukti_tf');
  const hasFileBukti = fileBuktiInput && fileBuktiInput.files && fileBuktiInput.files.length > 0;
  if (needsBuktiTf && !isDraftSave && !hasFileBukti) {
    showAlert('Silakan pilih file Bukti Transfer Booking Seat (min. Rp 1.000.000), atau tekan tombol "Simpan Sementara (Bayar Nanti)" jika belum melakukan transfer.');
    fileBuktiInput?.focus();
    return;
  }
  if (resumeRegId && !needsBuktiTf) {
    const hasFileKk = document.getElementById('file_kk')?.files?.length > 0;
    const hasFilePendukung = document.getElementById('file_berkas_pendukung')?.files?.length > 0;
    if (!hasFileKk && !hasFilePendukung) {
      showAlert('Silakan pilih file Kartu Keluarga atau Berkas Pendukung terlebih dahulu sebelum menyimpan.');
      return;
    }
  }
  const btnDraft = document.getElementById('btn-save-draft');
  const btnSubmit = document.getElementById('btn-submit');
  if (btnDraft) btnDraft.disabled = true;
  if (btnSubmit) btnSubmit.disabled = true;
  const origSubmitText = document.getElementById('btn-submit-text').textContent;
  document.getElementById('btn-submit-text').textContent = 'Menyimpan Data...';
  try {
    const [fileBuktiTf, fileKk, filePendukung] = await Promise.all([
      needsBuktiTf ? readFileAsBase64('file_bukti_tf') : Promise.resolve(null),
      readFileAsBase64('file_kk'),
      readFileAsBase64('file_berkas_pendukung')
    ]);
    let payload;
    if (resumeRegId) {
      payload = {
        action: 'updateBerkas',
        no_reg: resumeRegId,
        nominal_transfer: needsBuktiTf ? (document.getElementById('nominal_transfer').value.trim() || 'Min. Rp 1.000.000') : '',
        file_bukti_tf: fileBuktiTf,
        file_kk: fileKk,
        file_berkas_pendukung: filePendukung
      };
    } else {
      const jenjang = document.getElementById('jenjang').value;
      const cfg = UNIT_DATA[jenjang];
      const jalurId = document.getElementById('jalur').value;
      const jk = document.getElementById('jenis_kelamin').value;
      const jalurObj = cfg ? getEffectiveJalur(cfg.jalur.find((j) => j.id === jalurId)) : null;
      const estimasi = jalurObj ? (jk === 'Perempuan' ? jalurObj.estPutri : jalurObj.estPutra) : '-';
      const progVal = document.getElementById('program').value;
      const progLabel = cfg && cfg.hasProgram ? (progVal === 'boarding' ? 'Boarding (Asrama)' : 'Full Day') : 'Reguler';
      payload = {
        action: 'registerNew',
        jenjang,
        program: progVal,
        program_label: progLabel,
        gelombang: document.getElementById('gelombang').value,
        jalur: jalurId,
        estimasi_biaya: estimasi,
        nama_lengkap: document.getElementById('nama_lengkap').value.trim(),
        nik: document.getElementById('nik').value.replace(/\D/g, ''),
        jenis_kelamin: jk,
        tempat_lahir: document.getElementById('tempat_lahir').value.trim(),
        tanggal_lahir: document.getElementById('tanggal_lahir').value,
        anak_ke: document.getElementById('anak_ke').value,
        asal_sekolah: document.getElementById('asal_sekolah').value.trim(),
        riwayat_kesehatan: document.getElementById('riwayat_kesehatan').value.trim(),
        nama_ayah: document.getElementById('nama_ayah').value.trim(),
        nama_ibu: document.getElementById('nama_ibu').value.trim(),
        no_wa: document.getElementById('no_wa').value.trim(),
        pekerjaan_ortu: document.getElementById('pekerjaan_ortu').value.trim(),
        alamat: document.getElementById('alamat').value.trim(),
        berkas_menyusul: document.getElementById('berkas_menyusul').checked,
        nominal_transfer: isAlumni50 ? document.getElementById('nominal_transfer').value.trim() : '',
        file_bukti_tf: fileBuktiTf,
        file_kk: fileKk,
        file_berkas_pendukung: filePendukung
      };
    }
    const response = await fetch(GAS_WEB_APP_URL, {
      method: 'POST',
      body: JSON.stringify(payload)
    });
    const resData = await response.json();
    if (!resData.success) {
      throw new Error(resData.message || 'Terjadi kesalahan saat menyimpan data.');
    }
    renderSuccessCard(resData, isDraftSave);
  } catch (err) {
    showAlert(err.message || 'Gagal mengirim data. Pastikan koneksi internet stabil.');
  } finally {
    if (btnDraft) btnDraft.disabled = false;
    if (btnSubmit) btnSubmit.disabled = false;
    document.getElementById('btn-submit-text').textContent = origSubmitText;
  }
}

function renderSuccessCard(resData, isDraftSave) {
  document.getElementById('registration-container').classList.add('hidden');
  document.getElementById('form-header').classList.add('hidden');
  document.getElementById('success-card').classList.remove('hidden');
  const isAlumni50 = Boolean(resData.is_alumni_booking) || isAlumniBookingJalur(resData.jalur);
  const statusLower = String(resData.status || '').toLowerCase();
  const isVerified = statusLower.includes('terverifikasi') || statusLower.includes('calon siswa');
  const hasMissingDocs = !resData.has_kk || !resData.has_pendukung;
  document.getElementById('res-no-reg').textContent = resData.no_reg;
  document.getElementById('res-nama').textContent = resData.nama_lengkap;
  document.getElementById('res-jenjang').textContent = `${resData.jenjang}${resData.program ? ' (' + resData.program + ')' : ''}`;
  document.getElementById('res-jalur').textContent = resData.jalur;
  document.getElementById('res-estimasi').textContent = resData.estimasi;
  document.getElementById('res-tanggal').textContent = resData.tanggal;
  document.getElementById('res-wa').textContent = resData.no_wa;
  document.getElementById('res-status-badge').textContent = resData.status;
  const receiptCard = document.getElementById('printable-receipt');
  const statusBanner = document.getElementById('res-status-banner');
  const iconWrap = document.getElementById('res-status-icon-wrap');
  const headlineEl = document.getElementById('res-headline');
  const subheadlineEl = document.getElementById('res-subheadline');
  const statusBadgeEl = document.getElementById('res-status-badge');
  const resumeBox = document.getElementById('res-resume-box');
  const resumeTitle = document.getElementById('res-resume-title');
  const resumeUrl = resData.resume_url || `${window.location.origin}${window.location.pathname}?reg=${encodeURIComponent(resData.no_reg)}`;
  if (isAlumni50 && isDraftSave) {
    receiptCard.className = 'bg-white rounded-3xl border-2 border-orange-500 shadow-xl overflow-hidden';
    statusBanner.className = 'flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-orange-50 border-2 border-orange-500 text-orange-950 shadow-sm';
    if (iconWrap) {
      iconWrap.className = 'shrink-0 mt-0.5 text-orange-600';
      iconWrap.innerHTML = '<i data-lucide="alert-triangle" class="w-7 h-7"></i>';
    }
    headlineEl.className = 'block text-base font-extrabold text-orange-700';
    headlineEl.textContent = 'PERHATIAN: Pendaftaran Belum Selesai — Kuota Promo 50% Belum Dikunci';
    subheadlineEl.className = 'text-xs sm:text-sm text-orange-950 block mt-1 leading-relaxed';
    subheadlineEl.textContent = 'Status ananda masih PENDAFTAR SEMENTARA karena bukti transfer Booking Seat (min. Rp 1.000.000) belum diunggah. Segera lakukan transfer & unggah bukti melalui tautan oranye di bawah agar kuota promo terkunci.';
    statusBadgeEl.className = 'inline-block mt-0.5 px-3 py-1 rounded-full bg-orange-600 text-white text-xs font-extrabold shadow-sm';
    resumeBox?.classList.remove('hidden');
    if (resumeTitle) resumeTitle.textContent = 'Tautan Pintasan Langkah 4 (Upload Bukti Transfer Booking Seat):';
    document.getElementById('res-resume-link').value = resumeUrl;
  } else if (isAlumni50 && !isVerified) {
    receiptCard.className = 'bg-white rounded-3xl border-2 border-orange-400 shadow-xl overflow-hidden';
    statusBanner.className = 'flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-orange-50 border-2 border-orange-400 text-orange-950 shadow-sm';
    if (iconWrap) {
      iconWrap.className = 'shrink-0 mt-0.5 text-orange-600';
      iconWrap.innerHTML = '<i data-lucide="clock" class="w-7 h-7"></i>';
    }
    headlineEl.className = 'block text-base font-extrabold text-orange-700';
    headlineEl.textContent = 'STATUS BELUM TERVERIFIKASI — Menunggu Pengecekan Admin';
    subheadlineEl.className = 'text-xs sm:text-sm text-orange-950 block mt-1 leading-relaxed';
    subheadlineEl.textContent = 'Bukti transfer Booking Seat sudah diterima, namun ananda BELUM berstatus Calon Siswa sampai Admin SPMB memverifikasi mutasi rekening. Silakan konfirmasi via WhatsApp di bawah untuk mempercepat pengecekan.';
    statusBadgeEl.className = 'inline-block mt-0.5 px-3 py-1 rounded-full bg-orange-500 text-white text-xs font-extrabold shadow-sm';
    if (hasMissingDocs) {
      resumeBox?.classList.remove('hidden');
      if (resumeTitle) resumeTitle.textContent = 'Tautan Pintasan Lengkapi Berkas Susulan:';
      document.getElementById('res-resume-link').value = resumeUrl;
    } else {
      resumeBox?.classList.add('hidden');
    }
  } else {
    receiptCard.className = 'bg-white rounded-3xl border-2 border-emeraldPrimary shadow-xl overflow-hidden';
    statusBanner.className = 'flex items-start gap-3.5 p-4 sm:p-5 rounded-2xl bg-emerald-50 border-2 border-emeraldPrimary text-emerald-900';
    if (iconWrap) {
      iconWrap.className = 'shrink-0 mt-0.5 text-emeraldPrimary';
      iconWrap.innerHTML = '<i data-lucide="check-circle-2" class="w-6 h-6"></i>';
    }
    headlineEl.className = 'block text-base font-extrabold text-emeraldPrimary';
    headlineEl.textContent = 'Alhamdulillah, Pendaftaran Berhasil & Kursi Terkunci!';
    subheadlineEl.className = 'text-xs text-emerald-800 block mt-1 leading-relaxed';
    subheadlineEl.textContent = 'Ananda telah tercatat sebagai Calon Siswa SIT Al-Kautsar Mukomuko. Simpan ID Pendaftaran ini untuk informasi observasi dan daftar ulang.';
    statusBadgeEl.className = 'inline-block mt-0.5 px-3 py-1 rounded-full bg-emeraldPrimary text-white text-xs font-extrabold';
    if (hasMissingDocs) {
      resumeBox?.classList.remove('hidden');
      if (resumeTitle) resumeTitle.textContent = 'Tautan Pintasan Susulkan Berkas (KK / Akta Kelahiran):';
      document.getElementById('res-resume-link').value = resumeUrl;
    } else {
      resumeBox?.classList.add('hidden');
    }
  }
  let waMsg;
  if (isAlumni50 && isDraftSave) {
    waMsg = `Assalamu'alaikum Admin SPMB SIT Al-Kautsar Mukomuko.\n\nSaya telah menyimpan pendaftaran sementara Jalur Alumni 50%:\n• ID: *${resData.no_reg}*\n• Nama: *${resData.nama_lengkap}*\n• Jenjang: *${resData.jenjang}*\n• No. WA Ortu: *${resData.no_wa}*\n\nLink lanjut upload bukti transfer:\n${resumeUrl}`;
  } else if (isAlumni50) {
    waMsg = `Assalamu'alaikum Admin SPMB SIT Al-Kautsar Mukomuko.\n\nSaya telah mengunggah bukti transfer Booking Seat Jalur Alumni 50%:\n• ID: *${resData.no_reg}*\n• Nama: *${resData.nama_lengkap}*\n• Jenjang: *${resData.jenjang}*\n• No. WA Ortu: *${resData.no_wa}*\n\nMohon dibantu verifikasi menjadi Calon Siswa. Terima kasih.`;
  } else {
    waMsg = `Assalamu'alaikum Admin SPMB SIT Al-Kautsar Mukomuko.\n\nSaya telah menyelesaikan pendaftaran murid baru:\n• ID: *${resData.no_reg}*\n• Nama: *${resData.nama_lengkap}*\n• Jenjang: *${resData.jenjang}*\n• Jalur: *${resData.jalur}*\n• No. WA Ortu: *${resData.no_wa}*\n\nMohon informasi jadwal observasi dan langkah selanjutnya. Terima kasih.`;
  }
  const unitAdmin = (window.SPMB_ADMINS && window.SPMB_ADMINS[resData.jenjang]) || {
    label: 'Admin SPMB',
    phone: '6282281226345'
  };
  const waUrl = `https://wa.me/${unitAdmin.phone}?text=${encodeURIComponent(waMsg)}`;
  const btnWaConfirm = document.getElementById('btn-wa-confirm');
  if (btnWaConfirm) btnWaConfirm.href = waUrl;
  const waBtnText = document.getElementById('btn-wa-confirm-text');
  if (waBtnText) waBtnText.textContent = `Konfirmasi ke ${unitAdmin.label}`;
  const waGroupUrl = !isDraftSave ? (WA_GROUP_LINKS[resData.jenjang] || '') : '';
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.lucide) lucide.createIcons();
  setTimeout(() => {
    showAdminConfirmPopup(unitAdmin, waUrl, waGroupUrl, resData.jenjang);
  }, 550);
}

function showAdminConfirmPopup(unitAdmin, waUrl, waGroupUrl, jenjang) {
  if (!document.getElementById('spmb-confirm-popup-style')) {
    const styleEl = document.createElement('style');
    styleEl.id = 'spmb-confirm-popup-style';
    styleEl.textContent = `
      @keyframes spmbPopupSlideUp {
        from { opacity: 0; transform: translateY(18px) scale(0.97); }
        to { opacity: 1; transform: translateY(0) scale(1); }
      }
      @keyframes spmbSoftRingPulse {
        0%, 100% { box-shadow: 0 0 0 0 rgba(5, 150, 105, 0.45); }
        50% { box-shadow: 0 0 0 8px rgba(5, 150, 105, 0); }
      }
      @keyframes spmbPointBob {
        0%, 100% { transform: translateY(0); }
        50% { transform: translateY(4px); }
      }
      .spmb-popup-enter {
        animation: spmbPopupSlideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
      }
      .spmb-btn-highlight {
        position: relative;
        animation: spmbSoftRingPulse 2.2s infinite;
      }
      .spmb-point-bob {
        animation: spmbPointBob 1.3s ease-in-out infinite;
      }
    `;
    document.head.appendChild(styleEl);
  }
  const btnWaConfirm = document.getElementById('btn-wa-confirm');
  if (btnWaConfirm) {
    btnWaConfirm.classList.add('spmb-btn-highlight', 'ring-2', 'ring-amber-400', 'ring-offset-2');
    if (!document.getElementById('btn-wa-pointer-badge')) {
      const pointerBadge = document.createElement('span');
      pointerBadge.id = 'btn-wa-pointer-badge';
      pointerBadge.className = 'spmb-point-bob absolute -top-3.5 right-3 px-2.5 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold shadow-md tracking-wide pointer-events-none';
      pointerBadge.textContent = '👇 Klik Konfirmasi di Sini';
      btnWaConfirm.appendChild(pointerBadge);
    }
  }
  const groupSectionHtml = waGroupUrl
    ? `
        <a href="${waGroupUrl}" target="_blank" rel="noopener noreferrer"
          class="mt-2.5 w-full inline-flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-extrabold shadow-sm transition">
          <i data-lucide="users" class="w-4 h-4"></i>
          <span>Gabung Grup WA SPMB ${jenjang}</span>
        </a>
      `
    : '';
  document.getElementById('spmb-wa-reminder-popup')?.remove();
  const popup = document.createElement('div');
  popup.id = 'spmb-wa-reminder-popup';
  popup.setAttribute('role', 'status');
  popup.className = 'spmb-popup-enter fixed bottom-4 right-4 left-4 sm:left-auto sm:w-[375px] z-50 bg-white rounded-2xl border border-emerald-200 shadow-2xl p-4 sm:p-5';
  popup.innerHTML = `
    <div class="flex items-start gap-3">
      <div class="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 flex items-center justify-center shrink-0 mt-0.5">
        <i data-lucide="message-circle-heart" class="w-5 h-5"></i>
      </div>
      <div class="flex-1 min-w-0">
        <div class="flex items-center justify-between gap-2">
          <span class="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-[10px] font-extrabold uppercase tracking-wide">
            Langkah Terakhir (Wajib)
          </span>
          <button type="button" onclick="closeAdminConfirmPopup()" aria-label="Tutup pemberitahuan"
            class="text-slate-400 hover:text-slate-600 p-1 rounded-lg hover:bg-slate-100 transition">
            <i data-lucide="x" class="w-4 h-4"></i>
          </button>
        </div>
        <h4 class="text-sm font-extrabold text-slate-900 mt-1.5 leading-snug">
          Mohon Konfirmasi ke ${unitAdmin.label}
        </h4>
        <p class="text-xs text-slate-600 mt-1 leading-relaxed">
          Assalamu'alaikum Ayah/Bunda, agar data pendaftaran ananda segera diverifikasi panitia, silakan tekan tombol <strong class="text-emerald-700">Konfirmasi ke ${unitAdmin.label}</strong> di bagian kanan bawah.
        </p>
        ${groupSectionHtml}
        <div class="mt-3 pt-2.5 border-t border-slate-100 flex items-center justify-between gap-2">
          <button type="button" onclick="focusWaConfirmButton()"
            class="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-50 hover:bg-emerald-100 text-emerald-800 text-xs font-bold transition">
            <span>Tunjuk Tombolnya</span>
            <span class="spmb-point-bob inline-block">↘</span>
          </button>
          <a href="${waUrl}" target="_blank" rel="noopener noreferrer" onclick="closeAdminConfirmPopup()"
            class="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white text-xs font-extrabold shadow-sm transition">
            <span>Chat Admin Sekarang</span>
            <i data-lucide="arrow-up-right" class="w-3.5 h-3.5"></i>
          </a>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(popup);
  if (window.lucide) lucide.createIcons();
}

function focusWaConfirmButton() {
  const btnWaConfirm = document.getElementById('btn-wa-confirm');
  if (btnWaConfirm) {
    btnWaConfirm.scrollIntoView({ behavior: 'smooth', block: 'center' });
    btnWaConfirm.focus({ preventScroll: true });
  }
}

function closeAdminConfirmPopup() {
  document.getElementById('spmb-wa-reminder-popup')?.remove();
}

function showAlert(msg) {
  const box = document.getElementById('form-alert');
  if (!box) return;
  document.getElementById('form-alert-text').textContent = msg;
  box.classList.remove('hidden');
  box.scrollIntoView({ behavior: 'smooth', block: 'center' });
}

function hideAlert() {
  document.getElementById('form-alert')?.classList.add('hidden');
}

function copyTextSafe(text) {
  const fallback = () => {
    const temp = document.createElement('input');
    temp.value = text;
    document.body.appendChild(temp);
    temp.select();
    document.execCommand('copy');
    document.body.removeChild(temp);
  };
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).catch(fallback);
  } else {
    fallback();
  }
}

function salinRekening(nomor, btn) {
  copyTextSafe(nomor);
  const span = btn.querySelector('span');
  if (!span) return;
  const old = span.textContent;
  span.textContent = 'Tersalin!';
  setTimeout(() => { span.textContent = old; }, 1600);
}

function salinTautanResume(btn) {
  const input = document.getElementById('res-resume-link');
  input.select();
  copyTextSafe(input.value);
  const span = btn.querySelector('span');
  if (!span) return;
  const old = span.textContent;
  span.textContent = 'Tersalin!';
  setTimeout(() => { span.textContent = old; }, 1600);
}

/* ==========================================================================
   BAGIAN 2: LOGIKA HALAMAN CEK STATUS (cek-status.html)
   ========================================================================== */
function initCekStatusPage() {
  const form = document.getElementById('status-search-form');
  const input = document.getElementById('search-query');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    executeStatusSearch(input.value.trim());
  });
  const urlParams = new URLSearchParams(window.location.search);
  const preQuery = urlParams.get('reg') || urlParams.get('q');
  if (preQuery) {
    input.value = preQuery;
    executeStatusSearch(preQuery.trim());
  }
}

async function executeStatusSearch(query) {
  const errorBox = document.getElementById('status-error');
  const errorText = document.getElementById('status-error-text');
  const resultContainer = document.getElementById('status-result-container');
  const btn = document.getElementById('btn-search-status');
  const btnText = document.getElementById('btn-search-text');
  errorBox.classList.add('hidden');
  resultContainer.classList.add('hidden');
  resultContainer.innerHTML = '';
  if (!query) {
    errorText.textContent = 'Masukkan Nomor Registrasi (misal: SMP-2027-001) atau Nomor WhatsApp terlebih dahulu.';
    errorBox.classList.remove('hidden');
    return;
  }
  btn.disabled = true;
  btnText.textContent = 'Mencari Data...';
  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?action=cekStatus&q=${encodeURIComponent(query)}`);
    const data = await res.json();
    if (!data.success || !data.records || data.records.length === 0) {
      errorText.textContent = data.message || `Data untuk "${query}" tidak ditemukan. Periksa kembali penulisan ID Registrasi atau Nomor WhatsApp Anda.`;
      errorBox.classList.remove('hidden');
      return;
    }
    const searchedByRegId = query.includes('-');
    renderStatusCards(data.records, searchedByRegId);
  } catch (err) {
    errorText.textContent = 'Gagal terhubung ke server spreadsheet. Periksa koneksi internet Anda lalu coba lagi.';
    errorBox.classList.remove('hidden');
  } finally {
    btn.disabled = false;
    btnText.textContent = 'Cek Status Sekarang';
    if (window.lucide) lucide.createIcons();
  }
}

function renderStatusCards(records, searchedByRegId) {
  const container = document.getElementById('status-result-container');
  let html = '';
  if (records.length > 1) {
    html += `
      <div class="p-3.5 rounded-xl bg-slate-100 border border-slate-300 text-xs text-slate-800 font-semibold">
        Ditemukan ${records.length} data pendaftaran yang terhubung dengan nomor WhatsApp ini:
      </div>
    `;
  }
  records.forEach((rec) => {
    const statusLower = String(rec.status || '').toLowerCase();
    const isVerified = statusLower.includes('terverifikasi') || statusLower.includes('calon siswa');
    const isWaitingAdmin = statusLower.includes('verifikasi admin');
    const isRejected = statusLower.includes('ditolak');
    const isAlumni50 = Boolean(rec.is_alumni_booking) || isAlumniBookingJalur(rec.jalur);
    const needsBookingUpload = isAlumni50 && (!rec.has_bukti_tf || isRejected);
    const hasMissingDocs = !rec.has_kk || !rec.has_pendukung;
    let cardBorderClass = 'border-2 border-orange-500 bg-orange-50/20';
    let badgeClass = 'bg-orange-600 text-white shadow-sm';
    let bannerClass = 'bg-orange-50 border-2 border-orange-500 text-orange-950';
    let bannerIcon = 'alert-triangle';
    let bannerIconColor = 'text-orange-600';
    let bannerTitle = 'PERHATIAN: TRANSAKSI BELUM SELESAI (KUOTA BELUM DIKUNCI)';
    let bannerMsg = 'Status masih Pendaftar Sementara. Khusus Jalur Alumni 50%, kuota promo belum dikunci sampai bukti transfer Booking Seat min. Rp 1.000.000 diunggah dan diverifikasi Admin.';
    let actionBtnClass = 'bg-orange-600 hover:bg-orange-700';
    if (isVerified) {
      cardBorderClass = 'border-2 border-emeraldPrimary bg-surface';
      badgeClass = 'bg-emeraldPrimary text-white shadow-sm';
      bannerClass = 'bg-emerald-50 border-2 border-emeraldPrimary text-emerald-950';
      bannerIcon = 'check-circle-2';
      bannerIconColor = 'text-emeraldPrimary';
      bannerTitle = 'TERVERIFIKASI — Resmi Terdaftar sebagai Calon Siswa';
      bannerMsg = 'Alhamdulillah! Ananda resmi tercatat sebagai Calon Siswa SIT Al-Kautsar Mukomuko dan kuota kursi telah dikunci.';
    } else if (isWaitingAdmin) {
      cardBorderClass = 'border-2 border-orange-400 bg-orange-50/15';
      badgeClass = 'bg-orange-500 text-white shadow-sm';
      bannerClass = 'bg-orange-50 border-2 border-orange-400 text-orange-950';
      bannerIcon = 'clock';
      bannerIconColor = 'text-orange-600';
      bannerTitle = 'STATUS BELUM TERVERIFIKASI — Menunggu Pengecekan Admin';
      bannerMsg = 'Bukti transfer Booking Seat sudah diterima dan sedang dalam antrean pengecekan mutasi oleh Admin SPMB. Kuota kursi baru terkunci setelah status berubah hijau menjadi Calon Siswa (Terverifikasi).';
    } else if (isRejected) {
      cardBorderClass = 'border-2 border-red-600 bg-red-50/30';
      badgeClass = 'bg-red-600 text-white shadow-sm';
      bannerClass = 'bg-red-100 border-2 border-red-600 text-red-950';
      bannerIcon = 'x-octagon';
      bannerIconColor = 'text-red-700';
      bannerTitle = 'PERHATIAN: BUKTI TRANSFER DITOLAK — WAJIB UPLOAD ULANG';
      bannerMsg = 'Bukti transfer tidak valid atau perlu diperbaiki. Segera klik tombol di bawah untuk mengunggah ulang bukti transfer di Langkah 4.';
      actionBtnClass = 'bg-red-600 hover:bg-red-700';
    }
    const displayName = searchedByRegId ? (rec.nama_lengkap || rec.nama_masked) : (rec.nama_masked || rec.nama_lengkap);
    const resumeHref = `daftar.html?reg=${encodeURIComponent(rec.no_reg)}`;
    let bottomActionHtml = '';
    if (needsBookingUpload) {
      bottomActionHtml = `
        <div class="pt-2">
          <a href="${resumeHref}" class="w-full py-3.5 px-4 rounded-xl ${actionBtnClass} text-white font-extrabold text-xs sm:text-sm shadow-md transition flex items-center justify-center gap-2">
            <span>${isRejected ? 'Upload Ulang Bukti Transfer (Langkah 4)' : 'Lanjutkan Upload Bukti Transfer Sekarang (Langkah 4)'}</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>
        </div>
      `;
    } else if (hasMissingDocs) {
      bottomActionHtml = `
        <div class="pt-2">
          <a href="${resumeHref}" class="w-full py-3 px-4 rounded-xl border-2 border-emeraldPrimary text-emeraldPrimary hover:bg-emerald-50 font-bold text-xs sm:text-sm transition flex items-center justify-center gap-2">
            <span>Lengkapi Berkas Susulan</span>
            <i data-lucide="arrow-right" class="w-4 h-4"></i>
          </a>
        </div>
      `;
    }
    html += `
      <div class="rounded-2xl ${cardBorderClass} p-5 space-y-4 shadow-sm">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <span class="text-[11px] text-slate-500 uppercase font-bold block">ID Pendaftaran</span>
            <span class="text-base font-extrabold text-slate-900">${rec.no_reg}</span>
          </div>
          <span class="px-3.5 py-1 rounded-full text-xs font-extrabold tracking-wide ${badgeClass}">
            ${rec.status}
          </span>
        </div>
        <div class="p-4 rounded-xl text-xs leading-relaxed flex items-start gap-3 ${bannerClass}">
          <i data-lucide="${bannerIcon}" class="w-6 h-6 shrink-0 mt-0.5 ${bannerIconColor}"></i>
          <div>
            <strong class="block text-xs sm:text-sm font-extrabold mb-0.5">${bannerTitle}</strong>
            <span>${bannerMsg}</span>
            ${rec.catatan_admin ? `<div class="mt-2 pt-2 border-t border-current/25 font-extrabold text-red-800">Catatan Admin: ${rec.catatan_admin}</div>` : ''}
          </div>
        </div>
        <div class="grid sm:grid-cols-2 gap-3 text-xs">
          <div>
            <span class="text-slate-500 block">Nama Calon Murid</span>
            <strong class="text-slate-900 text-sm">${displayName}</strong>
          </div>
          <div>
            <span class="text-slate-500 block">Jenjang &amp; Program</span>
            <strong class="text-slate-900 text-sm">${rec.jenjang}${rec.program ? ' (' + rec.program + ')' : ''}</strong>
          </div>
          <div>
            <span class="text-slate-500 block">Jalur &amp; Gelombang</span>
            <strong class="text-slate-800">${rec.jalur} • ${rec.gelombang || '-'}</strong>
          </div>
          <div>
            <span class="text-slate-500 block">Estimasi Daftar Ulang</span>
            <strong class="text-emeraldPrimary">${rec.estimasi || '-'}</strong>
          </div>
        </div>
        <!-- Status Kelengkapan Berkas -->
        <div class="flex flex-wrap gap-2 pt-1 text-[11px] font-bold">
          ${isAlumni50 ? `
            <span class="px-2.5 py-1 rounded-lg ${rec.has_bukti_tf ? 'bg-emerald-100 text-emeraldPrimary' : 'bg-orange-100 text-orange-800 border border-orange-300'}">
              ${rec.has_bukti_tf ? '✓ Bukti TF Terunggah' : '• Belum Upload Bukti TF'}
            </span>
          ` : ''}
          <span class="px-2.5 py-1 rounded-lg ${rec.has_kk ? 'bg-emerald-100 text-emeraldPrimary' : 'bg-orange-100 text-orange-800 border border-orange-300'}">
            ${rec.has_kk ? '✓ KK Terunggah' : '• KK Menyusul'}
          </span>
          <span class="px-2.5 py-1 rounded-lg ${rec.has_pendukung ? 'bg-emerald-100 text-emeraldPrimary' : 'bg-orange-100 text-orange-800 border border-orange-300'}">
            ${rec.has_pendukung ? '✓ Berkas Jalur Ada' : '• Berkas Jalur Menyusul'}
          </span>
        </div>
        ${bottomActionHtml}
      </div>
    `;
  });
  container.innerHTML = html;
  container.classList.remove('hidden');
}
