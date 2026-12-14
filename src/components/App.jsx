import { useEffect, useRef, useState } from 'react'
import { FiArrowUpRight, FiArrowUp, FiMoon, FiSun, FiMenu, FiX } from 'react-icons/fi'
import { FaGithub, FaLinkedinIn, FaFacebookF, FaDiscord, FaUpwork } from 'react-icons/fa6'
import Home from './Home'
import { About, Work, Skills } from './Profile'
import Projects from './Projects'
import Contact from './Contact'

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['experience', 'Work'],
  ['skills', 'Skills'],
  ['projects', 'Projects'],
  ['contact', 'Contact'],
]

const socials = [
  [FaGithub, 'GitHub', 'https://github.com/DelrosarioRovic'],
  [FaLinkedinIn, 'LinkedIn', 'https://www.linkedin.com/in/rovic-del-rosario-a04542244/'],
  [FaFacebookF, 'Facebook', 'https://web.facebook.com/profile.php?id=100009115651018'],
  [FaDiscord, 'Discord', 'https://discord.com/channels/@me/725912639879774208'],
  [FaUpwork, 'Upwork', 'https://www.upwork.com/freelancers/~01365352d78355d485?viewMode=1'],
]

function Socials() {
  return (
    <div className="socials">
      {socials.map(([Icon, name, url]) => (
        <a key={name} href={url} target="_blank" rel="noreferrer" aria-label={name} title={name}>
          <Icon />
        </a>
      ))}
    </div>
  )
}

function Header() {
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false)
  const [light, setLight] = useState(() => {
    try {
      return localStorage.getItem('theme') === 'light'
    } catch {
      return false
    }
  })
  const toggle = useRef(null)
  useEffect(() => {
    document.documentElement.dataset.theme = light ? 'light' : 'dark'
    try {
      localStorage.setItem('theme', light ? 'light' : 'dark')
    } catch {
      // Theme changes still work for this visit if storage is disabled.
    }
  }, [light])

  useEffect(() => {
    const sections = links.map(([id]) => document.getElementById(id))
    function update() {
      const end = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 2
      const current = sections.filter((el) => el.getBoundingClientRect().top <= innerHeight * 0.33).pop()
      setActive(end ? 'contact' : current?.id || 'home')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [])

  function closeMenu(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header
      onKeyDown={closeMenu}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false)
      }}
    >
      <div className="wrap bar">
        <a className="brand" href="#home" aria-label="Rovic home" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 74 40" aria-hidden="true">
            <path
              fill="none"
              stroke="var(--accent)"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m14 9-11 11 11 11M60 9l11 11-11 11"
            />
            <path
              fill="currentColor"
              d="M21 4h13a10 10 0 0 1 5 19l7 13h-9l-8-16v16h-8zm8 7v7h5a3.5 3.5 0 0 0 0-7z"
            />
            <path d="M45 36 55 4" stroke="var(--accent)" strokeWidth="4" />
          </svg>
        </a>
        <button
          className="menu icon"
          aria-label={open ? 'Close menu' : 'Open menu'}
          ref={toggle}
          aria-expanded={open}
          aria-controls="navigation"
          onClick={() => setOpen(!open)}
        >
          {open ? <FiX /> : <FiMenu />}
        </button>
        <nav id="navigation" aria-label="Main" className={open ? 'open' : ''}>
          {links.slice(0, -1).map(([id, label]) => (
            <a
              key={id}
              href={'#' + id}
              onClick={() => setOpen(false)}
              aria-current={id === active ? 'location' : undefined}
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="actions">
          <button
            className="icon theme"
            aria-label={light ? 'Dark theme' : 'Light theme'}
            onClick={() => setLight(!light)}
          >
            {light ? <FiMoon /> : <FiSun />}
          </button>
          <a
            className="btn contact-link"
            href="#contact"
            onClick={() => setOpen(false)}
            aria-current={active === 'contact' ? 'location' : undefined}
          >
            Contact <FiArrowUpRight />
          </a>
        </div>
      </div>
    </header>
  )
}

export default function App() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          entry.target.classList.add('arrive')
          observer.unobserve(entry.target)
        }
      },
      { rootMargin: '0px 0px -5%' },
    )
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el))
    if (window.location.hash)
      document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' })
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Header />
      <main>
        <Home socials={<Socials />} />
        <div className="wrap">
          <About />
          <Work />
          <Skills />
          <Projects />
          <Contact />
        </div>
      </main>
      <footer className="wrap">
        <div>
          2023 © Rovic <span>All Rights Reserved.</span>
        </div>
        <Socials />
        <a href="https://github.com/DelrosarioRovic/Portfolio">
          GitHub Source Code <FiArrowUpRight />
        </a>
        <a className="icon" href="#home" aria-label="Back to top">
          <FiArrowUp />
        </a>
      </footer>
    </>
  )
}
