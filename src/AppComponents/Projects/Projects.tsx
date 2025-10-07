import ProjectsTabs from './ProjectsTabs'

export default function Projects() {
  return (
    <section className="w-full py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight">Projects</h1>
          <p className="mt-4 text-muted-foreground">A few things I have worked on recently.</p>
        </div>
        <div className="mt-8">
          <ProjectsTabs />
        </div>
      </div>
    </section>
  )
}


