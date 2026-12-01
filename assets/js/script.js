// ================= toggle icon navbar =================
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');

const contactForm = document.getElementById('contact-form');
const successModal = document.getElementById('success-modal');

if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const submitBtn = contactForm.querySelector('.btn');
        submitBtn.disabled = true;
        submitBtn.innerHTML = "<i class='bx bx-loader-alt bx-spin'></i> Sending...";

        fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        })
            .then(response => response.json())
            .then(data => {
                if (data.success) {
                    successModal.classList.add('active');
                    contactForm.reset();
                } else {
                    alert('Something went wrong. Please try again.');
                }
            })
            .catch(error => {
                console.error('Error:', error);
                alert('An error occurred. Please check your connection.');
            })
            .finally(() => {
                submitBtn.disabled = false;
                submitBtn.innerHTML = "Send Message";
            });
    });
}

function closeModal() {
    if (successModal) {
        successModal.classList.remove('active');
    }
}

// ================= Project Filtering & Case Study Modal =================
const PROJECT_DETAILS = {
    'job-board': {
        title: 'Full-Stack Job Recruitment Platform',
        image: 'assets/images/projects/job-board-platform.png',
        summary: 'An enterprise-grade recruitment platform connecting verified employers and candidates through real-time job filtering, role-based dashboards, and automated hiring workflows.',
        tags: ['Python', 'FastAPI', 'React 18', 'Vite', 'PostgreSQL', 'Docker'],
        highlights: [
            'Built RESTful FastAPI endpoints backed by PostgreSQL with clean role-based access for Candidates and Employers.',
            'Implemented real-time search and filtering by keyword, location, employment type, minimum salary, and date posted.',
            'Containerized services with Docker and verified reliability using automated test suites (run_tests.py).',
            'Deployed the decoupled React 18 + Vite frontend live on Vercel.'
        ],
        liveUrl: 'https://job-board-platform-frontend-mocha.vercel.app/',
        githubUrl: 'https://github.com/muhammad-abdullaahh/Job-Board-Platform'
    },
    'cakestudio': {
        title: 'CakeStudio — Bakery E-Commerce Platform',
        image: 'assets/images/projects/cakestudio.png',
        summary: 'A full-stack artisan bakery e-commerce platform pairing a responsive React 19 storefront with an async FastAPI + PostgreSQL backend and admin operations console.',
        tags: ['Python', 'FastAPI', 'React 19', 'Tailwind CSS', 'PostgreSQL', 'Alembic', 'Docker'],
        highlights: [
            'Architected async backend services using FastAPI, SQLAlchemy (asyncpg), Pydantic validation, and Alembic schema migrations.',
            'Implemented JWT authentication, live inventory stock tracking, category filtering, persistent cart, and custom order inquiries.',
            'Built a dedicated Admin Dashboard tracking revenue, orders, product catalog, customers, and incoming inquiries.',
            'Covered backend logic with pytest suites and deployed the 3-tier serverless stack on Vercel and Supabase.'
        ],
        liveUrl: 'https://cake-studio-53lo.vercel.app/shop',
        githubUrl: 'https://github.com/muhammad-abdullaahh/CakeStudio'
    },
    'flight-management': {
        title: 'SkyBound — Flight Booking & Fleet System',
        image: 'assets/images/projects/flight-management.png',
        summary: 'A cloud-native flight reservation and fleet management system backed by Python 3.12, Supabase PostgreSQL, Vercel Serverless, and Docker.',
        tags: ['Python 3.12', 'PostgreSQL', 'Supabase', 'REST API', 'Docker', 'Vercel Serverless'],
        highlights: [
            'Migrated and seeded 23 domestic and international flight routes in Supabase PostgreSQL with URI-safe connection handling.',
            'Built decoupled Python WSGI serverless endpoints on Vercel with custom edge rewrites and PATH_INFO normalization.',
            'Created traveler booking flows with interactive seat selection, ticket confirmation, and an Admin Operations Center.',
            'Verified reliability with 12 passing automated system, concurrency, security, and unit tests.'
        ],
        liveUrl: 'https://flight-management-system-frontend-gamma.vercel.app/',
        githubUrl: 'https://github.com/muhammad-abdullaahh/Flight-Management-System'
    },
    'food-heaven': {
        title: 'FoodHeaven — Restaurant Ordering & Booking',
        image: 'assets/images/projects/food-heaven.png',
        summary: 'A decoupled full-stack restaurant ordering and table reservation platform powered by a Python WSGI REST API, Supabase PostgreSQL, Docker, and Vercel.',
        tags: ['Python 3.12', 'PostgreSQL', 'REST API', 'Tailwind CSS', 'Docker', 'Vercel'],
        highlights: [
            'Built a decoupled Python REST API (psycopg) handling menu categories, promo codes, cart checkout, and table reservations.',
            'Designed a role-protected Executive Admin Console for managing live orders, menu items, table bookings, and staff accounts.',
            'Containerized local development via Docker Compose (Python backend + Nginx frontend) with automated backend tests.',
            'Hosted the live responsive storefront and serverless backend on Vercel.'
        ],
        liveUrl: 'https://food-heaven-frontend.vercel.app/',
        githubUrl: 'https://github.com/muhammad-abdullaahh/Food-Heaven'
    },
    'silent-snare': {
        title: 'SilentSnare — MITM & TLS Security Inspector',
        image: 'assets/images/projects/silent-snare.png',
        summary: 'An interactive Python and Streamlit network security simulation platform demonstrating ARP Cache Poisoning, Man-in-the-Middle packet interception, payload tampering, and SSL/TLS defense.',
        tags: ['Python', 'Streamlit', 'SVG Topology', 'Network Security', 'SSL / TLS'],
        highlights: [
            'Built a real-time animated SVG network topology visualizing packet transmission, ARP poison waves, and TLS shield bubbles.',
            'Implemented a 3-stage side-by-side encryption inspector comparing Sender plaintext, MITM probe tampering, and TLS integrity checks.',
            'Added a custom message composer to test live transmission behavior across HTTP/SMTP vs. HTTPS/SMTPS flows.'
        ],
        liveUrl: '',
        githubUrl: 'https://github.com/muhammad-abdullaahh/Silent-Snare'
    },
    'cipherguard': {
        title: 'CipherGuard — Public Key Encryption Simulator',
        image: 'assets/images/projects/cipherguard.png',
        summary: 'A Python cryptography and application-security simulation tool built for TechWiz 6 (Aptech Global Competition) demonstrating Public Key Encryption, VPN tunneling, and digital signatures.',
        tags: ['Python', 'Public Key Crypto', 'Digital Signatures', 'Email Security', 'AppSec'],
        highlights: [
            'Simulated end-to-end Public Key Encryption (PKE) workflows across secure email, VPN encryption, and digital signature verification.',
            'Built modular Python utilities (crypto_utils.py, digital_signature.py, attacker.py) comparing plaintext interception vs. encrypted channels.',
            'Included both GUI and CLI workflows with event logging for educational security demonstrations.'
        ],
        liveUrl: '',
        githubUrl: 'https://github.com/muhammad-abdullaahh/CipherGuard'
    }
};

const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.portfolio-box');

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const filter = btn.getAttribute('data-filter');
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        projectCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filter === 'all' || category === filter) {
                card.classList.remove('hidden');
            } else {
                card.classList.add('hidden');
            }
        });
    });
});

const projectModal = document.getElementById('project-modal');
const projectModalClose = document.getElementById('project-modal-close');
const modalImg = document.getElementById('modal-project-img');
const modalTitle = document.getElementById('modal-project-title');
const modalSummary = document.getElementById('modal-project-summary');
const modalTags = document.getElementById('modal-project-tags');
const modalHighlights = document.getElementById('modal-project-highlights');
const modalLiveLink = document.getElementById('modal-live-link');
const modalGithubLink = document.getElementById('modal-github-link');

function openProjectModal(projectKey) {
    const project = PROJECT_DETAILS[projectKey];
    if (!project || !projectModal) return;

    modalImg.src = project.image;
    modalImg.alt = project.title;
    modalTitle.textContent = project.title;
    modalSummary.textContent = project.summary;

    modalTags.replaceChildren();
    project.tags.forEach(tag => {
        const span = document.createElement('span');
        span.textContent = tag;
        modalTags.appendChild(span);
    });

    modalHighlights.replaceChildren();
    project.highlights.forEach(point => {
        const li = document.createElement('li');
        li.textContent = point;
        modalHighlights.appendChild(li);
    });

    if (project.liveUrl) {
        modalLiveLink.href = project.liveUrl;
        modalLiveLink.style.display = 'inline-flex';
    } else {
        modalLiveLink.removeAttribute('href');
        modalLiveLink.style.display = 'none';
    }
    modalGithubLink.href = project.githubUrl;

    projectModal.classList.add('active');
}

function closeProjectModal() {
    if (projectModal) {
        projectModal.classList.remove('active');
    }
}

document.querySelectorAll('.open-project-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        openProjectModal(btn.getAttribute('data-project'));
    });
});

document.querySelectorAll('.portfolio-thumb').forEach(thumb => {
    thumb.style.cursor = 'pointer';
    thumb.addEventListener('click', () => {
        const card = thumb.closest('.portfolio-box');
        if (card) {
            openProjectModal(card.getAttribute('data-project'));
        }
    });
});

if (projectModalClose) {
    projectModalClose.addEventListener('click', closeProjectModal);
}

if (projectModal) {
    projectModal.addEventListener('click', (e) => {
        if (e.target === projectModal) closeProjectModal();
    });
}

const CERTIFICATES = {
    'bytecorp': {
        title: 'ByteCorp Technologies — Internship Completion Certificate',
        subtitle: 'Software Development Engineer Intern • Jul 13, 2026 – Oct 30, 2026 (CNIC redacted for privacy)',
        image: 'assets/images/certificates/bytecorp-certificate.jpg'
    },
    'techathon-cert': {
        title: 'Techathon 2.0 — Certificate of Appreciation',
        subtitle: 'Organizing Team Member • Bahria University Developers Society (BUDS)',
        image: 'assets/images/certificates/techathon-certificate.jpg'
    },
    'techathon-shield': {
        title: 'Techathon 2.0 — Appreciation Award Shield',
        subtitle: 'Department of Software Engineering & BUDS • Bahria University',
        image: 'assets/images/certificates/techathon-shield.jpg'
    },
    'datacamp': {
        title: 'AI Engineer for Developers Associate',
        subtitle: 'DataCamp • March 18, 2026 • ID: AIEDA0019679888612',
        image: 'assets/images/certificates/datacamp-ai-engineer.jpg'
    }
};

const certModal = document.getElementById('cert-modal');
const certModalClose = document.getElementById('cert-modal-close');
const certModalImg = document.getElementById('cert-modal-img');
const certModalTitle = document.getElementById('cert-modal-title');
const certModalSubtitle = document.getElementById('cert-modal-subtitle');

function openCertModal(certKey) {
    const cert = CERTIFICATES[certKey];
    if (!cert || !certModal) return;

    certModalImg.src = cert.image;
    certModalImg.alt = cert.title;
    certModalTitle.textContent = cert.title;
    certModalSubtitle.textContent = cert.subtitle;
    certModal.classList.add('active');
}

function closeCertModal() {
    if (certModal) {
        certModal.classList.remove('active');
    }
}

document.querySelectorAll('.open-cert-modal').forEach(btn => {
    btn.addEventListener('click', () => {
        openCertModal(btn.getAttribute('data-cert'));
    });
});

if (certModalClose) {
    certModalClose.addEventListener('click', closeCertModal);
}

if (certModal) {
    certModal.addEventListener('click', (e) => {
        if (e.target === certModal) closeCertModal();
    });
}

if (successModal) {
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) closeModal();
    });
}

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeProjectModal();
        closeCertModal();
        closeModal();
    }
});

if (menuIcon && navbar) {
    menuIcon.onclick = (e) => {
        e.stopPropagation();
        menuIcon.classList.toggle('bx-x');
        menuIcon.classList.toggle('bx-menu');
        navbar.classList.toggle('active');
    };
}

// Close mobile navbar when clicking outside
document.addEventListener('click', (e) => {
    if (navbar && menuIcon && navbar.classList.contains('active')) {
        if (!navbar.contains(e.target) && !menuIcon.contains(e.target)) {
            menuIcon.classList.remove('bx-x');
            menuIcon.classList.add('bx-menu');
            navbar.classList.remove('active');
        }
    }
});

// ================= scroll section active link =================
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('header nav a');
const header = document.querySelector('header');

// Close mobile navbar when any nav link is clicked
navLinks.forEach(link => {
    link.addEventListener('click', () => {
        if (menuIcon && navbar) {
            menuIcon.classList.remove('bx-x');
            menuIcon.classList.add('bx-menu');
            navbar.classList.remove('active');
        }
    });
});

const scrollProgress = document.getElementById('scroll-progress');

window.addEventListener('scroll', () => {
    const scrollPosition = window.scrollY;

    if (scrollProgress) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? (scrollPosition / maxScroll) * 100 : 0;
        scrollProgress.style.width = `${progress}%`;
    }

    sections.forEach(sec => {
        const offset = sec.offsetTop - 150;
        const height = sec.offsetHeight;
        const id = sec.getAttribute('id');

        if (id && scrollPosition >= offset && scrollPosition < offset + height) {
            navLinks.forEach(link => link.classList.remove('active'));
            const activeLink = document.querySelector(`header nav a[href*="${id}"]`);
            if (activeLink) {
                activeLink.classList.add('active');
            }
        }
    });

    // sticky navbar
    if (header) {
        header.classList.toggle('sticky', scrollPosition > 100);
    }
});

// ================= Particle Background =================
const canvas = document.getElementById('particle-canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particlesArray;

class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }
    draw(color) {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = hexToRgba(color, 0.2);
        ctx.fill();
    }
    update(color) {
        if (this.x > canvas.width || this.x < 0) this.directionX = -this.directionX;
        if (this.y > canvas.height || this.y < 0) this.directionY = -this.directionY;
        this.x += this.directionX;
        this.y += this.directionY;
        this.draw(color);
    }
}

function hexToRgba(hex, opacity) {
    let r = 0, g = 0, b = 0;
    if (hex.startsWith('#')) {
        if (hex.length === 4) {
            r = parseInt(hex[1] + hex[1], 16);
            g = parseInt(hex[2] + hex[2], 16);
            b = parseInt(hex[3] + hex[3], 16);
        } else {
            r = parseInt(hex.slice(1, 3), 16);
            g = parseInt(hex.slice(3, 5), 16);
            b = parseInt(hex.slice(5, 7), 16);
        }
    }
    return `rgba(${r}, ${g}, ${b}, ${opacity})`;
}

function init() {
    particlesArray = [];
    let numberOfParticles = (canvas.height * canvas.width) / 12000;
    for (let i = 0; i < numberOfParticles; i++) {
        let size = (Math.random() * 1.5) + 0.5;
        let x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        let y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        let directionX = (Math.random() * 1.5) - 0.75;
        let directionY = (Math.random() * 1.5) - 0.75;
        particlesArray.push(new Particle(x, y, directionX, directionY, size));
    }
}

function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, innerWidth, innerHeight);
    const color = getComputedStyle(document.body).getPropertyValue('--main-color').trim();
    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update(color);
    }
    connect(color);
}

function connect(color) {
    let opacityValue = 1;
    for (let a = 0; a < particlesArray.length; a++) {
        for (let b = a; b < particlesArray.length; b++) {
            let distance = ((particlesArray[a].x - particlesArray[b].x) * (particlesArray[a].x - particlesArray[b].x))
                + ((particlesArray[a].y - particlesArray[b].y) * (particlesArray[a].y - particlesArray[b].y));
            if (distance < (canvas.width / 8) * (canvas.height / 8)) {
                opacityValue = 1 - (distance / 25000);
                ctx.strokeStyle = hexToRgba(color, opacityValue * 0.25); // Increased from 0.15
                ctx.lineWidth = 0.5;
                ctx.beginPath();
                ctx.moveTo(particlesArray[a].x, particlesArray[a].y);
                ctx.lineTo(particlesArray[b].x, particlesArray[b].y);
                ctx.stroke();
            }
        }
    }
}

let lastWidth = window.innerWidth;
window.addEventListener('resize', () => {
    if (window.innerWidth !== lastWidth) {
        lastWidth = window.innerWidth;
        canvas.width = innerWidth;
        canvas.height = innerHeight;
        init();
    }
});

init();
animate();

// ================= Theme Switcher =================
const themeSwitcher = document.querySelector('.theme-switcher');
const themeBtn = document.querySelector('.theme-btn');
const themeOpts = document.querySelectorAll('.theme-opt');

themeBtn.onclick = () => {
    themeSwitcher.classList.toggle('active');
};

themeOpts.forEach(opt => {
    opt.onclick = () => {
        const theme = opt.getAttribute('data-theme');
        setTheme(theme);
        themeSwitcher.classList.remove('active');
    };
});

function setTheme(theme) {
    if (theme !== 'light' && theme !== 'dark') {
        theme = 'dark';
    }

    // Remove all theme classes
    document.body.classList.remove('light-theme', 'blue-theme', 'emerald-theme', 'warm-theme');

    // Add selected theme class
    if (theme === 'light') {
        document.body.classList.add('light-theme');
    }

    // Update active state in UI
    themeOpts.forEach(opt => {
        opt.classList.remove('active');
        if (opt.getAttribute('data-theme') === theme) {
            opt.classList.add('active');
        }
    });

    // Save to localStorage
    localStorage.setItem('selected-theme', theme);
}

// Load saved theme
const savedTheme = localStorage.getItem('selected-theme');
if (savedTheme) {
    setTheme(savedTheme);
}

// Close switcher when clicking outside
document.addEventListener('click', (e) => {
    if (!themeSwitcher.contains(e.target)) {
        themeSwitcher.classList.remove('active');
    }
});

// ================= Scroll Reveal =================
if (typeof ScrollReveal !== 'undefined') {
    const isMobile = window.innerWidth <= 768;

    const sr = ScrollReveal({
        distance: isMobile ? '20px' : '35px',
        duration: 650,
        delay: 50,
        reset: false,
        viewFactor: 0.03
    });

    sr.reveal('.heading', { origin: 'top' });
    sr.reveal('.about-img', { origin: isMobile ? 'bottom' : 'left' });
    sr.reveal('.about-content', { origin: isMobile ? 'bottom' : 'right' });
    sr.reveal('.offering-card', { origin: 'bottom', interval: 80 });
    sr.reveal('.services-box', { origin: 'bottom', interval: 50 });
    sr.reveal('.experience-card', { origin: 'bottom', interval: 150 });
    sr.reveal('.credential-card', { origin: 'bottom', interval: 100 });
    sr.reveal('.portfolio-box', { origin: 'bottom', interval: 100 });
    sr.reveal('.contact form', { origin: 'bottom' });
}

