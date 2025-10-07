
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'

type Category = 'all' | 'html-css' | 'javascript' | 'react' | 'nextjs'

type Project = {
  id: string
  title: string
  description: string
  href: string
  category: Exclude<Category, 'all'>
}

const PROJECTS: Project[] = [
  {
    id: 'p1', title: 'Portfolio Website', description: 'Modern personal portfolio built with semantic HTML and utility-first CSS.', href: '#',
    category: 'html-css'
  },
  {
    id: 'p2', title: 'Landing Page', description: 'Clean, responsive product landing page with grid and flex layouts.', hr8ef: '#',
    category: 'html-css'
  },
  {
    id: 'p3', title: 'Todo App', description: 'Interactive tasks with localStorage and filtering.', href: '#',
    category: 'javascript'
  },
  {
    id: 'p4', title: 'Quiz Game', description: 'Timed quizzes, score tracking, and dynamic DOM rendering.', href: '#',
    category: 'javascript'
  },
  {
    id: 'p5', title: 'Weather Dashboard', description: 'React app consuming weather API with search and saved cities.', href: '#',
    category: 'javascript'
  },
  {
    id: 'p6', title: 'E-commerce UI', description: 'React components for product list, cart, and checkout flow.', href: '#',
    category: 'nextjs'
  },
  {
    id: 'p7', title: 'Social-app', description: 'Next.js blog with MDX posts and static generation.', href: '#',
    category: 'react'
  },
  {
    id: 'p8', title: 'Devolio', description: 'A showcase of my projects and skills demonstrating creativity, technical proficiency, and a passion for building efficient, user-friendly solutions. Each project reflects my dedication to learning, problem-solving, and delivering quality results.', href: '#',
    category: 'react'
  },
  {
    id: 'p9', title: 'Safy-cv', description: 'A motivated and detail-oriented professional with strong technical and problem-solving skills. Passionate about continuous learning and delivering high-quality results..', href: '#',
    category: 'react'
  },
  {
    id: 'p10', title: 'Bakery', description: 'A modern, responsive bakery website designed to showcase products and offers with an appealing layout. Built using HTML, CSS, and Bootstrap to ensure smooth navigation and a delightful user experience.', href: '#',
    category: 'html-css'
  },
  {
    id: 'p11', title: 'Mealify', description: 'A responsive food website that showcases various meal options with an elegant design and smooth user experience. Built using HTML, CSS, and Bootstrap to highlight modern layout techniques and responsive design skills.', href: '#',
    category: 'html-css'
  },
  {
    id: 'p12', title: 'XO game', description: 'A simple and interactive Tic-Tac-Toe game built using HTML, CSS, and JavaScript. It features dynamic gameplay, real-time win detection, and a clean, responsive interface.', href: '#',
    category: 'javascript'
  },

]

function filterProjects(category: Category): Project[] {
  if (category === 'all') return PROJECTS
  return PROJECTS.filter(p => p.category === category)
}

export default function ProjectsTabs() {
  return (
    <Tabs defaultValue="all" className="w-full">
      <div className="flex flex-col items-center gap-6">
        <TabsList className="mx-auto">
          <TabsTrigger value="all">All</TabsTrigger>
          <TabsTrigger value="html-css">HTML & CSS</TabsTrigger>
          <TabsTrigger value="javascript">JavaScript</TabsTrigger>
          <TabsTrigger value="react">React</TabsTrigger>
          <TabsTrigger value="nextjs">Next.js</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="w-full">
          <ProjectsGrid projects={filterProjects('all')} />
        </TabsContent>
        <TabsContent value="html-css" className="w-full">
          <ProjectsGrid projects={filterProjects('html-css')} />
        </TabsContent>
        <TabsContent value="javascript" className="w-full">
          <ProjectsGrid projects={filterProjects('javascript')} />
        </TabsContent>
        <TabsContent value="react" className="w-full">
          <ProjectsGrid projects={filterProjects('react')} />
        </TabsContent>
        <TabsContent value="nextjs" className="w-full">
          <ProjectsGrid projects={filterProjects('nextjs')} />
        </TabsContent>
      </div>
    </Tabs>
  )
}

function ProjectsGrid({ projects }: { projects: Project[] }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {projects.map((p) => (
        <article key={p.id} className="group rounded-xl border bg-card p-6 shadow-sm transition-all hover:shadow-md hover:-translate-y-0.5">
          <h3 className="text-lg font-semibold tracking-tight">{p.title}</h3>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            {p.description}
          </p>
          <div className="mt-4">
            <Button asChild size="sm">
              <a href={p.href} target="_blank" rel="noreferrer" className="inline-flex items-center">
                View Project
              </a>
            </Button>
          </div>
        </article>
      ))}
    </div>
  )
}


