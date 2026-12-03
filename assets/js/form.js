/**
 * FORM.JS - PORTAL PENDAFTARAN & CEK STATUS SPMB 2027/2028
 * SIT AL-KAUTSAR MUKOMUKO
 *
 * Satu file terpadu untuk:
 * 1. daftar.html     -> Lacak No WA (Step 0), Form 4 Langkah, Simpan Sementara, Upload Bukti TF (Resume Step 4)
 * 2. cek-status.html -> Cek Status Real-Time via ID Jenjang (PAUD1/PAUD2/SD/SMP/SMA-2027-xxx) atau No WA
 */

const GAS_WEB_APP_URL = 'https://script.google.com/macros/s/AKfycbwDNWR5TgD1mBj8al4muPEyov_rG1Bs2rW6xesoXWzAi5DytmfzdVm6F6872zpy0EI-zw/exec';

const UNIT_DATA = {
  'PAUD IT 1': {
    prefix: 'PAUD1',
    kuota: 70,
    hasProgram: false,
    jalur: [
      { id: 'Reguler', label: 'Jalur Reguler (Umum)', info: 'Biaya daftar ulang normal (Putra Rp 2.740.000 / Putri Rp 2.790.000). Formulir pendaftaran GRATIS.', estPutra: 'Rp 2.740.000', estPutri: 'Rp 2.790.000' },
      { id: 'Saudara Kandung', label: 'Jalur Saudara Kandung', info: 'Keringanan khusus bagi calon murid yang memiliki kakak/adik aktif di SIT Al-Kautsar Mukomuko.', estPutra: 'Sesuai Ketentuan Yayasan', estPutri: 'Sesuai Ketentuan Yayasan' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Usia minimal sesuai kelompok bermain / TK',
      'Bukti Transfer Booking Seat minimal Rp 1.000.000 untuk mengunci kuota (70 kursi)'
    ]
  },
  'PAUD IT 2': {
    prefix: 'PAUD2',
    kuota: 50,
    hasProgram: false,
    jalur: [
      { id: 'Reguler', label: 'Jalur Reguler (Umum)', info: 'Biaya daftar ulang normal (Putra Rp 2.720.000 / Putri Rp 2.770.000). Formulir pendaftaran GRATIS.', estPutra: 'Rp 2.720.000', estPutri: 'Rp 2.770.000' },
      { id: 'Saudara Kandung', label: 'Jalur Saudara Kandung', info: 'Keringanan khusus bagi calon murid yang memiliki saudara kandung aktif di SIT Al-Kautsar Mukomuko.', estPutra: 'Sesuai Ketentuan Yayasan', estPutri: 'Sesuai Ketentuan Yayasan' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Bukti Transfer Booking Seat minimal Rp 1.000.000 untuk mengunci kuota (50 kursi)'
    ]
  },
  'SD IT': {
    prefix: 'SD',
    kuota: 120,
    hasProgram: false,
    jalur: [
      { id: 'Reguler', label: 'Jalur Reguler (Umum)', info: 'Biaya daftar ulang normal (Putra Rp 6.950.000 / Putri Rp 7.000.000). Sudah termasuk 5 stel seragam.', estPutra: 'Rp 6.950.000', estPutri: 'Rp 7.000.000' },
      { id: 'Alumni PAUD IT (50%)', label: 'Jalur Alumni PAUD IT Al-Kautsar (Potongan 50%)', info: 'Potongan 50% biaya daftar ulang bagi alumni PAUD IT Al-Kautsar (periode promo 2–30 Jan 2027, kuota promo terbatas).', estPutra: 'Rp 3.475.000', estPutri: 'Rp 3.500.000' },
      { id: 'Saudara Kandung', label: 'Jalur Saudara Kandung', info: 'Potongan khusus bagi calon murid yang memiliki saudara kandung aktif di SIT Al-Kautsar.', estPutra: 'Potongan Saudara Kandung', estPutri: 'Potongan Saudara Kandung' },
      { id: 'Afirmasi / Beasiswa', label: 'Jalur Afirmasi / Beasiswa Yatim & Dhuafa', info: 'Wajib melampirkan Surat Keterangan Tidak Mampu (SKTM) / keterangan yatim.', estPutra: 'Sesuai Verifikasi Beasiswa', estPutri: 'Sesuai Verifikasi Beasiswa' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Ijazah / Surat Keterangan Lulus TK/PAUD (jika ada)',
      'Bukti Transfer Booking Seat minimal Rp 1.000.000 untuk mengunci kuota (120 kursi)'
    ]
  },
  'SMP IT': {
    prefix: 'SMP',
    kuota: 96,
    hasProgram: true,
    jalur: [
      { id: 'Reguler', label: 'Jalur Reguler (Umum)', info: 'Full Day mulai Rp 8.110.000 • Boarding mulai Rp 8.860.000.', estPutra: 'Rp 8.110.000 (FD) / Rp 8.860.000 (BD)', estPutri: 'Rp 8.260.000 (FD) / Rp 9.010.000 (BD)' },
      { id: 'Alumni SDIT (50%)', label: 'Jalur Alumni SDIT Al-Kautsar (Potongan 50%)', info: 'Potongan 50% biaya daftar ulang khusus Alumni SDIT Al-Kautsar (s.d. 31 Jan 2027).', estPutra: 'Mulai Rp 4.055.000', estPutri: 'Mulai Rp 4.130.000' },
      { id: 'Prestasi Akademik / Tahfizh', label: 'Jalur Prestasi (Piagam / Tahfizh)', info: 'Lampirkan piagam kejuaraan kabupaten/provinsi atau sertifikat tahfizh minimal 1 juz.', estPutra: 'Potongan Jalur Prestasi', estPutri: 'Potongan Jalur Prestasi' },
      { id: 'Beasiswa Yatim / Dhuafa', label: 'Jalur Beasiswa Yatim Piatu / Dhuafa', info: 'Beasiswa pendidikan hingga 100% sesuai hasil survei & verifikasi berkas.', estPutra: 'Beasiswa s.d. 100%', estPutri: 'Beasiswa s.d. 100%' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Fotokopi Raport kelas 5 & 6 / SKL SD',
      'Sertifikat Prestasi / Tahfizh atau SKTM (khusus jalur prestasi/beasiswa)',
      'Bukti Transfer Booking Seat minimal Rp 1.000.000 untuk mengunci kuota (96 kursi)'
    ]
  },
  'SMA IT': {
    prefix: 'SMA',
    kuota: 50,
    hasProgram: true,
    jalur: [
      { id: 'Reguler', label: 'Jalur Reguler (Umum)', info: 'Full Day mulai Rp 8.700.000 • Boarding mulai Rp 10.300.000 (dapat dicicil 6 bulan, bonus lunas Rp 100.000).', estPutra: 'Rp 8.700.000 (FD) / Rp 10.300.000 (BD)', estPutri: 'Rp 8.850.000 (FD) / Rp 10.450.000 (BD)' },
      { id: 'Alumni SMPIT (50%)', label: 'Jalur Alumni SMPIT Al-Kautsar (Potongan 50%)', info: 'Potongan 50% biaya daftar ulang bagi Alumni SMPIT Al-Kautsar (kuota promo 10 siswa, s.d. 30 Jan 2027).', estPutra: 'Mulai Rp 4.350.000', estPutri: 'Mulai Rp 4.425.000' },
      { id: 'Prestasi / Tahfizh', label: 'Jalur Prestasi / Tahfizh', info: 'Lampirkan piagam kejuaraan atau sertifikat hafalan Al-Qur\'an.', estPutra: 'Potongan Jalur Prestasi', estPutri: 'Potongan Jalur Prestasi' },
      { id: 'Beasiswa Yatim / Dhuafa', label: 'Jalur Beasiswa Yatim / Dhuafa', info: 'Lampirkan surat keterangan pendukung.', estPutra: 'Sesuai Verifikasi Beasiswa', estPutri: 'Sesuai Verifikasi Beasiswa' }
    ],
    syarat: [
      'Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran',
      'Fotokopi Raport SMP / SKL',
      'Bukti Transfer Booking Seat minimal Rp 1.000.000 untuk mengunci kuota (50 kursi)'
    ]
  }
};

let currentStep = 1;
let resumeRegId = null;

const STEP_LABELS = {
  1: { text: 'Langkah 1 dari 4: Pilihan Jenjang, Program & Jalur', pct: '25%' },
  2: { text: 'Langkah 2 dari 4: Biodata Calon Murid', pct: '50%' },
  3: { text: 'Langkah 3 dari 4: Data Orang Tua / Wali & Domisili', pct: '75%' },
  4: { text: 'Langkah 4 dari 4: Bukti Transfer Booking Seat & Berkas', pct: '100%' }
};

document.addEventListener('DOMContentLoaded', () => {
  if (window.lucide) lucide.createIcons();

  // Deteksi halaman aktif secara aman agar tidak error null di halaman lain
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
const UNIT_DISPLAY_NAMES = {
  'PAUD IT 1': 'PAUD IT 1 Al-Kautsar',
  'PAUD IT 2': 'PAUD IT 2 Al-Kautsar',
  'SD IT': 'SDIT Al-Kautsar',
  'SMP IT': 'SMPIT Al-Kautsar',
  'SMA IT': 'SMAIT Al-Kautsar'
};

function lockSelectedJenjang(jenjangValue) {
  const cfg = UNIT_DATA[jenjangValue];
  if (!cfg) return;

  const displayName = UNIT_DISPLAY_NAMES[jenjangValue] || jenjangValue;

  // Sembunyikan dropdown jenjang dan tampilkan kartu jenjang terkunci
  document.getElementById('jenjang-select-wrapper')?.classList.add('hidden');
  const lockedCard = document.getElementById('locked-jenjang-card');
  if (lockedCard) {
    lockedCard.classList.remove('hidden');
    document.getElementById('locked-jenjang-label').textContent = displayName;
    document.getElementById('locked-jenjang-kuota').textContent = `Kuota Tersedia: ${cfg.kuota} Siswa • Formulir GRATIS`;
  }

  // Sesuaikan judul utama & judul Step 1 agar spesifik ke jenjang tersebut
  const mainHeading = document.querySelector('#form-header h1');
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

  const mainHeading = document.querySelector('#form-header h1');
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

  // Jika dibuka dari tautan pintas WhatsApp / Cek Status (?reg=SMP-2027-001) -> langsung Step 4
  if (regParam) {
    loadResumeRegistration(regParam);
    return;
  }

  // Jika dibuka dari tombol "Daftar Jenjang Ini" di index.html (?jenjang=...)
  if (jenjangParam && UNIT_DATA[jenjangParam]) {
    const waCard = document.getElementById('wa-lookup-card');
    const regContainer = document.getElementById('registration-container');
    if (waCard) waCard.classList.add('hidden');
    if (regContainer) regContainer.classList.remove('hidden');

    const jenjangSelect = document.getElementById('jenjang');
    jenjangSelect.value = jenjangParam;
    handleJenjangChange();
    lockSelectedJenjang(jenjangParam);

    if (programParam && document.getElementById('program')) {
      document.getElementById('program').value = programParam;
    }
    if (jalurParam && document.getElementById('jalur')) {
      document.getElementById('jalur').value = jalurParam;
      updateJalurInfo();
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
        <div class="p-3.5 rounded-xl bg-amber-50 border border-amber-200 text-xs text-slate-700">
          <strong>Ditemukan ${data.records.length} riwayat pendaftaran</strong> dengan nomor WhatsApp ini. Klik tombol di bawah untuk langsung melanjutkan <strong>Upload Bukti Transfer di Langkah 4</strong>:
        </div>
      `;

      data.records.forEach((rec) => {
        const isVerified = String(rec.status).toLowerCase().includes('terverifikasi');
        html += `
          <div class="p-4 rounded-2xl border border-slate-200 bg-surface flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <div class="flex flex-wrap items-center gap-2">
                <span class="px-2.5 py-0.5 rounded-md bg-emeraldPrimary text-white text-xs font-extrabold">${rec.no_reg}</span>
                <span class="px-2.5 py-0.5 rounded-full bg-amber-100 text-amberAccent text-[11px] font-bold">${rec.status}</span>
              </div>
              <p class="text-sm font-extrabold text-slate-900 mt-1">${rec.nama_masked} • ${rec.jenjang}</p>
              <p class="text-xs text-slate-500">Jalur: ${rec.jalur} • Estimasi: ${rec.estimasi}</p>
            </div>
            <button
              type="button"
              onclick="loadResumeRegistration('${rec.no_reg}')"
              class="px-4 py-2.5 rounded-xl ${isVerified ? 'bg-slate-700' : 'bg-amberAccent hover:bg-amberHover'} text-white text-xs font-bold shadow transition shrink-0"
            >
              ${isVerified ? 'Lihat / Tambah Berkas (Step 4) →' : 'Lanjutkan Upload Bukti TF (Step 4) →'}
            </button>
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
  document.getElementById('no_wa').value = waVal;
  document.getElementById('wa-lookup-card')?.classList.add('hidden');
  document.getElementById('registration-container')?.classList.remove('hidden');
  goToStep(1);
}

async function loadResumeRegistration(noReg) {
  document.getElementById('wa-lookup-card')?.classList.add('hidden');
  document.getElementById('registration-container')?.classList.remove('hidden');

  try {
    const res = await fetch(`${GAS_WEB_APP_URL}?action=getReg&reg=${encodeURIComponent(noReg)}`);
    const data = await res.json();

    if (!data.success || !data.record) {
      showAlert('Data dengan ID ' + noReg + ' tidak ditemukan. Silakan isi pendaftaran baru.');
      resumeRegId = null;
      goToStep(1);
      return;
    }

    const rec = data.record;
    resumeRegId = rec.no_reg;

    const banner = document.getElementById('resume-banner');
    banner.classList.remove('hidden');
    document.getElementById('resume-badge-reg').textContent = 'ID: ' + rec.no_reg;
    document.getElementById('resume-badge-status').textContent = rec.status;
    document.getElementById('resume-nama').textContent = `${rec.nama_masked} (${rec.jenjang}${rec.program ? ' - ' + rec.program : ''})`;
    document.getElementById('resume-detail').textContent = `Jalur: ${rec.jalur} • Estimasi Daftar Ulang: ${rec.estimasi}`;

    if (rec.catatan_admin) {
      const catBox = document.getElementById('resume-catatan-box');
      catBox.classList.remove('hidden');
      catBox.textContent = 'Catatan Admin: ' + rec.catatan_admin;
    }

    renderStep4Requirements(rec.jenjang);
    goToStep(4);

    document.getElementById('btn-save-draft')?.classList.add('hidden');
    document.getElementById('btn-submit-text').textContent = 'Upload Bukti Transfer & Konfirmasi';
  } catch (err) {
    showAlert('Gagal memuat data pendaftaran. Pastikan URL Apps Script sudah terpasang & koneksi internet stabil.');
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

  renderStep4Requirements(jenjang);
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

  const foundJalur = cfg.jalur.find((j) => j.id === jalurId);
  if (!foundJalur) return;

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
      <span class="px-2.5 py-1 rounded-lg bg-white border border-emerald-200 text-emeraldPrimary font-bold">
        Booking Seat Min. Rp 1.000.000
      </span>
    </div>
  `;
}

function renderStep4Requirements(jenjang) {
  const box = document.getElementById('step4-requirements-box');
  const cfg = UNIT_DATA[jenjang];
  if (!box || !cfg) return;

  box.classList.remove('hidden');
  box.innerHTML = `
    <p class="text-xs font-extrabold text-slate-800 mb-2">Persyaratan Unit ${jenjang} (Kuota Awal: ${cfg.kuota} Kursi):</p>
    <ul class="list-disc list-inside text-xs text-slate-600 space-y-1">
      ${cfg.syarat.map((s) => `<li>${s}</li>`).join('')}
    </ul>
  `;
}

function goToStep(step) {
  hideAlert();
  currentStep = step;

  document.querySelectorAll('.form-step').forEach((el) => {
    el.classList.toggle('hidden', Number(el.dataset.step) !== step);
  });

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

  if (GAS_WEB_APP_URL.includes('PASTE_URL_WEB_APP')) {
    showAlert('Konfigurasi belum selesai: URL Web App Apps Script belum ditempel pada file assets/js/form.js.');
    return;
  }

  const fileBuktiInput = document.getElementById('file_bukti_tf');
  const hasFileBukti = fileBuktiInput && fileBuktiInput.files && fileBuktiInput.files.length > 0;

  if (!isDraftSave && !hasFileBukti) {
    showAlert('Silakan pilih file Bukti Transfer Booking Seat (min. Rp 1.000.000), atau tekan tombol "Simpan Sementara (Bayar Nanti)" jika belum melakukan transfer.');
    fileBuktiInput.focus();
    return;
  }

  const btnDraft = document.getElementById('btn-save-draft');
  const btnSubmit = document.getElementById('btn-submit');
  if (btnDraft) btnDraft.disabled = true;
  if (btnSubmit) btnSubmit.disabled = true;
  const origSubmitText = document.getElementById('btn-submit-text').textContent;
  document.getElementById('btn-submit-text').textContent = 'Menyimpan Data...';

  try {
    const [fileBuktiTf, fileKk, filePendukung] = await Promise.all([
      readFileAsBase64('file_bukti_tf'),
      readFileAsBase64('file_kk'),
      readFileAsBase64('file_berkas_pendukung')
    ]);

    let payload;

    if (resumeRegId) {
      payload = {
        action: 'uploadBuktiTf',
        no_reg: resumeRegId,
        nominal_transfer: document.getElementById('nominal_transfer').value.trim() || 'Min. Rp 1.000.000',
        file_bukti_tf: fileBuktiTf,
        file_kk: fileKk,
        file_berkas_pendukung: filePendukung
      };
    } else {
      const jenjang = document.getElementById('jenjang').value;
      const cfg = UNIT_DATA[jenjang];
      const jalurId = document.getElementById('jalur').value;
      const jk = document.getElementById('jenis_kelamin').value;
      const jalurObj = cfg ? cfg.jalur.find((j) => j.id === jalurId) : null;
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
        nominal_transfer: document.getElementById('nominal_transfer').value.trim(),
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

  document.getElementById('res-no-reg').textContent = resData.no_reg;
  document.getElementById('res-nama').textContent = resData.nama_lengkap;
  document.getElementById('res-jenjang').textContent = `${resData.jenjang}${resData.program ? ' (' + resData.program + ')' : ''}`;
  document.getElementById('res-jalur').textContent = resData.jalur;
  document.getElementById('res-estimasi').textContent = resData.estimasi;
  document.getElementById('res-tanggal').textContent = resData.tanggal;
  document.getElementById('res-wa').textContent = resData.no_wa;
  document.getElementById('res-status-badge').textContent = resData.status;

  const resumeUrl = resData.resume_url || `${window.location.origin}${window.location.pathname}?reg=${encodeURIComponent(resData.no_reg)}`;
  document.getElementById('res-resume-link').value = resumeUrl;

  if (isDraftSave) {
    document.getElementById('res-headline').textContent = 'Data Tersimpan Sementara (Status: Pendaftar)';
    document.getElementById('res-subheadline').textContent = 'Kuota kursi belum dikunci. Simpan link di bawah atau masukkan Nomor WA Anda kapan saja untuk melanjutkan upload bukti transfer Booking Seat (min. Rp 1.000.000) langsung di Langkah 4.';
  } else {
    document.getElementById('res-headline').textContent = 'Bukti Transfer Terkirim — Menunggu Verifikasi Admin';
    document.getElementById('res-subheadline').textContent = 'Admin SPMB akan memverifikasi mutasi transfer Anda. Setelah berstatus Calon Siswa (Terverifikasi), kuota kursi otomatis terkunci.';
  }

  const waMsg = isDraftSave
    ? `Assalamu'alaikum Admin SPMB SIT Al-Kautsar Mukomuko.\n\nSaya telah menyimpan pendaftaran sementara:\n• ID: *${resData.no_reg}*\n• Nama: *${resData.nama_lengkap}*\n• Jenjang: *${resData.jenjang}*\n\nLink lanjut upload bukti transfer:\n${resumeUrl}`
    : `Assalamu'alaikum Admin SPMB SIT Al-Kautsar Mukomuko.\n\nSaya telah mengunggah bukti transfer Booking Seat:\n• ID: *${resData.no_reg}*\n• Nama: *${resData.nama_lengkap}*\n• Jenjang: *${resData.jenjang}*\n\nMohon dibantu verifikasi menjadi Calon Siswa. Terima kasih.`;

  document.getElementById('btn-wa-confirm').href = `https://wa.me/6282281226345?text=${encodeURIComponent(waMsg)}`;

  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (window.lucide) lucide.createIcons();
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

function salinRekening(nomor, btn) {
  navigator.clipboard?.writeText(nomor);
  const span = btn.querySelector('span');
  if (!span) return;
  const old = span.textContent;
  span.textContent = 'Tersalin!';
  setTimeout(() => { span.textContent = old; }, 1600);
}

function salinTautanResume(btn) {
  const input = document.getElementById('res-resume-link');
  input.select();
  navigator.clipboard?.writeText(input.value);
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

  // Auto-cek jika halaman dibuka dengan parameter ?reg=... atau ?q=...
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

  if (GAS_WEB_APP_URL.includes('PASTE_URL_WEB_APP')) {
    errorText.textContent = 'URL Web App Apps Script belum ditempel pada file assets/js/form.js.';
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
      <div class="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 font-semibold">
        Ditemukan ${records.length} data pendaftaran yang terhubung dengan nomor WhatsApp ini:
      </div>
    `;
  }

  records.forEach((rec) => {
    const statusLower = String(rec.status || '').toLowerCase();
    const isVerified = statusLower.includes('terverifikasi') || statusLower.includes('calon siswa');
    const isWaitingAdmin = statusLower.includes('verifikasi admin');
    const isRejected = statusLower.includes('ditolak');

    let badgeClass = 'bg-amber-100 text-amberAccent';
    let bannerClass = 'bg-amber-50 border-amber-200 text-amber-900';
    let bannerMsg = 'Status masih Pendaftar (Gratis). Kuota kursi belum dikunci sampai bukti transfer Booking Seat min. Rp 1.000.000 diunggah dan diverifikasi.';

    if (isVerified) {
      badgeClass = 'bg-emerald-100 text-emeraldPrimary';
      bannerClass = 'bg-emerald-50 border-emerald-200 text-emerald-900';
      bannerMsg = 'Alhamdulillah! Pembayaran Booking Seat telah terverifikasi. Ananda resmi tercatat sebagai Calon Siswa dan kuota kursi telah dikunci.';
    } else if (isWaitingAdmin) {
      badgeClass = 'bg-blue-100 text-blue-800';
      bannerClass = 'bg-blue-50 border-blue-200 text-blue-900';
      bannerMsg = 'Bukti transfer sudah diterima dan sedang dalam antrean pengecekan mutasi oleh Admin SPMB.';
    } else if (isRejected) {
      badgeClass = 'bg-red-100 text-red-700';
      bannerClass = 'bg-red-50 border-red-200 text-red-900';
      bannerMsg = 'Bukti transfer perlu diperbaiki / diunggah ulang. Silakan klik tombol di bawah untuk mengunggah ulang di Langkah 4.';
    }

    const displayName = searchedByRegId ? (rec.nama_lengkap || rec.nama_masked) : (rec.nama_masked || rec.nama_lengkap);
    const resumeHref = `daftar.html?reg=${encodeURIComponent(rec.no_reg)}`;

    html += `
      <div class="rounded-2xl border-2 ${isVerified ? 'border-emeraldPrimary/40' : 'border-slate-200'} bg-surface p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2 border-b border-slate-200 pb-3">
          <div>
            <span class="text-[11px] text-slate-500 uppercase font-bold block">ID Pendaftaran</span>
            <span class="text-base font-extrabold text-emeraldPrimary">${rec.no_reg}</span>
          </div>
          <span class="px-3 py-1 rounded-full text-xs font-extrabold ${badgeClass}">
            ${rec.status}
          </span>
        </div>

        <div class="p-3.5 rounded-xl border text-xs leading-relaxed ${bannerClass}">
          ${bannerMsg}
          ${rec.catatan_admin ? `<div class="mt-2 pt-2 border-t border-current/20 font-bold">Catatan Admin: ${rec.catatan_admin}</div>` : ''}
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
          <span class="px-2.5 py-1 rounded-lg ${rec.has_bukti_tf ? 'bg-emerald-100 text-emeraldPrimary' : 'bg-amber-100 text-amberAccent'}">
            ${rec.has_bukti_tf ? '✓ Bukti TF Terunggah' : '• Belum Upload Bukti TF'}
          </span>
          <span class="px-2.5 py-1 rounded-lg ${rec.has_kk ? 'bg-emerald-100 text-emeraldPrimary' : 'bg-slate-200 text-slate-600'}">
            ${rec.has_kk ? '✓ KK Terunggah' : '• KK Menyusul'}
          </span>
          <span class="px-2.5 py-1 rounded-lg ${rec.has_pendukung ? 'bg-emerald-100 text-emeraldPrimary' : 'bg-slate-200 text-slate-600'}">
            ${rec.has_pendukung ? '✓ Berkas Jalur Ada' : '• Berkas Jalur Menyusul'}
          </span>
        </div>

        ${!isVerified ? `
          <div class="pt-2">
            <a href="${resumeHref}" class="w-full py-3 px-4 rounded-xl bg-amberAccent hover:bg-amberHover text-white font-bold text-xs sm:text-sm shadow transition flex items-center justify-center gap-2">
              <span>${rec.has_bukti_tf ? 'Perbarui / Upload Ulang Bukti TF (Langkah 4)' : 'Lanjutkan Upload Bukti Transfer (Langkah 4)'}</span>
              <i data-lucide="arrow-right" class="w-4 h-4"></i>
            </a>
          </div>
        ` : ''}
      </div>
    `;
  });

  container.innerHTML = html;
  container.classList.remove('hidden');
}
