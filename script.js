/* ==========================================================================
   ANUSHKA - SEO EXECUTIVE PORTFOLIO INTERACTIVE LOGIC
   Dual Theme, Dynamic Typing, SERP Tool, SEO Calculator, Schema Generator,
   Project Filters, Testimonial Slider, Modals & Toast System
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* --------------------------------------------------------------------------
     * 1. Theme Toggler (Dark / Light Mode)
     * -------------------------------------------------------------------------- */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const htmlElement = document.documentElement;

    // Check localStorage preference or default to dark
    const savedTheme = localStorage.getItem('anushka_portfolio_theme') || 'dark';
    htmlElement.setAttribute('data-theme', savedTheme);

    themeToggleBtn.addEventListener('click', () => {
        const currentTheme = htmlElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        htmlElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('anushka_portfolio_theme', newTheme);
        showToast(`Switched to ${newTheme.toUpperCase()} mode!`, 'info');
    });

    /* --------------------------------------------------------------------------
     * 2. Mobile Hamburger Menu Toggle
     * -------------------------------------------------------------------------- */
    const hamburgerBtn = document.getElementById('hamburger-menu');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    hamburgerBtn.addEventListener('click', () => {
        navMenu.classList.toggle('active');
        hamburgerBtn.classList.toggle('open');
    });

    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            hamburgerBtn.classList.remove('open');
        });
    });

    /* --------------------------------------------------------------------------
     * 3. Scroll Progress Bar & Navbar Scroll Effects
     * -------------------------------------------------------------------------- */
    const progressBar = document.getElementById('progress-bar');
    const navbar = document.getElementById('navbar');
    const sections = document.querySelectorAll('section');

    window.addEventListener('scroll', () => {
        // Progress Bar Width
        const winScroll = document.body.scrollTop || document.documentElement.scrollTop;
        const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const scrolled = (winScroll / height) * 100;
        progressBar.style.width = scrolled + '%';

        // Navbar Compact View on Scroll
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active Section Highlight in Nav Links
        let currentSectionId = '';
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSectionId = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSectionId}`) {
                link.classList.add('active');
            }
        });
    });

    /* --------------------------------------------------------------------------
     * 4. Dynamic Typing Animation in Hero Section
     * -------------------------------------------------------------------------- */
    const typingElement = document.getElementById('typing-text');
    const phrases = [
        "Technical SEO Specialist",
        "BCA Undergraduate",
        "Organic Growth Strategist",
        "Core Web Vitals Optimizer",
        "JSON-LD Schema Architect"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let typingSpeed = 100;

    function typeEffect() {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typingElement.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            typingSpeed = 50;
        } else {
            typingElement.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            typingSpeed = 100;
        }

        if (!isDeleting && charIndex === currentPhrase.length) {
            isDeleting = true;
            typingSpeed = 2000; // Pause at end
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            typingSpeed = 500;
        }

        setTimeout(typeEffect, typingSpeed);
    }

    if (typingElement) {
        typeEffect();
    }

    /* --------------------------------------------------------------------------
     * 5. Animated Number Counter for Stats (Intersection Observer)
     * -------------------------------------------------------------------------- */
    const statNumbers = document.querySelectorAll('.stat-number');
    let hasCounted = false;

    const statsObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !hasCounted) {
                hasCounted = true;
                statNumbers.forEach(stat => {
                    const target = parseInt(stat.getAttribute('data-target'));
                    let count = 0;
                    const duration = 2000; // 2 seconds
                    const increment = target / (duration / 20);

                    const timer = setInterval(() => {
                        count += increment;
                        if (count >= target) {
                            count = target;
                            clearInterval(timer);
                        }

                        if (stat.textContent.includes('%')) {
                            stat.textContent = `+${Math.floor(count)}%`;
                        } else if (stat.textContent.includes('/100')) {
                            stat.textContent = `${Math.floor(count)}/100`;
                        } else if (stat.textContent.includes('+0')) {
                            stat.textContent = `+${Math.floor(count)}`;
                        } else {
                            stat.textContent = Math.floor(count);
                        }
                    }, 20);
                });
            }
        });
    }, { threshold: 0.5 });

    const heroStatsSection = document.querySelector('.hero-stats');
    if (heroStatsSection) {
        statsObserver.observe(heroStatsSection);
    }

    /* --------------------------------------------------------------------------
     * 6. Interactive SEO Tool 1: Live SERP Previewer
     * -------------------------------------------------------------------------- */
    const titleInput = document.getElementById('serp-title-input');
    const urlInput = document.getElementById('serp-url-input');
    const descInput = document.getElementById('serp-desc-input');

    const previewTitle = document.getElementById('preview-title');
    const previewUrl = document.getElementById('preview-display-url');
    const previewDesc = document.getElementById('preview-desc');

    const titleCharCount = document.getElementById('title-char-count');
    const titlePixelCount = document.getElementById('title-pixel-count');
    const descCharCount = document.getElementById('desc-char-count');
    const descPixelCount = document.getElementById('desc-pixel-count');
    const serpRecommendation = document.getElementById('serp-recommendation');

    const serpBox = document.getElementById('serp-box');
    const btnDesktop = document.getElementById('btn-device-desktop');
    const btnMobile = document.getElementById('btn-device-mobile');

    function updateSerpPreview() {
        const titleVal = titleInput.value.trim() || 'Your Page Title';
        const urlVal = urlInput.value.trim() || 'https://example.com';
        const descVal = descInput.value.trim() || 'Your meta description snippet will appear here.';

        // Title update
        previewTitle.textContent = titleVal;
        const titleLength = titleVal.length;
        const titlePx = titleLength * 9.2; // Rough approx px for Google font
        titleCharCount.textContent = `${titleLength} chars`;

        if (titlePx > 580) {
            titlePixelCount.textContent = `~${Math.round(titlePx)}px (Warning: Truncated)`;
            titlePixelCount.className = 'badge-status badge-danger';
        } else if (titlePx < 280) {
            titlePixelCount.textContent = `~${Math.round(titlePx)}px (Too short)`;
            titlePixelCount.className = 'badge-status badge-warning';
        } else {
            titlePixelCount.textContent = `~${Math.round(titlePx)}px (Optimal)`;
            titlePixelCount.className = 'badge-status badge-success';
        }

        // URL update
        const formattedUrl = urlVal.replace(/^https?:\/\//, '').replace(/\/$/, '');
        const urlParts = formattedUrl.split('/');
        const domain = urlParts[0];
        const path = urlParts.slice(1).join(' › ');
        previewUrl.textContent = path ? `${urlVal.startsWith('https') ? 'https://' : ''}${domain} › ${path}` : urlVal;

        // Description update
        previewDesc.textContent = descVal;
        const descLength = descVal.length;
        const descPx = descLength * 6.1;
        descCharCount.textContent = `${descLength} chars`;

        if (descPx > 960) {
            descPixelCount.textContent = `~${Math.round(descPx)}px (Warning: Truncated)`;
            descPixelCount.className = 'badge-status badge-danger';
        } else if (descLength < 70) {
            descPixelCount.textContent = `~${Math.round(descPx)}px (Too short)`;
            descPixelCount.className = 'badge-status badge-warning';
        } else {
            descPixelCount.textContent = `~${Math.round(descPx)}px (Optimal)`;
            descPixelCount.className = 'badge-status badge-success';
        }

        // Actionable Recommendation Text
        if (titlePx > 580 || descPx > 960) {
            serpRecommendation.textContent = "Warning: Title or Meta Description exceeds max pixel length and will end with '...' on Google search result pages!";
        } else {
            serpRecommendation.textContent = "Title and Meta Description lengths are well balanced! Title contains clear target keywords and snippet provides strong call-to-action.";
        }
    }

    if (titleInput && urlInput && descInput) {
        titleInput.addEventListener('input', updateSerpPreview);
        urlInput.addEventListener('input', updateSerpPreview);
        descInput.addEventListener('input', updateSerpPreview);
        updateSerpPreview();
    }

    if (btnDesktop && btnMobile) {
        btnDesktop.addEventListener('click', () => {
            btnDesktop.classList.add('active');
            btnMobile.classList.remove('active');
            serpBox.classList.remove('mobile-mode');
            serpBox.classList.add('desktop-mode');
        });

        btnMobile.addEventListener('click', () => {
            btnMobile.classList.add('active');
            btnDesktop.classList.remove('active');
            serpBox.classList.remove('desktop-mode');
            serpBox.classList.add('mobile-mode');
        });
    }

    /* --------------------------------------------------------------------------
     * 7. Interactive SEO Tool 2: Technical SEO Health Calculator
     * -------------------------------------------------------------------------- */
    const auditChecks = document.querySelectorAll('.audit-check');
    const scoreNum = document.getElementById('audit-score');
    const scoreCircle = document.getElementById('score-circle');
    const scoreGrade = document.getElementById('score-grade');
    const recommendationsList = document.getElementById('audit-recommendations-list');

    function calculateSEOAuditScore() {
        let totalScore = 0;
        const missingItems = [];

        auditChecks.forEach(check => {
            const weight = parseInt(check.getAttribute('data-weight'));
            const labelText = check.closest('.checkbox-card').querySelector('.check-label').textContent;

            if (check.checked) {
                totalScore += weight;
            } else {
                missingItems.push(labelText.split(' (+')[0]);
            }
        });

        scoreNum.textContent = totalScore;

        // Dial border & status update
        if (totalScore >= 85) {
            scoreCircle.style.borderColor = '#10b981';
            scoreCircle.style.boxShadow = '0 0 25px rgba(16, 185, 129, 0.4)';
            scoreGrade.textContent = 'Status: Excellent Technical SEO Health';
            scoreGrade.className = 'text-success';
        } else if (totalScore >= 60) {
            scoreCircle.style.borderColor = '#f59e0b';
            scoreCircle.style.boxShadow = '0 0 25px rgba(245, 158, 11, 0.4)';
            scoreGrade.textContent = 'Status: Moderate SEO Health (Needs Action)';
            scoreGrade.className = 'text-warning';
        } else {
            scoreCircle.style.borderColor = '#ef4444';
            scoreCircle.style.boxShadow = '0 0 25px rgba(239, 68, 68, 0.4)';
            scoreGrade.textContent = 'Status: Critical Technical SEO Risk';
            scoreGrade.className = 'text-danger';
        }

        // Recommendations List Update
        recommendationsList.innerHTML = '';
        if (missingItems.length === 0) {
            recommendationsList.innerHTML = `<li><i class="fa-solid fa-circle-check text-success"></i> Perfect score! Website has complete technical compliance.</li>`;
        } else {
            missingItems.forEach(item => {
                const li = document.createElement('li');
                li.innerHTML = `<i class="fa-solid fa-triangle-exclamation text-warning"></i> Priority: Implement ${item} for indexing optimization.`;
                recommendationsList.appendChild(li);
            });
        }
    }

    if (auditChecks.length > 0) {
        auditChecks.forEach(chk => chk.addEventListener('change', calculateSEOAuditScore));
        calculateSEOAuditScore();
    }

    /* --------------------------------------------------------------------------
     * 8. Interactive SEO Tool 3: JSON-LD Schema Builder
     * -------------------------------------------------------------------------- */
    const schemaTypeSelect = document.getElementById('schema-type-select');
    const schemaNameInput = document.getElementById('schema-name-input');
    const schemaJobInput = document.getElementById('schema-job-input');
    const schemaUrlInput = document.getElementById('schema-url-input');
    const schemaCodeOutput = document.getElementById('schema-code-output');
    const copySchemaBtn = document.getElementById('copy-schema-btn');

    function generateJsonLd() {
        const type = schemaTypeSelect.value;
        const name = schemaNameInput.value.trim() || 'Anushka';
        const job = schemaJobInput.value.trim() || 'SEO Executive';
        const url = schemaUrlInput.value.trim() || 'https://anushka-seo.com';

        let schemaObject = {};

        if (type === 'person') {
            schemaObject = {
                "@context": "https://schema.org",
                "@type": "Person",
                "name": name,
                "jobTitle": job,
                "url": url,
                "alumniOf": "Bachelor of Computer Applications (BCA)",
                "knowsAbout": ["Technical SEO", "JSON-LD Schema", "Core Web Vitals", "GA4"]
            };
        } else if (type === 'article') {
            schemaObject = {
                "@context": "https://schema.org",
                "@type": "Article",
                "headline": name,
                "author": {
                    "@type": "Person",
                    "name": "Anushka"
                },
                "publisher": {
                    "@type": "Organization",
                    "name": "Anushka SEO Insights"
                },
                "mainEntityOfPage": url
            };
        } else if (type === 'local') {
            schemaObject = {
                "@context": "https://schema.org",
                "@type": "LocalBusiness",
                "name": name,
                "description": job,
                "url": url,
                "telephone": "+91-0000000000",
                "priceRange": "$$"
            };
        }

        schemaCodeOutput.textContent = JSON.stringify(schemaObject, null, 2);
    }

    if (schemaTypeSelect && schemaNameInput && schemaJobInput && schemaUrlInput) {
        schemaTypeSelect.addEventListener('change', generateJsonLd);
        schemaNameInput.addEventListener('input', generateJsonLd);
        schemaJobInput.addEventListener('input', generateJsonLd);
        schemaUrlInput.addEventListener('input', generateJsonLd);
        generateJsonLd();
    }

    if (copySchemaBtn) {
        copySchemaBtn.addEventListener('click', () => {
            const codeText = schemaCodeOutput.textContent;
            navigator.clipboard.writeText(codeText).then(() => {
                showToast('JSON-LD Schema copied to clipboard!', 'success');
            });
        });
    }

    /* --------------------------------------------------------------------------
     * 9. SEO Tools Tabs Navigation Switcher
     * -------------------------------------------------------------------------- */
    const toolTabBtns = document.querySelectorAll('.tool-tab-btn');
    const toolTabContents = document.querySelectorAll('.tool-tab-content');

    toolTabBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetTab = btn.getAttribute('data-tab');

            toolTabBtns.forEach(b => b.classList.remove('active'));
            toolTabContents.forEach(c => c.classList.remove('active'));

            btn.classList.add('active');
            document.getElementById(targetTab).classList.add('active');
        });
    });

    /* --------------------------------------------------------------------------
     * 10. Case Studies / Projects Gallery Filter
     * -------------------------------------------------------------------------- */
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');

            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            projectCards.forEach(card => {
                const categories = card.getAttribute('data-category').split(' ');
                if (filter === 'all' || categories.includes(filter)) {
                    card.style.display = 'flex';
                    card.style.animation = 'fadeIn 0.4s ease';
                } else {
                    card.style.display = 'none';
                }
            });
        });
    });

    /* --------------------------------------------------------------------------
     * 11. Testimonials Carousel Slider
     * -------------------------------------------------------------------------- */
    const slides = document.querySelectorAll('.testimonial-slide');
    const prevBtn = document.getElementById('prev-slide-btn');
    const nextBtn = document.getElementById('next-slide-btn');
    const dots = document.querySelectorAll('.slider-dots .dot');
    let currentSlide = 0;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        dots.forEach(dot => dot.classList.remove('active'));

        currentSlide = (index + slides.length) % slides.length;
        slides[currentSlide].classList.add('active');
        dots[currentSlide].classList.add('active');
    }

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => showSlide(currentSlide - 1));
        nextBtn.addEventListener('click', () => showSlide(currentSlide + 1));
        dots.forEach((dot, idx) => dot.addEventListener('click', () => showSlide(idx)));

        // Auto slide every 6 seconds
        setInterval(() => showSlide(currentSlide + 1), 6000);
    }

    /* --------------------------------------------------------------------------
     * 12. Interactive Resume Modal Viewer
     * -------------------------------------------------------------------------- */
    const openResumeBtn = document.getElementById('open-resume-btn');
    const closeResumeBtn = document.getElementById('close-resume-btn');
    const resumeModal = document.getElementById('resume-modal');

    if (openResumeBtn && resumeModal && closeResumeBtn) {
        openResumeBtn.addEventListener('click', () => {
            resumeModal.classList.add('active');
        });

        closeResumeBtn.addEventListener('click', () => {
            resumeModal.classList.remove('active');
        });

        resumeModal.addEventListener('click', (e) => {
            if (e.target === resumeModal) {
                resumeModal.classList.remove('active');
            }
        });
    }

    /* --------------------------------------------------------------------------
     * 13. Contact Form Submission & Toast Alert System
     * -------------------------------------------------------------------------- */
    const contactForm = document.getElementById('contact-form');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = document.getElementById('contact-name').value;
            const subject = document.getElementById('contact-subject').value;

            showToast(`Thank you, ${name}! Your request for "${subject}" has been received. Anushka will get back to you shortly.`, 'success');
            contactForm.reset();
        });
    }

    function showToast(message, type = 'info') {
        const container = document.getElementById('toast-container');
        if (!container) return;

        const toast = document.createElement('div');
        toast.className = `toast toast-${type}`;
        
        let icon = '<i class="fa-solid fa-info-circle"></i>';
        if (type === 'success') icon = '<i class="fa-solid fa-circle-check text-success"></i>';

        toast.innerHTML = `${icon} <span>${message}</span>`;
        container.appendChild(toast);

        setTimeout(() => {
            toast.style.opacity = '0';
            toast.style.transform = 'translateX(100%)';
            setTimeout(() => toast.remove(), 300);
        }, 4000);
    }

});
