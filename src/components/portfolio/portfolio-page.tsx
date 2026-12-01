import { useEffect, useState, type KeyboardEvent } from "react";
import {
  Activity,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  ArrowUpRight,
  Award,
  BrainCircuit,
  BriefcaseBusiness,
  Check,
  Code2,
  Copy,
  Cpu,
  Download,
  Eye,
  ExternalLink,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  MapPin,
  Menu,
  Moon,
  PawPrint,
  Radio,
  Satellite,
  ScanEye,
  Terminal,
  Trophy,
  Sun,
  X,
  type LucideIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { portfolioAssets } from "./portfolio-assets";
import {
  additionalLearning,
  awards,
  certificateGroups,
  certificates,
  contact,
  education,
  eventPhotos,
  languages,
  portfolioNavigation,
  projects,
  skills,
  type Certificate,
  type PortfolioProject,
} from "./portfolio-data";

const skillIcons: Record<(typeof skills)[number]["icon"], LucideIcon> = {
  code: Code2,
  brain: BrainCircuit,
  eye: Eye,
  satellite: Satellite,
  hardware: Cpu,
  tools: Terminal,
};

const projectIcons: Record<PortfolioProject["icon"], LucideIcon> = {
  paw: PawPrint,
  satellite: Satellite,
  vision: ScanEye,
  health: Activity,
  civic: MapPin,
  voice: Radio,
};

type GalleryPhoto = (typeof eventPhotos)[number];
type Overlay =
  | { kind: "project"; item: PortfolioProject }
  | { kind: "certificate"; item: Certificate }
  | { kind: "photo"; item: GalleryPhoto };

function ExternalIconLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a className="social-link" href={href} target="_blank" rel="noreferrer" aria-label={label}>
      {children}
    </a>
  );
}

export function PortfolioPage() {
  const [activeSection, setActiveSection] = useState("home");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeOverlay, setActiveOverlay] = useState<Overlay | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<string | null>(null);
  const [copyFeedback, setCopyFeedback] = useState("");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current?.target.id) setActiveSection(current.target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: [0, 0.2, 0.5] },
    );

    for (const item of portfolioNavigation) {
      const section = document.getElementById(item.id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    try {
      const savedTheme = window.localStorage.getItem("mathesh-portfolio-theme");
      if (savedTheme === "light") {
        document.documentElement.dataset["theme"] = "light";
        setTheme("light");
        return;
      }
    } catch {
      // The dark theme remains available when browser storage is disabled.
    }

    document.documentElement.dataset["theme"] = "dark";
  }, []);

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    root.dataset["themeTransition"] = "true";
    root.dataset["theme"] = nextTheme;
    setTheme(nextTheme);

    try {
      window.localStorage.setItem("mathesh-portfolio-theme", nextTheme);
    } catch {
      // Theme changes still work for this visit when browser storage is disabled.
    }

    window.setTimeout(() => root.removeAttribute("data-theme-transition"), 220);
  };

  const handleCopyEmail = async () => {
    let copied = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(contact.email);
        copied = true;
      }
    } catch {
      copied = false;
    }

    if (!copied) {
      const temporaryField = document.createElement("textarea");
      temporaryField.value = contact.email;
      temporaryField.setAttribute("readonly", "");
      temporaryField.style.position = "fixed";
      temporaryField.style.opacity = "0";
      document.body.append(temporaryField);
      temporaryField.select();
      copied = document.execCommand("copy");
      temporaryField.remove();
    }

    setCopyFeedback(copied ? "Email address copied." : contact.email);
  };

  const moveOverlay = (direction: -1 | 1) => {
    if (activeOverlay?.kind === "photo") {
      const index = eventPhotos.findIndex((photo) => photo.id === activeOverlay.item.id);
      const next = eventPhotos[(index + direction + eventPhotos.length) % eventPhotos.length];
      if (next) setActiveOverlay({ kind: "photo", item: next });
    }
    if (activeOverlay?.kind === "certificate") {
      const index = certificates.findIndex(
        (certificate) => certificate.id === activeOverlay.item.id,
      );
      const next = certificates[(index + direction + certificates.length) % certificates.length];
      if (next) setActiveOverlay({ kind: "certificate", item: next });
    }
  };

  const handleOverlayKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveOverlay(-1);
    }
    if (event.key === "ArrowRight") {
      event.preventDefault();
      moveOverlay(1);
    }
  };

  const visibleCertificates = selectedProvider
    ? certificates.filter((certificate) => certificate.provider === selectedProvider)
    : [];

  return (
    <div className="portfolio-site">
      <header className="site-header">
        <div className="page-width nav-bar">
          <a className="wordmark" href="#home" onClick={() => setMobileMenuOpen(false)}>
            <span className="wordmark-mark">M</span>
            <span>Mathesh Mithra M</span>
          </a>
          <nav
            id="mobile-navigation"
            className={`main-nav ${mobileMenuOpen ? "is-open" : ""}`}
            aria-label="Main navigation"
          >
            {portfolioNavigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? "nav-link is-active" : "nav-link"}
                aria-current={activeSection === item.id ? "location" : undefined}
                onClick={() => setMobileMenuOpen(false)}
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="nav-actions">
            <Button
              variant="ghost"
              size="icon"
              className="theme-toggle"
              aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              aria-pressed={theme === "light"}
              title={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
              onClick={toggleTheme}
            >
              {theme === "dark" ? <Sun aria-hidden="true" /> : <Moon aria-hidden="true" />}
            </Button>
            <Button
              variant="ghost"
              size="icon"
              className="menu-toggle"
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMobileMenuOpen((open) => !open)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
        </div>
      </header>

      <main>
        <section className="page-width hero-section" id="home" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow">
              <span className="status-dot" /> AI / ML · COMPUTER VISION · IOT
            </p>
            <h1 id="hero-title">
              Mathesh
              <br />
              Mithra M<span className="accent-dot">.</span>
            </h1>
            <p className="hero-statement">
              Building intelligent systems that solve real-world problems.
            </p>
            <p className="hero-description">
              Computer Science Engineering student exploring AI, machine learning and computer
              vision — from self-collected data to models that meet real hardware.
            </p>
            <div className="hero-actions">
              <Button asChild className="button-primary" size="lg">
                <a href="#projects">
                  Explore projects <ArrowDown aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="button-outline">
                <a href={portfolioAssets.resume} target="_blank" rel="noreferrer">
                  View résumé <ExternalLink aria-hidden="true" />
                </a>
              </Button>
              <Button asChild variant="outline" size="lg" className="button-outline">
                <a href={portfolioAssets.resume} download="Mathesh-Mithra-M-Resume.pdf">
                  Download résumé <Download aria-hidden="true" />
                </a>
              </Button>
            </div>
            <div className="hero-socials">
              <ExternalIconLink href={contact.github} label="Open Mathesh's GitHub profile">
                <Github />
              </ExternalIconLink>
              <ExternalIconLink href={contact.linkedin} label="Open Mathesh's LinkedIn profile">
                <Linkedin />
              </ExternalIconLink>
              <a className="hero-email" href={`mailto:${contact.email}`}>
                <Mail /> {contact.email}
              </a>
            </div>
            <div className="hero-facts" aria-label="Portfolio highlights">
              <div>
                <strong>06</strong>
                <span>projects</span>
              </div>
              <div>
                <strong>04</strong>
                <span>first prizes</span>
              </div>
              <div>
                <strong>8.5+</strong>
                <span>CGPA</span>
              </div>
            </div>
          </div>
          <div className="hero-portrait-wrap">
            <div className="portrait-coordinate">09°55' N&nbsp; / &nbsp;78°07' E</div>
            <div className="portrait-frame">
              <img
                className="portrait-image"
                src={portfolioAssets.portrait}
                alt="Portrait of Mathesh Mithra M wearing a white collared shirt."
                fetchPriority="high"
              />
              <span className="portrait-index">MM / 01</span>
            </div>
            <div className="portrait-caption">
              <span>Based in</span>
              <strong>Madurai, India</strong>
            </div>
            <span className="portrait-orbit" aria-hidden="true">
              AI
              <br />/ ML
            </span>
          </div>
          <a className="scroll-hint" href="#about">
            <span>Scroll to explore</span>
            <ArrowDown aria-hidden="true" />
          </a>
        </section>

        <section className="about-section section-band" id="about" aria-labelledby="about-title">
          <div className="page-width">
            <SectionHeading
              index="01"
              eyebrow="A little context"
              title="Curiosity, built into systems."
              id="about-title"
            />
            <div className="about-grid">
              <div className="about-lead">
                <p className="about-intro">
                  I turn ideas into practical systems — gathering the data, building the model, and
                  connecting it to the world around it.
                </p>
                <p>
                  My work sits at the intersection of computer vision, deep learning, embedded
                  hardware and satellite data. I care about the whole path from a useful dataset to
                  a system that can be tested in the real world.
                </p>
                <p>
                  Along the way, I have presented research and prototypes at hackathons, ideathons,
                  paper presentations and poster competitions — earning four first-prize awards.
                </p>
              </div>
              <div className="about-side">
                <div className="about-coordinate-card">
                  <div className="coordinate-line">
                    <MapPin />
                    <span>Location</span>
                    <strong>Madurai, Tamil Nadu</strong>
                  </div>
                  <div className="coordinate-line">
                    <GraduationCap />
                    <span>Current focus</span>
                    <strong>Computer Science · 2028</strong>
                  </div>
                  <div className="coordinate-line">
                    <BriefcaseBusiness />
                    <span>Seeking</span>
                    <strong>AI / ML internship</strong>
                  </div>
                </div>
                <div className="about-topics">
                  <span>Dataset design</span>
                  <span>Transfer learning</span>
                  <span>Object detection</span>
                  <span>Predictive analytics</span>
                  <span>Assistive AI</span>
                  <span>Satellite analysis</span>
                </div>
              </div>
            </div>
            <div className="education-block">
              <div className="subsection-heading">
                <span>Education</span>
                <span className="subsection-rule" />
              </div>
              <div className="education-grid">
                {education.map((item) => (
                  <article className="education-item" key={item.degree}>
                    <div className="education-icon">
                      <GraduationCap aria-hidden="true" />
                    </div>
                    <div>
                      <p className="education-period">{item.period}</p>
                      <h3>{item.degree}</h3>
                      <p className="muted-copy">{item.institution}</p>
                      <p className="education-outcome">{item.outcome}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="experience-section page-width"
          id="experience"
          aria-labelledby="experience-title"
        >
          <SectionHeading
            index="02"
            eyebrow="Experience"
            title="Learning by building."
            id="experience-title"
          />
          <article className="experience-feature">
            <div className="experience-image-wrap">
              <img
                src={portfolioAssets.internship}
                alt="Mathesh at Kampilation Labs during his AI and machine learning internship."
                loading="lazy"
              />
              <span className="image-caption">Kampilation Labs · Madurai</span>
            </div>
            <div className="experience-copy">
              <div className="experience-overline">
                <span>01 / Internship</span>
                <span>Jul 1 – 15, 2026</span>
              </div>
              <h3>AI &amp; ML Intern</h3>
              <p className="experience-company">Kampilation Labs</p>
              <p className="experience-summary">
                Built classifier baselines and prepared reusable image datasets for future model
                development.
              </p>
              <ul className="check-list">
                <li>
                  <Check /> Trained 14-class dog breed models with EfficientNetB0 and MobileNetV2;
                  approximately 94% validation accuracy during the internship.
                </li>
                <li>
                  <Check /> Developed a 52-class cat breed model using EfficientNetB0, reaching
                  approximately 75% accuracy.
                </li>
                <li>
                  <Check /> Collected, curated, validated and preprocessed 300–500 images per class;
                  contributed datasets to shared resources.
                </li>
              </ul>
              <div className="tag-row">
                <span>EfficientNetB0</span>
                <span>MobileNetV2</span>
                <span>Dataset curation</span>
                <span>Transfer learning</span>
              </div>
            </div>
          </article>
        </section>

        <section className="skills-section section-band" id="skills" aria-labelledby="skills-title">
          <div className="page-width">
            <SectionHeading
              index="03"
              eyebrow="Tools & methods"
              title="A toolkit for the full loop."
              id="skills-title"
            />
            <div className="skills-grid">
              {skills.map((group) => {
                const Icon = skillIcons[group.icon];
                return (
                  <article className="skill-group" key={group.title}>
                    <div className="skill-heading">
                      <Icon aria-hidden="true" />
                      <h3>{group.title}</h3>
                    </div>
                    <div className="skill-tags">
                      {group.items.map((skill) => (
                        <span key={skill}>{skill}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section
          className="projects-section page-width"
          id="projects"
          aria-labelledby="projects-title"
        >
          <SectionHeading
            index="04"
            eyebrow="Selected work"
            title="Projects with a point of view."
            id="projects-title"
          />
          <div className="projects-intro">
            <span>Six projects</span>
            <p>Models, sensors and software — built around problems worth solving.</p>
          </div>
          <div className="projects-grid">
            {projects.map((project, index) => {
              const Icon = projectIcons[project.icon];
              return (
                <article className={`project-card project-card-${project.icon}`} key={project.id}>
                  <div className="project-art" aria-hidden="true">
                    <div className="project-art-grid" />
                    <div className="project-art-icon">
                      <Icon />
                    </div>
                    <span className="project-number">0{index + 1}</span>
                    <span className="project-art-label">{project.eyebrow.split(" · ")[0]}</span>
                  </div>
                  <div className="project-content">
                    <p className="project-eyebrow">{project.eyebrow}</p>
                    <h3>{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-metrics">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <div className="project-metric" key={metric.label}>
                          <strong>{metric.value}</strong>
                          <span>{metric.label}</span>
                        </div>
                      ))}
                    </div>
                    <div className="tag-row project-tags">
                      {project.technologies.slice(0, 3).map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>
                    <Button
                      variant="ghost"
                      className="project-detail-button"
                      onClick={() => setActiveOverlay({ kind: "project", item: project })}
                    >
                      View project details <ArrowUpRight aria-hidden="true" />
                    </Button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section
          className="awards-section section-band"
          id="achievements"
          aria-labelledby="awards-title"
        >
          <div className="page-width">
            <SectionHeading
              index="05"
              eyebrow="Recognition"
              title="Ideas that made it out of the lab."
              id="awards-title"
            />
            <div className="awards-highlight">
              <Trophy aria-hidden="true" />
              <strong>4</strong>
              <span>first-prize finishes</span>
              <span className="highlight-divider" />
              <Award aria-hidden="true" />
              <strong>1</strong>
              <span>second-prize finish</span>
            </div>
            <div className="awards-list">
              {awards.map((award) => (
                <article className="award-row" key={award.event}>
                  <span className="award-number">{award.place}</span>
                  <span className="award-result">{award.result}</span>
                  <h3>{award.event}</h3>
                  <p>{award.organizer}</p>
                  <ArrowUpRight className="award-arrow" aria-hidden="true" />
                </article>
              ))}
            </div>
            <div className="event-gallery-block">
              <div className="subsection-heading">
                <span>Event photographs</span>
                <span className="subsection-rule" />
              </div>
              <p className="gallery-note">
                Photographs from the supplied archive. Event-to-award matches are not labelled where
                they are not clearly identified.
              </p>
              <div className="event-gallery">
                {eventPhotos.map((photo, index) => (
                  <button
                    className={`event-photo event-photo-${index + 1}`}
                    key={photo.id}
                    type="button"
                    onClick={() => setActiveOverlay({ kind: "photo", item: photo })}
                    aria-label={`Open event photograph ${index + 1}`}
                  >
                    <img
                      src={photo.src}
                      alt={`Event photograph ${index + 1} from Mathesh's archive.`}
                      loading="lazy"
                    />
                    <span className="photo-index">
                      0{index + 1} <ArrowUpRight aria-hidden="true" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section
          className="certifications-section page-width"
          id="certifications"
          aria-labelledby="certifications-title"
        >
          <SectionHeading
            index="06"
            eyebrow="Credentials"
            title="Learning, made visible."
            id="certifications-title"
          />
          <p className="certification-intro">
            Browse the original certificates by issuing organization.
          </p>
          <div className="certificate-groups">
            {certificateGroups.map((group) => (
              <button
                type="button"
                className={`certificate-group ${selectedProvider === group.provider ? "is-selected" : ""}`}
                key={group.provider}
                onClick={() =>
                  setSelectedProvider((current) =>
                    current === group.provider ? null : group.provider,
                  )
                }
                aria-pressed={selectedProvider === group.provider}
              >
                <img src={group.cover} alt="" loading="lazy" />
                <span className="certificate-group-copy">
                  <strong>{group.provider}</strong>
                  <span>{group.label}</span>
                </span>
                <span className="certificate-count">{group.count.toString().padStart(2, "0")}</span>
              </button>
            ))}
          </div>

          {selectedProvider ? (
            <div className="certificate-gallery" aria-live="polite">
              <div className="subsection-heading">
                <span>{selectedProvider}</span>
                <span className="subsection-rule" />
                <span className="gallery-count">{visibleCertificates.length} certificates</span>
              </div>
              <div className="certificate-grid">
                {visibleCertificates.map((certificate) => (
                  <article className="certificate-card" key={certificate.id}>
                    <button
                      type="button"
                      className="certificate-image-button"
                      onClick={() => setActiveOverlay({ kind: "certificate", item: certificate })}
                      aria-label={`View ${certificate.title}`}
                    >
                      <img
                        src={certificate.image}
                        alt={`${certificate.title} certificate`}
                        loading="lazy"
                      />
                      <span className="certificate-view-mark">
                        <ExternalLink aria-hidden="true" />
                      </span>
                    </button>
                    <div className="certificate-card-copy">
                      <h3>{certificate.title}</h3>
                      <span>{certificate.date}</span>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ) : (
            <p className="certificate-empty-state">
              Select an organization to explore its certificate pages.
            </p>
          )}

          <div className="additional-learning">
            <div className="subsection-heading">
              <span>Also listed on the résumé</span>
              <span className="subsection-rule" />
            </div>
            <div className="additional-learning-list">
              {additionalLearning.map((item) => (
                <div className="learning-line" key={item.provider}>
                  <span>{item.provider}</span>
                  <strong>{item.title}</strong>
                  <small>{item.detail}</small>
                </div>
              ))}
            </div>
            <p className="archive-note">
              Separate certificate files for these items were not included in the archive.
            </p>
          </div>
        </section>

        <section
          className="contact-section section-band"
          id="contact"
          aria-labelledby="contact-title"
        >
          <div className="page-width contact-layout">
            <div className="contact-copy">
              <SectionHeading
                index="07"
                eyebrow="Get in touch"
                title="Let’s build something useful."
                id="contact-title"
              />
              <p>
                Open to conversations about AI, computer vision, applied machine learning and
                internship opportunities.
              </p>
              <div className="contact-primary-actions">
                <Button asChild size="lg" className="button-primary">
                  <a href={`mailto:${contact.email}`}>
                    Write an email <ArrowUpRight />
                  </a>
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  className="button-outline"
                  onClick={handleCopyEmail}
                >
                  {copyFeedback === "Email address copied." ? <Check /> : <Copy />}
                  Copy email
                </Button>
              </div>
              <p className="copy-feedback" role="status" aria-live="polite">
                {copyFeedback}
              </p>
            </div>
            <div className="contact-directory">
              <a
                href={contact.email ? `mailto:${contact.email}` : undefined}
                className="contact-row"
              >
                <span>
                  <Mail /> Email
                </span>
                <strong>{contact.email}</strong>
                <ArrowUpRight />
              </a>
              <a href={contact.github} target="_blank" rel="noreferrer" className="contact-row">
                <span>
                  <Github /> GitHub
                </span>
                <strong>mathesh200-d</strong>
                <ArrowUpRight />
              </a>
              <a href={contact.linkedin} target="_blank" rel="noreferrer" className="contact-row">
                <span>
                  <Linkedin /> LinkedIn
                </span>
                <strong>Mathesh Mithra M</strong>
                <ArrowUpRight />
              </a>
              <a href={contact.website} target="_blank" rel="noreferrer" className="contact-row">
                <span>
                  <ExternalLink /> Website
                </span>
                <strong>matheshmithra.in</strong>
                <ArrowUpRight />
              </a>
              <div className="language-line">
                <span>Languages</span>
                <strong>{languages.join(" · ")}</strong>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="page-width footer-content">
          <a className="wordmark" href="#home">
            <span className="wordmark-mark">M</span>
            <span>Mathesh Mithra M</span>
          </a>
          <span className="footer-focus">AI / ML · Computer Vision</span>
          <div className="footer-links">
            <a href={contact.github} target="_blank" rel="noreferrer">
              GitHub
            </a>
            <a href={contact.linkedin} target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href={`mailto:${contact.email}`}>Email</a>
          </div>
          <span className="copyright">© {new Date().getFullYear()} Mathesh Mithra M</span>
        </div>
      </footer>

      <Button asChild variant="ghost" size="icon" className="back-to-top" aria-label="Back to top">
        <a href="#home">
          <ArrowUp aria-hidden="true" />
        </a>
      </Button>

      <Dialog
        open={activeOverlay !== null}
        onOpenChange={(open) => {
          if (!open) setActiveOverlay(null);
        }}
      >
        <DialogContent className="portfolio-dialog" onKeyDown={handleOverlayKeyDown}>
          {activeOverlay?.kind === "project" && (
            <>
              <DialogHeader>
                <p className="dialog-eyebrow">{activeOverlay.item.eyebrow}</p>
                <DialogTitle>{activeOverlay.item.title}</DialogTitle>
                <DialogDescription>{activeOverlay.item.description}</DialogDescription>
              </DialogHeader>
              <div className="dialog-metrics">
                {activeOverlay.item.metrics.map((metric) => (
                  <div key={metric.label}>
                    <strong>{metric.value}</strong>
                    <span>{metric.label}</span>
                  </div>
                ))}
              </div>
              <ul className="dialog-detail-list">
                {activeOverlay.item.details.map((detail) => (
                  <li key={detail}>{detail}</li>
                ))}
              </ul>
              {activeOverlay.item.note && <p className="project-note">{activeOverlay.item.note}</p>}
              <div className="tag-row">
                {activeOverlay.item.technologies.map((technology) => (
                  <span key={technology}>{technology}</span>
                ))}
              </div>
            </>
          )}
          {activeOverlay?.kind === "certificate" && (
            <>
              <DialogHeader>
                <p className="dialog-eyebrow">
                  {activeOverlay.item.provider} · {activeOverlay.item.date}
                </p>
                <DialogTitle>{activeOverlay.item.title}</DialogTitle>
              </DialogHeader>
              <div className="certificate-lightbox-image">
                <img
                  src={activeOverlay.item.image}
                  alt={`${activeOverlay.item.title} certificate issued by ${activeOverlay.item.provider}.`}
                />
              </div>
              <div className="dialog-actions">
                {activeOverlay.item.sourcePdf && (
                  <Button asChild variant="outline" className="button-outline">
                    <a href={activeOverlay.item.sourcePdf} target="_blank" rel="noreferrer">
                      Open original PDF <Download aria-hidden="true" />
                    </a>
                  </Button>
                )}
                <Button
                  variant="ghost"
                  className="dialog-step"
                  onClick={() => moveOverlay(-1)}
                  aria-label="Previous certificate"
                >
                  <ArrowLeft />
                </Button>
                <Button
                  variant="ghost"
                  className="dialog-step"
                  onClick={() => moveOverlay(1)}
                  aria-label="Next certificate"
                >
                  <ArrowRight />
                </Button>
              </div>
            </>
          )}
          {activeOverlay?.kind === "photo" && (
            <>
              <DialogHeader>
                <p className="dialog-eyebrow">Event photograph</p>
                <DialogTitle>From the portfolio archive</DialogTitle>
                <DialogDescription>
                  Event-to-award matches are not labelled where they are not clearly identified.
                </DialogDescription>
              </DialogHeader>
              <div className="event-lightbox-image">
                <img
                  src={activeOverlay.item.src}
                  alt="Event group photograph from Mathesh's archive."
                />
              </div>
              <div className="dialog-actions">
                <Button
                  variant="ghost"
                  className="dialog-step"
                  onClick={() => moveOverlay(-1)}
                  aria-label="Previous photograph"
                >
                  <ArrowLeft />
                </Button>
                <Button
                  variant="ghost"
                  className="dialog-step"
                  onClick={() => moveOverlay(1)}
                  aria-label="Next photograph"
                >
                  <ArrowRight />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function SectionHeading({
  index,
  eyebrow,
  title,
  id,
}: {
  index: string;
  eyebrow: string;
  title: string;
  id: string;
}) {
  return (
    <div className="section-heading">
      <span className="section-index">{index}</span>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
    </div>
  );
}
