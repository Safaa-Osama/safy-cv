export default function About() {
  return (
    <section className="w-full py-12 md:py-20">
      <div className="container mx-auto px-4">
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl md:text-4xl font-bold tracking-tight text-gray-900 dark:text-white">
            About Me
          </h1>
        </div>

        <div className="mx-auto mt-6 max-w-3xl rounded-xl border border-gray-200/70 bg-white/70 p-6 shadow-sm backdrop-blur-md md:mt-8 md:p-8 dark:border-gray-800 dark:bg-gray-900/60">
          <div className="space-y-5 md:space-y-6">
            <p className="text-base leading-relaxed text-gray-700 md:text-lg dark:text-gray-300">
              I am a Software Engineering student with a solid foundation in programming, starting my journey a year and a half ago with C++. I have also studied Java and Data Structures, which strengthened my problem-solving and analytical thinking skills.
            </p>
            <p className="text-base leading-relaxed text-gray-700 md:text-lg dark:text-gray-300">
              Over time, I discovered my passion for front-end development and focused on building interactive and responsive user interfaces. I have hands-on experience with:
            </p>
            <ul className="list-disc pl-5 text-base leading-relaxed text-gray-700 md:text-lg space-y-1 dark:text-gray-300">
              <li>HTML5, CSS3, Bootstrap</li>
              <li>JavaScript &amp; jQuery</li>
              <li>APIs Integration</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
