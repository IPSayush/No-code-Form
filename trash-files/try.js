(function () {
    const form = document.getElementById('userForm');
    const themeBtn = document.getElementById('themeBtn');
    const toast = document.getElementById('toast');
    const clearBtn = document.getElementById('clearBtn');

    const STORAGE_KEY = 'responsiveForm:v1';
    // Init theme from session
    (function initTheme() {
        const saved = sessionStorage.getItem('theme');
        if (saved) { document.body.setAttribute('data-theme', saved); }
        applyThemeLabel();
    })();

    // --- Helpers ---
    const showToast = (msg) => {
        toast.textContent = msg;
        toast.classList.add('show');
        setTimeout(() => toast.classList.remove('show'), 2000);
    };

    const readFormData = () => {
        const data = Object.fromEntries(new FormData(form).entries());

        // Checkboxes & radios: ensure booleans/values captured
        data.agree = form.agree.checked;
        // Radios already included by FormData if checked

        return data;
    };

    const writeFormData = (data = {}) => {
        if (!data || typeof data !== 'object') return;
        if ('fullName' in data) form.fullName.value = data.fullName || '';
        if ('email' in data) form.email.value = data.email || '';
        if ('contact' in data) form.contact.value = data.contact || '';
        if ('topic' in data) form.topic.value = data.topic || '';

        if ('contactMethod' in data) {
            const target = form.querySelector(`input[name="contactMethod"][value="${data.contactMethod}"]`);
            if (target) target.checked = true;
        }
        if ('message' in data) form.message.value = data.message || '';
        if ('agree' in data) form.agree.checked = !!data.agree;
    };

    const save = () => {
        const data = readFormData();
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    };

    const load = () => {
        try {
            const raw = sessionStorage.getItem(STORAGE_KEY);
            if (!raw) return;
            const data = JSON.parse(raw);
            writeFormData(data);
        } catch (e) {
            console.warn('Failed to load data:', e);
        }
    };

    // Load existing session data on start
    load();

    // --- Autosave on input/change ---
    form.addEventListener('input', save);
    form.addEventListener('change', save);

    // --- Submit handling ---
    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Basic HTML validation first
        if (!form.checkValidity()) {
            showToast('Please complete required fields.');
            form.reportValidity();
            return;
        }

        save(); // ensure latest state saved
        showToast('Form saved to this session.');
    });

    // --- Clear session + form ---
    clearBtn.addEventListener('click', () => {
        sessionStorage.removeItem(STORAGE_KEY);
        form.reset();
        showToast('Cleared form & session data.');
    });
})();
