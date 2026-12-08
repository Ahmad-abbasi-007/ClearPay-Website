document.addEventListener('DOMContentLoaded', () => {
    // 1. THEME PERSISTENCE (localStorage)
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme');
    
    if (currentTheme === 'dark') {
        document.body.classList.add('dark-mode');
        if (themeToggle) themeToggle.textContent = '☀️ Light';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('dark-mode');
            const isDark = document.body.classList.contains('dark-mode');
            localStorage.setItem('theme', isDark ? 'dark' : 'light');
            themeToggle.textContent = isDark ? '☀️ Light' : '🌙 Dark';
        });
    }

    // 2. MOBILE MENU TOGGLE
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.getElementById('navMenu');
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', () => navMenu.classList.toggle('active'));
    }

    // 3. INTERSECTION OBSERVER SCROLL ANIMATIONS
    const revealElements = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
            }
        });
    }, { threshold: 0.1 });
    
    revealElements.forEach(el => observer.observe(el));

    // 4. PRICING CALCULATOR (Pricing Page)
    const calcInput = document.getElementById('transactions');
    const calcOutput = document.getElementById('calc-output');
    
    if (calcInput && calcOutput) {
        const calculate = () => {
            const tx = parseFloat(calcInput.value) || 0;
            const cost = tx * 0.1; // $0.10 per transaction
            calcOutput.textContent = '$' + cost.toFixed(2);
        };
        calcInput.addEventListener('input', calculate);
        calculate(); // Initial run
    }

    // 5. FILTERABLE FEATURES (Features Page)
    const featuresData = [
        { title: 'Global Payments', category: 'payments', desc: 'Accept payments from anywhere in the world.' },
        { title: 'Recurring Billing', category: 'payments', desc: 'Automate subscription billing effortlessly.' },
        { title: 'PCI Compliance', category: 'security', desc: 'We handle the security so you don\'t have to.' },
        { title: 'Fraud Detection', category: 'security', desc: 'AI-driven detection to stop fraud before it happens.' },
        { title: 'Instant Payouts', category: 'payments', desc: 'Send money instantly to your connected accounts.' },
        { title: 'Data Encryption', category: 'security', desc: 'AES-256 encryption for all data at rest.' }
    ];

    const featuresGrid = document.getElementById('features-grid');
    const filterBtns = document.querySelectorAll('.filter-btn');

    if (featuresGrid) {
        const renderFeatures = (filter = 'all') => {
            featuresGrid.innerHTML = '';
            featuresData
                .filter(f => filter === 'all' || f.category === filter)
                .forEach(f => {
                    featuresGrid.innerHTML += `
                        <div class="card reveal active">
                            <h3>${f.title}</h3>
                            <p>${f.desc}</p>
                        </div>
                    `;
                });
        };

        filterBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                filterBtns.forEach(b => b.classList.remove('active', 'btn--primary'));
                filterBtns.forEach(b => b.classList.add('btn--outline'));
                e.target.classList.remove('btn--outline');
                e.target.classList.add('btn--primary', 'active');
                renderFeatures(e.target.dataset.filter);
            });
        });

        renderFeatures('all');
    }

    // 6. CONTACT FORM VALIDATION (Contact Page)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            let isValid = true;
            
            const inputs = contactForm.querySelectorAll('input, textarea');
            inputs.forEach(input => {
                const formGroup = input.parentElement;
                if (!input.value.trim() || (input.type === 'email' && !input.value.includes('@'))) {
                    formGroup.classList.add('has-error');
                    isValid = false;
                } else {
                    formGroup.classList.remove('has-error');
                }
            });

            if (isValid) {
                alert('Message sent successfully! (Simulation)');
                contactForm.reset();
            }
        });
    }
});