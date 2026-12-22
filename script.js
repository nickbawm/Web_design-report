document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.getElementById('navbar');
  const navLinks = document.querySelectorAll('.nav-link[data-section]');
  const sections = document.querySelectorAll('section[id]');
  const mobileToggle = document.getElementById('mobileToggle');
  const navMenu = document.getElementById('navLinks');
  const copyEmailBtn = document.getElementById('copyEmailBtn');
  const contactForm = document.getElementById('contactForm');
  const formFeedback = document.getElementById('formFeedback');

  // 1. Scroll-Morphing Floating Pill Navbar
  function handleScroll() {
    if (window.scrollY > 50) {
      navbar.classList.remove('navbar-top');
      navbar.classList.add('navbar-scrolled');
    } else {
      navbar.classList.remove('navbar-scrolled');
      navbar.classList.add('navbar-top');
    }

    // Active Section Tracking
    let currentSection = 'home';
    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 160;
      if (window.scrollY >= sectionTop) {
        currentSection = section.getAttribute('id');
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove('active');
      if (link.dataset.section === currentSection) {
        link.classList.add('active');
      }
    });
  }

  window.addEventListener('scroll', handleScroll);
  handleScroll();

  // 2. Mobile Menu Toggle
  // Keep the mobile menu state accessible to keyboard and screen-reader users.
  function closeMobileMenu() {
    navMenu?.classList.remove('open');
    mobileToggle?.setAttribute('aria-expanded', 'false');
  }

  mobileToggle?.addEventListener('click', () => {
    const isOpen = navMenu?.classList.toggle('open') ?? false;
    mobileToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navMenu?.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', closeMobileMenu);
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') closeMobileMenu();
  });

  // 3. One-Click Email Copy
  copyEmailBtn?.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('jessinick006@gmail.com');
      copyEmailBtn.textContent = 'Copied!';
    } catch {
      copyEmailBtn.textContent = 'Copy unavailable';
    }
    window.setTimeout(() => {
      copyEmailBtn.textContent = 'Copy';
    }, 2000);
  });

  // 4. Contact Form Mailto Trigger
  contactForm?.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('senderName').value.trim();
    const email = document.getElementById('senderEmail').value.trim();
    const message = document.getElementById('senderMessage').value.trim();

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`);

    if (formFeedback) formFeedback.textContent = 'Opening your email app. Please send the pre-filled message there.';
    window.location.href = `mailto:jessinick006@gmail.com?subject=${subject}&body=${body}`;
    contactForm.reset();
  });


  // Keep the footer year current.
  const currentYear = document.getElementById('currentYear');
  if (currentYear) currentYear.textContent = String(new Date().getFullYear());

  // Remember the selected theme on this device.
  const themeToggle = document.getElementById('themeToggle');
  const themeIcon = themeToggle?.querySelector('.theme-icon');
  function applyTheme(theme) {
    document.documentElement.dataset.theme = theme;
    if (themeIcon) themeIcon.textContent = theme === 'dark' ? '☀️' : '🌙';
    if (themeToggle) themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  }
  applyTheme(localStorage.getItem('portfolio-theme') === 'dark' ? 'dark' : 'light');
  themeToggle?.addEventListener('click', () => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('portfolio-theme', next);
    applyTheme(next);
  });

  // Gradient cursor appears only on mouse/trackpad devices.
  const customCursor = document.getElementById('customCursor');
  if (customCursor && window.matchMedia('(pointer: fine) and (hover: hover)').matches) {
    document.addEventListener('mousemove', (event) => {
      customCursor.style.left = event.clientX + 'px';
      customCursor.style.top = event.clientY + 'px';
      customCursor.classList.add('is-visible');
    });
    document.addEventListener('mouseleave', () => customCursor.classList.remove('is-visible'));
    document.querySelectorAll('a, button, input, textarea, select').forEach((item) => {
      item.addEventListener('mouseenter', () => customCursor.classList.add('is-hover'));
      item.addEventListener('mouseleave', () => customCursor.classList.remove('is-hover'));
    });
  }


  // Skills, learning paths, project showcase, filters, details modal and printable CV.
  const marqueeTrack = document.querySelector('.marquee-track');
  if (marqueeTrack) marqueeTrack.innerHTML += marqueeTrack.innerHTML;
  const learningPaths = [
    ["Responsive Web Design","freeCodeCamp","HTML, CSS, accessibility, Flexbox and Grid.","https://www.freecodecamp.org/learn/responsive-web-design-v9/"],
    ["JavaScript Algorithms & Data Structures","freeCodeCamp","JavaScript fundamentals, algorithms and data structures.","https://www.freecodecamp.org/learn/"],
    ["Front End Development Libraries","freeCodeCamp","React, Redux, Bootstrap and frontend libraries.","https://www.freecodecamp.org/learn/"],
    ["Back End Development & APIs","freeCodeCamp","Server-side JavaScript, APIs and databases.","https://www.freecodecamp.org/learn/"],
    ["Python","freeCodeCamp","Python programming fundamentals and practical exercises.","https://www.freecodecamp.org/learn/"],
    ["Relational Database","freeCodeCamp","SQL, PostgreSQL and relational database concepts.","https://www.freecodecamp.org/learn/"],
    ["Web Development Fundamentals","IBM SkillsBuild","Web foundations and introductory development skills.","https://skillsbuild.org/"],
    ["HTML Essentials","Cisco Networking Academy","HTML structure and semantic web fundamentals.","https://www.netacad.com/"],
    ["CSS Essentials","Cisco Networking Academy","CSS styling, layout and responsive design.","https://www.netacad.com/"],
    ["JavaScript Essentials 1","Cisco Networking Academy","Core JavaScript programming concepts.","https://www.netacad.com/"],
    ["Git & GitHub Learning","GitHub Skills","Repositories, commits, branches and collaboration.","https://skills.github.com/"],
    ["CS50’s Web Programming","Harvard CS50","Web applications with Python, JavaScript and SQL.","https://cs50.harvard.edu/web/"]
  ];
  const learningGrid = document.getElementById('learningGrid');
  function makeRightToLeftMarquee(viewport, cardSelector, trackClass) {
    if (!viewport) return;
    const cards = Array.from(viewport.querySelectorAll(':scope > article'));
    if (!cards.length) return;
    const track = document.createElement('div');
    track.className = trackClass;
    const firstSet = document.createElement('div');
    firstSet.className = trackClass + '-set';
    cards.forEach(card => firstSet.appendChild(card));
    const secondSet = firstSet.cloneNode(true);
    secondSet.setAttribute('aria-hidden', 'true');
    secondSet.querySelectorAll('a,button').forEach(control => control.setAttribute('tabindex', '-1'));
    track.append(firstSet, secondSet);
    viewport.replaceChildren(track);
  }

  if (learningGrid) {
    learningGrid.innerHTML = learningPaths.map(([title, provider, desc, url]) =>
      '<article class="learning-card"><span class="learning-status">Suggested learning path</span><h3>' + title + '</h3><strong>' + provider + '</strong><p>' + desc + '</p><a href="' + url + '" target="_blank" rel="noopener noreferrer">Explore course ↗</a></article>'
    ).join('');
    makeRightToLeftMarquee(learningGrid, '.learning-card', 'learning-marquee');
  }

  const projectData = [
    {title:"Personal Portfolio Website",level:"beginner",icon:"✦",category:"Frontend",summary:"A responsive personal website that introduces the developer, highlights skills and presents selected work.",description:"Build a polished portfolio with accessible navigation, responsive layouts and a clear contact section.",features:["Hero and about sections","Responsive navigation","Project cards and contact links"],tech:["HTML","CSS","JavaScript"]},
    {title:"Student Management System",level:"intermediate",icon:"🎓",category:"Full Stack",summary:"A simple system to organise student profiles, courses and academic records.",description:"Create a CRUD-based student management application with validation and a structured database.",features:["Add, edit and remove records","Search students","Database-backed data"],tech:["PHP","MySQL","HTML","CSS"]},
    {title:"Weather Dashboard",level:"intermediate",icon:"☁️",category:"API",summary:"A weather interface that displays current conditions and forecast data from a public API.",description:"Practice asynchronous JavaScript, API requests, loading states and error handling.",features:["City search","Current weather display","Loading and error states"],tech:["JavaScript","API","CSS"]},
    {title:"DSA Visualizer",level:"advanced",icon:"⌘",category:"Education",summary:"An interactive learning tool that visualises sorting and searching concepts.",description:"Represent algorithm steps visually so learners can understand how data changes during execution.",features:["Bubble sort animation","Linear and binary search","Step controls"],tech:["JavaScript","HTML","CSS"]},
    {title:"E-commerce Frontend",level:"intermediate",icon:"🛍️",category:"Frontend",summary:"A shopping interface with product cards, categories and a cart experience.",description:"Build a responsive storefront prototype with reusable product components and cart state.",features:["Product grid","Category filters","Cart quantity and total"],tech:["React","CSS","JavaScript"]},
    {title:"Blog Platform",level:"advanced",icon:"✎",category:"Full Stack",summary:"A content platform for creating, editing and reading blog posts.",description:"Create a full-stack blog with authentication concepts, post management and a database.",features:["Post editor","Topic categories","Comment interface"],tech:["PHP","MySQL","JavaScript"]},
    {title:"Expense Tracker",level:"beginner",icon:"৳",category:"Utility",summary:"A simple dashboard to record expenses and understand spending categories.",description:"Practise forms, calculations, filtering and browser storage in a practical app.",features:["Add income and expenses","Category summaries","Monthly totals"],tech:["HTML","CSS","JavaScript"]},
    {title:"Quiz Application",level:"beginner",icon:"❔",category:"Education",summary:"A quiz app with multiple-choice questions, score tracking and feedback.",description:"Build a reusable question flow and calculate the final score from user answers.",features:["Question navigation","Score summary","Restart quiz"],tech:["JavaScript","HTML","CSS"]},
    {title:"Task Manager",level:"beginner",icon:"✓",category:"Utility",summary:"A task list for adding, completing and organising everyday tasks.",description:"Practise DOM manipulation and persistent state with a clean task management interface.",features:["Create and complete tasks","Priority labels","Save tasks locally"],tech:["JavaScript","CSS"]},
    {title:"Library Management System",level:"intermediate",icon:"📚",category:"Database",summary:"A database-backed tool for tracking books, members and borrowing activity.",description:"Model relational data and create workflows for managing a small library.",features:["Book catalogue","Borrow and return records","Member management"],tech:["PHP","MySQL"]},
    {title:"Restaurant Landing Page",level:"beginner",icon:"🍽️",category:"Frontend",summary:"A modern restaurant website with menu highlights and contact details.",description:"Practise responsive sections, image presentation and clear calls to action.",features:["Menu cards","Opening information","Contact section"],tech:["HTML","CSS","JavaScript"]},
    {title:"Online Registration Form",level:"beginner",icon:"📝",category:"Frontend",summary:"An accessible form for collecting and validating user information.",description:"Use semantic form controls and client-side validation to improve usability.",features:["Input validation","Helpful error messages","Responsive form layout"],tech:["HTML","CSS","JavaScript"]},
    {title:"Login & Signup UI",level:"beginner",icon:"🔐",category:"Frontend",summary:"A clean authentication interface with form states and validation.",description:"Design login and registration screens; connect to a secure backend only when ready.",features:["Login and signup tabs","Password visibility toggle","Validation states"],tech:["HTML","CSS","JavaScript"]},
    {title:"Currency Converter",level:"intermediate",icon:"⇄",category:"API",summary:"A conversion tool that uses exchange-rate data to calculate values.",description:"Practise API integration and numerical formatting in a small utility.",features:["Currency selection","Conversion result","Input validation"],tech:["JavaScript","API"]},
    {title:"Movie Discovery UI",level:"intermediate",icon:"🎬",category:"API",summary:"A searchable catalogue interface for discovering films using public metadata.",description:"Build search, detail views and responsive cards using an external data API.",features:["Search interface","Genre filters","Movie detail modal"],tech:["React","API","CSS"]},
    {title:"Chat Application UI",level:"advanced",icon:"💬",category:"Full Stack",summary:"A messaging interface prototype with conversations and message bubbles.",description:"Start with a frontend prototype, then explore real-time communication concepts.",features:["Conversation list","Message composer","Responsive chat layout"],tech:["React","JavaScript","CSS"]},
    {title:"Notes Application",level:"beginner",icon:"📒",category:"Utility",summary:"A note-taking app with create, edit, search and delete actions.",description:"Practise CRUD operations and persistent browser storage.",features:["Create and edit notes","Search notes","Local persistence"],tech:["JavaScript","HTML","CSS"]},
    {title:"Portfolio Admin Dashboard",level:"advanced",icon:"▦",category:"Dashboard",summary:"A dashboard concept for managing portfolio projects and profile content.",description:"Design a protected admin interface and data model for updating portfolio content.",features:["Project management UI","Dashboard statistics","Form-based editing"],tech:["React","PHP","MySQL"]},
    {title:"Online Course Platform",level:"advanced",icon:"▶",category:"Full Stack",summary:"A learning platform concept with course listings and lesson progress.",description:"Explore course catalogues, user progress and structured learning content.",features:["Course catalogue","Lesson pages","Progress indicators"],tech:["React","PHP","MySQL"]},
    {title:"Inventory Management",level:"intermediate",icon:"📦",category:"Database",summary:"A small inventory tool for products, stock levels and item records.",description:"Build a database-driven system with clear stock summaries and record management.",features:["Product records","Stock updates","Low-stock indicators"],tech:["PHP","MySQL","Bootstrap"]},
    {title:"Event Booking Interface",level:"intermediate",icon:"🎟️",category:"Frontend",summary:"A booking interface prototype for browsing events and selecting seats or tickets.",description:"Practise multi-step forms, selection states and confirmation screens.",features:["Event cards","Booking form","Confirmation view"],tech:["React","CSS","JavaScript"]},
    {title:"Recipe Finder",level:"intermediate",icon:"🥗",category:"API",summary:"A recipe search interface with ingredients and cooking instructions.",description:"Use search and API data to present recipe information in readable cards.",features:["Ingredient search","Recipe details","Saved favourites"],tech:["JavaScript","API","CSS"]},
    {title:"Chatbot Interface",level:"advanced",icon:"🤖",category:"AI UI",summary:"A chatbot frontend prototype with conversation history and message states.",description:"Create the user interface first; connect a suitable API only after reviewing privacy and usage requirements.",features:["Chat message layout","Typing indicator","Conversation reset"],tech:["JavaScript","API","CSS"]},
    {title:"Responsive Admin Dashboard",level:"advanced",icon:"📊",category:"Dashboard",summary:"A dashboard with summary cards, charts and a responsive sidebar.",description:"Practise component layout, data presentation and accessible navigation.",features:["Sidebar navigation","Metric cards","Chart area"],tech:["React","CSS","Chart library"]},
    {title:"DSA Lab Report Generator",level:"intermediate",icon:"⌘",category:"Education",summary:"A tool to organise lab report sections and format programming assignments.",description:"Create reusable report templates for objectives, algorithms, code and output.",features:["Report templates","Code formatting","Print-friendly layout"],tech:["HTML","CSS","JavaScript"]},
    {title:"Personal Finance Dashboard",level:"advanced",icon:"📈",category:"Dashboard",summary:"A personal budgeting dashboard concept with category summaries and charts.",description:"Practise data visualisation and careful handling of user-entered financial data.",features:["Budget categories","Monthly summaries","Visual charts"],tech:["React","JavaScript","Chart library"]},
    {title:"Mini URL Shortener",level:"advanced",icon:"🔗",category:"Backend",summary:"A backend project concept that maps short codes to longer URLs.",description:"Learn routing, validation and database-backed records in a small web service.",features:["Create short codes","Redirect handling","Link list management"],tech:["PHP","MySQL"]},
    {title:"Typing Speed Tester",level:"beginner",icon:"⌨️",category:"Utility",summary:"A typing practice tool that measures speed and accuracy over a short test.",description:"Use timers, text comparison and clear feedback to build an interactive utility.",features:["Typing prompt","WPM calculation","Accuracy feedback"],tech:["JavaScript","HTML","CSS"]}
  ];
  const projectsGrid = document.getElementById('projectsGrid');
  const projectFilters = document.getElementById('projectFilters');
  function renderProjects(filter='all') {
    if (!projectsGrid) return;
    const filtered = projectData.filter(p => filter === 'all' || p.level === filter);
    projectsGrid.innerHTML = filtered.map((p, index) => '<article class="project-card"><div class="project-art"><span>' + p.icon + '</span></div><div class="project-top"><span class="project-cat">' + p.category + '</span></div><h3>' + p.title + '</h3><p>' + p.summary + '</p><div class="project-tech">' + p.tech.map(t => '<span>' + t + '</span>').join('') + '</div><span class="project-status">Planned · ' + p.level + '</span><button class="details-btn" type="button" data-project="' + projectData.indexOf(p) + '">View project details →</button></article>').join('');
    makeRightToLeftMarquee(projectsGrid, '.project-card', 'projects-marquee');
  }
  renderProjects();
  // Observe cards AFTER the dynamic learning and project cards exist.
  const revealTargets = '.learning-card, .enhanced-projects .project-card, .experience-card';
  const revealObserver = 'IntersectionObserver' in window ? new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' }) : null;
  const observeRevealCards = (root=document) => {
    root.querySelectorAll(revealTargets).forEach(card => {
      if (revealObserver) revealObserver.observe(card);
      else card.classList.add('is-visible');
    });
  };
  observeRevealCards();
  if (projectsGrid && revealObserver) {
    new MutationObserver(() => observeRevealCards(projectsGrid)).observe(projectsGrid, { childList: true });
  }

  projectFilters?.addEventListener('click', event => {
    const btn = event.target.closest('[data-filter]');
    if (!btn) return;
    projectFilters.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.filter);
  });
  const projectModal = document.getElementById('projectModal');
  function closeProjectModal() {
    projectModal?.classList.remove('open');
    projectModal?.setAttribute('aria-hidden','true');
  }
  projectsGrid?.addEventListener('click', event => {
    const btn = event.target.closest('[data-project]');
    if (!btn || !projectModal) return;
    const p = projectData[Number(btn.dataset.project)];
    document.getElementById('modalProjectTitle').textContent = p.title;
    document.getElementById('modalProjectLevel').textContent = p.level + ' · ' + p.category;
    document.getElementById('modalProjectDescription').textContent = p.description;
    document.getElementById('modalProjectSummary').textContent = p.summary;
    document.getElementById('modalProjectFeatures').innerHTML = p.features.map(f => '<li>' + f + '</li>').join('');
    document.getElementById('modalProjectTech').innerHTML = p.tech.map(t => '<span>' + t + '</span>').join('');
    projectModal.classList.add('open');
    projectModal.setAttribute('aria-hidden','false');
  });
  projectModal?.querySelectorAll('[data-close-modal]').forEach(el => el.addEventListener('click', closeProjectModal));
  document.addEventListener('keydown', event => { if (event.key === 'Escape') closeProjectModal(); });

  // Generate a factual, print-ready CV from the profile information already shown on this site.
  document.getElementById('downloadCvBtn')?.addEventListener('click', () => {
    const printWindow = window.open('', '_blank');
    if (!printWindow) { alert('Please allow the new tab to open, then try again.'); return; }
    printWindow.document.write(`<!doctype html><html><head><title>Jessi Bawm - CV</title><meta name="viewport" content="width=device-width, initial-scale=1"><style>
      body{font:14px/1.55 Arial,sans-serif;color:#20202a;max-width:820px;margin:40px auto;padding:0 28px}
      h1{font-size:28px;margin:0;color:#35165e}h2{font-size:16px;color:#6d28a8;border-bottom:1px solid #ddd;padding-bottom:5px;margin-top:24px}
      p{margin:6px 0}.muted{color:#555}.chips{display:flex;flex-wrap:wrap;gap:7px}.chips span{background:#f2eafa;padding:5px 9px;border-radius:6px}
      @media print{body{margin:16mm auto;padding:0}button{display:none}}
    </style></head><body><h1>Jessi Malsawm Thuang Bawm</h1><p><strong>CSE Student | Aspiring Software Developer</strong></p>
    <p class="muted">Chattogram, Bangladesh · jessinick006@gmail.com</p>
    <h2>Profile</h2><p>Diploma in Computer Science & Engineering student interested in programming, problem solving, data structures, algorithms and web development.</p>
    <h2>Education</h2><p><strong>Diploma in Computer Science & Engineering</strong> — National Institute of Technology (NIT), Chattogram</p><p>Session: 2024–2025 · Current: 4th Semester</p><p>Semester GPA shown in portfolio: 1st 3.63 · 2nd 3.38 · 3rd 3.86 (out of 4.00)</p>
    <p><strong>SSC, Science</strong> — Seventh-Day Adventist Maranatha Seminary School · 2024 · GPA 4.22/5.00</p>
    <h2>Technical Skills</h2><div class="chips"><span>C</span><span>C++</span><span>Java</span><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>Git & GitHub</span><span>MySQL</span><span>Python (learning)</span><span>React (learning)</span><span>PHP (learning)</span></div>
    <h2>Academic & Personal Work</h2><p>DSA lab exercises including arrays, stacks, queues, linked lists, trees, searching and sorting; responsive portfolio website and frontend practice projects.</p>
    <h2>Contact</h2><p>Email: jessinick006@gmail.com</p><p class="muted">Generated from the information currently published in the portfolio. Review and update details before sharing.</p>
    <script>window.onload=()=>window.print()<\/script></body></html>`);
    printWindow.document.close();
  });

});