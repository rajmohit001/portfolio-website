"use client"
import Balancer from "react-wrap-balancer"
import { Button } from "../Button"
import Link from "next/link"

export default function Cta() {
  return (
    <section
      aria-labelledby="cta-title"
      className="mx-auto mb-20 mt-32 max-w-6xl p-1 px-2 sm:mt-56"
    >
      <div className="relative flex items-center justify-center">
        <div
          className="mask pointer-events-none absolute -z-10 select-none opacity-70"
          aria-hidden="true"
        >
          <div className="flex size-full flex-col gap-2">
            {Array.from({ length: 20 }, (_, idx) => (
              <div key={`outer-${idx}`}>
                <div className="flex size-full gap-2">
                  {Array.from({ length: 41 }, (_, idx2) => (
                    <div key={`inner-${idx}-${idx2}`}>
                      <div className="size-5 rounded-md shadow shadow-indigo-500/20 ring-1 ring-black/5 dark:shadow-indigo-500/20 dark:ring-white/5"></div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="max-w-4xl">
          <div className="flex flex-col items-center justify-center text-center">
            <div>
              <h3
                id="cta-title"
                className="inline-block bg-gradient-to-t from-gray-900 to-gray-800 bg-clip-text p-2 text-4xl font-bold tracking-tighter text-transparent md:text-6xl dark:from-gray-50 dark:to-gray-300"
              >
                Let’s build something impactful.
              </h3>
              <p className="mx-auto mt-4 max-w-2xl text-gray-600 sm:text-lg dark:text-gray-400">
                <Balancer>
                  Whether it’s product strategy, growth, or tech — I’d love to
                  connect.
                </Balancer>
              </p>
            </div>

            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <Button className="h-11 px-6 font-semibold" asChild>
                <Link
                  href="https://www.linkedin.com/in/mohit-raj01"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Connect on LinkedIn
                </Link>
              </Button>
              <Button
                variant="light"
                className="h-11 px-6 font-semibold"
                asChild
              >
                <Link href="mailto:mohit2907raj@gmail.com">
                  Email me
                </Link>
              </Button>
            </div>

            <p className="mt-6 text-sm text-gray-500 dark:text-gray-400">
              mohit2907raj@gmail.com
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
