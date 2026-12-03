"use client";

import Image from "next/image";
import { useState } from "react";

const filters = ["All", "IT & Infrastructure", "Web & Digital", "Operations"] as const;

const projects = [
  {
    category: "Operations",
    number: "01",
    title: "Warehouse Inventory Reporting",
    desc: "A practical reporting workflow for tracking goods received, stock issued, returns and closing balances. The focus is accurate records, traceable movements and a clearer view of warehouse stock.",
    tags: ["Advanced Excel", "Inventory control", "Reconciliation"],
    visual: "inventory",
  },
  {
    category: "IT & Infrastructure",
    number: "02",
    title: "IT Support & Network Operations",
    desc: "Hands-on support for everyday workplace technology: diagnosing device and connectivity issues, configuring computers and printers, and helping users return to work with minimal disruption.",
    tags: ["Windows", "LAN/WAN", "Helpdesk"],
    visual: "network",
  },
  {
    category: "Web & Digital",
    number: "03",
    title: "Verdant World Digital Presence",
    desc: "Social media coordination and visual content for a real-estate business. Work included managing brand pages, preparing property-focused graphics and short-form content, and supporting audience engagement.",
    tags: ["Social media", "Content design", "Meta Business Suite"],
    visual: "social",
  },
  {
    category: "Web & Digital",
    number: "04",
    title: "Business Websites & Digital Solutions",
    desc: "Website development and administration for business clients, including responsive page layouts, content updates, basic front-end implementation and ongoing site maintenance.",
    tags: ["WordPress", "Responsive design", "Website administration"],
    visual: "web",
    link: "https://www.verdantworld.com.ng/",
    linkLabel: "View live website",
  },
  {
    category: "Web & Digital",
    number: "05",
    title: "MERN Authentication Application",
    desc: "A full-stack authentication project demonstrating a React, Node.js, Express and MongoDB workflow for account access and protected application entry.",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    visual: "web",
    link: "https://auth-project-4lq3.onrender.com/login",
    linkLabel: "View application",
  },
  {
    category: "Web & Digital",
    number: "06",
    title: "Nation Chicks Website",
    desc: "A business website project created to establish a clear online presence and present the organisation's information through a dedicated website.",
    tags: ["Website development", "Responsive design"],
    visual: "web",
    link: "https://nationalchicks-4tg316xio-tolulope-stephen-s-projects.vercel.app/",
    linkLabel: "View website",
  },
  {
    category: "Web & Digital",
    number: "07",
    title: "Branding & Promotional Graphics",
    desc: "Promotional designs from the Zven Service portfolio, including social media flyers, seasonal campaigns, event artwork and branded visual communication.",
    tags: ["Graphic design", "Campaign creatives", "Photoshop"],
    visual: "social",
    link: "https://github.com/BigZaddy0/ZvenDigital",
    linkLabel: "Explore source portfolio",
  },
];

const experience = [
  {
    date: "2026",
    role: "IT Support & Warehouse Officer",
    company: "Integrated Warehousing Service Limited",
    points: [
      "Maintained Excel inventory reports, stock summaries and dashboards.",
      "Checked stock movements across receipts, releases, returns and recorded balances.",
      "Provided day-to-day support for workplace computers, printers, connectivity and business software.",
    ],
  },
  {
    date: "2025 — 2026",
    role: "IT Support Specialist",
    company: "Boffin Engineering & Concrete Solutions",
    points: [
      "Diagnosed and resolved user-reported hardware, software and connectivity problems.",
      "Set up and configured workstations, printers and related peripherals for staff use.",
      "Assisted with LAN connectivity, user access and routine IT support tasks.",
    ],
  },
  {
    date: "2023 — 2025",
    role: "Social Media Manager",
    company: "Verdant World Global Limited",
    points: [
      "Managed the company's Facebook and Instagram presence, maintaining brand pages and supporting consistent communication with its audience.",
      "Created property-focused promotional graphics and social media creatives to communicate real-estate offerings and brand messages.",
      "Supported content planning and digital promotion for a real-estate business, helping maintain an active and coherent online presence.",
      "Contributed to the company's website and wider digital presence through content and visual communication.",
    ],
  },
  {
    date: "2019 — 2020",
    role: "Website Developer / Administrator",
    company: "Zven Service",
    points: [
      "Developed and maintained business websites, working across page structure, responsive layouts, content presentation and website updates.",
      "Delivered digital creative work alongside website projects, including logos, flyers, promotional graphics and motion-ad concepts.",
      "Worked on website implementation and administration, including testing pages and supporting deployment and ongoing updates.",
      "Presented a broader digital-services offering through Zven Service, spanning website development, branding, SEO, social media and email-marketing solutions.",
    ],
  },
];

const expertise = [
  { icon: "01", title: "IT Support & Systems", text: "End-user assistance, hardware and software troubleshooting, workstation setup, printer support and clear issue documentation.", tools: "Windows · Hardware · Microsoft 365" },
  { icon: "02", title: "Networking & Infrastructure", text: "Basic network diagnostics, LAN connectivity support, router and peripheral setup, and troubleshooting common connection problems.", tools: "LAN/WAN · Routers · Printers" },
  { icon: "03", title: "Web & Data", text: "WordPress and Elementor, website hosting and DNS, Google Workspace and Microsoft 365 email administration, front-end fundamentals and Excel reporting.", tools: "WordPress · Hosting/DNS · Google Workspace" },
  { icon: "04", title: "Digital & Creative", text: "Social page management, content scheduling and visual asset production for business communication and promotion.", tools: "Photoshop · Canva · Meta Business Suite" },
];

const projectArtwork: Record<string, { src: string; alt: string }> = {
  inventory: { src: "/projects/inventory-reporting.svg", alt: "Illustrative warehouse stock reporting dashboard" },
  network: { src: "/projects/it-network-support.svg", alt: "Illustrative workplace network and IT support diagram" },
  social: { src: "/projects/verdant-social-content.svg", alt: "Illustrative Verdant World real estate social media content design" },
  web: { src: "/projects/business-websites.svg", alt: "Illustrative responsive business website layout" },
};

function ProjectVisual({ type }: { type: string }) {
  const artwork = projectArtwork[type];
  return <img className="project-artwork" src={artwork.src} alt={artwork.alt} loading="lazy" />;
}

export default function Home() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const visible = projects.filter((project) => filter === "All" || project.category === filter);

  return (
    <main>
      <div className="announcement"><span><i/> OPEN TO IT & DIGITAL OPPORTUNITIES</span><span>NIGERIA <b>·</b> AVAILABLE FOR WORK</span></div>
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Esan Tolulope Stephen home">ESAN<span>.</span></a>
        <nav aria-label="Main navigation"><a href="#about">About</a><a href="#expertise">Expertise</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a href="#resume">Résumé</a><a className="nav-contact" href="#contact">Let’s talk <span>↗</span></a></nav>
      </header>

      <section className="hero section-wrap" id="home">
        <div className="hero-copy">
          <p className="kicker"><span/> IT SUPPORT <b>·</b> SOFTWARE DEVELOPER <b>·</b> SOCIAL MEDIA MANAGER</p>
          <h1>Making technology<br/>work <em>better.</em></h1>
          <p className="hero-intro">I’m <strong>Esan Tolulope Stephen</strong>, an IT Support Specialist and Website &amp; System Administrator. I support users and workplace technology, maintain business websites and help teams keep everyday digital operations running smoothly.</p>
          <div className="hero-actions"><a className="button button-primary" href="#projects">Explore selected work <span>↗</span></a><a className="text-link" href="mailto:esantunechi97@gmail.com">Get in touch <span>↗</span></a></div>
          <div className="hero-meta"><span><i/> Based in Nigeria</span><span>IT support · Website administration · Digital operations</span></div>
        </div>
        <div className="portrait-column">
          <div className="portrait-frame">
            <div className="portrait-placeholder"><span>ET<span>.</span></span><small>PROFILE PHOTO</small></div>
            <Image className="profile-photo" src="/profilepics.png" alt="Portrait of Esan Tolulope Stephen" fill priority sizes="(max-width: 620px) 85vw, (max-width: 850px) 40vw, 420px" quality={75} onError={(event) => { event.currentTarget.style.display = "none"; }} />
            <div className="portrait-label"><b>Esan Tolulope Stephen</b><span>IT SUPPORT &amp; DIGITAL TECHNOLOGY</span></div>
          </div>
          <div className="portrait-note"><span>01 / 04</span><span>TECHNOLOGY WITH PURPOSE</span></div>
        </div>
        <div className="hero-index">PORTFOLIO <span>2026</span></div>
      </section>

      <section className="intro-strip"><div className="section-wrap strip-inner"><span>MY APPROACH</span><p>Practical problem-solving. Reliable systems. <em>Useful digital experiences.</em></p><span>SCROLL TO EXPLORE ↓</span></div></section>

      <section className="section-wrap content-section about-section" id="about">
        <div className="section-heading"><p className="kicker">01 / ABOUT ME</p><h2>Practical IT support.<br/><em>Thoughtful digital work.</em></h2></div>
        <div className="about-copy"><p>I bring together hands-on IT support, website administration and digital operations. My work has included resolving everyday technology issues, supporting workplace connectivity, maintaining stock reports and creating digital content and business websites.</p><p>I value clear communication and dependable execution. Whether I’m helping a colleague solve a technical issue, checking inventory movements or updating a business website, I focus on making the task easier to understand and complete.</p><div className="about-foot"><span>CURIOUS BY NATURE</span><span>FOCUSED ON GETTING THINGS WORKING</span></div></div>
      </section>

      <section className="expertise-section" id="expertise"><div className="section-wrap content-section"><div className="section-heading"><p className="kicker">02 / AREAS OF EXPERTISE</p><h2>What I bring<br/>to a team.</h2></div><div className="expertise-grid">{expertise.map((item) => <article className="expertise-card" key={item.title}><span className="card-number">{item.icon}</span><h3>{item.title}</h3><p>{item.text}</p><div>{item.tools}</div></article>)}</div></div></section>

      <section className="section-wrap content-section experience-section" id="experience"><div className="section-heading"><p className="kicker">03 / EXPERIENCE</p><h2>Where I’ve<br/><em>contributed.</em></h2><p className="heading-note">Experience across user support, workplace technology, stock reporting, website delivery and social media content.</p></div><div className="timeline">{experience.map((item, index) => <article className="timeline-item" key={item.company}><div className="timeline-date"><span>0{index + 1}</span>{item.date}</div><div className="timeline-content"><h3>{item.role}</h3><p className="company-name">{item.company}</p><ul>{item.points.map((point) => <li key={point}>{point}</li>)}</ul></div></article>)}</div></section>

      <section className="projects-section" id="projects"><div className="section-wrap content-section"><div className="projects-heading"><div><p className="kicker">04 / SELECTED WORK</p><h2>Projects &amp; practical<br/><em>work.</em></h2></div><p>A selection of work drawn from my previous portfolio and project history: business websites, a full-stack authentication build, real-estate digital content and brand graphics.</p></div><div className="filter-row" aria-label="Filter projects">{filters.map((item) => <button type="button" className={filter === item ? "filter active" : "filter"} onClick={() => setFilter(item)} key={item}>{item}</button>)}</div><div className="project-grid">{visible.map((project) => <article className="project-card" key={project.title}><div className="project-visual-wrap"><ProjectVisual type={project.visual}/><span className="project-number">{project.number} / 07</span></div><div className="project-info"><div className="project-category">{project.category}</div><h3>{project.title}</h3><p>{project.desc}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>{"link" in project && project.link ? <a className="project-link" href={project.link} target="_blank" rel="noreferrer">{project.linkLabel ?? "View project"} ↗</a> : null}</div></article>)}</div><p className="project-disclaimer">Some project cards use illustrative artwork rather than original project screenshots. Links open the available live projects or source portfolio; where a project is no longer hosted, the repository provides the available reference.</p></div></section>

      <section className="section-wrap content-section education-section" id="education"><div><p className="kicker">05 / EDUCATION &amp; CERTIFICATION</p><h2>Built on a foundation<br/>of <em>engineering.</em></h2><p className="education-intro">My formal training in computer and electrical engineering gave me a grounding in technical systems, structured problem-solving and the fundamentals behind the technology I support and build.</p></div><div className="education-list"><article><span>HIGHER NATIONAL DIPLOMA · 2023</span><h3>HND — Computer / Electrical Engineering</h3><p>Ogun State Institute of Technology, Igbesa</p></article><article><span>NATIONAL DIPLOMA · 2019</span><h3>OND — Computer / Electrical Engineering</h3><p>Ogun State Institute of Technology, Igbesa</p></article><article><span>SECONDARY EDUCATION · 2017</span><h3>West Africa Senior School Certificate (WAEC)</h3><p>Camp David Senior Model College</p></article><article><span>PROFESSIONAL CERTIFICATION · 2019</span><h3>IT Essentials</h3><p>Cisco Networking Academy</p></article></div></section>\n\n      <section className="resume-section" id="resume"><div className="section-wrap resume-inner"><div className="resume-title"><p className="kicker">06 / MY RÉSUMÉ</p><h2>Experience, skills<br/>and <em>education.</em></h2><p>This résumé overview brings together my professional background and technical capabilities. For a PDF copy, contact me directly.</p><a className="button button-primary" href="mailto:esantunechi97@gmail.com?subject=Request%20for%20CV">Request PDF résumé <span>↗</span></a></div><div className="resume-document"><div className="resume-doc-head"><div><h3>Esan Tolulope Stephen</h3><p>IT Support Specialist | Website &amp; System Administrator</p></div><span>CURRICULUM VITAE</span></div><div className="resume-doc-contact">+234 812 266 9115 <b>·</b> esantunechi97@gmail.com <b>·</b> Ogun State, Nigeria</div><div className="resume-doc-block"><h4>PROFESSIONAL SUMMARY</h4><p>IT professional with 5+ years of experience supporting end users, troubleshooting hardware and software, maintaining LAN/WAN environments, administering business websites and working with operational data. Skilled in Windows administration, network diagnostics, system configuration, database management, Excel reporting and technical documentation.</p></div><div className="resume-doc-block"><h4>WORK EXPERIENCE</h4><article><b>IT Support &amp; Warehouse Officer</b><span>Integrated Warehousing Service Limited · 2026</span><p>Maintained Excel inventory reports, stock summaries and dashboards; reviewed receipts, releases, returns and balances; reconciled records and supported workplace computers, printers, connectivity and business software.</p></article><article><b>IT Support Specialist</b><span>Boffin Engineering &amp; Concrete Solutions · 2025–2026</span><p>Resolved hardware, software and network support requests; configured workstations and peripherals; supported LAN infrastructure, user accounts, access controls and technical documentation.</p></article><article><b>Social Media Manager</b><span>Verdant World Global Limited · 2023–2025</span><p>Managed social media strategy and brand pages; produced property-focused graphics and short-form content; planned content calendars, managed Meta campaigns, monitored analytics and coordinated digital promotion.</p></article><article><b>Website Developer / Administrator</b><span>Zven Service · 2019–2020</span><p>Developed and maintained responsive business websites and software solutions; worked on website structure, content, branding and graphic design; tested, deployed and maintained client-facing digital solutions.</p></article></div><div className="resume-doc-block"><h4>TECHNICAL SKILLS</h4><p>IT helpdesk and end-user support · Windows administration · LAN/WAN diagnostics · Workstation and printer setup · Microsoft Office and advanced Excel · SQL and NoSQL databases · WordPress and Elementor · Website development and administration · Hosting and DNS · Google Workspace and Microsoft 365 · Photoshop and Canva · Social media management.</p></div><div className="resume-doc-block resume-doc-education"><h4>EDUCATION &amp; CERTIFICATION</h4><p><b>HND, Computer / Electrical Engineering</b> — Ogun State Institute of Technology, Igbesa (2023)</p><p><b>OND, Computer / Electrical Engineering</b> — Ogun State Institute of Technology, Igbesa (2019)</p><p><b>WAEC</b> — Camp David Senior Model College (2017)</p><p><b>Cisco IT Essentials</b> — Cisco Networking Academy (2019)</p></div></div></div></section>

      <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><p className="kicker">LET’S CONNECT</p><h2>Have a role or project<br/>in mind? <em>Let’s talk.</em></h2><p>I’m interested in opportunities where I can contribute to IT support, systems and website administration, digital operations and practical technical problem-solving.</p><div className="contact-methods"><a className="contact-email" href="mailto:esantunechi97@gmail.com">esantunechi97@gmail.com <span>↗</span></a><a className="contact-phone" href="tel:+2348122669115">+234 812 266 9115 <span>↗</span></a></div><div className="contact-bottom"><span>ESAN TOLULOPE STEPHEN · NIGERIA</span><div><a href="https://github.com/BigZaddy0" target="_blank" rel="noreferrer">GitHub ↗</a><a href="https://esantolulope.vercel.app/" target="_blank" rel="noreferrer">Previous portfolio ↗</a></div></div></div></section>
      <footer className="site-footer"><span>© {new Date().getFullYear()} Esan Tolulope Stephen</span><span>BUILT WITH CARE · NEXT.JS</span><a href="#home">BACK TO TOP ↑</a></footer>
    </main>
  );
}
