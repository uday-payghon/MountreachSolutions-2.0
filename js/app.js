/* ==========================================================================
   Mountreach Solutions — Application Data & Interactions
   ========================================================================== */

const $ = (selector) => document.querySelector(selector);

/* --------------------------------------------------------------------------
   Configuration & Content Data
   -------------------------------------------------------------------------- */
const COMPANY_EMAIL = 'mountreachsolution@gmail.com';
const COMPANY_PHONE = '+918208187488';
const COMPANY_PHONE_DISPLAY = '+91 82081 87488';
const VERIFY_URL = 'https://www.mountreachsolution.com/verify';

const services = [
  {
    title: 'Web Development',
    image: 'code',
    description: 'Bring customer orders, staff tasks and reporting into one web application. A custom portal can give customers a place to check progress while your team manages requests.',
    highlights: 'Customer portals · Business dashboards · REST APIs'
  },
  {
    title: 'Mobile Apps',
    image: 'mobile',
    description: 'Give customers or field teams a simpler way to work on the move. For example, a service app can pair appointment booking with visit reminders and status updates.',
    highlights: 'Android · Flutter · API integration'
  },
  {
    title: 'AI & Machine Learning',
    image: 'ai',
    description: 'Find a repetitive task where a prediction or classification could help. Start with sample data and a measurable goal, such as sorting support messages for review.',
    highlights: 'Text classification · Forecasting · Model evaluation'
  },
  {
    title: 'Data Analytics',
    image: 'data',
    description: 'Turn scattered reports into a dashboard that answers specific business questions, from which products sell fastest to where deliveries slow down.',
    highlights: 'Data preparation · Visualisation · Reporting'
  },
  {
    title: 'Custom Software',
    image: 'team',
    description: 'Replace spreadsheet handoffs with a shared workflow. Map the steps your team follows, decide who can approve changes and track each request from start to finish.',
    highlights: 'Workflow automation · Internal tools · Integrations'
  },
  {
    title: 'Internet of Things',
    image: 'ai',
    description: 'Connect physical equipment to a live view of sensor readings. A monitoring project might show temperature history and flag readings outside a chosen range.',
    highlights: 'Sensors · Device connectivity · Monitoring'
  }
];

const courses = [
  {
    title: 'Full Stack Java',
    summary: 'Learn Java, object-oriented programming, Spring Boot and REST APIs.',
    project: 'Build a library application that tracks available books and due dates.'
  },
  {
    title: 'MERN Stack',
    summary: 'Use MongoDB, Express, React and Node.js to connect an interactive interface to a database.',
    project: 'Create an event registration site with a searchable calendar.'
  },
  {
    title: 'Python Web Development',
    summary: 'Practise Python, web routing, form validation and database queries.',
    project: 'Build an expense tracker with monthly totals.'
  },
  {
    title: 'Internet of Things',
    summary: 'Explore sensors, connected devices and how to display readings.',
    project: 'Create a room temperature monitor with a simple dashboard.'
  },
  {
    title: 'PHP Web Development',
    summary: 'Learn PHP syntax, form processing and database operations.',
    project: 'Develop a college club directory with member profiles.'
  }
];

const products = [
  {
    badge: 'Live Cohort',
    title: 'Full Stack Java Cohort',
    image: 'student',
    description: 'Master Java, Spring Boot, REST APIs and real database workflows with guided mentor reviews.',
    tags: ['Java', 'Spring Boot', 'REST APIs'],
    actionLabel: 'Explore cohort',
    topic: 'Course · Full Stack Java'
  },
  {
    badge: 'Live Cohort',
    title: 'MERN Stack Cohort',
    image: 'code',
    description: 'Build interactive full-stack web apps with MongoDB, Express, React and Node.js from scratch.',
    tags: ['React', 'Node.js', 'MongoDB'],
    actionLabel: 'Explore cohort',
    topic: 'Course · MERN Stack'
  },
  {
    badge: 'Product',
    title: 'Custom Client Portals',
    image: 'data',
    description: 'Centralised dashboards for order tracking, reporting, approvals and everyday team automation.',
    tags: ['Dashboards', 'Analytics', 'Workflows'],
    actionLabel: 'Request demo',
    topic: 'Project · Custom Software'
  },
  {
    badge: 'Product',
    title: 'AI Support Automation',
    image: 'ai',
    description: 'Smart ticket routing, reply drafting and anomaly monitoring designed to keep people in control.',
    tags: ['Classification', 'Forecasting', 'Monitoring'],
    actionLabel: 'Discuss AI build',
    topic: 'Project · AI & Machine Learning'
  },
  {
    badge: 'Product',
    title: 'Mobile Field Apps',
    image: 'mobile',
    description: 'Android and Flutter applications connecting field teams with bookings, alerts and live sync.',
    tags: ['Android', 'Flutter', 'API Sync'],
    actionLabel: 'Request demo',
    topic: 'Project · Mobile Apps'
  },
  {
    badge: 'Training',
    title: 'Python & IoT Track',
    image: 'team',
    description: 'Hands-on sensor connectivity, live monitoring dashboards and Python web backends for students.',
    tags: ['Python', 'IoT Sensors', 'Dashboards'],
    actionLabel: 'Explore track',
    topic: 'Course · Internet of Things'
  }
];

const workshops = [
  {
    status: 'upcoming',
    topic: 'Cyber Security',
    title: 'Cyber Security Workshop',
    speaker: 'Uday Payghon',
    initials: 'UP',
    avatar: '',
    poster: 'ai',
    schedule: 'Live Hands-on · 2 Days',
    summary: 'Learn practical threat awareness, network hygiene, web vulnerability basics and secure coding habits.'
  },
  {
    status: 'upcoming',
    topic: 'Full-Stack Web',
    title: 'MERN Stack Workshop',
    speaker: 'Aniruddha Raut',
    initials: 'AR',
    avatar: 'assets/images/team/person5.webp',
    poster: 'code',
    schedule: 'Live Coding · 2 Days',
    summary: 'Build a complete MongoDB, Express, React and Node.js application with REST APIs and deployment basics.'
  },
  {
    status: 'upcoming',
    topic: 'Java Backend',
    title: 'Full Stack Java Bootcamp',
    speaker: 'Parth Dahapute',
    initials: 'PD',
    avatar: 'assets/images/team/person0.webp',
    poster: 'student',
    schedule: 'Weekend Batch · 2 Days',
    summary: 'Hands-on OOP, Spring Boot services, API design and database integration for production-ready apps.'
  },
  {
    status: 'past',
    topic: 'Mobile Development',
    title: 'Flutter & Mobile Apps Lab',
    speaker: 'Ishwari Rane',
    initials: 'IR',
    avatar: 'assets/images/team/person2.webp',
    poster: 'mobile',
    schedule: 'Campus Session · 1 Day',
    summary: 'Design responsive Android & Flutter interfaces wired cleanly to live backend endpoints.'
  },
  {
    status: 'past',
    topic: 'Data Analytics',
    title: 'Data Analytics & Dashboards',
    speaker: 'Aditya Wankhade',
    initials: 'AW',
    avatar: 'assets/images/team/person6.webp',
    poster: 'data',
    schedule: 'Live Session · 1 Day',
    summary: 'Transform raw spreadsheet data into decision-ready visual dashboards and business reports.'
  },
  {
    status: 'past',
    topic: 'Engineering Culture',
    title: 'Software Engineering Workflows',
    speaker: 'Chetan Agrawal',
    initials: 'CA',
    avatar: 'assets/images/team/person19.webp',
    poster: 'team',
    schedule: 'Team Session · 1 Day',
    summary: 'How modern software teams plan sprints, review code, test releases and deliver client projects.'
  }
];

const clientReviews = [
  { id: '01', rating: 5.0, name: 'Aarav Sharma', service: 'Mobile Application Development', city: 'Pune', quote: 'Mountreach Solutions transformed our business idea into a beautifully designed mobile application. The performance is excellent, and the user experience exceeded our expectations.' },
  { id: '02', rating: 4.8, name: 'Priya Deshmukh', service: 'Website Development', city: 'Nashik', quote: 'Our new website looks premium, loads quickly and works perfectly across all devices. The team’s creativity and technical expertise are impressive.' },
  { id: '03', rating: 4.4, name: 'Rohan Patil', service: 'AI & Machine Learning', city: 'Mumbai', quote: 'The AI-powered solution developed by Mountreach Solutions has simplified our daily operations. Their understanding of our business requirements was outstanding.' },
  { id: '04', rating: 5.0, name: 'Sneha Kulkarni', service: 'E-Commerce Development', city: 'Bengaluru', quote: 'From product management to payment integration, everything was delivered smoothly. Our online store is exactly what we envisioned.' },
  { id: '05', rating: 4.4, name: 'Aditya Verma', service: 'Data Science & Analytics', city: 'Hyderabad', quote: 'They converted our complex business data into meaningful dashboards and actionable insights. We can now make decisions with greater confidence.' },
  { id: '06', rating: 5.0, name: 'Ananya Joshi', service: 'UI/UX Design', city: 'Pune', quote: 'The design team delivered a modern, intuitive and visually stunning interface. Every detail reflects their dedication to quality.' },
  { id: '07', rating: 3.0, name: 'Karan Mehta', service: 'Custom Software Development', city: 'Ahmedabad', quote: 'The software platform fits our core workflow well, though initial delivery took a bit longer than planned. Post-launch support has been responsive and helpful.' },
  { id: '08', rating: 4.6, name: 'Neha Singh', service: 'AI Chatbot Development', city: 'Delhi', quote: 'Our intelligent chatbot handles customer enquiries around the clock. The integration was seamless, and the team provided excellent guidance throughout.' },
  { id: '09', rating: 4.4, name: 'Siddharth Jadhav', service: 'Android & iOS Development', city: 'Nashik', quote: 'The application is fast, responsive and easy to navigate. From the initial discussion to deployment, the entire experience was professional.' },
  { id: '10', rating: 5.0, name: 'Pooja Nair', service: 'Cloud & DevOps Solutions', city: 'Kochi', quote: 'Their engineering team made our cloud migration smooth and well organized. Our deployment process is now much easier to manage.' },
  { id: '11', rating: 3.0, name: 'Vishal Chavan', service: 'ERP & Business Automation', city: 'Nagpur', quote: 'Inventory and billing are now connected in one platform. Some custom report formats needed extra revisions, but the team resolved them patiently.' },
  { id: '12', rating: 4.8, name: 'Ishita Gupta', service: 'Generative AI Solutions', city: 'Noida', quote: 'The generative AI platform they built has brought a fresh approach to our content and document workflows. A talented team with innovative ideas.' },
  { id: '13', rating: 5.0, name: 'Rahul Pawar', service: 'Full-Stack Web Development', city: 'Mumbai', quote: 'The final product exceeded our expectations in design, functionality and performance. Their transparent communication made the entire project enjoyable.' },
  { id: '14', rating: 4.4, name: 'Shreya Iyer', service: 'Data Engineering', city: 'Chennai', quote: 'Mountreach Solutions helped us organize scattered data into a reliable, centralized system. Their technical knowledge and attention to detail stood out.' },
  { id: '15', rating: 5.0, name: 'Abhishek More', service: 'Enterprise Software Development', city: 'Pune', quote: 'What impressed us most was their commitment to understanding our long-term business goals. They delivered a scalable solution that can grow with our organization.' }
];

const people = [
  { name: 'Parth Dahapute', role: 'Software Developer', expertise: 'Java & Spring', image: 'assets/images/team/person0.webp' },
  { name: 'Pawan Panzade', role: 'Software Developer', expertise: 'Full-Stack Web', image: 'assets/images/team/person1.webp' },
  { name: 'Ishwari Rane', role: 'Software Developer', expertise: 'Flutter & Mobile', image: 'assets/images/team/person2.webp' },
  { name: 'Avantika Vidhate', role: 'Software Developer', expertise: 'UI/UX Design', image: 'assets/images/team/person3.webp' },
  { name: 'Yadnyesh Khawane', role: 'Software Developer', expertise: 'AI & ML', image: 'assets/images/team/person4.webp' },
  { name: 'Aniruddha Raut', role: 'Software Developer', expertise: 'MERN Stack', image: 'assets/images/team/person5.webp' },
  { name: 'Aditya Wankhade', role: 'Software Developer', expertise: 'Data Analytics', image: 'assets/images/team/person6.webp' },
  { name: 'Dhananjay Shinde', role: 'Software Developer', expertise: 'Backend APIs', image: 'assets/images/team/person7.webp' },
  { name: 'Nakul Awathe', role: 'Software Developer', expertise: 'Cloud & DevOps', image: 'assets/images/team/person8.webp' },
  { name: 'Harshal Jadhav', role: 'Software Developer', expertise: 'Android & iOS', image: 'assets/images/team/person9.webp' },
  { name: 'Krishnal Chaudhary', role: 'Software Developer', expertise: 'Web Platforms', image: 'assets/images/team/person10.webp' },
  { name: 'Madhusudhan Madankar', role: 'Software Developer', expertise: 'Python & IoT', image: 'assets/images/team/person11.webp' },
  { name: 'Isha Kokate', role: 'Software Developer', expertise: 'Frontend UI', image: 'assets/images/team/person12.webp' },
  { name: 'Nayan Gawatre', role: 'Software Developer', expertise: 'Database Systems', image: 'assets/images/team/person13.webp' },
  { name: 'Pranaya Charpe', role: 'Software Developer', expertise: 'QA & Automation', image: 'assets/images/team/person14.webp' },
  { name: 'Tejaswini Kokate', role: 'Software Developer', expertise: 'Data Engineering', image: 'assets/images/team/person15.webp' },
  { name: 'Saloni Dhobale', role: 'Software Developer', expertise: 'React & Node', image: 'assets/images/team/person16.webp' },
  { name: 'Gauri Nilakhe', role: 'Software Developer', expertise: 'AI Chatbots', image: 'assets/images/team/person17.webp' },
  { name: 'Neha Chilhorkar', role: 'Software Developer', expertise: 'ERP Systems', image: 'assets/images/team/person18.webp' },
  { name: 'Chetan Agrawal', role: 'Software Developer', expertise: 'Architecture', image: 'assets/images/team/person19.webp' }
];

/* --------------------------------------------------------------------------
   Dialog & UI Helpers
   -------------------------------------------------------------------------- */
const dialog = $('#close').closest('dialog');
const nav = $('#nav');

function show(title, tag, html) {
  $('#body').innerHTML = `<div class="label">${tag}</div><h2 id="title">${title}</h2>${html}`;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
}

function addButton(target, label, onClick, className = 'item') {
  const btn = document.createElement('button');
  btn.className = className;
  btn.textContent = label;
  btn.addEventListener('click', onClick);
  $(target).append(btn);
  return btn;
}

function addContactAction(label, topic) {
  addButton('#body', label, () => contact(topic), 'btn');
}

$('#close').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', (e) => {
  if (e.target === dialog && e.clientX < dialog.getBoundingClientRect().left) {
    dialog.close();
  }
});

/* --------------------------------------------------------------------------
   Modals: Contact, Services, Courses & Internships
   -------------------------------------------------------------------------- */
function contact(topic = 'General enquiry') {
  const options = [
    'General enquiry',
    ...services.map((s) => `Project · ${s.title}`),
    ...courses.map((c) => `Course · ${c.title}`),
    'Internships'
  ];

  show(
    'Contact us',
    'Mountreach Solutions',
    `<form>
      <label for="topic">I’m interested in</label>
      <select id="topic">${options.map((opt) => `<option>${opt}</option>`).join('')}</select>
      <label for="name">Your name</label>
      <input required maxlength="80" autocomplete="name" id="name">
      <label for="message">Message</label>
      <textarea id="message" required rows="3" maxlength="900"></textarea>
      <button class="btn" type="submit">Open email draft</button>
    </form>
    <p>Review and send the draft in your email app, or contact us directly.</p>
    <a class="link" href="mailto:${COMPANY_EMAIL}">${COMPANY_EMAIL}</a><br>
    <a class="link" href="tel:${COMPANY_PHONE}">${COMPANY_PHONE_DISPLAY}</a>`
  );

  $('#topic').value = topic;
  dialog.querySelector('form').addEventListener('submit', (e) => {
    e.preventDefault();
    const subject = encodeURIComponent($('#topic').value);
    const body = encodeURIComponent(`${$('#message').value}\n\n${$('#name').value}`);
    location.href = `mailto:${COMPANY_EMAIL}?subject=${subject}&body=${body}`;
  });
}

function detail(index, isStudent = false) {
  if (isStudent) {
    const item = courses[index];
    show(
      item.title,
      'Student courses',
      `<p>${item.summary}</p>
       <strong>Practice project</strong>
       <p>${item.project}</p>
       <p>Ask the team for the next batch, fees and prerequisites.</p>`
    );
    addContactAction('Ask about this course', `Course · ${item.title}`);
    return;
  }

  const item = services[index];
  show(
    item.title,
    'Business services',
    `<p>${item.description}</p>
     <strong>${item.highlights}</strong>
     <p>Tell us who will use your software and what you want them to accomplish.</p>`
  );
  addContactAction('Discuss a project', `Project · ${item.title}`);
}

function intern() {
  show(
    'Internships',
    'For students',
    '<p>Interested in working on a development project? Tell us your degree, preferred technology and available dates. The team can confirm current openings, duration and how to apply.</p>'
  );
  addContactAction('Ask about internships', 'Internships');
}

function study() {
  show(
    'Explore courses',
    'For students',
    '<p>Choose a course to see the skills and a practice project.</p><div id="courses"></div>'
  );
  courses.forEach((course, i) => addButton('#courses', course.title, () => detail(i, true)));
  addButton('#body', 'Explore internships', intern, 'btn');
}

/* --------------------------------------------------------------------------
   Render Services Menu, Service Cards & Team Grid
   -------------------------------------------------------------------------- */
const servicesMenu = $('#servicesMenu');
const cardsContainer = $('#cards');

services.forEach((service, i) => {
  if (servicesMenu) {
    addButton('#servicesMenu', service.title, () => detail(i), '');
  }

  if (cardsContainer) {
    const card = addButton('#cards', service.title, () => detail(i), 'card');
    card.innerHTML = `<img loading="lazy" alt="" src="assets/images/services/${service.image}.webp"><strong>${service.title}</strong>`;
    card.hidden = i >= 3;
  }
});

const expandBtn = $('#expand');
if (expandBtn) {
  expandBtn.addEventListener('click', function () {
    const showAll = this.getAttribute('aria-expanded') === 'false';
    this.setAttribute('aria-expanded', String(showAll));
    this.textContent = showAll ? 'Show fewer services' : 'View all services';
    document.querySelectorAll('.card').forEach((card, i) => {
      card.hidden = !showAll && i >= 3;
    });
  });
}

const productsGrid = $('#productsGrid');
const productCount = $('#productCount');

function renderProducts(filter = 'all') {
  if (!productsGrid) return;
  const list = filter === 'all' ? products : products.filter((p) => p.badge === filter);
  productsGrid.replaceChildren();

  if (productCount) {
    productCount.textContent = `${list.length} ${list.length === 1 ? 'item' : 'items'}`;
  }

  list.forEach((product, idx) => {
    const row = document.createElement('div');
    row.className = `timelineRow reveal${idx % 2 === 1 ? ' is-reverse' : ''}`;
    row.style.setProperty('--delay', `${Math.min(idx * 90, 420)}ms`);

    row.innerHTML = `
      <button type="button" class="productCard" aria-label="${product.title}">
        <div class="productMedia">
          <span class="productBadge">${product.badge}</span>
          <img loading="lazy" src="assets/images/services/${product.image}.webp" alt="${product.title}">
        </div>
      </button>
      <span class="timelineNode" aria-hidden="true"></span>
      <div class="timelineInfo">
        <span class="timelineStep">0${idx + 1} · ${product.badge.toUpperCase()}</span>
        <h3>${product.title}</h3>
        <p>${product.description}</p>
        <div class="productTags">${product.tags.map((tag) => `<span>${tag}</span>`).join('')}</div>
        <button type="button" class="timelineAction">
          <span>${product.actionLabel}</span>
          <span aria-hidden="true">→</span>
        </button>
      </div>`;

    const cardBtn = row.querySelector('.productCard');
    const actionBtn = row.querySelector('.timelineAction');
    cardBtn.addEventListener('click', () => contact(product.topic));
    actionBtn.addEventListener('click', () => contact(product.topic));

    productsGrid.append(row);
    bindSpotlight(cardBtn);
    requestAnimationFrame(() => row.classList.add('is-visible'));
  });
}

if (productsGrid) {
  renderProducts('all');
  document.querySelectorAll('.productFilterBtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.productFilterBtn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderProducts(btn.dataset.pfilter);
    });
  });
}

const workshopGrid = $('#workshopGrid');
const workshopCount = $('#workshopCount');

function renderWorkshops(filter = 'all') {
  if (!workshopGrid) return;
  const list = filter === 'all' ? workshops : workshops.filter((w) => w.status === filter);
  workshopGrid.replaceChildren();

  if (workshopCount) {
    workshopCount.textContent = `${list.length} ${list.length === 1 ? 'workshop' : 'workshops'}`;
  }

  list.forEach((item, idx) => {
    const card = document.createElement('button');
    card.type = 'button';
    card.className = 'workshopCard reveal';
    card.style.setProperty('--delay', `${Math.min(idx * 80, 400)}ms`);

    const avatarMarkup = item.avatar
      ? `<img class="workshopAvatar" loading="lazy" src="${item.avatar}" alt="${item.speaker}">`
      : `<span class="workshopAvatar workshopInitials" aria-hidden="true">${item.initials}</span>`;

    card.innerHTML = `
      <div class="workshopPoster">
        <span class="workshopStatus ${item.status}">${item.status === 'upcoming' ? 'Upcoming' : 'Past'}</span>
        <img loading="lazy" src="assets/images/services/${item.poster}.webp" alt="${item.title} by ${item.speaker}">
        <div class="workshopPosterText">
          <span class="workshopTopic">${item.topic}</span>
          <h3>${item.title}</h3>
        </div>
      </div>
      <div class="workshopMeta">
        <div class="workshopSpeaker">
          ${avatarMarkup}
          <div>
            <strong>${item.speaker}</strong>
            <small>${item.schedule}</small>
          </div>
        </div>
        <span class="workshopCta">${item.status === 'upcoming' ? 'Register →' : 'Request recap →'}</span>
      </div>`;

    card.addEventListener('click', () => {
      show(
        item.title,
        `${item.topic} · ${item.status === 'upcoming' ? 'Upcoming workshop' : 'Past workshop'}`,
        `<p>${item.summary}</p>
         <strong>Mentor: ${item.speaker}</strong>
         <p>${item.schedule}</p>`
      );
      addContactAction(
        item.status === 'upcoming' ? 'Register / Enquire' : 'Ask about next session',
        'Internships'
      );
    });

    workshopGrid.append(card);
    bindSpotlight(card);
    requestAnimationFrame(() => card.classList.add('is-visible'));
  });
}

if (workshopGrid) {
  renderWorkshops('all');
  document.querySelectorAll('.filterBtn').forEach((btn) => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filterBtn').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      renderWorkshops(btn.dataset.filter);
    });
  });
}

/* Animated Team Expertise Wave + Full Grid Toggle */
const teamWave = $('#teamWave');
const teamWaveWrap = $('#teamWaveWrap');
const peopleContainer = $('#people');

if (teamWave) {
  const waveList = [...people, ...people];
  waveList.forEach((member, idx) => {
    const card = document.createElement('article');
    card.className = 'waveCard';
    card.style.setProperty('--wave-delay', `${-((idx % 8) * 0.55)}s`);
    card.innerHTML = `
      <div class="wavePhoto">
        <img loading="lazy" alt="${member.name}" src="${member.image}">
        <span class="waveTag">${member.expertise}</span>
      </div>
      <h3>${member.name}</h3>
      <span>${member.role}</span>`;
    teamWave.append(card);
  });
}

if (peopleContainer) {
  people.forEach((member) => {
    const article = document.createElement('article');
    article.innerHTML = `<img loading="lazy" alt="${member.name}" src="${member.image}"><h3>${member.name}</h3><span>${member.expertise} · ${member.role}</span>`;
    peopleContainer.append(article);
  });
}

const allTeamBtn = $('#allTeam');
if (allTeamBtn && peopleContainer) {
  allTeamBtn.addEventListener('click', function () {
    const showGrid = this.getAttribute('aria-expanded') === 'false';
    this.setAttribute('aria-expanded', String(showGrid));
    this.textContent = showGrid ? 'Show animated wave' : 'View full team grid';
    if (teamWaveWrap) teamWaveWrap.hidden = showGrid;
    peopleContainer.hidden = !showGrid;
    peopleContainer.classList.toggle('all', showGrid);
  });
}

/* Client Feedback — All 15 Verified Reviews (Dual Counter-Scrolling Marquee) */
const reviewsRow1 = $('#reviewsRow1');
const reviewsRow2 = $('#reviewsRow2');

let starGradSeq = 0;

function renderSvgStars(rating) {
  const starPath = 'M12 2.2l2.92 5.92 6.53.95-4.72 4.6 1.11 6.5L12 17.1l-5.84 3.07 1.11-6.5-4.72-4.6 6.53-.95L12 2.2z';
  let html = '';
  for (let i = 0; i < 5; i++) {
    const fillPct = Math.max(0, Math.min(1, rating - i)) * 100;
    const gid = `sg${++starGradSeq}`;
    html += `
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <defs>
          <linearGradient id="${gid}" x1="0" y1="0" x2="1" y2="0">
            <stop offset="${fillPct.toFixed(0)}%" stop-color="#f59e0b"/>
            <stop offset="${fillPct.toFixed(0)}%" stop-color="#e2e8f0"/>
          </linearGradient>
        </defs>
        <path d="${starPath}" fill="url(#${gid})"/>
      </svg>`;
  }
  return html;
}

const verifiedIcon = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <path d="M12 3l2.2 1.8 2.8-.2.9 2.7 2.4 1.5-.8 2.7.8 2.7-2.4 1.5-.9 2.7-2.8-.2L12 21l-2.2-1.8-2.8.2-.9-2.7-2.4-1.5.8-2.7-.8-2.7 2.4-1.5.9-2.7 2.8.2L12 3z"/>
    <path d="m9 12 2 2 4-4"/>
  </svg>`;

function buildReviewCard(review) {
  const initials = review.name
    .split(' ')
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  const card = document.createElement('article');
  card.className = 'reviewCard';
  card.innerHTML = `
    <div class="reviewTop">
      <div class="reviewRatingWrap" aria-label="${review.rating.toFixed(1)} out of 5 stars">
        <span class="svgStars">${renderSvgStars(review.rating)}</span>
        <em class="reviewRatingVal">${review.rating.toFixed(1)}</em>
      </div>
      <span class="reviewVerified">${verifiedIcon}Verified</span>
    </div>
    <p class="reviewQuote">“${review.quote}”</p>
    <div class="reviewAuthor">
      <span class="reviewAvatar" aria-hidden="true">${initials}</span>
      <div>
        <strong>${review.name}</strong>
        <small>${review.service} · ${review.city}</small>
      </div>
    </div>`;
  bindSpotlight(card);
  return card;
}

const avgRatingEl = $('#avgRating');
const avgStarsEl = $('#avgStars');
const ratingBarsEl = $('#ratingBars');

if (clientReviews.length) {
  const avg = clientReviews.reduce((sum, r) => sum + r.rating, 0) / clientReviews.length;
  if (avgRatingEl) avgRatingEl.textContent = avg.toFixed(1);
  if (avgStarsEl) {
    avgStarsEl.innerHTML = renderSvgStars(avg);
    avgStarsEl.setAttribute('aria-label', `${avg.toFixed(1)} out of 5 stars`);
  }
  if (ratingBarsEl) {
    const groups = [
      { label: '5 ★', count: clientReviews.filter((r) => r.rating >= 4.5).length },
      { label: '4 ★', count: clientReviews.filter((r) => r.rating >= 3.5 && r.rating < 4.5).length },
      { label: '3 ★', count: clientReviews.filter((r) => r.rating < 3.5).length }
    ];
    ratingBarsEl.innerHTML = groups
      .map((g) => {
        const pct = Math.round((g.count / clientReviews.length) * 100);
        return `
          <div class="ratingBarRow">
            <span>${g.label}</span>
            <div class="ratingBarTrack"><i class="ratingBarFill" style="width:${pct}%"></i></div>
            <span>${pct}%</span>
          </div>`;
      })
      .join('');
  }
}

const reviewsSection = $('#reviews');
const reviewsLoopWrap = $('#reviewsLoopWrap');
const reviewsLoopTrack = $('#reviewsLoopTrack');
const reviewsGrid = $('#reviewsGrid');
const revLoopToggle = $('#revLoopToggle');
const revShowAll = $('#revShowAll');

let showingAllReviews = false;
let reviewsPaused = matchMedia('(prefers-reduced-motion: reduce)').matches;

if (reviewsLoopTrack) {
  const primarySet = document.createElement('div');
  primarySet.className = 'reviewsLoopSet';
  clientReviews.forEach((review) => primarySet.append(buildReviewCard(review)));

  const cloneSet = document.createElement('div');
  cloneSet.className = 'reviewsLoopSet';
  cloneSet.setAttribute('aria-hidden', 'true');
  clientReviews.forEach((review) => cloneSet.append(buildReviewCard(review)));

  reviewsLoopTrack.append(primarySet, cloneSet);
}

if (reviewsGrid) {
  clientReviews.forEach((review, idx) => {
    const card = buildReviewCard(review);
    card.classList.add('reveal');
    card.style.setProperty('--delay', `${Math.min(idx * 45, 270)}ms`);
    reviewsGrid.append(card);
  });
}

function syncReviewsLoopUI() {
  if (reviewsSection) reviewsSection.classList.toggle('is-paused', reviewsPaused);
  if (revLoopToggle) {
    revLoopToggle.setAttribute('aria-pressed', String(reviewsPaused));
    revLoopToggle.setAttribute('aria-label', reviewsPaused ? 'Play reviews loop' : 'Pause reviews loop');
    revLoopToggle.innerHTML = `<span class="revLoopIcon" aria-hidden="true">${reviewsPaused ? '▶' : '❚❚'}</span><span>${reviewsPaused ? 'Play loop' : 'Pause loop'}</span>`;
  }
}

if (revLoopToggle) {
  syncReviewsLoopUI();
  revLoopToggle.addEventListener('click', () => {
    reviewsPaused = !reviewsPaused;
    syncReviewsLoopUI();
  });
}

if (revShowAll && reviewsLoopWrap && reviewsGrid) {
  revShowAll.addEventListener('click', () => {
    showingAllReviews = !showingAllReviews;
    revShowAll.setAttribute('aria-expanded', String(showingAllReviews));
    revShowAll.textContent = showingAllReviews ? 'Show looping showcase' : 'View all 15 reviews';
    reviewsLoopWrap.hidden = showingAllReviews;
    reviewsGrid.hidden = !showingAllReviews;
    if (revLoopToggle) revLoopToggle.hidden = showingAllReviews;
    if (showingAllReviews) {
      reviewsGrid.querySelectorAll('.reviewCard').forEach((card) => card.classList.add('is-visible'));
    }
  });
}

/* --------------------------------------------------------------------------
   Global Button Bindings & Search Modal
   -------------------------------------------------------------------------- */
if ($('#study')) $('#study').addEventListener('click', study);
if ($('#aiTalk')) $('#aiTalk').addEventListener('click', () => contact('Project · AI & Machine Learning'));
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-contact]')) contact();
});
document.querySelectorAll('[data-intern]').forEach((btn) => {
  btn.addEventListener('click', intern);
});

const searchEntries = [
  ...services.map((s, i) => [`Service · ${s.title}`, () => detail(i)]),
  ...courses.map((c, i) => [`Course · ${c.title}`, () => detail(i, true)]),
  ['Products & cohorts', () => { location.href = 'products.html'; }],
  ['Events & workshops', () => { location.href = 'workshops.html'; }],
  ['Student internships', intern],
  ['Contact us', () => contact()],
  ['About us', () => { dialog.close(); location.href = 'index.html#about'; }],
  ['Verify certificate', () => { location.href = VERIFY_URL; }]
];

$('#search').addEventListener('click', () => {
  show(
    'Search',
    'Mountreach Solutions',
    '<label for="query">Find a service, course or resource</label><input type="search" id="query" placeholder="Try Java or mobile"><div id="results"></div>'
  );
  const query = $('#query');
  query.focus();

  const renderResults = () => {
    const term = query.value.trim().toLowerCase();
    const results = $('#results');
    results.replaceChildren();

    searchEntries
      .filter(([label]) => label.toLowerCase().includes(term))
      .forEach(([label, action]) => addButton('#results', label, action));

    if (!results.children.length) {
      results.textContent = 'No matches. Try another keyword.';
    }
  };

  query.addEventListener('input', renderResults);
  renderResults();
});

/* --------------------------------------------------------------------------
   Navigation Drawer & Scroll Spy
   -------------------------------------------------------------------------- */
function closeNav() {
  nav.classList.remove('open');
  $('#burger').setAttribute('aria-expanded', 'false');
  nav.querySelectorAll('details').forEach((d) => { d.open = false; });
}

document.addEventListener('click', (e) => {
  if (e.target.closest('#burger')) {
    $('#burger').setAttribute('aria-expanded', String(nav.classList.toggle('open')));
    return;
  }
  if (e.target.closest('nav summary')) {
    nav.querySelectorAll('details').forEach((d) => {
      if (!d.contains(e.target)) d.open = false;
    });
    return;
  }
  closeNav();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeNav();
});

function updateActiveNav() {
  if (document.body.classList.contains('subpage')) return;
  const atBottom = innerHeight + scrollY >= document.documentElement.scrollHeight - 3;
  const sectionMap = [
    ['#services', 1],
    ['#ai', 2]
  ];
  let activeIdx = 0;
  sectionMap.forEach(([id, idx]) => {
    const el = $(id);
    if (el && el.getBoundingClientRect().top <= 120) activeIdx = idx;
  });
  if (atBottom) activeIdx = 6;

  nav.querySelectorAll(':scope > a, summary').forEach((el, i) => {
    el.classList.toggle('active', i === activeIdx);
  });
}

addEventListener('scroll', updateActiveNav, { passive: true });
updateActiveNav();

/* --------------------------------------------------------------------------
   Hero Slide Content (consumed by motion.js on index.html only)
   -------------------------------------------------------------------------- */
const heroIntroEl = $('#intro');
const closingIntro = heroIntroEl ? heroIntroEl.innerHTML : '';
const slides = [
  `<div class="label">Mountreach Solutions</div>
   <h1 class="numberTitle"><b>5</b><span>Core services<br>for our clients</span></h1>
   <p>From a customer’s first tap to the systems behind it, our engineers build software for your business.</p>
   <div class="actions">
     <a class="btn" href="#services">Explore Services</a>
     <button class="btn ghost" id="model" type="button">Human + AI</button>
   </div>`,
  `<h1 class="numberTitle"><b>5</b><span>Levels of<br>Human + AI</span></h1>
   <p>Who handles a customer support request? Explore five ways to divide the work.</p>`,
  closingIntro
];

const chapterOrder = [2, 0, 1];
let chapterPosition = 0;
let current = chapterOrder[chapterPosition];

function slide(step, manual = false) {
  if (!heroIntroEl) return;
  chapterPosition = (chapterPosition + step + chapterOrder.length) % chapterOrder.length;
  current = chapterOrder[chapterPosition];
  heroIntroEl.innerHTML = slides[current];
  changeScene(current, manual);
  $('#counter').textContent = `0${chapterPosition + 1}`;
}

if ($('#prev')) $('#prev').addEventListener('click', () => slide(-1, true));
if ($('#next')) $('#next').addEventListener('click', () => slide(1, true));

/* --------------------------------------------------------------------------
   Floating Robot Guide & Interactive Chat Assistant
   -------------------------------------------------------------------------- */
const botEl = $('#bot');
const guideBtn = $('#guide');
const greetingEl = $('#greeting');

if (botEl && guideBtn) {
  const chatPanel = document.createElement('section');
  chatPanel.id = 'mrChat';
  chatPanel.setAttribute('aria-label', 'Mountreach chat assistant');
  chatPanel.hidden = true;
  chatPanel.innerHTML = `
    <div class="mrChatHead">
      <div class="mrChatBrand">
        <span class="mrChatDot" aria-hidden="true"></span>
        <div>
          <strong>Mountreach Assistant</strong>
          <small>Online · Quick answers</small>
        </div>
      </div>
      <button type="button" class="mrChatClose" id="mrChatClose" aria-label="Close chat">×</button>
    </div>
    <div class="mrChatBody" id="mrChatBody" role="log" aria-live="polite"></div>
    <div class="mrChatQuick" id="mrChatQuick" aria-label="Suggested questions"></div>
    <form class="mrChatForm" id="mrChatForm" autocomplete="off">
      <input type="text" id="mrChatInput" placeholder="Ask a question..." aria-label="Type your question" maxlength="300">
      <button type="submit" aria-label="Send message">
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M22 2 11 13" />
          <path d="M22 2 15 22 11 13 2 9 22 2Z" />
        </svg>
      </button>
    </form>
  `;
  botEl.append(chatPanel);

  const chatBody = $('#mrChatBody');
  const chatQuick = $('#mrChatQuick');
  const chatForm = $('#mrChatForm');
  const chatInput = $('#mrChatInput');
  const chatClose = $('#mrChatClose');

  const quickPrompts = [
    'What services do you offer?',
    'Who is the CEO?',
    'Courses & cohorts',
    'Internships',
    'Workshops',
    'Contact details'
  ];

  const faqEntries = [
    {
      match: /\b(hi|hello|hey|namaste|good\s*(morning|afternoon|evening))\b/i,
      reply: 'Hi there! Welcome to Mountreach Solutions. I can help with our services, AI solutions, courses, internships, workshops, or contact details. What would you like to know?'
    },
    {
      match: /\b(ceo|founder|owner|nikhil|shende|leader|director)\b/i,
      reply: 'Mountreach Solution Pvt. Ltd. is founded and led by <strong>Nikhil Shende</strong> (Founder &amp; CEO), based in Amravati, Maharashtra.',
      action: { label: 'About us', href: 'index.html#about' }
    },
    {
      match: /\b(service|build|offer|web|website|app|mobile|flutter|android|erp|custom|software|iot|analytics|data)\b/i,
      reply: 'We offer <strong>Web Development</strong>, <strong>Mobile Apps</strong> (Android &amp; Flutter), <strong>AI &amp; Machine Learning</strong>, <strong>Data Analytics</strong>, <strong>Custom Software &amp; ERP</strong>, and <strong>Internet of Things (IoT)</strong>.',
      action: { label: 'View services', href: 'index.html#services' }
    },
    {
      match: /\b(ai|artificial|machine learning|ml|chatbot|automation|forecast|routing)\b/i,
      reply: 'We are Amravati’s first AI company — building practical AI tools like <strong>support ticket routing</strong>, <strong>demand forecasting</strong>, <strong>equipment monitoring</strong>, and custom chatbots while keeping humans in control.',
      action: { label: 'Explore AI', href: 'index.html#ai' }
    },
    {
      match: /\b(course|cohort|learn|training|java|mern|python|php|study|student|batch)\b/i,
      reply: 'We run hands-on technical cohorts in <strong>Full Stack Java</strong>, <strong>MERN Stack</strong>, <strong>Python Web Development</strong>, <strong>Internet of Things</strong>, and <strong>PHP Web Development</strong>.',
      action: { label: 'Explore courses', onClick: () => { toggleChat(false); study(); } }
    },
    {
      match: /\b(intern|internship|training letter|opening|fresher|job|career)\b/i,
      reply: 'Students can apply for project-based internships across web, mobile, AI, and data stacks. Share your degree, preferred tech, and available dates with our team.',
      action: { label: 'Ask about internships', onClick: () => { toggleChat(false); intern(); } }
    },
    {
      match: /\b(workshop|event|bootcamp|seminar|session|cyber)\b/i,
      reply: 'We host live hands-on workshops and campus bootcamps including <strong>Cyber Security</strong>, <strong>MERN Stack</strong>, <strong>Full Stack Java</strong>, <strong>Flutter</strong>, and <strong>Data Analytics</strong>.',
      action: { label: 'View workshops', href: 'workshops.html' }
    },
    {
      match: /\b(product|project|demo|portfolio|client product)\b/i,
      reply: 'You can explore our sample client products and live training cohorts on the Products page.',
      action: { label: 'Open products', href: 'products.html' }
    },
    {
      match: /\b(verify|certificate|cert)\b/i,
      reply: 'You can verify your Mountreach Solutions certificate directly on our official verification portal.',
      action: { label: 'Verify certificate', href: VERIFY_URL, external: true }
    },
    {
      match: /\b(team|engineer|developer|people|member|size|how many)\b/i,
      reply: 'Our team includes <strong>20+ engineers and mentors</strong>, serving <strong>500+ clients across India</strong> and <strong>50+ international clients worldwide</strong>.',
      action: { label: 'Meet the team', href: 'index.html#team' }
    },
    {
      match: /\b(location|where|address|city|amravati|maharashtra|office|india)\b/i,
      reply: 'We are headquartered in <strong>Amravati, Maharashtra, India</strong> — working with businesses across India and worldwide.'
    },
    {
      match: /\b(price|pricing|cost|quote|fee|fees|charge|budget|estimate|hire)\b/i,
      reply: 'Pricing depends on project scope, timeline, or cohort batch. Send us a quick message and our team will share a custom estimate.',
      action: { label: 'Get a quote', onClick: () => { toggleChat(false); contact('Project · Custom Software'); } }
    },
    {
      match: /\b(contact|email|phone|call|number|reach|talk|whatsapp|support|help)\b/i,
      reply: `You can reach us directly at:<br>Email: <a href="mailto:${COMPANY_EMAIL}">${COMPANY_EMAIL}</a><br>Phone: <a href="tel:${COMPANY_PHONE}">${COMPANY_PHONE_DISPLAY}</a>`,
      action: { label: 'Open contact form', onClick: () => { toggleChat(false); contact(); } }
    },
    {
      match: /\b(thank|thanks|thx|bye|goodbye|ok|okay|great|awesome|cool)\b/i,
      reply: 'Glad to help! Feel free to ask another question anytime or click Contact Us to talk directly with our team.'
    }
  ];

  function getReply(text) {
    const clean = text.trim();
    const hit = faqEntries.find((entry) => entry.match.test(clean));
    if (hit) return hit;
    return {
      reply: `I’m not sure about that exact detail yet, but our team can help right away! Try asking about <strong>services</strong>, <strong>AI</strong>, <strong>courses</strong>, <strong>internships</strong>, <strong>CEO</strong>, or <strong>contact info</strong>.`,
      action: { label: 'Contact our team', onClick: () => { toggleChat(false); contact(); } }
    };
  }

  function appendMessage(role, html, action = null) {
    const msg = document.createElement('div');
    msg.className = `mrMsg ${role}`;
    const bubble = document.createElement('div');
    bubble.className = 'mrBubble';
    if (role === 'user') {
      bubble.textContent = html;
    } else {
      bubble.innerHTML = html;
    }
    msg.append(bubble);

    if (action) {
      const btn = action.href ? document.createElement('a') : document.createElement('button');
      btn.className = 'mrMsgAction';
      btn.textContent = `${action.label} →`;
      if (action.href) {
        btn.href = action.href;
        if (action.external) {
          btn.target = '_blank';
          btn.rel = 'noopener';
        } else {
          btn.addEventListener('click', () => toggleChat(false));
        }
      } else {
        btn.type = 'button';
        btn.addEventListener('click', action.onClick);
      }
      msg.append(btn);
    }

    chatBody.append(msg);
    chatBody.scrollTop = chatBody.scrollHeight;
  }

  function ask(question) {
    const text = question.trim();
    if (!text) return;
    appendMessage('user', text);
    chatInput.value = '';

    const typing = document.createElement('div');
    typing.className = 'mrMsg bot mrTyping';
    typing.innerHTML = '<div class="mrBubble"><span></span><span></span><span></span></div>';
    chatBody.append(typing);
    chatBody.scrollTop = chatBody.scrollHeight;

    setTimeout(() => {
      typing.remove();
      const res = getReply(text);
      appendMessage('bot', res.reply, res.action);
    }, 320);
  }

  let initialized = false;
  function initChat() {
    if (initialized) return;
    initialized = true;
    appendMessage('bot', 'Hello there! I’m the <strong>Mountreach Assistant</strong>. Pick a topic below or ask me anything about our services, AI solutions, courses, or team.');
    quickPrompts.forEach((prompt) => {
      const chip = document.createElement('button');
      chip.type = 'button';
      chip.textContent = prompt;
      chip.addEventListener('click', () => ask(prompt));
      chatQuick.append(chip);
    });
  }

  function toggleChat(force) {
    const open = typeof force === 'boolean' ? force : chatPanel.hidden;
    if (open) {
      initChat();
      if (greetingEl) greetingEl.hidden = true;
    }
    chatPanel.hidden = !open;
    guideBtn.setAttribute('aria-expanded', String(open));
    botEl.classList.toggle('chatOpen', open);
    if (open) {
      setTimeout(() => chatInput.focus(), 60);
    }
  }

  guideBtn.addEventListener('click', () => toggleChat());
  if ($('#hello')) $('#hello').addEventListener('click', () => toggleChat(true));
  if ($('#dismiss')) $('#dismiss').addEventListener('click', () => { if (greetingEl) greetingEl.hidden = true; });
  chatClose.addEventListener('click', () => toggleChat(false));
  chatForm.addEventListener('submit', (e) => {
    e.preventDefault();
    ask(chatInput.value);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !chatPanel.hidden) toggleChat(false);
  });
}

/* --------------------------------------------------------------------------
   Interactive Visual Polish: Cursor Spotlight, Scroll Bar & Reveals
   -------------------------------------------------------------------------- */
function bindSpotlight(card) {
  card.addEventListener('pointermove', (e) => {
    const rect = card.getBoundingClientRect();
    card.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    card.style.setProperty('--my', `${e.clientY - rect.top}px`);
  });
}

// Top scroll progress hairline
const progressBar = document.createElement('div');
progressBar.id = 'scrollProgress';
progressBar.setAttribute('aria-hidden', 'true');
document.body.prepend(progressBar);

function updateScrollProgress() {
  const scrollable = document.documentElement.scrollHeight - innerHeight;
  const ratio = scrollable > 0 ? Math.min(1, Math.max(0, scrollY / scrollable)) : 0;
  progressBar.style.transform = `scaleX(${ratio})`;
}

addEventListener('scroll', updateScrollProgress, { passive: true });
addEventListener('resize', updateScrollProgress);
updateScrollProgress();

// Smooth staggered reveal for sections & cards across index, products & workshops
const revealTargets = document.querySelectorAll('.mp-head, #services .row, #services .card, #ai .split > *, .teamSection .row, .reviewsHeader, #about .split > *, .productsHead, .workshopToolbar');
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealTargets.forEach((el, idx) => {
    el.classList.add('reveal');
    el.style.setProperty('--delay', `${(idx % 4) * 60}ms`);
    observer.observe(el);
  });
}
