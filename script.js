/* ==========================================================================
   MUSA KHAN - PORTFOLIO JAVASCRIPT
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

    /* ================= 1. DARK / LIGHT THEME TOGGLE ================= */
    const themeToggle = document.getElementById('theme-toggle');

    // Retrieve saved theme preference (default is dark)
    const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';

    // Apply saved theme on page load
    if (savedTheme === 'light') {
        document.body.classList.add('light-theme');
        updateThemeToggleAttributes(true);
    } else {
        document.body.classList.remove('light-theme');
        updateThemeToggleAttributes(false);
    }

    // Helper to update aria-label and tooltip on theme toggle
    function updateThemeToggleAttributes(isLight) {
        if (themeToggle) {
            const label = isLight ? 'Switch to Dark mode' : 'Switch to Light mode';
            themeToggle.setAttribute('aria-label', label);
            themeToggle.setAttribute('title', label);
        }
    }

    // Toggle theme on button click
    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            document.body.classList.toggle('light-theme');
            const isLight = document.body.classList.contains('light-theme');
            localStorage.setItem('portfolio-theme', isLight ? 'light' : 'dark');
            updateThemeToggleAttributes(isLight);
        });
    }

    /* ================= 2. HEADER SCROLL SHADOW ================= */
    const header = document.getElementById('header');

    function checkHeaderScroll() {
        if (window.scrollY > 40) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }
    }

    window.addEventListener('scroll', checkHeaderScroll, { passive: true });
    checkHeaderScroll(); // Initialize on page load

    /* ================= 3. MOBILE NAVIGATION MENU ================= */
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.getElementById('nav-close');

    // Open mobile menu
    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.add('show-menu');
        });
    }

    // Close mobile menu
    if (navClose) {
        navClose.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    }

    // Close menu when clicking outside drawer
    document.addEventListener('click', (event) => {
        const isClickInsideMenu = navMenu && navMenu.contains(event.target);
        const isClickOnToggle = navToggle && navToggle.contains(event.target);

        if (navMenu && navMenu.classList.contains('show-menu') && !isClickInsideMenu && !isClickOnToggle) {
            navMenu.classList.remove('show-menu');
        }
    });

    // Close menu on Escape key
    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && navMenu && navMenu.classList.contains('show-menu')) {
            navMenu.classList.remove('show-menu');
        }
    });

    /* ================= 4. SMOOTH SCROLLING & ACTIVE LINK HIGHLIGHT ================= */
    const navLinks = document.querySelectorAll('.nav-link');
    const allScrollLinks = document.querySelectorAll('.nav-link, .footer-link, .hero-buttons a, .back-to-top');

    allScrollLinks.forEach((link) => {
        link.addEventListener('click', (event) => {
            const targetId = link.getAttribute('href');

            if (targetId && targetId.startsWith('#') && targetId.length > 1) {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    event.preventDefault();

                    // Update active nav-link state
                    navLinks.forEach((item) => item.classList.remove('active'));
                    const matchingNavLink = document.querySelector(`.nav-link[href="${targetId}"]`);
                    if (matchingNavLink) {
                        matchingNavLink.classList.add('active');
                    }

                    // Close mobile menu if open
                    if (navMenu && navMenu.classList.contains('show-menu')) {
                        navMenu.classList.remove('show-menu');
                    }

                    // Offset scroll position for sticky header
                    const headerHeight = header ? header.offsetHeight : 70;
                    const elementTop = targetElement.getBoundingClientRect().top;
                    const offsetPosition = elementTop + window.pageYOffset - headerHeight + 5;

                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });

    /* ================= 5. ACTIVE NAV LINK ON SCROLL (SCROLLSPY) ================= */
    const sections = document.querySelectorAll('section[id]');

    function updateActiveNavLinkOnScroll() {
        const scrollY = window.pageYOffset;
        const headerHeight = header ? header.offsetHeight : 75;

        sections.forEach((section) => {
            const sectionHeight = section.offsetHeight;
            const sectionTop = section.offsetTop - headerHeight - 50;
            const sectionId = section.getAttribute('id');
            const correspondingNavLink = document.querySelector(`.nav-link[href="#${sectionId}"]`);

            if (correspondingNavLink) {
                if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
                    correspondingNavLink.classList.add('active');
                } else {
                    correspondingNavLink.classList.remove('active');
                }
            }
        });
    }

    window.addEventListener('scroll', updateActiveNavLinkOnScroll, { passive: true });

    /* ================= 6. BACK TO TOP BUTTON ================= */
    const backToTopBtn = document.getElementById('back-to-top');

    function toggleBackToTop() {
        if (backToTopBtn) {
            if (window.scrollY > 350) {
                backToTopBtn.classList.add('show');
            } else {
                backToTopBtn.classList.remove('show');
            }
        }
    }

    window.addEventListener('scroll', toggleBackToTop, { passive: true });
    toggleBackToTop();

    /* ================= 7. SKILL PROGRESS BAR ANIMATION ================= */
    const skillsSection = document.getElementById('skills');
    const progressBars = document.querySelectorAll('.progress-bar-fill');
    let hasAnimatedSkills = false;

    function animateSkillBars() {
        progressBars.forEach((bar) => {
            const targetWidth = bar.getAttribute('data-progress');
            if (targetWidth) {
                bar.style.width = targetWidth;
            }
        });
    }

    if (skillsSection && 'IntersectionObserver' in window) {
        const skillsObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !hasAnimatedSkills) {
                    animateSkillBars();
                    hasAnimatedSkills = true;
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.2 });

        skillsObserver.observe(skillsSection);
    } else {
        // Fallback for older browsers
        animateSkillBars();
    }

    /* ================= 8. SCROLL ENTRANCE REVEAL ANIMATIONS ================= */
    const animatedElements = document.querySelectorAll('.section, .skill-card, .project-card, .contact-card');

    if ('IntersectionObserver' in window) {
        animatedElements.forEach((el) => {
            el.classList.add('reveal');
        });

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('revealed');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        animatedElements.forEach((el) => {
            revealObserver.observe(el);
        });
    }

    /* ================= 9. CONTACT FORM VALIDATION ================= */
    const contactForm = document.getElementById('contact-form');
    const formMessage = document.getElementById('form-message');

    if (contactForm) {
        const nameInput = document.getElementById('contact-name');
        const emailInput = document.getElementById('contact-email');
        const subjectInput = document.getElementById('contact-subject');
        const messageInput = document.getElementById('contact-project');

        const nameError = document.getElementById('name-error');
        const emailError = document.getElementById('email-error');
        const subjectError = document.getElementById('subject-error');
        const messageError = document.getElementById('message-error');

        // Clear error styling on input
        [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
            if (input) {
                input.addEventListener('input', () => {
                    input.classList.remove('invalid');
                    const errorSpan = document.getElementById(`${input.name}-error`) || input.nextElementSibling;
                    if (errorSpan && errorSpan.classList.contains('input-error')) {
                        errorSpan.textContent = '';
                    }
                });
            }
        });

        contactForm.addEventListener('submit', (event) => {
            event.preventDefault();

            let isValid = true;

            // Reset error states
            [nameInput, emailInput, subjectInput, messageInput].forEach((input) => {
                if (input) input.classList.remove('invalid');
            });
            [nameError, emailError, subjectError, messageError].forEach((err) => {
                if (err) err.textContent = '';
            });
            if (formMessage) {
                formMessage.style.display = 'none';
                formMessage.className = 'form-message';
            }

            // 1. Name Validation
            const nameVal = nameInput ? nameInput.value.trim() : '';
            if (!nameVal || nameVal.length < 2) {
                nameInput.classList.add('invalid');
                nameError.textContent = 'Please enter your name (at least 2 characters).';
                isValid = false;
            }

            // 2. Email Validation
            const emailVal = emailInput ? emailInput.value.trim() : '';
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailVal || !emailRegex.test(emailVal)) {
                emailInput.classList.add('invalid');
                emailError.textContent = 'Please enter a valid email address.';
                isValid = false;
            }

            // 3. Subject Validation
            const subjectVal = subjectInput ? subjectInput.value.trim() : '';
            if (!subjectVal || subjectVal.length < 3) {
                subjectInput.classList.add('invalid');
                subjectError.textContent = 'Please enter a subject (at least 3 characters).';
                isValid = false;
            }

            // 4. Message Validation
            const messageVal = messageInput ? messageInput.value.trim() : '';
            if (!messageVal || messageVal.length < 10) {
                messageInput.classList.add('invalid');
                messageError.textContent = 'Please write a message (at least 10 characters).';
                isValid = false;
            }

            // Success feedback
            if (isValid) {
                formMessage.textContent = '✓ Thank you! Your message has been sent successfully. I will get back to you soon.';
                formMessage.classList.add('success');
                formMessage.style.display = 'block';

                contactForm.reset();

                setTimeout(() => {
                    formMessage.style.display = 'none';
                }, 6000);
            }
        });
    }

    /* ================= 10. PROJECT PREVIEW MODAL ================= */
    const PROJECTS_DATA = {
        'school': {
            title: 'School Management System',
            image: 'images/school-management.png',
            alt: 'School Management System dashboard preview',
            description: 'A comprehensive PHP & MySQL administration system designed for schools to manage student enrollment, faculty profiles, daily student & teacher attendance, fee collection, exams & results, and class timetables.',
            features: [
                'Student Management',
                'Teacher Management',
                'Attendance Tracking',
                'Fee Management',
                'Exams and Results',
                'Timetable Scheduling'
            ],
            tags: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
            githubUrl: null,
            isPublic: false,
            note: 'This project repository and live demo are private and not publicly available yet. Feel free to reach out on WhatsApp to request a live walkthrough.'
        },
        'store-inventory': {
            title: 'Store Inventory Management System',
            image: 'images/store-inventory.png',
            alt: 'Store Inventory Management System interface preview',
            description: 'A modern retail management platform with barcode product catalogs, buying/retail margin tracking, point-of-sale billing, stock alerts, and customer and supplier records.',
            features: [
                'Product and Stock Management',
                'Sales and Billing (POS)',
                'Inventory Tracking',
                'Customer and Supplier Records'
            ],
            tags: ['PHP', 'MySQL', 'Bootstrap 5', 'JavaScript', 'CSS3'],
            githubUrl: null,
            isPublic: false,
            note: 'This project repository and live demo are private and not publicly available yet. Feel free to reach out on WhatsApp to request a live walkthrough.'
        },
        'hostel': {
            title: 'Hostel Management System',
            image: 'images/hostel-management.png',
            alt: 'Hostel Management System dashboard preview',
            description: 'A clean hostel operations dashboard for managing rooms and bed capacity, student room assignments, monthly hostel fee tracking, due lists, and rent payment records.',
            features: [
                'Student and Room Management',
                'Hostel Fee Management',
                'Payments and Records',
                'Monthly Occupancy & Due Reports'
            ],
            tags: ['PHP', 'MySQL', 'HTML5', 'CSS3'],
            githubUrl: null,
            isPublic: false,
            note: 'This project repository and live demo are private and not publicly available yet. Feel free to reach out on WhatsApp to request a live walkthrough.'
        },
        'expense-tracker': {
            title: 'Expense Tracker',
            image: 'images/expense-tracker.png',
            alt: 'Expense Tracker monthly financial report preview',
            description: 'A PHP and MySQL expense management application built to record daily expenses in PKR, organize categories, track monthly budgets, and export formatted PDF and CSV financial reports.',
            features: [
                'Income and Expense Management',
                'Daily Expense Tracking',
                'Financial Reports & Monthly Overview',
                'PDF & CSV Expense Exports'
            ],
            tags: ['PHP', 'MySQL', 'Bootstrap 5', 'JavaScript', 'Dompdf'],
            githubUrl: 'https://github.com/developer-musa/expance-tracker',
            isPublic: true,
            note: 'Source code is publicly available on GitHub. Live web hosting is not deployed publicly yet.'
        },
        'kata-book': {
            title: 'Kata Book — Mobile App',
            image: 'images/kata-book.png',
            alt: 'Kata Book mobile application screens preview',
            description: 'A Flutter mobile ledger application tailored for shopkeepers with English and Urdu language support, customer credit/due tracking, itemized purchase entry, and payment records.',
            features: [
                'Customer Credit and Due Management',
                'Customer Ledger',
                'Payment Records',
                'Mobile-Friendly Interface'
            ],
            tags: ['Flutter', 'Dart', 'Material Design'],
            githubUrl: null,
            isPublic: false,
            note: 'This mobile application repository is private and not publicly available yet. Feel free to reach out on WhatsApp to request a demo.'
        },
        'wholesale': {
            title: 'Wholesale Management System',
            image: 'images/wholesale-management.png',
            alt: 'Wholesale Management System dashboard preview',
            description: 'A complete wholesale business management solution covering bulk sales billing, customer khata ledgers, wholesale supplier management, purchase entries, returns, and payment tracking.',
            features: [
                'Wholesale Sales',
                'Customer Khata',
                'Supplier Management',
                'Purchase and Payment Records'
            ],
            tags: ['PHP', 'MySQL', 'Bootstrap 5', 'JavaScript', 'CSS3'],
            githubUrl: null,
            isPublic: false,
            note: 'This project repository and live demo are private and not publicly available yet. Feel free to reach out on WhatsApp to request a live walkthrough.'
        }
    };

    const projectModal = document.getElementById('project-modal');
    const modalCloseBtn = document.getElementById('project-modal-close');
    const modalImg = document.getElementById('modal-project-img');
    const modalTitle = document.getElementById('modal-project-title');
    const modalStatus = document.getElementById('modal-project-status');
    const modalDesc = document.getElementById('modal-project-desc');
    const modalFeatures = document.getElementById('modal-project-features');
    const modalTags = document.getElementById('modal-project-tags');
    const modalNote = document.getElementById('modal-project-note');
    const modalActions = document.getElementById('modal-project-actions');
    let lastFocusedTrigger = null;

    function createModalListItem(text) {
        const li = document.createElement('li');
        li.textContent = text;
        return li;
    }

    function createActionLink(label, href, className, external) {
        const link = document.createElement('a');
        link.href = href;
        link.className = className;
        link.textContent = label;
        if (external) {
            link.target = '_blank';
            link.rel = 'noopener noreferrer';
        }
        return link;
    }

    function openProjectModal(projectKey, triggerEl) {
        const project = PROJECTS_DATA[projectKey];
        if (!project || !projectModal) return;

        lastFocusedTrigger = triggerEl || document.activeElement;
        if (modalImg) {
            modalImg.style.display = 'block';
            modalImg.onerror = () => {
                modalImg.style.display = 'none';
            };
            modalImg.src = project.image;
            modalImg.alt = project.alt;
        }
        modalTitle.textContent = project.title;
        modalDesc.textContent = project.description;
        modalNote.textContent = project.note;

        modalStatus.textContent = project.isPublic ? 'Public on GitHub' : 'Not Publicly Available Yet';
        modalStatus.className = `project-modal-status ${project.isPublic ? 'status-public' : 'status-private'}`;

        modalFeatures.replaceChildren(...project.features.map(createModalListItem));
        modalTags.replaceChildren(...project.tags.map((tagName) => {
            const span = document.createElement('span');
            span.className = 'tag';
            span.textContent = tagName;
            return span;
        }));

        const actionButtons = [];
        if (project.githubUrl) {
            actionButtons.push(createActionLink('View Repository on GitHub', project.githubUrl, 'btn btn-sm btn-primary', true));
        } else {
            actionButtons.push(createActionLink('Request Demo on WhatsApp', 'https://wa.me/923465340082', 'btn btn-sm btn-whatsapp', true));
            actionButtons.push(createActionLink('GitHub Profile', 'https://github.com/developer-musa', 'btn btn-sm btn-secondary', true));
        }
        const closeBtn = document.createElement('button');
        closeBtn.type = 'button';
        closeBtn.className = 'btn btn-sm btn-secondary';
        closeBtn.textContent = 'Close Preview';
        closeBtn.addEventListener('click', closeProjectModal);
        actionButtons.push(closeBtn);
        modalActions.replaceChildren(...actionButtons);

        projectModal.hidden = false;
        document.body.style.overflow = 'hidden';
        if (modalCloseBtn) modalCloseBtn.focus();
    }

    function closeProjectModal() {
        if (!projectModal || projectModal.hidden) return;
        projectModal.hidden = true;
        document.body.style.overflow = '';
        if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === 'function') {
            lastFocusedTrigger.focus();
        }
    }

    document.querySelectorAll('.project-view-btn, .project-private-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            openProjectModal(btn.getAttribute('data-project'), btn);
        });
    });

    if (modalCloseBtn) {
        modalCloseBtn.addEventListener('click', closeProjectModal);
    }

    if (projectModal) {
        projectModal.addEventListener('click', (event) => {
            if (event.target === projectModal) {
                closeProjectModal();
            }
        });
    }

    document.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && projectModal && !projectModal.hidden) {
            closeProjectModal();
        }
    });

    /* ================= 11. DYNAMIC FOOTER YEAR ================= */
    const currentYearSpan = document.getElementById('year');
    if (currentYearSpan) {
        currentYearSpan.textContent = new Date().getFullYear();
    }

});
