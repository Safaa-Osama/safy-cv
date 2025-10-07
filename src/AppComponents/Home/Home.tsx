import { FaFacebookF, FaLinkedinIn, FaGithub, FaHtml5, FaCss3Alt, FaReact, FaGitAlt } from 'react-icons/fa'
import { SiJavascript, SiTailwindcss, SiBootstrap, SiTypescript } from 'react-icons/si'
import { MdApi } from 'react-icons/md'
import ProjectsTabs from '../Projects/ProjectsTabs'

export default function Home() {
  const cvUrl = '/cv.pdf'

  const skills = [
    { label: 'HTML5', icon: <FaHtml5 className="text-orange-500" /> },
    { label: 'CSS3', icon: <FaCss3Alt className="text-blue-500" /> },
    { label: 'JavaScript', icon: <SiJavascript className="text-yellow-400" /> },
    { label: 'React', icon: <FaReact className="text-sky-400" /> },
    { label: 'TailwindCSS', icon: <SiTailwindcss className="text-cyan-400" /> },
    { label: 'Bootstrap', icon: <SiBootstrap className="text-purple-600" /> },
    { label: 'TypeScript', icon: <SiTypescript className="text-blue-600" /> },
    { label: 'Git', icon: <FaGitAlt className="text-orange-600" /> },
    { label: 'API Integration', icon: <MdApi className="text-emerald-500" /> },
  ]

  return  <>
    <section className="min-h-screen flex items-center justify-center px-6 py-16">
      <div className="max-w-3xl w-full text-center">
        <div className="space-y-4">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-tight">Front-End Developer</h1>
          <p className="text-base sm:text-lg md:text-xl text-muted-foreground">
            I'm a Front-End Developer passionate about creating modern, responsive, and user-friendly web interfaces.
          </p>
        </div>

        <div className="mt-6 flex items-center justify-center gap-4">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Facebook"
            className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition
                       hover:bg-foreground hover:text-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FaFacebookF className="text-lg transition-transform group-hover:scale-110" />
          </a>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition
                       hover:bg-foreground hover:text-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FaLinkedinIn className="text-lg transition-transform group-hover:scale-110" />
          </a>
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="group inline-flex h-11 w-11 items-center justify-center rounded-full border border-border transition
                       hover:bg-foreground hover:text-background focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            <FaGithub className="text-lg transition-transform group-hover:scale-110" />
          </a>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
          <a
            href={cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium
                       bg-foreground text-background transition hover:opacity-90 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Show CV
          </a>
          <a
            href={cvUrl}
            download
            className="inline-flex items-center justify-center rounded-md px-5 py-2.5 text-sm font-medium
                       border border-border transition hover:bg-muted focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          >
            Download CV
          </a>
        </div>

        <div className="mt-12 text-left">
          <h2 className="text-xl sm:text-2xl font-semibold">My Skills</h2>
          <div className="mt-5 grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
            {skills.map((skill) => (
              <div
                key={skill.label}
                className="flex items-center gap-2 rounded-md border border-border px-3 py-2 transition
                           hover:bg-muted"
              >
                <span className="text-xl" aria-hidden>{skill.icon}</span>
                <span className="text-sm font-medium">{skill.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
      <ProjectsTabs/>

 
  </>
}