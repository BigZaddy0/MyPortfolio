"use client";

import { useState } from "react";

const filters = ["All", "IT & Infrastructure", "Web & Digital", "Operations"] as const;

const projects = [
  {
    category: "Operations",
    number: "01",
    title: "Warehouse Inventory Reporting",
    desc: "Excel reporting workflows for stock receipts, releases, balances and product movements, supporting clearer operational visibility.",
    tags: ["Advanced Excel", "Inventory control", "Reconciliation"],
    visual: "inventory",
  },
  {
    category: "IT & Infrastructure",
    number: "02",
    title: "IT Support & Network Operations",
    desc: "Workplace support across computers, printers, LAN connectivity, user access and incident documentation.",
    tags: ["Windows", "LAN/WAN", "Helpdesk"],
    visual: "network",
  },
  {
    category: "Web & Digital",
    number: "03",
    title: "Verdant World Digital Presence",
    desc: "Social media management and creative production for a real-estate brand, connecting property content, audience engagement and website traffic.",
    tags: ["Social media", "Content design", "Meta Business Suite"],
    visual: "social",
  },
  {
    category: "Web & Digital",
    number: "04",
    title: "Business Websites & Digital Solutions",
    desc: "Responsive business websites and digital experiences through Zven Service, from requirements and design to deployment and administration.",
    tags: ["WordPress", "Responsive design", "Website administration"],
    visual: "web",
  },
];

const experience = [
  {
    date: "2026",
    role: "IT Support & Warehouse Officer",
    company: "Integrated Warehousing Service Limited",
    points: [
      "Maintained Excel inventory reports, stock summaries and dashboards.",
      "Reconciled receipts, releases, balances and product movements.",
      "Supported computers, printers, network connectivity and workplace software.",
    ],
  },
  {
    date: "2025 — 2026",
    role: "IT Support Specialist",
    company: "Boffin Engineering & Concrete Solutions",
    points: [
      "Troubleshot hardware, software and network issues.",
      "Deployed and configured workstations, printers and peripherals.",
      "Supported LAN infrastructure, user accounts and access controls.",
    ],
  },
  {
    date: "2023 — 2025",
    role: "Social Media Manager",
    company: "Verdant World Global Limited",
    points: [
      "Managed social media presence, content calendars and audience engagement.",
      "Created property graphics, flyers and short-form video content.",
      "Supported campaigns and reviewed platform performance.",
    ],
  },
  {
    date: "2019 — 2020",
    role: "Website Developer / Administrator",
    company: "Zven Service",
    points: [
      "Developed and maintained responsive business websites.",
      "Worked across website administration, interface design and graphic design.",
      "Managed projects through development, testing, deployment and maintenance.",
    ],
  },
];

const expertise = [
  { icon: "01", title: "IT Support & Systems", text: "Helpdesk and end-user support, Windows setup, technical documentation and user training.", tools: "Windows · Hardware · Troubleshooting" },
  { icon: "02", title: "Networking & Infrastructure", text: "LAN/WAN troubleshooting, network diagnostics, router and switch support, and printer deployment.", tools: "LAN/WAN · Routers · Printers" },
  { icon: "03", title: "Web & Data", text: "WordPress and Elementor, website administration, front-end fundamentals and Excel reporting.", tools: "WordPress · HTML/CSS/JS · Excel" },
  { icon: "04", title: "Digital & Creative", text: "Social media management, content planning and visual content production for business communication.", tools: "Photoshop · Canva · Meta Business Suite" },
];

function ProjectVisual({ type }: { type: string }) {
  if (type === "inventory") return (
    <div className="visual visual-inventory" aria-label="Illustrative inventory dashboard preview">
      <div className="visual-top"><span>STOCK OVERVIEW</span><i>•••</i></div>
      <div className="metric-row"><div><small>ITEMS TRACKED</small><b>Inventory</b><em>Stock records</em></div><div><small>RECONCILIATION</small><b>Receipts ↔ Issues</b><em>Movement review</em></div></div>
      <div className="chart-bars"><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/><span/></div>
      <div className="visual-legend"><i/> Receipts <i/> Releases <i/> Balance</div>
    </div>
  );
  if (type === "network") return (
    <div className="visual visual-network" aria-label="Illustrative office network diagram">
      <div className="network-node router">ROUTER</div><div className="network-lines"><i/><i/><i/></div>
      <div className="network-devices"><span>WORKSTATION</span><span>PRINTER</span><span>ACCESS POINT</span></div>
      <div className="network-caption"><b>01</b> Connectivity · Devices · User support</div>
    </div>
  );
  if (type === "social") return (
    <div className="visual visual-social" aria-label="Illustrative social media content layout">
      <div className="social-phone"><div className="social-head"><b>V</b><span>verdant_world</span><i>•••</i></div><div className="social-art"><small>YOUR NEXT CHAPTER</small><b>FIND A PLACE<br/>TO CALL HOME.</b><span>PROPERTY · LIFESTYLE · INVESTMENT</span></div><div className="social-actions">♡　◯　↗ <span>▱</span></div><div className="social-lines"><i/><i/><i/></div></div>
      <div className="social-note"><span>CONTENT</span><b>Plan</b><b>Create</b><b>Publish</b><small>Illustrative content layout</small></div>
    </div>
  );
  return (
    <div className="visual visual-web" aria-label="Illustrative responsive business website preview">
      <div className="browser-bar"><i/><i/><i/><span>business-website.com</span></div>
      <div className="web-preview"><div className="web-nav"><b>BRAND<span>.</span></b><small>HOME　 ABOUT　 SERVICES　 CONTACT</small></div><div className="web-hero"><small>BUILT FOR BUSINESS</small><b>A clearer digital<br/>first impression.</b><span>Responsive layouts · Useful content · Clear calls to action</span><i>EXPLORE ↗</i></div><div className="web-blocks"><i/><i/><i/></div></div>
    </div>
  );
}

export default function Home() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <main>
      <div className="announcement"><span><i/> OPEN TO IT & DIGITAL OPPORTUNITIES</span><span>NIGERIA <b>·</b> AVAILABLE FOR WORK</span></div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Esan Tolulope Stephen home">ET<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#expertise">Expertise</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a className="nav-contact" href="#contact">Let’s talk <span>↗</span></a></nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="kicker"><span/> IT SUPPORT <b>·</b> SYSTEMS <b>·</b> DIGITAL</p>
          <h1>Making technology<br/>work <em>better.</em></h1>
          <p className="hero-intro">I’m <strong>Esan Tolulope Stephen</strong> — an IT Support Specialist and Website &amp; System Administrator helping teams keep technology reliable, solve operational problems and build better digital experiences.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore selected work <span>↗</span></a><a className="text-link" href="mailto:esantunechi97@gmail.com">Get in touch <span>↗</span></a></div>
          <div className="hero-meta"><span><i/> Based in Nigeria</span><span>IT support · Website administration · Digital operations</span></div>
        </div>
        <div className="portrait-column">
          <div className="portrait-frame">
            <div className="portrait-placeholder"><span>ET<span>.</span></span><small>PROFILE PHOTO</small></div>
            <img className="profile-photo" src="/profile.jpg" alt="Portrait of Esan Tolulope Stephen" onError={(event) => { event.currentTarget.style.display = "none"; }} />
            <div className="portrait-label"><b>Esan Tolulope Stephen</b><span>IT SUPPORT &amp; DIGITAL TECHNOLOGY</span></div>
          </div>
          <div className="portrait-note"><span>01 / 04</span><span>TECHNOLOGY WITH PURPOSE</span></div>
        </div>
        <div className="hero-index">PORTFOLIO <span>2026</span></div>
      </section>

      <section className="intro-strip"><div className="section-wrap strip-inner"><span>MY APPROACH</span><p>Practical problem-solving. Reliable systems. <em>Useful digital experiences.</em></p><span>SCROLL TO EXPLORE ↓</span></div></section>

      <section className="section-wrap content-section about-section" id="about">
        <div className="section-heading"><p className="kicker">01 / ABOUT ME</p><h2>Practical IT support.<br/><em>Thoughtful digital work.</em></h2></div>
        <div className="about-copy"><p>My experience spans troubleshooting workplace technology, maintaining network environments, improving inventory reporting and building web experiences for businesses.</p><p>I enjoy making complicated things easier to use: helping a colleague get back to work, making stock information clearer, or turning a business brief into a responsive website.</p><div className="about-foot"><span>CURIOUS BY NATURE</span><span>FOCUSED ON GETTING THINGS WORKING</span></div></div>
      </section>

      <section className="expertise-section" id="expertise"><div className="section-wrap content-section"><div className="section-heading"><p className="kicker">02 / AREAS OF EXPERTISE</p><h2>What I bring<br/>to a team.</h2></div><div className="expertise-grid">{expertise.map((item) => <article className="expertise-card" key={item.title}><span className="card-number">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p><div>{item.tools}</div></article>)}</div></div></section>

      <section className="section-wrap content-section experience-section" id="experience"><div className="section-heading"><p className="kicker">03 / EXPERIENCE</p><h2>Where I’ve<br/><em>contributed.</em></h2><p className="heading-note">A mix of hands-on IT support, warehouse reporting, website administration and digital communication.</p></div><div className="timeline">{experience.map((item, index) => <article className="timeline-item" key={item.company}><div className="timeline-date"><span>0{index + 1}</span>{item.date}</div><div className="timeline-content"><h3>{item.role}</h3><p className="company-name">{item.company}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></div></article>)}</div></section>

      <section className="projects-section" id="projects"><div className="section-wrap content-section"><div className="projects-heading"><div><p className="kicker">04 / SELECTED WORK</p><h2>Projects &amp; practical<br/><em>work.</em></h2></div><p>Examples of the problems I’ve worked on across operations, IT support and digital delivery.</p></div><div className="filter-row" aria-label="Filter projects">{filters.map((item) => <button type="button" className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div><div className="project-grid">{visible.map((project) => <article className="project-card" key={project.title}><div className="project-visual-wrap"><ProjectVisual type={project.visual}/><span className="project-number">{project.number} / 04</span></div><div className="project-info"><div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.desc}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div></div></article>)}</div><p className="project-disclaimer">Visuals are illustrative representations of the work described, not screenshots of client systems. Detailed case studies and original project images can be added as materials are approved.</p></div></section>

      <section className="section-wrap content-section education-section"><div><p className="kicker">05 / EDUCATION &amp; CERTIFICATION</p><h2>Learning is part<br/>of the work.</h2></div><div className="education-list"><article><span>EDUCATION</span><h3>HND / OND — Computer / Electrical Engineering</h3></article><article><span>CERTIFICATION</span><h3>Cisco IT Essentials</h3></article></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="kicker">LET’S CONNECT</p><h2>Have a role or project<br/>in mind? <em>Let’s talk.</em></h2><p>I’m open to IT support, systems administration, website management and digital operations opportunities.</p><a className="contact-email" href="mailto:esantunechi97@gmail.com">esantunechi97@gmail.com <span>↗</span></a><div className="contact-bottom"><span>ESAN TOLULOPE STEPHEN · NIGERIA</span><div><a href="https://github.com/BigZaddy0" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://esantolulope.vercel.app/" target="_blank" rel="noreferrer">Previous portfolio ↗</a></div></div></div></section>
      <footer className="site-footer"><span>© {new Date().getFullYear()} Esan Tolulope Stephen</span><span>BUILT WITH CARE · NEXT.JS</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
