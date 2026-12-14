import { useEffect, useRef, useState } from 'react'
import {
  FiArrowDown,
  FiArrowUpRight,
  FiCode,
  FiFileText,
  FiMapPin,
  FiPrinter,
  FiX,
} from 'react-icons/fi'
import { SiJavascript, SiReact, SiNodedotjs } from 'react-icons/si'
import { LuMouse } from 'react-icons/lu'
import portrait from '../image/rovic-3d.webp'
import { Bio, WorkEntries, SkillList, Address } from './Profile'

const resume = import.meta.env.VITE_REACT_RESUME
const tiles = [
  [SiJavascript, 'js', 'I like Javascript ❤️'],
  [SiReact, 'react', "I'm Good at React 🦄"],
  [SiNodedotjs, 'node', 'I enjoy working with Node Js 👍🏼'],
]

function Portrait() {
  const scene = useRef(null)
  const [tip, setTip] = useState(null)
  useEffect(() => {
    if (!tip) return
    const timer = setTimeout(() => setTip(null), 3000)
    return () => clearTimeout(timer)
  }, [tip])

  useEffect(() => {
    const motion = matchMedia('(prefers-reduced-motion: reduce)')
    let dispose,
      closed = false
    async function start() {
      dispose?.()
      if (motion.matches) return
      try {
        const { createOrbit } = await import('../orbit')
        if (!closed && !motion.matches) dispose = createOrbit(scene.current)
      } catch {
        // The static orbit, portrait, and controls also work without WebGL.
      }
    }
    start()
    motion.addEventListener('change', start)
    return () => {
      closed = true
      motion.removeEventListener('change', start)
      dispose?.()
    }
  }, [])

  return (
    <div className="art" ref={scene}>
      <div className="orbits" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <img
        className="portrait"
        src={portrait}
        alt="Rovic"
        width="1100"
        height="1100"
        fetchPriority="high"
      />
      {tiles.map(([Icon, name, text]) => (
        <button
          className={'target ' + name}
          key={name}
          aria-label={text}
          aria-pressed={tip === text}
          onClick={() => setTip(tip === text ? null : text)}
        >
          <span className="tile">
            <Icon />
          </span>
        </button>
      ))}
      <span className="target code" aria-hidden="true">
        <span className="tile">
          <FiCode />
        </span>
      </span>
      <span className="hint" role="status">
        {tip}
      </span>
    </div>
  )
}

function Resume() {
  const modal = useRef(null)
  if (resume)
    return (
      <a className="btn" target="_blank" rel="noreferrer" href={resume}>
        Resume <FiArrowUpRight />
      </a>
    )
  return (
    <>
      <button className="btn" onClick={() => modal.current.showModal()}>
        Resume <FiFileText />
      </button>
      <dialog
        ref={modal}
        aria-label="Resume"
        className="resume"
        onClick={(e) => {
          if (e.target === modal.current) modal.current.close()
        }}
      >
        <article>
          <div className="dialog-tools">
            <button
              className="icon"
              aria-label="Print resume"
              onClick={() => {
                modal.current.querySelectorAll('details').forEach((job) => {
                  job.open = true
                })
                window.print()
              }}
            >
              <FiPrinter />
            </button>
            <button className="icon" aria-label="Close resume" onClick={() => modal.current.close()}>
              <FiX />
            </button>
          </div>
          <h2>Rovic</h2>
          <h3>Web Developer</h3>
          <Address />
          <Bio />
          <h3>Work</h3>
          <WorkEntries expanded />
          <h3>Skills</h3>
          <SkillList />
        </article>
      </dialog>
    </>
  )
}

export default function Home({ socials }) {
  return (
    <section id="home" aria-labelledby="intro">
      <div className="wrap landing">
        <div className="hero">
          <div className="intro">
            <p className="hello">
              Hi <span>👋</span>,
            </p>
            <h1 id="intro">
              I'm <strong>Rovic</strong>
              <br />
              Web Developer
            </h1>
            <div className="type">
              <span aria-hidden="true">&gt;_</span>
              <span className="phrases">
                <span>I love web development.</span>
                <span>I Like Coding.</span>
              </span>
            </div>
            <div className="buttons">
              <a className="btn primary" href="#projects">
                My Projects <FiArrowDown />
              </a>
              <Resume />
            </div>
          </div>
          <Portrait />
        </div>
        <div className="hero-end">
          {socials}
          <a href="#about" className="scroll">
            <LuMouse /> Scroll down <FiArrowDown />
          </a>
          <div className="location">
            <FiMapPin /> Nueva Ecija, Philippines
          </div>
        </div>
      </div>
    </section>
  )
}
