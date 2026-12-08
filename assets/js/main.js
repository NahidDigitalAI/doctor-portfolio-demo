/* =========================================================
   DOCTOR PORTFOLIO WEBSITE - INTERACTIVE SCRIPT
   ========================================================= */
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Toggle
  const navToggle = document.getElementById('navToggle');
  const navLinks = document.getElementById('navLinks');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', navLinks.classList.contains('open'));
    });
  }

  // 2. Animated Counters (Home Hero)
  const counters = document.querySelectorAll('[data-count]');
  if (counters.length) {
    const animateCounter = (el) => {
      const target = parseInt(el.getAttribute('data-count'), 10);
      const suffix = el.getAttribute('data-suffix') || '';
      const duration = 1200;
      const startTime = performance.now();
      const step = (now) => {
        const progress = Math.min((now - startTime) / duration, 1);
        const value = Math.floor(progress * target);
        el.textContent = value.toLocaleString() + suffix;
        if (progress < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    };
    counters.forEach(animateCounter);
  }

  // 3. Category Filtering (Services & Blog Pages)
  const filterButtons = document.querySelectorAll('.pill-btn[data-filter]');
  const filterCards = document.querySelectorAll('[data-category]');
  const searchInput = document.getElementById('searchInput');

  function applyFilters() {
    const activeBtn = document.querySelector('.pill-btn.active');
    const selectedCategory = activeBtn ? activeBtn.getAttribute('data-filter') : 'all';
    const query = searchInput ? searchInput.value.trim().toLowerCase() : '';

    filterCards.forEach((card) => {
      const cat = card.getAttribute('data-category');
      const text = card.textContent.toLowerCase();
      const matchesCat = selectedCategory === 'all' || cat === selectedCategory;
      const matchesQuery = !query || text.includes(query);
      card.style.display = matchesCat && matchesQuery ? '' : 'none';
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      filterButtons.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      applyFilters();
    });
  });

  if (searchInput) {
    searchInput.addEventListener('input', applyFilters);
  }

  // 4. FAQ Accordion (Services Page)
  const faqItems = document.querySelectorAll('.faq-item');
  faqItems.forEach((item) => {
    const btn = item.querySelector('.faq-question');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        faqItems.forEach((i) => i.classList.remove('open'));
        if (!isOpen) item.classList.add('open');
      });
    }
  });

  // 5. Blog Article Reader Modal
  const articleModal = document.getElementById('articleModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalMeta = document.getElementById('modalMeta');
  const modalBody = document.getElementById('modalBody');
  const readButtons = document.querySelectorAll('.read-article-btn');

  const articlesData = {
    'heart-habits': {
      title: '5 Daily Habits That Protect Your Heart After 35',
      meta: 'Cardiology • 4 min read • Dr. Ariful Rahman',
      body: `<p style="margin-bottom:14px;">Cardiovascular health is built through consistent everyday decisions rather than occasional drastic changes. Clinical studies show that combining 30 minutes of brisk walking with balanced sodium intake can significantly reduce long-term hypertension risk.</p>
             <p style="margin-bottom:14px;"><strong>Key takeaways for patients:</strong></p>
             <ul style="padding-left:20px; margin-bottom:14px; color:#475569;">
               <li>Aim for 150 minutes of moderate aerobic activity per week.</li>
               <li>Monitor blood pressure and lipid profile annually after age 35.</li>
               <li>Prioritize 7–8 hours of uninterrupted sleep to regulate cortisol.</li>
               <li>Limit ultra-processed foods and refined sugars.</li>
             </ul>
             <p>Always consult your physician before starting a new exercise or medication plan.</p>`
    },
    'bp-guide': {
      title: 'Understanding Blood Pressure Readings at Home',
      meta: 'Preventive Care • 5 min read • Dr. Ariful Rahman',
      body: `<p style="margin-bottom:14px;">Home blood pressure monitoring is one of the most reliable tools for managing hypertension accurately and avoiding "white-coat" spikes at the clinic.</p>
             <p style="margin-bottom:14px;">Sit quietly for 5 minutes with your back supported and feet flat on the floor before taking a reading. Rest your arm at heart level and take two readings one minute apart, logging the average in a journal to bring to your consultation.</p>`
    },
    'telemedicine-prep': {
      title: 'How to Prepare for an Online Video Consultation',
      meta: 'Patient Guide • 3 min read • Dr. Ariful Rahman',
      body: `<p style="margin-bottom:14px;">Telemedicine saves travel time and allows convenient follow-ups for chronic care, prescription reviews, and diagnostic report discussions.</p>
             <p>Before joining your call, keep your recent lab reports (PDF or clear photo), current medication list, and latest blood pressure or blood sugar readings ready so we can maximize our session together.</p>`
    }
  };

  readButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.getAttribute('data-article');
      const data = articlesData[key];
      if (data && articleModal) {
        modalTitle.textContent = data.title;
        modalMeta.textContent = data.meta;
        modalBody.innerHTML = data.body;
        articleModal.classList.add('open');
      }
    });
  });

  // 6. Appointment Time Slot Selection & Form Submission
  const slotButtons = document.querySelectorAll('.slot-btn');
  const selectedSlotInput = document.getElementById('selectedSlot');
  slotButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      slotButtons.forEach((b) => b.classList.remove('selected'));
      btn.classList.add('selected');
      if (selectedSlotInput) selectedSlotInput.value = btn.textContent.trim();
    });
  });

  const appointmentForm = document.getElementById('appointmentForm');
  const confirmModal = document.getElementById('confirmModal');
  const confirmDetails = document.getElementById('confirmDetails');

  if (appointmentForm && confirmModal) {
    appointmentForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('patientName').value.trim();
      const phone = document.getElementById('patientPhone').value.trim();
      const type = document.getElementById('consultType').value;
      const date = document.getElementById('visitDate').value;
      const slot = selectedSlotInput ? selectedSlotInput.value : '10:00 AM';
      const refId = 'APT-' + Math.floor(100000 + Math.random() * 900000);

      confirmDetails.innerHTML = `
        <div style="background:#F0FDFA; border:1px solid #99F6E4; padding:16px; border-radius:12px; margin:16px 0;">
          <p style="margin-bottom:6px;"><strong>Reference ID:</strong> ${refId}</p>
          <p style="margin-bottom:6px;"><strong>Patient:</strong> ${name} (${phone})</p>
          <p style="margin-bottom:6px;"><strong>Consultation:</strong> ${type}</p>
          <p><strong>Schedule:</strong> ${date} at ${slot}</p>
        </div>
        <p style="color:#475569; font-size:0.92rem;">Note: This is a live interactive demo form. Connect it to Formspree, EmailJS, or your backend API when deploying.</p>
      `;
      confirmModal.classList.add('open');
      appointmentForm.reset();
    });
  }

  // Close Modals
  document.querySelectorAll('.modal-close, .modal-backdrop').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.target === el) {
        document.querySelectorAll('.modal-backdrop').forEach((m) => m.classList.remove('open'));
      }
    });
  });
});
