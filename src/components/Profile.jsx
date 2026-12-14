import { FiChevronDown, FiMail, FiMapPin, FiPhone, FiCode, FiLayers } from 'react-icons/fi'
import {
  SiHtml5,
  SiCss3,
  SiBootstrap,
  SiJavascript,
  SiTailwindcss,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiGithub,
  SiTypescript,
  SiNextdotjs,
  SiRedux,
  SiJest,
  SiRemix,
  SiShopify,
  SiFigma,
  SiUpwork,
} from 'react-icons/si'
import workstation from '../image/workstation.webp'
import { workExp } from '../experience'

const technologies = [
  ['HTML', SiHtml5, '#ff723f'],
  ['CSS', SiCss3, '#669bff'],
  ['Bootstrap', SiBootstrap, '#a978ff'],
  ['JavaScript', SiJavascript, '#f7df1e'],
  ['Tailwind', SiTailwindcss, '#38bdf8'],
  ['React', SiReact, '#61dafb'],
  ['Node.js', SiNodedotjs, '#8bd36a'],
  ['MongoDB', SiMongodb, '#47bd59'],
  ['GitHub', SiGithub],
  ['TypeScript', SiTypescript, '#509aff'],
  ['Next.js', SiNextdotjs],
  ['Redux', SiRedux, '#b285ff'],
  ['Jest', SiJest, '#fa7896'],
  ['Remix', SiRemix],
  ['Shopify', SiShopify, '#95bf47'],
  ['React-native', SiReact, '#61dafb'],
  ['Figma', SiFigma, '#ff8264'],
]
const employers = [FiCode, SiUpwork, FiLayers]

export function Section({ id, title, number, children }) {
  return (
    <section id={id} className="section" aria-labelledby={id + '-title'}>
      <div className="section-title" data-reveal>
        <span aria-hidden="true">0{number} /</span>
        <h2 id={id + '-title'}>{title}</h2>
      </div>
      {children}
    </section>
  )
}

export function Bio() {
  return (
    <div className="bio">
      <p>
        Hi, I'm <b>Rovic</b>, a Passionate Web Developer with 2 years of professional experience in
        front-end development and growing expertise in back-end and mobile app development.
      </p>
      <p>
        Over the past two years, I’ve worked full-time as a front-end developer while also gaining strong
        back-end skills. I’ve contributed to various full-stack projects and recently served as the main
        developer for a mobile application at my current company.
      </p>
      <p>
        I'm currently expanding my knowledge in mobile development, with a focus on React Native and
        Flutter. I'm excited by the challenge of building seamless, cross-platform experiences that users
        love.
      </p>
      <p>
        Outside of work, I take on freelance projects as a front-end and full-stack developer to continue
        sharpening my skills and gain broader experience in real-world applications.
      </p>
    </div>
  )
}

export function About() {
  return (
    <Section id="about" title="About" number="1">
      <div className="about" data-reveal>
        <div className="desk">
          <img src={workstation} loading="lazy" alt="" width="1000" height="800" />
        </div>
        <Bio />
      </div>
    </Section>
  )
}

export function WorkEntries({ expanded = false }) {
  return (
    <div className="jobs">
      {workExp.map(({ companyName, startDate, endDate, position, description }, i) => {
        const Icon = employers[i]
        return (
          <details key={companyName} open={expanded || i === 0}>
            <summary>
              <span className="company-icon">
                <Icon />
              </span>
              <span className="job">
                {companyName}
                <small>{position}</small>
              </span>
              <span className="dates">
                {startDate} - {endDate}
              </span>
              <FiChevronDown />
            </summary>
            <p>{description}</p>
          </details>
        )
      })}
    </div>
  )
}

export function Work() {
  return (
    <Section id="experience" title="Work" number="2">
      <div data-reveal>
        <WorkEntries />
      </div>
    </Section>
  )
}

export function SkillList() {
  return (
    <ul className="skills">
      {technologies.map(([label, Icon, color]) => (
        <li key={label} style={{ '--brand': color }}>
          <Icon aria-hidden="true" />
          {label}
        </li>
      ))}
    </ul>
  )
}

export function Skills() {
  return (
    <Section id="skills" title="Skills" number="3">
      <div data-reveal>
        <p className="comment">//This is the TECHNOLOGY I've worked with 🧑‍💻</p>
        <SkillList />
      </div>
    </Section>
  )
}

export const email = 'rovicdelrosario01@gmail.com'
export function Address() {
  return (
    <address>
      <a href="tel:+639152667298">
        <FiPhone /> +639152667298
      </a>
      <a href={'mailto:' + email}>
        <FiMail /> {email}
      </a>
      <span>
        <FiMapPin /> Nueva Ecija, Philippines
      </span>
    </address>
  )
}
