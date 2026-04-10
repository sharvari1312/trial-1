// app.js

const app = {
  screens: ['landing-screen', 'auth-screen', 'form-screen', 'results-screen'],
  stepLabels: ['Basic Info', 'Academic', 'Financial', 'Category', 'Institution'],
  currentStep: 0,
  currentFilter: 'all',

  init: async () => {
    await utils.loadComponent('navbar-container', 'components/navbar.html');
    await utils.loadComponent('footer-container', 'components/footer.html');

    app.renderTabs();
    app.setupInteractions();
    app.populateStates();
    utils.initAutosave();
    utils.enforceNumericInput('input[type="number"], .numeric-only');
    app.updateAcademicLogic(); // Run once to set initial view
  },

  showScreen: (id) => {
    app.screens.forEach(s => {
      const el = document.getElementById(s);
      if(el) el.classList.add('hidden');
    });
    const target = document.getElementById(id);
    if(target) {
      target.classList.remove('hidden');
      target.classList.add('active');
    }
    app.screens.filter(s => s !== id).forEach(s => {
      const el = document.getElementById(s);
      if(el) el.classList.remove('active');
    });
    window.scrollTo({top:0, behavior:'smooth'});
  },

  setAuthTab: (tab) => {
    const signup = tab === 'signup';
    document.getElementById('tab-signup').classList.toggle('active', signup);
    document.getElementById('tab-login').classList.toggle('active', !signup);
    document.getElementById('signup-form').classList.toggle('active', signup);
    document.getElementById('login-form').classList.toggle('active', !signup);
  },

  authSubmit: () => {
    const selector = document.getElementById('signup-form').classList.contains('active') ? '#signup-form' : '#login-form';
    if(utils.checkRequiredFields(selector)) {
      app.showScreen('form-screen');
    }
  },

  renderTabs: () => {
    const tabs = document.getElementById('stepTabs');
    if(!tabs) return;
    tabs.innerHTML = app.stepLabels.map((label, i) => `
      <div class="step-tab ${i < app.currentStep ? 'done' : i === app.currentStep ? 'active' : ''}">
        <span class="tab-num">${i < app.currentStep ? '✓' : i+1}</span>
        <span>${label}</span>
      </div>
    `).join('');
    document.getElementById('progressFill').style.width = ((app.currentStep + 1) / app.stepLabels.length * 100) + '%';
    document.getElementById('stepIndicator').textContent = `Step ${app.currentStep + 1} of ${app.stepLabels.length}`;
    document.getElementById('prevBtn').style.visibility = app.currentStep === 0 ? 'hidden' : 'visible';
    document.getElementById('nextBtn').classList.toggle('hidden', app.currentStep === app.stepLabels.length - 1);
    document.getElementById('submitBtn').classList.toggle('hidden', app.currentStep !== app.stepLabels.length - 1);
    
    const sections = [...document.querySelectorAll('.step-section')];
    sections.forEach((sec, i) => sec.classList.toggle('active', i === app.currentStep));
  },

  changeStep: (dir) => {
    const activeSection = document.querySelectorAll('.step-section')[app.currentStep];
    
    // Check validation if moving forward
    if (dir > 0 && !utils.checkRequiredFields(`.step-section:nth-child(${app.currentStep + 1})`)) {
      alert("Please fill all required fields before proceeding.");
      return;
    }

    const next = app.currentStep + dir;
    if(next < 0 || next >= app.stepLabels.length) return;
    app.currentStep = next;
    app.renderTabs();
    window.scrollTo({top:0, behavior:'smooth'});
  },

  setupInteractions: () => {
    // Single select for pills & grids
    const singleSelect = (groupSelector, itemSelector) => {
      document.querySelectorAll(groupSelector).forEach(group => {
        group.addEventListener('click', e => {
          const item = e.target.closest(itemSelector);
          if(!item) return;
          group.querySelectorAll(itemSelector).forEach(el => {
            el.classList.remove('selected');
            el.removeAttribute('data-selected');
          });
          item.classList.add('selected');
          item.setAttribute('data-selected', 'true');
          
          if(groupSelector === '#educationPills') {
            app.updateAcademicLogic();
          }
        });
      });
    };
    singleSelect('#educationPills', '.pill');
    singleSelect('#incomePills', '.pill');
    singleSelect('#categoryGrid', '.cat-item');

    // Multi select for check cards
    document.querySelectorAll('.check-card').forEach(el => {
      el.addEventListener('click', () => el.classList.toggle('selected'));
    });
    
    // Academic logic dynamic updates
    const currentYearSelect = document.getElementById('aca_current_year');
    if(currentYearSelect) {
      currentYearSelect.addEventListener('change', app.updateAcademicLogic);
    }
  },

  updateAcademicLogic: () => {
    const eduLevelEl = document.querySelector('#educationPills .pill.selected');
    if(!eduLevelEl) return;
    const eduLevel = eduLevelEl.textContent.trim();
    
    const fStream = document.getElementById('aca_stream');
    const fCourse = document.getElementById('aca_course');
    const fYear = document.getElementById('aca_current_year');
    const fCollege = document.getElementById('aca_college');
    const lCollege = document.getElementById('lbl_aca_college');
    const fCgpa = document.getElementById('aca_cgpa');
    const f12th = document.getElementById('aca_12th');
    const f10th = document.getElementById('aca_10th');
    const wrapUg = document.getElementById('wrap_aca_ug');
    const fUg = document.getElementById('aca_ug');
    const wrapPg = document.getElementById('wrap_aca_pg');
    const fPg = document.getElementById('aca_pg');
    const wrapPub = document.getElementById('wrap_aca_pub');

    // Reset required states and disable states first
    [fStream, fCourse, fYear, fCollege, fCgpa, f12th, f10th, fUg, fPg].forEach(el => {
      if(el) { el.disabled = false; el.required = false; }
    });

    if (eduLevel.includes('School')) {
      fStream.required = true;
      fCourse.disabled = true; fCourse.required = false;
      fYear.required = true;
      lCollege.innerHTML = 'School Name <span class="req">*</span>';
      fCollege.required = true;
      
      fCgpa.required = true;
      f12th.disabled = true; f12th.required = false;
      
      if(fYear.value === '10th') {
        f10th.disabled = true; f10th.required = false;
      } else if(fYear.value === '12th') {
        f10th.disabled = false; f10th.required = true;
      } else {
        f10th.disabled = false; f10th.required = false; // default until selected
      }
      wrapUg.classList.add('hidden'); fUg.required = false;
      wrapPg.classList.add('hidden'); fPg.required = false;
      wrapPub.classList.add('hidden');
    } 
    else if (eduLevel.includes('Diploma')) {
      fStream.required = true;
      fCourse.required = true;
      fYear.required = true;
      lCollege.innerHTML = 'College / Institute Name <span class="req">*</span>';
      fCollege.required = true;
      
      fCgpa.required = true;
      f12th.disabled = true; f12th.required = false;
      f10th.required = true;
      
      wrapUg.classList.add('hidden'); fUg.required = false;
      wrapPg.classList.add('hidden'); fPg.required = false;
      wrapPub.classList.add('hidden');
    }
    else if (eduLevel.includes('Undergraduate')) {
      fStream.required = true;
      fCourse.required = true;
      fYear.required = true;
      lCollege.innerHTML = 'College / University <span class="req">*</span>';
      fCollege.required = true;
      
      fCgpa.required = true;
      f12th.required = true;
      f10th.required = true;
      
      wrapUg.classList.add('hidden'); fUg.required = false;
      wrapPg.classList.add('hidden'); fPg.required = false;
      wrapPub.classList.add('hidden');
    }
    else if (eduLevel.includes('Postgraduate')) {
      fStream.required = true;
      fCourse.required = true;
      fYear.required = true;
      lCollege.innerHTML = 'College / University <span class="req">*</span>';
      fCollege.required = true;
      
      fCgpa.required = true;
      f12th.disabled = true; f12th.required = false;
      f10th.disabled = true; f10th.required = false;
      
      wrapUg.classList.remove('hidden'); fUg.required = true;
      wrapPg.classList.add('hidden'); fPg.required = false;
      wrapPub.classList.add('hidden');
    }
    else if (eduLevel.includes('PhD') || eduLevel.includes('Research')) {
      fStream.required = true;
      fCourse.required = true;
      fYear.required = true;
      lCollege.innerHTML = 'University / Research Inst. <span class="req">*</span>';
      fCollege.required = true;
      
      fCgpa.required = true; // or research status
      f12th.disabled = true; f12th.required = false;
      f10th.disabled = true; f10th.required = false;
      
      wrapUg.classList.remove('hidden'); fUg.required = true; // Usually need UG and PG
      wrapPg.classList.remove('hidden'); fPg.required = true;
      wrapPub.classList.remove('hidden'); // Optional publications
    }
    
    // Update visuals for disabled/required status
    const allInputs = [fStream, fCourse, fYear, fCollege, fCgpa, f12th, f10th, fUg, fPg];
    allInputs.forEach(el => {
      if(!el) return;
      const parent = el.closest('.field');
      if(!parent) return;
      if(el.disabled) {
        parent.classList.add('disabled');
        el.value = ''; // clear value if disabled
      } else {
        parent.classList.remove('disabled');
      }
      
      const lbl = parent.querySelector('label');
      if (lbl) {
        const reqSpan = lbl.querySelector('.req');
        if (el.required && !reqSpan) {
           lbl.innerHTML += ' <span class="req">*</span>';
        } else if (!el.required && reqSpan) {
           reqSpan.remove();
        }
      }
    });
  },

  populateStates: () => {
    const states = [
      "Andaman and Nicobar Islands","Andhra Pradesh","Arunachal Pradesh","Assam","Bihar","Chandigarh","Chhattisgarh","Dadra and Nagar Haveli and Daman and Diu","Delhi","Goa","Gujarat","Haryana","Himachal Pradesh","Jammu and Kashmir","Jharkhand","Karnataka","Kerala","Ladakh","Lakshadweep","Madhya Pradesh","Maharashtra","Manipur","Meghalaya","Mizoram","Nagaland","Odisha","Puducherry","Punjab","Rajasthan","Sikkim","Tamil Nadu","Telangana","Tripura","Uttar Pradesh","Uttarakhand","West Bengal"
    ];
    const selects = document.querySelectorAll('.state-select');
    selects.forEach(select => {
      states.forEach(state => {
        const opt = document.createElement('option');
        opt.value = state;
        opt.textContent = state;
        select.appendChild(opt);
      });
    });
  },

  renderFilters: () => {
    const counts = { all: api.scholarships.length };
    api.scholarships.forEach(s => counts[s.type] = (counts[s.type] || 0) + 1);
    document.getElementById('filterBar').innerHTML = Object.keys(api.typeMeta).map(key =>
      `<button class="filter-pill ${key===app.currentFilter?'active':''}" onclick="app.setFilter('${key}')">${api.typeMeta[key].label} (${counts[key] || 0})</button>`
    ).join('');
  },

  setFilter: (filter) => { 
    app.currentFilter = filter; 
    app.renderFilters(); 
    app.renderResults(); 
  },

  renderResults: () => {
    const list = app.currentFilter === 'all' ? api.scholarships : api.scholarships.filter(s => s.type === app.currentFilter);
    document.getElementById('resultsGrid').innerHTML = list.map(s => `
      <div class="scholarship-card type-${s.type}">
        <div class="sc-header">
          <div>
            <div class="sc-title">${s.name}</div>
            <div class="sc-org">${s.org}</div>
          </div>
          <div class="sc-badge ${s.type}">${api.typeMeta[s.type].label}</div>
        </div>
        <div class="sc-meta">${s.tags.map(tag => `<span class="sc-tag">${tag}</span>`).join('')}</div>
        <div class="match-score">Match ${s.match}% <span class="match-bar"><span class="match-fill" style="width:${s.match}%"></span></span></div>
        <div class="sc-amount">${s.amount}</div>
        <div class="sc-footer">
          <div class="sc-deadline">Deadline: ${s.deadline}</div>
          <button class="btn-apply" onclick="alert('Application process will begin.')">Apply</button>
        </div>
      </div>
    `).join('');
  },

  showResults: () => {
    // Validate final step before checking
    if(!utils.checkRequiredFields(`.step-section:nth-child(${app.currentStep + 1})`)) {
      alert("Please fill all required fields before proceeding.");
      return;
    }

    app.showScreen('results-screen'); // actually here we probably want to show it within form screen or hide forms
    
    // Clean up visibility:
    document.getElementById('form-screen').classList.remove('hidden');
    document.getElementById('form-screen').classList.add('active');
    document.querySelector('.form-card').classList.add('hidden'); // Hide form
    document.getElementById('results-screen').classList.add('active'); // Show results properly
    
    app.renderFilters();
    app.renderResults();
    document.getElementById('results-screen').scrollIntoView({behavior:'smooth'});
  },

  toggleChat: () => { 
    document.getElementById('chat-window').classList.toggle('open'); 
  },

  botReplies: {
    'Which scholarships fit low income students?': 'Income-based scholarships usually check annual family income, category, institution type, and whether you have income proof ready. In this demo, the strongest low-income matches are Central Sector, OBC Post-Matric, Pragati, and NMMS.',
    'What documents should I keep ready?': 'Keep your income certificate, caste or category certificate if applicable, Aadhaar, mark sheets, bank account details, domicile proof, and institution admission documents ready.',
    'How do match scores work?': 'Match scores compare your form data with scholarship rules like stream, income range, domicile, category, marks, and institution type. A higher score means a stronger likely fit.'
  },

  appendMessage: (text, who='bot') => {
    const wrap = document.createElement('div');
    wrap.className = `msg ${who}`;
    wrap.innerHTML = `<div class="msg-avatar">${who==='bot'?'🤖':'👤'}</div><div class="msg-bubble">${text}</div>`;
    const cm = document.getElementById('chatMessages');
    cm.appendChild(wrap);
    cm.scrollTop = cm.scrollHeight;
  },

  quickAsk: (text) => { 
    app.appendMessage(text, 'user'); 
    setTimeout(() => app.appendMessage(app.botReplies[text] || 'I can help explain the form, scholarships, documents, and eligibility logic in this demo.'), 350); 
  },

  sendChat: () => {
    const input = document.getElementById('chatInput');
    const text = input.value.trim();
    if(!text) return;
    app.appendMessage(text, 'user');
    input.value = '';
    const reply = 'This is a demo assistant inside the single HTML file. You can replace it later with a real backend API call.';
    setTimeout(() => app.appendMessage(reply), 400);
  }
};

document.addEventListener('DOMContentLoaded', app.init);

// Chat input listener
document.addEventListener('DOMContentLoaded', () => {
  const chatInput = document.getElementById('chatInput');
  if(chatInput) {
    chatInput.addEventListener('keydown', e => {
      if(e.key === 'Enter' && !e.shiftKey){ e.preventDefault(); app.sendChat(); }
    });
  }
});

window.app = app;
