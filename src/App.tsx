import { useEffect, useState } from 'react'
import {
  AnimatePresence,
  motion,
  MotionConfig,
  useReducedMotion,
} from 'framer-motion'
import {
  ArrowDown,
  ArrowDownRight,
  ArrowRight,
  ArrowUp,
  BriefcaseBusiness,
  Check,
  Code2,
  ExternalLink,
  Github,
  Instagram,
  Laptop,
  Linkedin,
  MapPin,
  Menu,
  Moon,
  Palette,
  Sparkles,
  Sun,
  Wrench,
  X,
} from 'lucide-react'
import {
  experience,
  navigation,
  profile,
  projects,
  skillGroups,
  socialLinks,
} from './data/portfolio'

const spring = { type: 'spring', stiffness: 360, damping: 23 } as const

const reveal = {
  hidden: { opacity: 0, y: 22 },
  visible: { opacity: 1, y: 0 },
}

function AnimatedLink({
  href,
  children,
  className,
  external = false,
}: {
  href: string
  children: React.ReactNode
  className: string
  external?: boolean
}) {
  return (
    <motion.a
      href={href}
      className={className}
      whileHover={{ scale: 1.035, y: -2 }}
      whileTap={{ scale: 0.965 }}
      transition={spring}
      {...(external
        ? { target: '_blank', rel: 'noreferrer' }
        : {})}
    >
      {children}
    </motion.a>
  )
}

function SectionHeading({
  eyebrow,
  title,
  description,
  number,
}: {
  eyebrow: string
  title: string
  description: string
  number: string
}) {
  return (
    <motion.div
      className="section-heading"
      variants={reveal}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
    >
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        <p>{description}</p>
      </div>
      <span className="section-number">{number}</span>
    </motion.div>
  )
}

function SocialIcon({ icon }: { icon: string }) {
  if (icon === 'github') return <Github aria-hidden="true" />
  if (icon === 'linkedin') return <Linkedin aria-hidden="true" />
  return <Instagram aria-hidden="true" />
}

function App() {
  const prefersReducedMotion = useReducedMotion()
  const [activeSection, setActiveSection] = useState('home')
  const [menuOpen, setMenuOpen] = useState(false)
  const [lightMode, setLightMode] = useState(false)

  useEffect(() => {
    const sections = navigation
      .map(({ href }) => document.querySelector(href))
      .filter((section): section is Element => section !== null)
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible?.target.id) setActiveSection(visible.target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.25, 0.5] },
    )
    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    document.documentElement.dataset.theme = lightMode ? 'light' : 'dark'
  }, [lightMode])

  const transition = prefersReducedMotion
    ? { duration: 0 }
    : { duration: 0.55, ease: [0.22, 1, 0.36, 1] as const }

  return (
    <MotionConfig reducedMotion="user">
      <div className="site-shell">
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="Nako, home">
            <span className="wordmark-mark">n.</span>
            <span>nako<span className="wordmark-dot">/</span>portfolio</span>
          </a>
          <nav className="desktop-nav" aria-label="Main navigation">
            {navigation.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className={activeSection === href.slice(1) ? 'active' : ''}
                aria-current={activeSection === href.slice(1) ? 'location' : undefined}
              >
                {label}
              </a>
            ))}
          </nav>
          <div className="header-actions">
            <motion.button
              className="theme-toggle icon-button"
              type="button"
              onClick={() => setLightMode((value) => !value)}
              aria-label={`Switch to ${lightMode ? 'dark' : 'light'} mode`}
              title={`Switch to ${lightMode ? 'dark' : 'light'} mode`}
              whileHover={{ scale: 1.08, rotate: 8 }}
              whileTap={{ scale: 0.92 }}
              transition={spring}
            >
              {lightMode ? <Moon size={18} /> : <Sun size={18} />}
            </motion.button>
            <a className="header-contact" href="#contact">
              Let’s talk <ArrowDownRight size={15} />
            </a>
            <motion.button
              className="menu-toggle icon-button"
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              whileTap={{ scale: 0.92 }}
              transition={spring}
            >
              {menuOpen ? <X size={19} /> : <Menu size={19} />}
            </motion.button>
          </div>
        </header>

        <AnimatePresence>
          {menuOpen && (
            <motion.nav
              id="mobile-navigation"
              className="mobile-nav"
              aria-label="Mobile navigation"
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={transition}
            >
              {navigation.map(({ label, href }) => (
                <a
                  key={href}
                  href={href}
                  className={activeSection === href.slice(1) ? 'active' : ''}
                  onClick={() => setMenuOpen(false)}
                >
                  {label}<ArrowRight size={16} />
                </a>
              ))}
            </motion.nav>
          )}
        </AnimatePresence>

        <main id="main">
          <section className="hero section-wrap" id="home">
            <motion.div
              className="hero-copy"
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: {
                  transition: { staggerChildren: prefersReducedMotion ? 0 : 0.11 },
                },
              }}
            >
              <motion.div className="availability" variants={reveal} transition={transition}>
                <span className="availability-dot" />
                A curious mind, always learning
              </motion.div>
              <motion.p className="hero-kicker" variants={reveal} transition={transition}>
                HELLO, I’M {profile.nickname.toUpperCase()}
              </motion.p>
              <motion.h1 variants={reveal} transition={transition}>
                Vincent
                <br />
                <span>Norbert Ho</span>
                <i>.</i>
              </motion.h1>
              <motion.div className="hero-role" variants={reveal} transition={transition}>
                <span className="role-line" />
                <span>{profile.role}</span>
                <span className="role-divider">/</span>
                <MapPin size={14} aria-hidden="true" />
                <span>{profile.location}</span>
              </motion.div>
              <motion.p className="hero-intro" variants={reveal} transition={transition}>
                Technology student, aspiring builder, and believer that
                thoughtful details make a difference.
              </motion.p>
              <motion.div className="hero-actions" variants={reveal} transition={transition}>
                <AnimatedLink href="#projects" className="button button-primary">
                  Explore my work <ArrowDown size={16} />
                </AnimatedLink>
                <a className="text-link" href="#about">
                  A little about me <ArrowDownRight size={16} />
                </a>
              </motion.div>
              <motion.div className="hero-socials" variants={reveal} transition={transition}>
                <span>FIND ME ON</span>
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={link.label}
                    title={link.label}
                  >
                    <SocialIcon icon={link.icon} />
                  </a>
                ))}
                <span className="social-rule" />
                <span className="hero-location">Indonesia · UTC+7</span>
              </motion.div>
            </motion.div>

            <motion.div
              className="hero-visual"
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.2 }}
            >
              <div className="hero-photo-card">
                <div className="photo-grid" aria-hidden="true" />
                <span className="photo-index">01 / THE PERSON</span>
                <img
                  src={profile.portrait}
                  alt="Vincent Norbert Ho smiling and giving a thumbs-up"
                  fetchPriority="high"
                />
                <div className="photo-caption">
                  <span className="caption-avatar">N</span>
                  <span>
                    <strong>Vincent Norbert Ho</strong>
                    <small>Call me Nako</small>
                  </span>
                  <span className="photo-caption-sparkle">✳</span>
                </div>
              </div>
              <motion.div
                className="floating-note"
                animate={prefersReducedMotion ? undefined : { y: [0, -7, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              >
                <span className="note-spark">✳</span>
                <span>Curiosity is my<br />favorite superpower.</span>
              </motion.div>
              <span className="visual-coordinate">06°12′ S&nbsp; 106°49′ E</span>
            </motion.div>
          </section>

          <section className="intro-strip section-wrap" id="about">
            <motion.div
              className="intro-label"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.4 }}
              transition={transition}
            >
              <span className="eyebrow">01 — A LITTLE ABOUT ME</span>
              <span className="intro-decoration">✳</span>
            </motion.div>
            <motion.div
              className="intro-content"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              transition={{ ...transition, delay: prefersReducedMotion ? 0 : 0.1 }}
            >
              <p>
                I’m drawn to the space where{' '}
                <span>technology meets creativity.</span> I’m exploring web
                development, software engineering, and UI/UX—combining what I
                learn to create digital experiences that feel clear, useful,
                and a little more human.
              </p>
              <div className="hobby-row">
                <span>OFF-SCREEN, I’M USUALLY</span>
                {profile.hobbies.map((hobby) => (
                  <span className="hobby-chip" key={hobby}>{hobby}</span>
                ))}
              </div>
            </motion.div>
          </section>

          <section className="section-wrap section-block" id="skills">
            <SectionHeading
              eyebrow="02 — WHAT I BRING"
              title="A curious skillset."
              description="The tools I’ve used so far, practical experience I’ve gained, and qualities I bring to every new challenge."
              number="02"
            />
            <div className="skills-grid">
              {skillGroups.map((group, index) => {
                const Icon =
                  group.icon === 'code'
                    ? Code2
                    : group.icon === 'tool'
                      ? Wrench
                      : Sparkles
                return (
                  <motion.article
                    className={`skill-card skill-card-${index + 1}`}
                    key={group.title}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...transition, delay: prefersReducedMotion ? 0 : index * 0.1 }}
                    whileHover={prefersReducedMotion ? undefined : { y: -5 }}
                  >
                    <div className="skill-card-top">
                      <span className="skill-icon"><Icon size={18} /></span>
                      <span className="skill-count">{String(index + 1).padStart(2, '0')}</span>
                    </div>
                    <h3>{group.title}</h3>
                    <p className="skill-subtitle">{group.subtitle}</p>
                    <div className="tag-list">
                      {group.skills.map((skill) => (
                        <span className="skill-tag" key={skill}>{skill}</span>
                      ))}
                    </div>
                  </motion.article>
                )
              })}
            </div>
            <p className="skills-footnote">
              <Check size={14} /> Technical skills shown here reflect my public project and internship experience.
            </p>
          </section>

          <section className="projects-section section-block" id="projects">
            <div className="section-wrap">
              <SectionHeading
                eyebrow="03 — SELECTED WORK"
                title="Small steps, real projects."
                description="A project I can share publicly today. I’m always learning and building what comes next."
                number="03"
              />
              <div className="projects-grid">
                {projects.map((project, index) => (
                  <motion.article
                    className={`project-card project-${project.accent}`}
                    key={project.title}
                    variants={reveal}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ ...transition, delay: prefersReducedMotion ? 0 : index * 0.1 }}
                  >
                    <div className="project-preview">
                      <div className="browser-bar">
                        <span /><span /><span />
                        <div className="browser-address">mini-project / dashboard</div>
                        <span className="browser-lock"><Check size={10} /></span>
                      </div>
                      <div className="mock-dashboard">
                        <div className="mock-sidebar">
                          <span className="mock-brand">n<span>.</span></span>
                          <span className="mock-nav active"><span />Dashboard</span>
                          <span className="mock-nav"><span />Profile</span>
                          <span className="mock-nav"><span />Settings</span>
                          <div className="mock-side-bottom"><span />Log out</div>
                        </div>
                        <div className="mock-main">
                          <div className="mock-topline"><span>Good morning 👋</span><span className="mock-avatar">V</span></div>
                          <strong className="mock-title">Your dashboard</strong>
                          <div className="mock-welcome">
                            <span>WELCOME BACK</span>
                            <b>Make something<br />great today.</b>
                            <span className="mock-welcome-mark">✳</span>
                          </div>
                          <div className="mock-cards">
                            <span><i />Personal profile</span><span><i />Quick settings</span>
                          </div>
                          <div className="mock-bottom-lines"><i /><i /><i /></div>
                        </div>
                      </div>
                      <span className="preview-caption">ILLUSTRATIVE PREVIEW · NOT A SCREENSHOT</span>
                    </div>
                    <div className="project-details">
                      <div className="project-meta">
                        <span>{project.category}</span>
                        <span className="project-year">FRONTEND MINI PROJECT</span>
                      </div>
                      <h3>{project.title}</h3>
                      <p>{project.description}</p>
                      <div className="project-bottom">
                        <div className="tag-list project-tags">
                          {project.technologies.map((technology) => (
                            <span className="skill-tag" key={technology}>{technology}</span>
                          ))}
                        </div>
                        <div className="project-links">
                          <a
                            href={project.repository}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="View Frontend Mini Project source on GitHub"
                            title="View source"
                          >
                            <Github size={18} />
                          </a>
                          <a
                            href={project.demo}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Open Frontend Mini Project live demo"
                            title="Open live demo"
                          >
                            <ExternalLink size={17} />
                          </a>
                        </div>
                      </div>
                    </div>
                  </motion.article>
                ))}
                <motion.aside
                  className="next-project-card"
                  variants={reveal}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.2 }}
                  transition={transition}
                >
                  <span className="next-project-mark">✳</span>
                  <span className="eyebrow">IN PROGRESS: MY NEXT CHAPTER</span>
                  <h3>More ideas<br />are taking shape.</h3>
                  <p>I’ll share new projects here as they’re ready to show.</p>
                  <a href="https://github.com/Nako2105" target="_blank" rel="noreferrer">
                    Follow along on GitHub <ArrowRight size={16} />
                  </a>
                  <span className="next-project-index">02 / ?</span>
                </motion.aside>
              </div>
            </div>
          </section>

          <section className="section-wrap section-block experience-section" id="experience">
            <SectionHeading
              eyebrow="04 — HANDS-ON EXPERIENCE"
              title="Learning by doing."
              description="My first professional step into the world of technology support."
              number="04"
            />
            <motion.article
              className="experience-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              transition={transition}
            >
              <div className="experience-date">
                <span className="experience-icon"><BriefcaseBusiness size={19} /></span>
                <span className="eyebrow">JUL — DEC 2025</span>
                <span className="experience-duration">{experience.duration}</span>
              </div>
              <div className="experience-main">
                <span className="experience-role">{experience.position}</span>
                <h3>{experience.company}</h3>
                <p>{experience.description}</p>
                <div className="responsibility-grid">
                  {experience.responsibilities.map((item) => (
                    <span key={item}><Check size={15} />{item}</span>
                  ))}
                </div>
              </div>
              <div className="experience-stamp"><Laptop size={22} /><span>IT<br />SUPPORT</span></div>
            </motion.article>
            <p className="experience-note">
              Practical problem-solving, patience, and teamwork—lessons I’ll bring to whatever I build next.
            </p>
          </section>

          <section className="section-wrap section-block contact-section" id="contact">
            <motion.div
              className="contact-card"
              variants={reveal}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.25 }}
              transition={transition}
            >
              <div className="contact-orb contact-orb-one" />
              <div className="contact-orb contact-orb-two" />
              <div className="contact-copy">
                <span className="eyebrow">05 — SAY HELLO</span>
                <h2>Good things start<br />with a conversation<i>.</i></h2>
                <p>Have an idea, a project, or just want to connect? I’d be happy to hear from you.</p>
                <div className="contact-socials">
                  {socialLinks.map((link) => (
                    <a href={link.href} target="_blank" rel="noreferrer" key={link.label}>
                      <SocialIcon icon={link.icon} />
                      <span>{link.label}</span>
                      <ArrowUp size={13} className="contact-social-arrow" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="contact-side">
                <div className="contact-emblem"><Palette size={24} /><span>LET’S<br />CREATE</span></div>
                <AnimatedLink
                  href={socialLinks[0].href}
                  className="button button-light"
                  external
                >
                  Connect on GitHub <ArrowUp size={15} />
                </AnimatedLink>
                <span className="contact-side-note">No email listed yet<br />— find me on social instead.</span>
              </div>
              <span className="contact-corner">MAKE SOMETHING MEANINGFUL</span>
            </motion.div>
          </section>
        </main>

        <footer className="site-footer section-wrap">
          <a className="footer-brand" href="#home"><span className="wordmark-mark">n.</span>Vincent Norbert Ho</a>
          <p>Designed and developed with passion by Nako.</p>
          <div className="footer-right">
            <span>© {new Date().getFullYear()} · Built with curiosity</span>
            <div className="footer-socials">
              {socialLinks.map((link) => (
                <a
                  href={link.href}
                  key={link.label}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={link.label}
                  title={link.label}
                >
                  <SocialIcon icon={link.icon} />
                </a>
              ))}
              <a className="back-to-top" href="#home" aria-label="Back to top" title="Back to top">
                <ArrowUp size={16} />
              </a>
            </div>
          </div>
        </footer>
      </div>
    </MotionConfig>
  )
}

export default App
