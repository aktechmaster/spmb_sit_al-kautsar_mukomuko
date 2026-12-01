/**
 * SIT AL-KAUTSAR MUKOMUKO - SPMB 2027/2028
 * Logika Formulir Pendaftaran Multi-Step (Program Full Day/Boarding & Jalur Dinamis),
 * Simulasi Estimasi Biaya Otomatis, Upload Berkas via Cloudinary,
 * Kartu Bukti Digital, dan Cek Status Real-Time.
 */

// URL Web App Google Apps Script (Akun belajar.id)
const GAS_WEB_APP_URL = "https://script.google.com/macros/s/AKfycbwDNWR5TgD1mBj8al4muPEyov_rG1Bs2rW6xesoXWzAi5DytmfzdVm6F6872zpy0EI-zw/exec";

// Konfigurasi Cloudinary (Mode Unsigned Upload)
const CLOUDINARY_CLOUD_NAME = "ISI_CLOUD_NAME_ANDA";
const CLOUDINARY_UPLOAD_PRESET = "ISI_UPLOAD_PRESET_ANDA";

const MAX_FILE_SIZE_BYTES = 2 * 1024 * 1024; // 2 MB
const ALLOWED_MIME_TYPES = ["image/jpeg", "image/png", "application/pdf"];

document.addEventListener("DOMContentLoaded", () => {
  if (document.getElementById("spmb-form")) {
    initRegistrationForm();
  }
  if (document.getElementById("status-search-form")) {
    initStatusSearch();
  }
});

/* =========================================================================
   BAGIAN 1: LOGIKA FORMULIR PENDAFTARAN (daftar.html)
   ========================================================================= */
function initRegistrationForm() {
  const form = document.getElementById("spmb-form");
  const steps = Array.from(document.querySelectorAll(".form-step"));
  const btnPrev = document.getElementById("btn-prev");
  const btnNext = document.getElementById("btn-next");
  const btnSubmit = document.getElementById("btn-submit");
  const btnSubmitText = document.getElementById("btn-submit-text");
  const progressBar = document.getElementById("progress-bar");
  const stepIndicatorText = document.getElementById("step-indicator-text");
  const stepPercentage = document.getElementById("step-percentage");
  const alertBox = document.getElementById("form-alert");
  const alertText = document.getElementById("form-alert-text");

  const jenjangSelect = document.getElementById("jenjang");
  const programWrapper = document.getElementById("program-wrapper");
  const programSelect = document.getElementById("program");
  const jalurSelect = document.getElementById("jalur");
  const genderSelect = document.getElementById("jenis_kelamin");
  const jalurDetailCard = document.getElementById("jalur-detail-card");
  const costPreviewCard = document.getElementById("form-cost-preview");
  const step4ReqBox = document.getElementById("step4-requirements-box");

  const stepTitles = [
    "Langkah 1 dari 4: Pilihan Jenjang, Program & Jalur",
    "Langkah 2 dari 4: Biodata Calon Murid",
    "Langkah 3 dari 4: Data Orang Tua & Domisili",
    "Langkah 4 dari 4: Unggah Berkas Pendaftaran"
  ];

  let currentStep = 0;

  function syncUnitOptions(preferredProgram = null, preferredJalur = null) {
    const unitKey = jenjangSelect.value;
    const unit = window.SPMB_DATA && window.SPMB_DATA[unitKey];

    if (!unit) {
      programWrapper.classList.add("hidden");
      programSelect.innerHTML = `<option value="reguler">Reguler</option>`;
      programSelect.required = false;
      jalurSelect.innerHTML = `<option value="">-- Pilih Jenjang Terlebih Dahulu --</option>`;
      jalurDetailCard.classList.add("hidden");
      costPreviewCard.classList.add("hidden");
      updateStep4Requirements();
      return;
    }

    if (unit.hasProgram) {
      programWrapper.classList.remove("hidden");
      programSelect.required = true;
      programSelect.innerHTML = Object.entries(unit.programs)
        .map(([pKey, pVal]) => `<option value="${pKey}">${pVal.label}</option>`)
        .join("");

      if (preferredProgram && unit.programs[preferredProgram]) {
        programSelect.value = preferredProgram;
      } else {
        programSelect.value = unit.defaultProgram;
      }
    } else {
      programWrapper.classList.add("hidden");
      programSelect.required = false;
      programSelect.innerHTML = `<option value="${unit.defaultProgram}">${unit.programs[unit.defaultProgram].label}</option>`;
      programSelect.value = unit.defaultProgram;
    }

    jalurSelect.innerHTML = unit.jalur
      .map((j) => `<option value="${j.id}">${j.label}</option>`)
      .join("");

    if (preferredJalur && unit.jalur.some((j) => j.id === preferredJalur)) {
      jalurSelect.value = preferredJalur;
    } else {
      jalurSelect.value = unit.jalur[0].id;
    }

    updateDynamicCostPreview();
    updateStep4Requirements();
  }

  function updateDynamicCostPreview() {
    const unitKey = jenjangSelect.value;
    if (!unitKey || !window.SPMB_DATA[unitKey]) {
      jalurDetailCard.classList.add("hidden");
      costPreviewCard.classList.add("hidden");
      return;
    }

    const programKey = programSelect.value;
    const jalurId = jalurSelect.value;
    const genderVal = genderSelect.value;

    const calcPutra = window.SPMB_UTILS.calculateEstimate(unitKey, programKey, jalurId, "putra");
    const calcPutri = window.SPMB_UTILS.calculateEstimate(unitKey, programKey, jalurId, "putri");
    if (!calcPutra || !calcPutri) return;

    const { unit, program, jalur } = calcPutra;

    jalurDetailCard.classList.remove("hidden");
    jalurDetailCard.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2 mb-1">
        <span class="text-xs font-extrabold text-emeraldPrimary">${jalur.label}</span>
        <span class="px-2 py-0.5 rounded-full bg-amber-100 text-amberAccent text-[11px] font-bold">${jalur.badge}</span>
      </div>
      <p class="text-xs text-slate-700 leading-relaxed">${jalur.summary}</p>
      <p class="text-[11px] text-slate-500 mt-1"><strong>Syarat:</strong> ${jalur.syarat}</p>
      ${
        jalur.extraNote
          ? `<p class="text-[11px] text-emeraldPrimary font-semibold mt-1">★ ${jalur.extraNote}</p>`
          : ""
      }
      <p class="text-[11px] text-amber-800 mt-1.5 font-medium">*Ketentuan: Potongan biaya tidak akumulatif (hanya berlaku satu jalur).</p>
    `;

    costPreviewCard.classList.remove("hidden");
    let estimasiHtml = "";

    if (genderVal) {
      const activeCalc = genderVal === "Perempuan" ? calcPutri : calcPutra;
      const nominalAkhir =
        activeCalc.finalTotal === 0
          ? "GRATIS (Rp 0)"
          : window.SPMB_UTILS.formatRupiah(activeCalc.finalTotal);
      estimasiHtml = `
        <div class="flex items-center justify-between text-xs text-slate-600 mt-2">
          <span>Estimasi Daftar Ulang (${unit.genderLabels[activeCalc.genderKey]})</span>
          <strong class="text-base text-emeraldPrimary">${nominalAkhir}</strong>
        </div>
      `;
    } else {
      const strPutra =
        calcPutra.finalTotal === 0
          ? "GRATIS (Rp 0)"
          : window.SPMB_UTILS.formatRupiah(calcPutra.finalTotal);
      const strPutri =
        calcPutri.finalTotal === 0
          ? "GRATIS (Rp 0)"
          : window.SPMB_UTILS.formatRupiah(calcPutri.finalTotal);
      estimasiHtml = `
        <div class="grid grid-cols-2 gap-2 mt-2 pt-2 border-t border-emerald-200/70 text-xs">
          <div>
            <span class="text-slate-500 block">${unit.genderLabels.putra}</span>
            <strong class="text-emeraldPrimary text-sm">${strPutra}</strong>
          </div>
          <div>
            <span class="text-slate-500 block">${unit.genderLabels.putri}</span>
            <strong class="text-emeraldPrimary text-sm">${strPutri}</strong>
          </div>
        </div>
      `;
    }

    costPreviewCard.innerHTML = `
      <div class="flex flex-wrap items-center justify-between gap-2">
        <span class="text-xs font-extrabold text-slate-800">
          ${unit.shortName}${unit.hasProgram ? " — " + program.label : ""}
        </span>
        <span class="px-2.5 py-0.5 rounded-full bg-emeraldPrimary text-white text-[11px] font-extrabold">
          Formulir GRATIS (Rp 0)
        </span>
      </div>
      ${estimasiHtml}
      ${
        unit.key === "SMA IT"
          ? `<p class="text-[11px] text-slate-600 mt-2">Tersedia skema cicil 6 bulan (komponen tertentu) &amp; bonus langsung Rp 100.000 jika bayar lunas.</p>`
          : ""
      }
    `;
  }

  function updateStep4Requirements() {
    if (!step4ReqBox) return;
    const unitKey = jenjangSelect.value;
    const unit = window.SPMB_DATA && window.SPMB_DATA[unitKey];
    if (!unit) {
      step4ReqBox.classList.add("hidden");
      return;
    }

    const genderVal = genderSelect.value;
    let mapHtml = "";
    if (unit.mapColor) {
      if (genderVal === "Laki-laki") {
        mapHtml = `<p class="mt-2 pt-2 border-t border-slate-200 text-xs font-bold text-emeraldPrimary">Berkas fisik dimasukkan ke: ${unit.mapColor.putra}</p>`;
      } else if (genderVal === "Perempuan") {
        mapHtml = `<p class="mt-2 pt-2 border-t border-slate-200 text-xs font-bold text-emeraldPrimary">Berkas fisik dimasukkan ke: ${unit.mapColor.putri}</p>`;
      } else {
        mapHtml = `<p class="mt-2 pt-2 border-t border-slate-200 text-xs text-slate-700"><strong>Ketentuan Map:</strong> Putra (${unit.mapColor.putra}) • Putri (${unit.mapColor.putri})</p>`;
      }
    }

    step4ReqBox.classList.remove("hidden");
    step4ReqBox.innerHTML = `
      <p class="text-xs font-extrabold text-slate-900 mb-2">Persyaratan Berkas Fisik ${unit.nama}:</p>
      <ul class="space-y-1 text-xs text-slate-600 list-disc pl-4">
        ${unit.requirements.map((r) => `<li>${r}</li>`).join("")}
      </ul>
      ${mapHtml}
    `;
  }

  jenjangSelect.addEventListener("change", () => syncUnitOptions());
  programSelect.addEventListener("change", () => updateDynamicCostPreview());
  jalurSelect.addEventListener("change", () => updateDynamicCostPreview());
  genderSelect.addEventListener("change", () => {
    updateDynamicCostPreview();
    updateStep4Requirements();
  });

  const urlParams = new URLSearchParams(window.location.search);
  const preJenjang = urlParams.get("jenjang");
  const preProgram = urlParams.get("program");
  const preJalur = urlParams.get("jalur");

  if (preJenjang && jenjangSelect) {
    const exists = Array.from(jenjangSelect.options).some((opt) => opt.value === preJenjang);
    if (exists) {
      jenjangSelect.value = preJenjang;
      syncUnitOptions(preProgram, preJalur);
    }
  }

  const berkasMenyusulCheckbox = document.getElementById("berkas_menyusul");
  const uploadFields = document.getElementById("upload-fields");
  if (berkasMenyusulCheckbox && uploadFields) {
    berkasMenyusulCheckbox.addEventListener("change", () => {
      if (berkasMenyusulCheckbox.checked) {
        uploadFields.classList.add("opacity-50", "pointer-events-none");
        const fKk = document.getElementById("file_kk");
        const fPendukung = document.getElementById("file_berkas_pendukung");
        if (fKk) fKk.value = "";
        if (fPendukung) fPendukung.value = "";
      } else {
        uploadFields.classList.remove("opacity-50", "pointer-events-none");
      }
    });
  }

  function showAlert(message) {
    alertText.textContent = message;
    alertBox.classList.remove("hidden");
    alertBox.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  function hideAlert() {
    alertBox.classList.add("hidden");
  }

  function updateStepUI() {
    steps.forEach((stepEl, index) => {
      stepEl.classList.toggle("hidden", index !== currentStep);
    });

    const percent = Math.round(((currentStep + 1) / steps.length) * 100);
    progressBar.style.width = `${percent}%`;
    stepIndicatorText.textContent = stepTitles[currentStep];
    stepPercentage.textContent = `${percent}%`;

    btnPrev.classList.toggle("hidden", currentStep === 0);
    btnNext.classList.toggle("hidden", currentStep === steps.length - 1);
    btnSubmit.classList.toggle("hidden", currentStep !== steps.length - 1);

    hideAlert();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function validateCurrentStep() {
    hideAlert();
    const activeStepEl = steps[currentStep];
    const requiredInputs = activeStepEl.querySelectorAll("[required]");
    let isValid = true;
    let errorMessage = "Mohon lengkapi semua kolom yang bertanda wajib (*).";

    requiredInputs.forEach((input) => {
      input.classList.remove("input-error");
      if (!input.value.trim()) {
        input.classList.add("input-error");
        isValid = false;
      }
    });

    if (currentStep === 1) {
      const nikInput = document.getElementById("nik");
      const nikVal = nikInput.value.trim();
      if (!/^\d{16}$/.test(nikVal)) {
        nikInput.classList.add("input-error");
        isValid = false;
        errorMessage = "NIK Calon Murid harus terdiri dari tepat 16 digit angka.";
      }
    }

    if (currentStep === 2) {
      const waInput = document.getElementById("no_wa");
      const waClean = waInput.value.replace(/[^0-9]/g, "");
      if (waClean.length < 10 || waClean.length > 15) {
        waInput.classList.add("input-error");
        isValid = false;
        errorMessage = "Masukkan Nomor WhatsApp aktif yang valid (minimal 10 digit).";
      }
    }

    if (!isValid) {
      showAlert(errorMessage);
    }
    return isValid;
  }

  btnNext.addEventListener("click", () => {
    if (validateCurrentStep() && currentStep < steps.length - 1) {
      currentStep++;
      updateStepUI();
    }
  });

  btnPrev.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      updateStepUI();
    }
  });

  // Submit Formulir: Upload file ke Cloudinary -> Kirim Data & Link ke Google Sheets
  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    if (!validateCurrentStep()) return;

    const fileKkInput = document.getElementById("file_kk");
    const filePendukungInput = document.getElementById("file_berkas_pendukung");
    const isMenyusul = berkasMenyusulCheckbox.checked;

    const kkFile = !isMenyusul && fileKkInput && fileKkInput.files[0] ? fileKkInput.files[0] : null;
    const pendukungFile =
      !isMenyusul && filePendukungInput && filePendukungInput.files[0]
        ? filePendukungInput.files[0]
        : null;

    // Validasi ukuran & tipe file sebelum unggah
    try {
      if (kkFile) validateFileBeforeUpload(kkFile);
      if (pendukungFile) validateFileBeforeUpload(pendukungFile);
    } catch (fileErr) {
      showAlert(fileErr.message);
      return;
    }

    if ((kkFile || pendukungFile) && CLOUDINARY_CLOUD_NAME.includes("ISI_CLOUD_NAME")) {
      showAlert(
        "Konfigurasi CLOUDINARY_CLOUD_NAME dan CLOUDINARY_UPLOAD_PRESET belum diisi di file assets/js/form.js."
      );
      return;
    }

    btnSubmit.disabled = true;
    const namaCalon = document.getElementById("nama_lengkap").value.trim();
    const unitKey = jenjangSelect.value;

    let linkKK = "-";
    let linkPendukung = "-";

    try {
      if (kkFile) {
        btnSubmitText.textContent = "Mengunggah Kartu Keluarga...";
        linkKK = await uploadFileToCloudinary(kkFile, `${unitKey}_KK_${namaCalon}`);
      }
      if (pendukungFile) {
        btnSubmitText.textContent = "Mengunggah Berkas Pendukung...";
        linkPendukung = await uploadFileToCloudinary(
          pendukungFile,
          `${unitKey}_Berkas_${namaCalon}`
        );
      }
    } catch (uploadErr) {
      showAlert(`Gagal mengunggah berkas: ${uploadErr.message}`);
      btnSubmit.disabled = false;
      btnSubmitText.textContent = "Kirim Pendaftaran";
      return;
    }

    btnSubmitText.textContent = "Menyimpan Pendaftaran...";

    const programKey = programSelect.value;
    const jalurId = jalurSelect.value;
    const genderVal = genderSelect.value;

    const calc = window.SPMB_UTILS.calculateEstimate(unitKey, programKey, jalurId, genderVal);
    const programLabel = calc ? calc.program.label : "Reguler";
    const jalurLabel = calc ? calc.jalur.label : jalurId;
    const estimasiText = calc
      ? calc.finalTotal === 0
        ? "GRATIS (Rp 0)"
        : window.SPMB_UTILS.formatRupiah(calc.finalTotal)
      : "-";

    const statusBerkasText = isMenyusul
      ? "Ya (Menyusul via WA)"
      : linkKK !== "-" || linkPendukung !== "-"
        ? "Sudah Diunggah Online"
        : "Belum Diunggah (Kirim via WA)";

    const payload = {
      jenjang: unitKey,
      program: programLabel,
      gelombang: document.getElementById("gelombang").value,
      jalur: jalurLabel,
      estimasi_biaya: estimasiText,
      nama_lengkap: namaCalon,
      nik: document.getElementById("nik").value.trim(),
      tempat_lahir: document.getElementById("tempat_lahir").value.trim(),
      tanggal_lahir: document.getElementById("tanggal_lahir").value,
      jenis_kelamin: genderVal,
      anak_ke: document.getElementById("anak_ke").value,
      asal_sekolah: document.getElementById("asal_sekolah").value.trim() || "-",
      riwayat_kesehatan: document.getElementById("riwayat_kesehatan").value.trim() || "Tidak ada",
      nama_ayah: document.getElementById("nama_ayah").value.trim(),
      nama_ibu: document.getElementById("nama_ibu").value.trim(),
      no_wa: normalizePhone(document.getElementById("no_wa").value),
      pekerjaan_ortu: document.getElementById("pekerjaan_ortu").value.trim(),
      alamat: document.getElementById("alamat").value.trim(),
      berkas_menyusul: statusBerkasText,
      link_kk: linkKK,
      link_berkas_pendukung: linkPendukung
    };

    try {
      const response = await fetch(GAS_WEB_APP_URL, {
        method: "POST",
        headers: { "Content-Type": "text/plain;charset=utf-8" },
        body: JSON.stringify(payload)
      });

      const result = await response.json();

      if (result.status === "success") {
        renderSuccessReceipt(result.data, payload, calc);
      } else {
        throw new Error(result.message || "Terjadi kesalahan saat menyimpan data.");
      }
    } catch (err) {
      showAlert(`Gagal menyimpan pendaftaran: ${err.message}. Pastikan koneksi internet stabil dan coba lagi.`);
      btnSubmit.disabled = false;
      btnSubmitText.textContent = "Kirim Pendaftaran";
    }
  });
}

function validateFileBeforeUpload(file) {
  if (file.size > MAX_FILE_SIZE_BYTES) {
    throw new Error(`Ukuran file "${file.name}" melebihi batas maksimal 2 MB.`);
  }
  if (!ALLOWED_MIME_TYPES.includes(file.type)) {
    throw new Error(`Format file "${file.name}" tidak didukung. Gunakan JPG, PNG, atau PDF.`);
  }
}

async function uploadFileToCloudinary(file, labelPrefix) {
  const safePrefix = labelPrefix.replace(/[^a-zA-Z0-9_\-]/g, "_");
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", CLOUDINARY_UPLOAD_PRESET);
  formData.append("public_id", `${safePrefix}_${Date.now()}`);

  const endpoint = `https://api.cloudinary.com/v1_1/${CLOUDINARY_CLOUD_NAME}/auto/upload`;
  const response = await fetch(endpoint, {
    method: "POST",
    body: formData
  });

  const data = await response.json();
  if (!response.ok || !data.secure_url) {
    const msg = (data.error && data.error.message) || "Server penyimpanan menolak unggahan.";
    throw new Error(msg);
  }

  return data.secure_url;
}

function renderSuccessReceipt(serverData, payload, calc) {
  document.getElementById("registration-container").classList.add("hidden");
  document.getElementById("form-header").classList.add("hidden");

  const successCard = document.getElementById("success-card");
  successCard.classList.remove("hidden");

  document.getElementById("res-no-reg").textContent = serverData.no_registrasi;
  document.getElementById("res-nama").textContent = payload.nama_lengkap;
  document.getElementById("res-jenjang").textContent =
    calc && calc.unit.hasProgram
      ? `${payload.jenjang} (${payload.program})`
      : payload.jenjang;
  document.getElementById("res-jalur").textContent = `${payload.gelombang} • ${payload.jalur}`;
  document.getElementById("res-tanggal").textContent = serverData.tanggal_daftar;
  document.getElementById("res-wa").textContent = payload.no_wa;

  const resEstimasi = document.getElementById("res-estimasi");
  if (resEstimasi) {
    resEstimasi.textContent = payload.estimasi_biaya;
  }

  const resReqBox = document.getElementById("res-requirements");
  if (resReqBox && calc) {
    const mapText = calc.unit.mapColor
      ? payload.jenis_kelamin === "Perempuan"
        ? calc.unit.mapColor.putri
        : calc.unit.mapColor.putra
      : null;

    resReqBox.innerHTML = `
      <p class="text-xs font-extrabold text-slate-900 mb-1.5">Persyaratan Berkas Fisik yang Perlu Disiapkan:</p>
      <ul class="list-disc pl-4 space-y-0.5 text-xs text-slate-600">
        ${calc.unit.requirements.map((r) => `<li>${r}</li>`).join("")}
      </ul>
      ${
        mapText
          ? `<p class="mt-2 text-xs font-bold text-emeraldPrimary">• Masukkan berkas ke: ${mapText}</p>`
          : ""
      }
    `;
  }

  const adminInfo =
    (window.SPMB_ADMINS && window.SPMB_ADMINS[payload.jenjang]) ||
    { phone: "6282281226345" };

  const programLine =
    calc && calc.unit.hasProgram ? `• Program: *${payload.program}*\n` : "";

  const waMessage = encodeURIComponent(
    `Assalamu'alaikum Admin SPMB ${payload.jenjang} SIT AL-KAUTSAR MUKOMUKO.\n\n` +
    `Saya telah mendaftar secara online (Formulir GRATIS) dengan data berikut:\n` +
    `• No. Registrasi: *${serverData.no_registrasi}*\n` +
    `• Nama Calon Murid: *${payload.nama_lengkap}*\n` +
    `• Jenjang: *${payload.jenjang}*\n` +
    programLine +
    `• Jalur: ${payload.jalur}\n` +
    `• Estimasi Daftar Ulang: ${payload.estimasi_biaya}\n` +
    `• Status Berkas: ${payload.berkas_menyusul}\n\n` +
    `Mohon arahan untuk tahap selanjutnya. Terima kasih.`
  );

  const btnWaConfirm = document.getElementById("btn-wa-confirm");
  btnWaConfirm.href = `https://wa.me/${adminInfo.phone}?text=${waMessage}`;

  if (typeof lucide !== "undefined") {
    lucide.createIcons();
  }
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================================
   BAGIAN 2: LOGIKA CEK STATUS PENDAFTARAN (cek-status.html)
   ========================================================================= */
function initStatusSearch() {
  const form = document.getElementById("status-search-form");
  const input = document.getElementById("search-query");
  const btnSearch = document.getElementById("btn-search-status");
  const btnText = document.getElementById("btn-search-text");
  const errorBox = document.getElementById("status-error");
  const errorText = document.getElementById("status-error-text");
  const resultContainer = document.getElementById("status-result-container");

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const query = input.value.trim();
    if (!query) return;

    errorBox.classList.add("hidden");
    resultContainer.classList.add("hidden");
    resultContainer.innerHTML = "";

    btnSearch.disabled = true;
    btnText.textContent = "Mencari Data...";

    try {
      const url = `${GAS_WEB_APP_URL}?q=${encodeURIComponent(query)}`;
      const response = await fetch(url, { method: "GET" });
      const result = await response.json();

      if (result.status === "success" && result.data && result.data.length > 0) {
        renderStatusCards(result.data, resultContainer);
        resultContainer.classList.remove("hidden");
      } else {
        errorText.textContent =
          "Data pendaftaran tidak ditemukan. Pastikan Nomor Registrasi atau Nomor WhatsApp sesuai dengan saat mendaftar.";
        errorBox.classList.remove("hidden");
      }
    } catch (err) {
      errorText.textContent =
        "Gagal terhubung ke server pendaftaran. Silakan periksa koneksi internet Anda dan coba lagi.";
      errorBox.classList.remove("hidden");
    } finally {
      btnSearch.disabled = false;
      btnText.textContent = "Cek Status Sekarang";
    }
  });
}

function renderStatusCards(records, container) {
  container.innerHTML = records
    .map((item) => {
      const badgeStyle = getStatusBadgeClass(item.status_pendaftaran);
      const adminInfo =
        (window.SPMB_ADMINS && window.SPMB_ADMINS[item.jenjang]) ||
        { phone: "6282281226345" };
      const waLink = `https://wa.me/${adminInfo.phone}?text=${encodeURIComponent(
        `Assalamu'alaikum Admin, saya ingin menanyakan progres pendaftaran atas nama ${item.nama_lengkap} (${item.no_registrasi}).`
      )}`;

      const programDisplay = item.program && item.program !== "-" ? ` • ${escapeHtml(item.program)}` : "";
      const estimasiDisplay = item.estimasi_biaya && item.estimasi_biaya !== "-"
        ? `
          <div>
            <span class="text-xs text-slate-500 block">Estimasi Daftar Ulang</span>
            <strong class="text-emeraldPrimary">${escapeHtml(item.estimasi_biaya)}</strong>
          </div>
        `
        : "";

      const unitInfo = window.SPMB_DATA && window.SPMB_DATA[item.jenjang];
      let mapReminderHtml = "";
      if (unitInfo && unitInfo.mapColor) {
        const mapLabel =
          item.jenis_kelamin === "Perempuan"
            ? unitInfo.mapColor.putri
            : item.jenis_kelamin === "Laki-laki"
              ? unitInfo.mapColor.putra
              : `Putra: ${unitInfo.mapColor.putra} | Putri: ${unitInfo.mapColor.putri}`;
        mapReminderHtml = `
          <div class="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900">
            <strong>Pengingat Berkas Fisik:</strong> Masukkan berkas persyaratan ke dalam <strong>${escapeHtml(mapLabel)}</strong> saat verifikasi/observasi.
          </div>
        `;
      }

      return `
        <div class="rounded-2xl border border-slate-200 bg-surface p-5 sm:p-6 space-y-4 animate-fade-in">
          <div class="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-slate-200">
            <div>
              <span class="text-xs font-bold text-slate-500 block">Nomor Registrasi</span>
              <span class="text-lg font-extrabold text-emeraldPrimary">${escapeHtml(item.no_registrasi)}</span>
            </div>
            <span class="px-3.5 py-1.5 rounded-full text-xs font-bold ${badgeStyle}">
              ${escapeHtml(item.status_pendaftaran)}
            </span>
          </div>

          <div class="grid sm:grid-cols-2 gap-3 text-sm">
            <div>
              <span class="text-xs text-slate-500 block">Nama Calon Murid</span>
              <strong class="text-slate-900">${escapeHtml(item.nama_lengkap)}</strong>
            </div>
            <div>
              <span class="text-xs text-slate-500 block">Jenjang &amp; Program</span>
              <strong class="text-slate-900">${escapeHtml(item.jenjang)}${programDisplay}</strong>
            </div>
            <div>
              <span class="text-xs text-slate-500 block">Jalur Pendaftaran</span>
              <span class="text-slate-700 font-medium">${escapeHtml(item.jalur)}</span>
            </div>
            <div>
              <span class="text-xs text-slate-500 block">Gelombang / Tanggal Daftar</span>
              <span class="text-slate-700 font-medium">${escapeHtml(item.gelombang)} (${escapeHtml(item.tanggal_daftar)})</span>
            </div>
            ${estimasiDisplay}
          </div>

          ${mapReminderHtml}

          <div class="p-4 rounded-xl bg-white border border-slate-200 text-sm">
            <span class="text-xs font-bold uppercase tracking-wider text-slate-400 block mb-1">Catatan dari Panitia</span>
            <p class="text-slate-700 leading-relaxed">
              ${escapeHtml(item.catatan_panitia || "Berkas sedang dalam antrean verifikasi panitia. Mohon pantau secara berkala.")}
            </p>
          </div>

          <div class="pt-1 flex justify-end">
            <a href="${waLink}" target="_blank" rel="noopener noreferrer"
               class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold transition">
              <span>Hubungi Admin ${escapeHtml(item.jenjang)}</span>
            </a>
          </div>
        </div>
      `;
    })
    .join("");
}

function getStatusBadgeClass(statusText) {
  const s = (statusText || "").toLowerCase();
  if (s.includes("lulus") && !s.includes("belum")) {
    return "bg-emerald-100 text-emerald-800 border border-emerald-300";
  }
  if (s.includes("terverifikasi") || s.includes("observasi")) {
    return "bg-blue-100 text-blue-800 border border-blue-300";
  }
  if (s.includes("ditolak") || s.includes("belum lulus")) {
    return "bg-red-100 text-red-800 border border-red-300";
  }
  return "bg-amber-100 text-amber-800 border border-amber-300";
}

function normalizePhone(phone) {
  let cleaned = String(phone).replace(/[^0-9]/g, "");
  if (cleaned.startsWith("0")) {
    cleaned = "62" + cleaned.slice(1);
  } else if (!cleaned.startsWith("62")) {
    cleaned = "62" + cleaned;
  }
  return cleaned;
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}
