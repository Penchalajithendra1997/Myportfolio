/* ═══════════════════════════════════════════════════════════
   JITHENDRA YEGNAM — Portfolio JavaScript
   Particle Canvas · GSAP Animations · Router · Chatbot
   ═══════════════════════════════════════════════════════════ */

document.addEventListener('DOMContentLoaded', () => {
    // Wait for GSAP to load
    const init = () => {
        if (typeof gsap === 'undefined' || typeof ScrollTrigger === 'undefined') {
            return setTimeout(init, 100);
        }
        gsap.registerPlugin(ScrollTrigger);
        initParticleCanvas();
        initNavigation();
        initScrollProgress();
        initTypingAnimation();
        renderSkills();
        renderTimeline();
        renderProjects();
        initScrollAnimations();
        initChatbot();
        initPipelineAnimation();
    };
    init();
});

/* ═══════════════════════════════════════════════════════════
   PARTICLE CANVAS
   ═══════════════════════════════════════════════════════════ */
function initParticleCanvas() {
    const canvas = document.getElementById('particle-canvas');
    const ctx = canvas.getContext('2d');
    let particles = [];
    let mouse = { x: null, y: null };
    let animationId;

    function resize() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    resize();
    window.addEventListener('resize', resize);

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    });

    class Particle {
        constructor() {
            this.x = Math.random() * canvas.width;
            this.y = Math.random() * canvas.height;
            this.size = Math.random() * 1.5 + 0.5;
            this.vx = (Math.random() - 0.5) * 0.4;
            this.vy = (Math.random() - 0.5) * 0.4;
            this.opacity = Math.random() * 0.5 + 0.1;
        }

        update() {
            this.x += this.vx;
            this.y += this.vy;

            if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
            if (this.y < 0 || this.y > canvas.height) this.vy *= -1;

            // Mouse repulsion
            if (mouse.x !== null) {
                const dx = this.x - mouse.x;
                const dy = this.y - mouse.y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 120) {
                    const force = (120 - dist) / 120;
                    this.vx += (dx / dist) * force * 0.3;
                    this.vy += (dy / dist) * force * 0.3;
                }
            }

            // Dampen velocity
            this.vx *= 0.99;
            this.vy *= 0.99;
        }

        draw() {
            ctx.beginPath();
            ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
            ctx.fillStyle = `rgba(59, 130, 246, ${this.opacity})`;
            ctx.fill();
        }
    }

    // Adjust particle count based on screen size
    const count = Math.min(Math.floor((canvas.width * canvas.height) / 12000), 120);
    for (let i = 0; i < count; i++) {
        particles.push(new Particle());
    }

    function drawLines() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const dx = particles[i].x - particles[j].x;
                const dy = particles[i].y - particles[j].y;
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < 140) {
                    ctx.beginPath();
                    ctx.moveTo(particles[i].x, particles[i].y);
                    ctx.lineTo(particles[j].x, particles[j].y);
                    ctx.strokeStyle = `rgba(59, 130, 246, ${0.06 * (1 - dist / 140)})`;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            }
        }
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        drawLines();
        animationId = requestAnimationFrame(animate);
    }

    animate();
}

/* ═══════════════════════════════════════════════════════════
   NAVIGATION
   ═══════════════════════════════════════════════════════════ */
function initNavigation() {
    const header = document.getElementById('main-header');
    const mobileBtn = document.getElementById('mobile-menu-btn');
    const navLinks = document.getElementById('nav-links');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    // Scroll header effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const y = window.scrollY;
        header.classList.toggle('scrolled', y > 60);
        lastScroll = y;

        // Active section detection
        let current = 'home';
        sections.forEach(s => {
            const top = s.offsetTop - 200;
            if (y >= top) current = s.id;
        });
        links.forEach(l => {
            l.classList.toggle('active', l.dataset.section === current);
        });
    }, { passive: true });

    // Mobile menu toggle
    mobileBtn.addEventListener('click', () => {
        mobileBtn.classList.toggle('active');
        navLinks.classList.toggle('open');
    });

    // Close mobile menu on link click
    links.forEach(link => {
        link.addEventListener('click', () => {
            mobileBtn.classList.remove('active');
            navLinks.classList.remove('open');
        });
    });
}

/* ═══════════════════════════════════════════════════════════
   SKILLS DATA & RENDER
   ═══════════════════════════════════════════════════════════ */
function renderSkills() {
    const skills = [
        { name: 'n8n', tag: 'Workflow Engine', icon: '⚙️' },
        { name: 'OpenAI', tag: 'AI / LLM', icon: '🧠' },
        { name: 'REST APIs', tag: 'Integration', icon: '🔌' },
        { name: 'Salesforce', tag: 'CRM', icon: '☁️' },
        { name: 'Google Sheets', tag: 'Data Layer', icon: '📊' },
        { name: 'Telegram Bots', tag: 'Messaging', icon: '🤖' },
        { name: 'Python', tag: 'Scripting', icon: '🐍' },
        { name: 'Slack', tag: 'Communication', icon: '💬' },
        { name: 'Ubuntu', tag: 'Infrastructure', icon: '🐧' },
        { name: 'Git', tag: 'Version Control', icon: '📦' },
    ];

    const grid = document.getElementById('skills-grid');
    grid.innerHTML = skills.map((s, i) => `
        <div class="skill-card glass-card reveal" style="transition-delay: ${i * 0.06}s">
            <div class="skill-icon">${s.icon}</div>
            <span class="skill-name">${s.name}</span>
            <span class="skill-tag">${s.tag}</span>
        </div>
    `).join('');
}

/* ═══════════════════════════════════════════════════════════
   EXPERIENCE TIMELINE DATA & RENDER
   ═══════════════════════════════════════════════════════════ */
function renderTimeline() {
    const experience = [
        {
            date: '2026 — Present',
            role: 'AI Automation Engineer Intern',
            company: 'Innovation Lab',
            desc: [
                'Design and deploy end-to-end automation workflows using n8n and OpenAI',
                'Build intelligent document processing pipelines that reduce manual effort by 80%',
                'Integrate AI models with business tools like Salesforce, Gmail, and Slack',
                'Develop Telegram bots for real-time notifications and conversational interfaces'
            ]
        },
        {
            date: '2023 — 2025',
            role: 'Senior Resume Marketing Consultant',
            company: 'Staffing Industry',
            desc: [
                'Managed high-volume resume marketing campaigns across 50+ vendor channels',
                'Coordinated with hiring teams to match consultants with technical requirements',
                'Streamlined CRM workflows in Salesforce, improving placement velocity by 35%',
                'Mentored junior consultants on client engagement and submission best practices'
            ]
        },
        {
            date: '2021 — 2023',
            role: 'Senior Bench Sales Recruiter',
            company: 'IT Staffing Firm',
            desc: [
                'Built and maintained a pipeline of 100+ bench consultants for contract placement',
                'Negotiated rates and terms with prime vendors and direct clients',
                'Developed tracking spreadsheets and automations for submission management',
                'Achieved consistent month-over-month placement targets'
            ]
        }
    ];

    const timeline = document.getElementById('timeline');
    timeline.innerHTML = experience.map((exp, i) => `
        <div class="timeline-item reveal" style="transition-delay: ${i * 0.15}s">
            <div class="timeline-node"></div>
            <div class="timeline-content glass-card">
                <div class="timeline-date">${exp.date}</div>
                <div class="timeline-role">${exp.role}</div>
                <div class="timeline-company">${exp.company}</div>
                <div class="timeline-desc">
                    <ul>
                        ${exp.desc.map(d => `<li>${d}</li>`).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `).join('');
}

/* ═══════════════════════════════════════════════════════════
   PROJECTS DATA & RENDER
   ═══════════════════════════════════════════════════════════ */
function renderProjects() {
    const projects = [
        {
            number: '01',
            title: 'Job Application Tracker',
            desc: 'An automated pipeline that monitors Gmail for job application confirmations, extracts key details using AI, and logs everything into a structured Google Sheet — creating a real-time job hunting dashboard with zero manual entry.',
            tags: ['n8n', 'Gmail API', 'Google Sheets', 'OpenAI', 'Webhooks'],
            workflow: ['Gmail Trigger', 'AI Parser', 'Data Filter', 'Sheets Logger', 'Slack Alert'],
            icon: '📋'
        },
        {
            number: '02',
            title: 'Telegram AI Chatbot',
            desc: 'A conversational AI assistant deployed on Telegram that answers user queries using OpenAI\'s GPT models. It handles context, maintains conversation history, and can be extended with custom knowledge bases for specific domains.',
            tags: ['Telegram API', 'OpenAI', 'n8n', 'Webhook', 'Python'],
            workflow: ['User Message', 'Webhook', 'Context Builder', 'GPT Process', 'Reply'],
            icon: '🤖'
        }
    ];

    const grid = document.getElementById('projects-grid');
    grid.innerHTML = projects.map((p, i) => `
        <div class="project-card glass-card reveal" style="transition-delay: ${i * 0.15}s">
            <div class="project-header">
                <span class="project-number">${p.number}</span>
                <div class="project-icon">${p.icon}</div>
            </div>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-desc">${p.desc}</p>
            <div class="project-tags">
                ${p.tags.map(t => `<span class="project-tag">${t}</span>`).join('')}
            </div>
            <div class="project-workflow">
                ${p.workflow.map((w, wi) => `
                    <span class="wf-node">${w}</span>
                    ${wi < p.workflow.length - 1 ? '<span class="wf-arrow">→</span>' : ''}
                `).join('')}
            </div>
        </div>
    `).join('');
}

/* ═══════════════════════════════════════════════════════════
   GSAP SCROLL ANIMATIONS
   ═══════════════════════════════════════════════════════════ */
function initScrollAnimations() {
    // Hero entrance
    const heroTl = gsap.timeline({ delay: 0.3 });
    heroTl
        .from('.hero-badge', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' })
        .from('.hero-title', { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' }, '-=0.3')
        .from('.hero-typing-line', { opacity: 0, y: 15, duration: 0.5, ease: 'power3.out' }, '-=0.2')
        .from('.hero-subtitle', { opacity: 0, y: 20, duration: 0.6, ease: 'power3.out' }, '-=0.3')
        .from('.hero-cta', { opacity: 0, y: 20, duration: 0.5, ease: 'power3.out' }, '-=0.2')
        .from('.pipeline-container', { opacity: 0, y: 30, duration: 0.7, ease: 'power3.out' }, '-=0.2');

    // Section headers
    gsap.utils.toArray('.section-header').forEach(header => {
        gsap.from(header, {
            scrollTrigger: {
                trigger: header,
                start: 'top 85%',
                toggleActions: 'play none none none'
            },
            opacity: 0,
            y: 40,
            duration: 0.8,
            ease: 'power3.out'
        });
    });

    // Reveal elements
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    // About section staggered
    gsap.from('.about-bio', {
        scrollTrigger: {
            trigger: '.about-grid',
            start: 'top 80%',
        },
        opacity: 0,
        x: -40,
        duration: 0.8,
        ease: 'power3.out'
    });

    gsap.from('.about-philosophy', {
        scrollTrigger: {
            trigger: '.about-grid',
            start: 'top 80%',
        },
        opacity: 0,
        x: 40,
        duration: 0.8,
        delay: 0.15,
        ease: 'power3.out'
    });

    // Contact
    gsap.from('.contact-content', {
        scrollTrigger: {
            trigger: '.contact-content',
            start: 'top 85%',
        },
        opacity: 0,
        y: 30,
        duration: 0.7,
        ease: 'power3.out'
    });
}

/* ═══════════════════════════════════════════════════════════
   PIPELINE ANIMATION (Hero)
   ═══════════════════════════════════════════════════════════ */
function initPipelineAnimation() {
    const steps = ['#pipe-trigger', '#pipe-ai', '#pipe-action'];
    
    // Continuous subtle pulse on pipeline icons
    gsap.to('.pipe-icon', {
        boxShadow: '0 0 20px rgba(59, 130, 246, 0.15)',
        duration: 2,
        yoyo: true,
        repeat: -1,
        ease: 'sine.inOut',
        stagger: 0.4
    });
}

/* ═══════════════════════════════════════════════════════════
   SCROLL PROGRESS
   ═══════════════════════════════════════════════════════════ */
function initScrollProgress() {
    const progressBar = document.getElementById('scroll-progress');
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        progressBar.style.width = progress + '%';
    }, { passive: true });
}

/* ═══════════════════════════════════════════════════════════
   TYPING ANIMATION
   ═══════════════════════════════════════════════════════════ */
function initTypingAnimation() {
    const phrases = [
        'workflow automation',
        'AI-powered pipelines',
        'intelligent integrations',
        'self-running systems',
        'n8n orchestration',
        'API engineering'
    ];
    const element = document.getElementById('typing-text');
    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeout;

    function type() {
        const currentPhrase = phrases[phraseIndex];

        if (!isDeleting) {
            element.textContent = currentPhrase.substring(0, charIndex + 1);
            charIndex++;
            if (charIndex === currentPhrase.length) {
                isDeleting = true;
                timeout = setTimeout(type, 2000); // Pause at end
                return;
            }
            timeout = setTimeout(type, 80);
        } else {
            element.textContent = currentPhrase.substring(0, charIndex - 1);
            charIndex--;
            if (charIndex === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                timeout = setTimeout(type, 400); // Pause before next word
                return;
            }
            timeout = setTimeout(type, 40);
        }
    }

    // Start after hero animation completes
    setTimeout(type, 1500);
}

/* ═══════════════════════════════════════════════════════════
   CHATBOT
   ═══════════════════════════════════════════════════════════ */
function initChatbot() {
    const wrapper = document.getElementById('chatbot-wrapper');
    const trigger = document.getElementById('chatbot-trigger');
    const input = document.getElementById('chatbot-input');
    const sendBtn = document.getElementById('chatbot-send');
    const messagesEl = document.getElementById('chatbot-messages');

    trigger.addEventListener('click', () => {
        wrapper.classList.toggle('open');
        if (wrapper.classList.contains('open')) {
            setTimeout(() => input.focus(), 400);
        }
    });

    function sendMessage() {
        const text = input.value.trim();
        if (!text) return;

        appendMessage(text, 'user');
        input.value = '';

        // Simulate typing
        setTimeout(() => {
            const response = getBotResponse(text);
            appendMessage(response, 'bot');
        }, 600);
    }

    sendBtn.addEventListener('click', sendMessage);
    input.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function appendMessage(text, type) {
        const msg = document.createElement('div');
        msg.className = `chat-message ${type}-message`;
        msg.innerHTML = `<p>${text}</p>`;
        messagesEl.appendChild(msg);
        messagesEl.scrollTop = messagesEl.scrollHeight;
    }

    function getBotResponse(input) {
        const q = input.toLowerCase();

        // Skills
        if (q.includes('skill') || q.includes('tech') || q.includes('tool') || q.includes('stack')) {
            return "Jithendra works with <strong>n8n, OpenAI, Python, REST APIs, Salesforce, Google Sheets API, Telegram Bots, Slack, Git,</strong> and <strong>Ubuntu</strong>. He specializes in connecting these into intelligent automation pipelines. 🛠️";
        }

        // Experience
        if (q.includes('experience') || q.includes('work') || q.includes('career') || q.includes('background') || q.includes('job')) {
            return "Jithendra has <strong>4+ years</strong> of professional experience. He started as a <strong>Senior Bench Sales Recruiter</strong> (2021-2023), became a <strong>Senior Resume Marketing Consultant</strong> (2023-2025), and is now an <strong>AI Automation Engineer Intern</strong> (2026-present). 📈";
        }

        // Projects
        if (q.includes('project') || q.includes('portfolio') || q.includes('built') || q.includes('build') || q.includes('made')) {
            return "He's built some cool projects! 🚀 <strong>1)</strong> A Job Application Tracker using n8n + Gmail + Google Sheets that auto-logs applications. <strong>2)</strong> A Telegram AI Chatbot powered by OpenAI for real-time Q&A.";
        }

        // Contact
        if (q.includes('contact') || q.includes('email') || q.includes('reach') || q.includes('hire') || q.includes('connect')) {
            return "You can reach Jithendra at <strong>jithendrayegnam@gmail.com</strong> or connect on <strong>LinkedIn</strong>. He's always open to discussing automation projects! 📬";
        }

        // n8n
        if (q.includes('n8n') || q.includes('automation') || q.includes('workflow')) {
            return "n8n is Jithendra's primary workflow automation platform. He uses it to build end-to-end pipelines connecting AI models, APIs, databases, and messaging platforms — all with visual, node-based workflows. ⚡";
        }

        // AI / OpenAI
        if (q.includes('ai') || q.includes('openai') || q.includes('gpt') || q.includes('artificial intelligence')) {
            return "Jithendra integrates <strong>OpenAI's GPT models</strong> into automation workflows for tasks like document parsing, intelligent routing, content generation, and conversational interfaces. 🧠";
        }

        // About / Who
        if (q.includes('who') || q.includes('about') || q.includes('tell me') || q.includes('yourself') || q.includes('jithendra')) {
            return "Jithendra Yegnam is an <strong>AI Automation Engineer</strong> who builds self-running systems. With a background in job marketing and CRM management, he bridges business needs with intelligent automation. 🎯";
        }

        // Greeting
        if (q.includes('hi') || q.includes('hello') || q.includes('hey') || q.includes('sup') || q.includes('yo')) {
            return "Hey there! 👋 I'm here to tell you about Jithendra's skills, projects, and experience. What would you like to know?";
        }

        // Thanks
        if (q.includes('thank') || q.includes('thanks') || q.includes('thx')) {
            return "You're welcome! 😊 Let me know if you have any other questions about Jithendra's work!";
        }

        // Default
        return "Great question! I can tell you about Jithendra's <strong>skills</strong>, <strong>experience</strong>, <strong>projects</strong>, or how to <strong>contact</strong> him. Try asking about one of those! 💡";
    }
}
