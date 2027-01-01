"use client";

import { useEffect, useRef, useState, type UIEvent } from "react";
import WordMorph from "./components/WordMorph";
import Link from "next/link";
import { projects } from "@/app/data/projects";

const selectedProjectSlugs = [

  "cupidastic",
  "cupidastic-research",
  "Heliosera",
  "plastiglomerate-to-plastic-futures",

];

export default function Home() {
  const [isProjectScrolling, setIsProjectScrolling] = useState(false);
  const [projectScrollIndicator, setProjectScrollIndicator] = useState({ width: 0, left: 0 });
  const projectScrollTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (projectScrollTimer.current) clearTimeout(projectScrollTimer.current);
  }, []);

  function handleProjectScroll(event: UIEvent<HTMLDivElement>) {
    const strip = event.currentTarget;
    setProjectScrollIndicator({
      width: (strip.clientWidth / strip.scrollWidth) * 100,
      left: (strip.scrollLeft / strip.scrollWidth) * 100,
    });
    setIsProjectScrolling(true);
    if (projectScrollTimer.current) clearTimeout(projectScrollTimer.current);
    projectScrollTimer.current = setTimeout(() => setIsProjectScrolling(false), 700);
  }

  return (
    <main className="overflow-x-hidden bg-[#f5f5f2] text-[#111]">
      {/* LANDING */}
      <section className="relative flex min-h-svh w-full flex-col overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/bg-green.jpg')" }}
        />

        <div className="absolute inset-0 bg-black/10" />

        <div
          className="relative
                      mx-6
                      mt-6
                      max-w-[calc(100vw-48px)]
                      text-[19px]
                      leading-[1.08]
                      tracking-[-0.03em]
                      text-white
                      md:mx-8
                      md:mt-7
                      md:max-w-[1450px]
                      md:text-[18px]"
          style={{ textShadow: "0 2px 12px rgba(0,0,0,.35)" }}
        >
          A possible future can change the present before it ever arrives.
          Hanna Park is a designer and researcher exploring how emerging technologies might reshape our lives and relationships.
          Her work brings research and future scenarios into physical experience, giving people space to question what they encounter and decide what they want to change or preserve.

        </div>

        {/* //TODO:  <div className="absolute left-6 bottom-6 md:left-8 md:bottom-8">
          <p
            className="text-[16px] tracking-[-0.03em] text-white"
            style={{ textShadow: "0 2px 14px rgba(0,0,0,.35)" }}
          >
            HANNA PARK
          </p>
        </div>
      */}


     <div className="absolute bottom-6 left-6 right-6 grid grid-cols-3 items-center text-white md:bottom-8 md:left-8 md:right-8">
  <div className="flex justify-start">
    <img
      src="/hannapark_logo_3.png"
      alt="Hanna Park"
      className="h-7 w-auto"
    />
  </div>

  <Link
    href="/projects"
    className="
      text-center
      fontsans
      text-[14px]
      tracking-[0.0em]
      text-white/80
      transition-opacity
      hover:opacity-50
    "
  >
    PROJECTS
  </Link>

  <a
    href="/profile"
    className="
      text-right
      text-[14px]
      tracking-[-0.03em]
      text-white/80
      transition-opacity
      hover:opacity-50
    "
  >
    PROFILE
  </a>
  
</div>


      {/* SELECTED PROJECTS */}
      <section id="projects" aria-labelledby="selected-work-heading" className="relative mx-6 my-auto pt-10 pb-24 text-white md:mx-8 md:pt-12 md:pb-28">
        <div className="mx-auto max-w-[1600px]">
          <div className="mb-5 flex items-center justify-between gap-6">
            <h2 id="selected-work-heading" className="text-[13px] tracking-[0.12em] text-white/70">SELECTED WORKS</h2>
            <Link href="/projects" className="text-[14px] underline underline-offset-4 transition-colors hover:text-white/60">View all projects →</Link>
          </div>
          <div
            onScroll={handleProjectScroll}
            className="selected-projects-scroll flex snap-x snap-mandatory gap-5 overflow-x-auto"
          >
            {selectedProjectSlugs.map((slug) => {
              const project = projects.find((item) => item.slug === slug);
              if (!project) return null;
              return (
                <article key={project.slug} className="w-[86%] shrink-0 snap-start md:w-[48%] lg:w-[35%]">
                  <Link href={`/projects/${project.slug}`} aria-describedby={`summary-${project.slug}`} className="group block focus-visible:outline-2 focus-visible:outline-offset-4">
                    <div className="relative aspect-[16/10] overflow-hidden rounded-[6px] bg-black">
                      <img
                        src={project.slug === "plastiglomerate-to-plastic-futures"
                          ? "/projects/plastiglomerate/plastiglomerate-10.jpg"
                          : project.slug === "cupidastic"
                            ? "/projects/cupidastic/cupidastic-pair3.jpg"
                            : project.thumbnailImages?.[0] || project.images[0]}
                        alt={project.title}
                        loading="eager"
                        className="block h-full w-full object-cover transition-opacity duration-200 group-hover:opacity-40 group-focus-visible:opacity-40 motion-reduce:transition-none"
                        style={{
                          objectPosition: project.thumbnailPosition || "center",
                          ...(project.slug === "plastiglomerate-to-plastic-futures"
                            ? { transform: "translateX(6%) scale(1.8)", transformOrigin: "58% 62%" }
                            : {}),
                        }}
                      />
                      <div className="absolute inset-0 flex items-center overflow-y-auto px-8 py-5 md:px-10 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
                        <p id={`summary-${project.slug}`} className="mx-auto my-auto w-full max-w-[48ch] text-[12px] leading-[1.5] text-white md:text-[14px]">
                          {project.summary}
                        </p>
                      </div>
                    </div>
                    <h3 className="mt-4 text-[16px] leading-[1.2] tracking-[-0.03em]">{project.title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.4] text-white/75">{project.description}</p>
                  </Link>
                </article>
              );
            })}
          </div>
          <div aria-hidden="true" className={`relative mt-5 h-[3px] transition-opacity duration-150 motion-reduce:transition-none ${isProjectScrolling ? "opacity-100" : "opacity-0"}`}>
            <div
              className="absolute inset-y-0 rounded-full bg-white/20"
              style={{ width: `${projectScrollIndicator.width}%`, left: `${projectScrollIndicator.left}%` }}
            />
          </div>
        </div>
      </section>

      </section>

      {/* WORD MORPH / MANIFEST */}
      <section
        id="manifest"
        className="min-h-screen bg-white px-6 py-16 md:px-10 md:py-36"
      >
        <div className="mx-auto mb-20 flex max-w-xl flex-wrap justify-center gap-3 md:mb-28 md:gap-5">

  {[

    { label: "Observe", width: "px-5 md:px-7", motion: "bubble-1" },

    { label: "Prototype", width: "px-8 md:px-14", motion: "bubble-2" },

    { label: "Materialise", width: "px-6 md:px-10", motion: "bubble-3" },

  ].map((bubble) => (

    <span

      key={bubble.label}

      className={`

        bubble-word

        ${bubble.motion}

        ${bubble.width}
        flex

        flex-1

        items-center

        justify-center

        rounded-full

        bg-white

        border

        border-black/5

        py-2

        md:flex-none

        md:py-3

        text-[12px]

        md:text-[14px]

        tracking-[0.04em]

        text-black

        shadow-[0_10px_30px_rgba(0,0,0,0.22)]

        whitespace-nowrap
      `}

    >

      {bubble.label}

    </span>

  ))}

</div>
       <div className="relative mx-auto mb-16 h-[150px] w-full overflow-hidden md:hidden">
  <div className="absolute left-1/2 top-1/2 origin-center -translate-x-1/2 -translate-y-1/2 scale-[0.32]">
    <WordMorph />
  </div>
</div>

<div className="mx-auto mb-32 hidden min-h-[300px] w-full max-w-6xl items-center justify-center overflow-hidden md:flex">
  <WordMorph />

</div>

        <p className="mx-auto mb-24 max-w-4xl text-center text-[15px] leading-[1.45] text-black/70 md:mb-100 md:text-[16px] font-sans">
          Design research that turns emerging signals into materials, systems, and experiences.
          <br></br>
          <br></br>
          Research makes futures visible. Design makes futures tangible.
          
          The aim is not to predict the future correctly, but to create preferable futures and positive forecasting errors: outcomes that become better than anticipated.
        </p>

<div className="mx-auto w-full max-w-[1000px] overflow-hidden px-0">

  <img

    src="/future-diagram.png"
    alt="future diagram"
    className="w-[115%] max-w-none -translate-x-10 object-contain md:w-full md:max-w-full md:translate-x-0"

  />

</div>

</section>


{/* ABOUT */}
<section
  id="about"
  className="bg-[#f0f0eb] px-6 py-36 md:px-10"
>
  <div className="mx-auto max-w-[1500px]">

    <div className="grid gap-20 md:grid-cols-12">

      {/* LOGO */}
      <div className="md:col-span-3 pl-6">

        <img
          src="/hannapark_logo_2.png"
          alt="HANNA PARK"
          className="w-[50px]"
        />

      </div>

      {/* CONTENT */}
      <div className="md:col-span-9">

        <p
          className="
            mb-8
            text-[14px]
            tracking-[0.1em]
            text-black/
            fontsans
            font-bold
          "
        >
          ABOUT
        </p>

        <h2
          className="
            max-w-[900px]

            text-[16px]
            leading-[1.24]
            tracking-[-0.04em]
            fontsans
            md:text-[24px]
          "
        >
          Hanna Park is a product and industrial designer based between London and Seoul.

        </h2>

        <p
          className="
            mt-12
            max-w-[900px]

            text-[16px]
            leading-[1.24]
            tracking-[-0.04em]
            fontsans
            md:text-[24px]
          "
        >
          Her practice combines design research, prototyping, and object development to explore how people engage with technology in everyday life. Working across products, interaction, and emerging technologies, she develops physical experiences that connect technological innovation with human behaviour, rituals, and culture.
          <br></br>
          <br></br>
          With a background in Industrial Design and Design Futures, her work spans industrial design, interaction design, and research-led experimentation. Through making, testing, and form development, she investigates how complex systems can become intuitive, meaningful, and tangible experiences.
          <br></br>
          <br></br>
          She is also the founder of Almost There Lab, an independent practice focused on research-driven approaches to product, interaction, and future-facing design.

        </p>

        <p
          className="
            mt-8
            max-w-[900px]

            text-[16px]
            leading-[1.2]
            text-black/55
          "
        >
          
        </p>

        {/* CONTACT */}

        <div className="mt-40">

    
          <div className="mt-24">

  <p className="mb-4 text-[14px] font-bold tracking-[0.1em] text-black/50">
    CONTACT
  </p>

  <div className="space-y-2 mb-12">

    <a
      href="mailto:hannapoky@email.com"
      className="block text-[14px] hover:opacity-40 transition-opacity"
    >
      Email
    </a>

    <a
      href="https://www.instagram.com/khannas_a/"
      target="_blank"
      rel="noopener noreferrer"
      className="block text-[14px] hover:opacity-40 transition-opacity"
    >
      Instagram
    </a>

  </div>

  <p className="mb-4 text-[14px] font-bold tracking-[0.1em] text-black/50">
    PROFILE
  </p>

  <a
    href="/profile"
    className="block text-[14px] hover:opacity-40 transition-opacity font-bold"
  >
    Founder / Hanna Park →
  </a>



            <div className="mt-32 border-black/50 pt-6 text-[12px] text-black/40">
              © 2026 Hanna Park. All rights reserved.
            </div>

            

          </div>

        </div>

      </div>

    </div>

  </div>
</section>


</main>

  );

}