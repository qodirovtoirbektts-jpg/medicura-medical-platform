/**
 * Davo klinikasi — Healthcare & Clinical Management Platform
 * Interactive Triage, BMI Assessment & Doctor Scheduling
 */

const DOCTORS = [
  {
    id: 1,
    name: "Dr. Nodira Qosimova",
    dept: "cardiology",
    deptLabel: "Cardiovascular Medicine",
    title: "Bosh shifokor, kardiolog",
    credentials: "Toshkent tibbiyot akademiyasi • 18 yil",
    rating: "380 ta qabul shu yil",
    fee: "$180",
    slot: "Bugun, 14:30",
    image: "./assets/images/doctor-hero.jpg"
  },
  {
    id: 2,
    name: "Dr. Bahrom Toʻxtayev",
    dept: "neurology",
    deptLabel: "Nevrologiya",
    title: "Nevrolog",
    credentials: "Samarqand tibbiyot universiteti • 14 yil",
    rating: "290 ta qabul shu yil",
    fee: "$210",
    slot: "Ertaga, 10:00",
    image: "./assets/images/clinic-suite.jpg"
  },
  {
    id: 3,
    name: "Dr. Shahlo Ergasheva",
    dept: "pediatrics",
    deptLabel: "Pediatriya",
    title: "Pediatr",
    credentials: "Pediatriya instituti • 12 yil",
    rating: "410 ta qabul shu yil",
    fee: "$150",
    slot: "Bugun, 16:15",
    image: "./assets/images/doctor-hero.jpg"
  },
  {
    id: 4,
    name: "Dr. Ulugʻbek Hamroyev",
    dept: "orthopedics",
    deptLabel: "Ortopediya",
    title: "Chief Orthopedic Surgeon",
    credentials: "Travmatologiya instituti • 16 yil",
    rating: "320 ta qabul shu yil",
    fee: "$195",
    slot: "Juma, 11:30",
    image: "./assets/images/clinic-suite.jpg"
  }
];

const SYMPTOM_RULES = {
  "chest-pain": {
    dept: "Kardiologiya",
    urgency: "Tavsiya",
    urgencyClass: "urgency-priority",
    doctor: "Dr. Nodira Qosimova",
    wait: "Bugun, navbatsiz"
  },
  "migraine": {
    dept: "Nevrologiya",
    urgency: "Specialist Review",
    urgencyClass: "urgency-routine",
    doctor: "Dr. Bahrom Toʻxtayev",
    wait: "Available Tomorrow 10:00 AM"
  },
  "child-fever": {
    dept: "Pediatric Urgent Care",
    urgency: "Prompt Attention",
    urgencyClass: "urgency-priority",
    doctor: "Dr. Shahlo Ergasheva",
    wait: "Bugun, 16:15 da boʻsh"
  },
  "joint-pain": {
    dept: "Ortopediya",
    urgency: "Routine Consultation",
    urgencyClass: "urgency-routine",
    doctor: "Dr. Ulugʻbek Hamroyev",
    wait: "Available Friday 11:30 AM"
  },
  "checkup": {
    dept: "Profilaktik koʻrik",
    urgency: "General Care",
    urgencyClass: "urgency-routine",
    doctor: "Dr. Nodira Qosimova",
    wait: "Open Scheduling"
  }
};

let currentDeptFilter = 'all';

document.addEventListener('DOMContentLoaded', () => {
  initTheme();
  renderDoctors();
  initDeptFilters();
  initSymptomTriage();
  initBmiCalculator();
  initModals();
});

// Theme Management
function initTheme() {
  const saved = localStorage.getItem('medicura_theme') || 'light';
  setTheme(saved);

  document.querySelectorAll('.theme-btn-mini').forEach(btn => {
    btn.addEventListener('click', () => {
      const theme = btn.getAttribute('data-theme-key');
      setTheme(theme);
    });
  });
}

function setTheme(theme) {
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('medicura_theme', theme);

  document.querySelectorAll('.theme-btn-mini').forEach(b => {
    b.classList.toggle('active', b.getAttribute('data-theme-key') === theme);
  });
}

// Render Doctors
function renderDoctors() {
  const grid = document.getElementById('doctorsGrid');
  if (!grid) return;

  const filtered = currentDeptFilter === 'all'
    ? DOCTORS
    : DOCTORS.filter(d => d.dept === currentDeptFilter);

  grid.innerHTML = '';

  filtered.forEach(doc => {
    const card = document.createElement('div');
    card.className = 'doctor-card';

    card.innerHTML = `
      <div class="doctor-header">
        <div class="doctor-avatar-box">
          <img src="${doc.image}" alt="${doc.name}" loading="lazy">
        </div>
        <div>
          <h3 class="doctor-name">${doc.name}</h3>
          <div class="doctor-specialty">${doc.deptLabel}</div>
          <div class="doctor-credentials">${doc.credentials}</div>
        </div>
      </div>
      <div class="doctor-stats-row">
        <span><i class="fa-solid fa-star" aria-hidden="true"></i> ${doc.rating}</span>
        <span>Consultation: <strong>${doc.fee}</strong></span>
        <span style="color: var(--teal-primary); font-weight: 700;">${doc.slot}</span>
      </div>
      <div class="doctor-footer">
        <button class="btn-med btn-outline-teal btn-med-sm" onclick="showToast('${doc.name}: shifokor haqida maʼlumot ochilmoqda')">
          Doctor Profile
        </button>
        <button class="btn-med btn-teal btn-med-sm book-appt-trigger" data-doctor-name="${doc.name}">
          Qabulga yozilish
        </button>
      </div>
    `;

    grid.appendChild(card);
  });

  // Re-attach modal trigger
  grid.querySelectorAll('.book-appt-trigger').forEach(btn => {
    btn.addEventListener('click', () => {
      const name = btn.getAttribute('data-doctor-name');
      openAppointmentModal(name);
    });
  });
}

// Department Filters
function initDeptFilters() {
  document.querySelectorAll('.dept-filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.dept-filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDeptFilter = btn.getAttribute('data-dept');
      renderDoctors();
    });
  });
}

// Symptom Triage Tool
function initSymptomTriage() {
  document.querySelectorAll('.symptom-chip').forEach(chip => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.symptom-chip').forEach(c => c.classList.remove('selected'));
      chip.classList.add('selected');

      const symptom = chip.getAttribute('data-symptom');
      const rule = SYMPTOM_RULES[symptom] || SYMPTOM_RULES['checkup'];

      document.getElementById('triageDeptName').textContent = rule.dept;
      document.getElementById('triageDoctorName').textContent = rule.doctor;
      document.getElementById('triageWaitTime').textContent = rule.wait;

      const badge = document.getElementById('triageBadge');
      if (badge) {
        badge.textContent = rule.urgency;
        badge.className = `triage-urgency-badge ${rule.urgencyClass}`;
      }

      showToast(`Tavsiya qilingan boʻlim: ${rule.dept}`);
    });
  });
}

// BMI & Health Assessment Lab
function initBmiCalculator() {
  const hInput = document.getElementById('bmiHeight');
  const wInput = document.getElementById('bmiWeight');

  if (!hInput || !wInput) return;

  [hInput, wInput].forEach(elem => {
    elem.addEventListener('input', calculateBmi);
  });

  calculateBmi();
}

function calculateBmi() {
  const h = parseFloat(document.getElementById('bmiHeight').value) || 175;
  const w = parseFloat(document.getElementById('bmiWeight').value) || 70;

  document.getElementById('valHeight').textContent = `${h} cm`;
  document.getElementById('valWeight').textContent = `${w} kg`;

  const hMeters = h / 100;
  const bmi = (w / (hMeters * hMeters)).toFixed(1);

  document.getElementById('bmiScoreDisplay').textContent = bmi;

  const catEl = document.getElementById('bmiCategoryBadge');
  const adviceEl = document.getElementById('bmiAdviceText');

  let cat = "Meʼyoriy vazn";
  let color = "var(--green-vital)";
  let advice = "Vazningiz meʼyorda. Haftada 3–4 marta yurish va yetarli suv ichish yetadi.";

  if (bmi < 18.5) {
    cat = "Underweight";
    color = "var(--blue-medical)";
    advice = "Vazn biroz kam. Ovqatlanishni dietolog bilan koʻrib chiqish foydali.";
  } else if (bmi >= 25 && bmi < 30) {
    cat = "Ortiqcha vazn";
    color = "#f59e0b";
    advice = "Vazn biroz ortiq. Har kuni 30 daqiqa piyoda yurish yaxshi natija beradi.";
  } else if (bmi >= 30) {
    cat = "High Metabolic Index";
    color = "var(--red-emergency)";
    advice = "Bosim va qand xavfi yuqori. Qon tahlili topshirib, shifokorga koʻrinishni maslahat beramiz.";
  }

  if (catEl) {
    catEl.textContent = cat;
    catEl.style.color = color;
  }
  if (adviceEl) {
    adviceEl.textContent = advice;
  }
}

// Modals
function initModals() {
  const modal = document.getElementById('appointmentModal');
  document.querySelectorAll('.modal-close-btn, .medical-modal-backdrop').forEach(el => {
    el.addEventListener('click', (e) => {
      if (e.target === el) closeAllModals();
    });
  });

  const form = document.getElementById('appointmentBookingForm');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      closeAllModals();
      showToast('Qabulga yozildingiz. Tasdiqlash uchun qabulxona qoʻngʻiroq qiladi.');
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeAllModals();
  });
}

function openAppointmentModal(doctorName = null) {
  const modal = document.getElementById('appointmentModal');
  if (doctorName) {
    const select = document.getElementById('apptDoctorSelect');
    if (select) {
      for (let i = 0; i < select.options.length; i++) {
        if (select.options[i].text.includes(doctorName.split(',')[0])) {
          select.selectedIndex = i;
          break;
        }
      }
    }
  }
  if (modal) modal.classList.add('open');
}

function closeAllModals() {
  document.querySelectorAll('.medical-modal-backdrop').forEach(m => m.classList.remove('open'));
}

// Toast
function showToast(msg) {
  let t = document.querySelector('.med-toast');
  if (!t) {
    t = document.createElement('div');
    t.className = 'med-toast';
    document.body.appendChild(t);
  }
  t.innerHTML = `<span>✓</span> <span>${msg}</span>`;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), 3500);
}
