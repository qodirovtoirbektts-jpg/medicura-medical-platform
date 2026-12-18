/**
 * MEDICURA OS — Healthcare & Clinical Management Platform
 * Interactive Triage, BMI Assessment & Doctor Scheduling
 */

const DOCTORS = [
  {
    id: 1,
    name: "Dr. Sarah Jenkins, MD, FACC",
    dept: "cardiology",
    deptLabel: "Cardiovascular Medicine",
    title: "Chief Medical Officer & Cardiologist",
    credentials: "Johns Hopkins Fellow • 18+ Years",
    rating: "4.9★ (380 reviews)",
    fee: "$180",
    slot: "Today at 2:30 PM",
    image: "./assets/images/doctor-hero.jpg"
  },
  {
    id: 2,
    name: "Dr. Marcus Vance, MD, PhD",
    dept: "neurology",
    deptLabel: "Neurology & Brain Health",
    title: "Head of Cognitive Neurology",
    credentials: "Harvard Medical School • 14+ Years",
    rating: "4.9★ (290 reviews)",
    fee: "$210",
    slot: "Tomorrow at 10:00 AM",
    image: "./assets/images/clinic-suite.jpg"
  },
  {
    id: 3,
    name: "Dr. Aaliyah Patel, MD, FAAP",
    dept: "pediatrics",
    deptLabel: "Pediatrics & Child Wellness",
    title: "Director of Pediatric Care",
    credentials: "Stanford Children's Health • 12+ Years",
    rating: "5.0★ (410 reviews)",
    fee: "$150",
    slot: "Today at 4:15 PM",
    image: "./assets/images/doctor-hero.jpg"
  },
  {
    id: 4,
    name: "Dr. Henrik Lindholm, MD",
    dept: "orthopedics",
    deptLabel: "Orthopedics & Sports Medicine",
    title: "Chief Orthopedic Surgeon",
    credentials: "Karolinska Institute • 16+ Years",
    rating: "4.8★ (320 reviews)",
    fee: "$195",
    slot: "Friday at 11:30 AM",
    image: "./assets/images/clinic-suite.jpg"
  }
];

const SYMPTOM_RULES = {
  "chest-pain": {
    dept: "Adult Cardiovascular Unit",
    urgency: "Priority Triage",
    urgencyClass: "urgency-priority",
    doctor: "Dr. Sarah Jenkins, MD, FACC",
    wait: "Immediate On-Call / Telehealth"
  },
  "migraine": {
    dept: "Neurology & Brain Health Center",
    urgency: "Specialist Review",
    urgencyClass: "urgency-routine",
    doctor: "Dr. Marcus Vance, MD, PhD",
    wait: "Available Tomorrow 10:00 AM"
  },
  "child-fever": {
    dept: "Pediatric Urgent Care",
    urgency: "Prompt Attention",
    urgencyClass: "urgency-priority",
    doctor: "Dr. Aaliyah Patel, MD, FAAP",
    wait: "Available Today at 4:15 PM"
  },
  "joint-pain": {
    dept: "Orthopedic & Spine Institute",
    urgency: "Routine Consultation",
    urgencyClass: "urgency-routine",
    doctor: "Dr. Henrik Lindholm, MD",
    wait: "Available Friday 11:30 AM"
  },
  "checkup": {
    dept: "Preventative Health & Longevity",
    urgency: "General Care",
    urgencyClass: "urgency-routine",
    doctor: "Dr. Sarah Jenkins, MD, FACC",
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
        <span>⭐ ${doc.rating}</span>
        <span>Consultation: <strong>${doc.fee}</strong></span>
        <span style="color: var(--teal-primary); font-weight: 700;">${doc.slot}</span>
      </div>
      <div class="doctor-footer">
        <button class="btn-med btn-outline-teal btn-med-sm" onclick="showToast('Viewing Dr. ${doc.name} clinical dossier...')">
          Doctor Profile
        </button>
        <button class="btn-med btn-teal btn-med-sm book-appt-trigger" data-doctor-name="${doc.name}">
          Book Appointment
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

      showToast(`Triage updated: routing to ${rule.dept}`);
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

  let cat = "Normal Weight (Optimal)";
  let color = "var(--green-vital)";
  let advice = "Your metabolic vitals and BMI are in the clinical sweet spot. Maintain regular cardiovascular exercise and 2.5L daily hydration.";

  if (bmi < 18.5) {
    cat = "Underweight";
    color = "var(--blue-medical)";
    advice = "Slightly below target lean body mass. We recommend consulting our nutrition team to optimize high-density protein intake.";
  } else if (bmi >= 25 && bmi < 30) {
    cat = "Overweight (Mild Risk)";
    color = "#f59e0b";
    advice = "Mildly elevated metabolic load. Moderate daily aerobic sessions (30 mins) can reduce cardiovascular risk by up to 28%.";
  } else if (bmi >= 30) {
    cat = "High Metabolic Index";
    color = "var(--red-emergency)";
    advice = "Elevated risk for hypertension. We recommend scheduling an integrated lipid and blood glucose screening with our clinical staff.";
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
      showToast('Appointment Confirmed! Digital Patient Pass with QR code generated. 🩺');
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
