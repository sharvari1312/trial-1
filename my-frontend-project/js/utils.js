// utils.js

const utils = {
  loadComponent: async (id, path) => {
    try {
      const response = await fetch(path);
      const text = await response.text();
      document.getElementById(id).innerHTML = text;
    } catch (e) {
      console.error('Error loading component:', path, e);
    }
  },

  // Autosave logic
  initAutosave: () => {
    const inputs = document.querySelectorAll('input, select, textarea');
    inputs.forEach(input => {
      // Restore on load
      const savedVal = localStorage.getItem(`sp_form_${input.id || input.name}`);
      if (savedVal !== null && input.type !== 'password') {
        input.value = savedVal;
        // Also trigger change event for dynamic logic
        input.dispatchEvent(new Event('change'));
      }
      // Save on input/change
      input.addEventListener('input', (e) => {
        if(e.target.type !== 'password' && (e.target.id || e.target.name)) {
          localStorage.setItem(`sp_form_${e.target.id || e.target.name}`, e.target.value);
        }
      });
      input.addEventListener('change', (e) => {
        if(e.target.type !== 'password' && (e.target.id || e.target.name)) {
          localStorage.setItem(`sp_form_${e.target.id || e.target.name}`, e.target.value);
        }
      });
    });

    // Handle pills / cards selection saving
    const toggleables = document.querySelectorAll('.pill, .check-card, .cat-item');
    // For these to work universally, we need to assign them data-ids or save based on container
  },

  enforceNumericInput: (selector) => {
    const elements = document.querySelectorAll(selector);
    elements.forEach(el => {
      el.addEventListener('input', function() {
        this.value = this.value.replace(/[^0-9]/g, '');
      });
    });
  },

  checkRequiredFields: (containerQuery) => {
    const container = document.querySelector(containerQuery);
    if(!container) return true;
    let isValid = true;
    const requiredInputs = container.querySelectorAll('input[required]:not(:disabled), select[required]:not(:disabled)');
    requiredInputs.forEach(input => {
      if(!input.value || input.value.trim() === '' || input.value.includes('Select')) {
        isValid = false;
        input.style.border = '1.5px solid var(--coral-400)';
      } else {
        input.style.border = '';
      }
    });
    return isValid;
  }
};

window.utils = utils;
