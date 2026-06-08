import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black text-white">
      <div className="mx-auto max-w-7xl px-6 py-16">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-3xl font-bold"
            >
              <span className="text-primary">Hire</span>
              <span>Flow</span>
            </Link>

            <p className="mt-6 max-w-xs text-sm leading-7 text-zinc-400">
              The AI-powered hiring platform helping job seekers find their
              dream jobs and recruiters hire top talent faster.
            </p>

            <div className="mt-10 flex items-center gap-3">
              <Link
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-900 text-zinc-400 transition hover:bg-primary hover:text-white"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M22 12A10 10 0 1 0 10.5 21.9v-7h-2.1V12h2.1V9.8c0-2.1 1.2-3.3 3.2-3.3.9 0 1.9.1 1.9.1v2.1h-1.1c-1.1 0-1.4.7-1.4 1.4V12h2.4l-.4 2.9h-2v7A10 10 0 0 0 22 12z" />
                </svg>
              </Link>

              <Link
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-900 text-zinc-400 transition hover:bg-primary hover:text-white"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12.04 2C6.5 2 2 6.5 2 12.04c0 4.25 2.64 7.88 6.36 9.34-.09-.79-.16-2 .03-2.87.18-.77 1.15-4.91 1.15-4.91s-.29-.58-.29-1.43c0-1.34.78-2.34 1.75-2.34.82 0 1.22.61 1.22 1.35 0 .82-.52 2.05-.79 3.19-.22.96.48 1.75 1.42 1.75 1.71 0 3.02-1.8 3.02-4.39 0-2.3-1.65-3.9-4.01-3.9-2.73 0-4.34 2.05-4.34 4.17 0 .82.31 1.7.71 2.17.08.09.09.17.07.26-.08.29-.24.96-.28 1.09-.04.18-.14.22-.33.13-1.23-.57-2-2.37-2-3.82 0-3.11 2.26-5.96 6.53-5.96 3.43 0 6.1 2.44 6.1 5.7 0 3.4-2.14 6.13-5.11 6.13-.99 0-1.93-.52-2.25-1.14l-.61 2.31c-.22.84-.82 1.89-1.22 2.53.92.28 1.89.43 2.9.43C17.5 22.08 22 17.58 22 12.04 22 6.5 17.58 2 12.04 2z" />
                </svg>
              </Link>

              <Link
                href="#"
                className="flex h-11 w-11 items-center justify-center rounded-lg bg-zinc-900 text-zinc-400 transition hover:bg-primary hover:text-white"
              >
                <svg
                  className="h-5 w-5"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.95v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.64-1.85 3.38-1.85 3.62 0 4.29 2.38 4.29 5.48v6.26zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Product */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-primary">
              Product
            </h3>

            <ul className="space-y-4 text-zinc-400">
              <li>
                <Link href="/jobs" className="hover:text-white">
                  Find Jobs
                </Link>
              </li>

              <li>
                <Link href="/companies" className="hover:text-white">
                  Companies
                </Link>
              </li>

              <li>
                <Link href="/salary-insights" className="hover:text-white">
                  Salary Insights
                </Link>
              </li>

              <li>
                <Link href="/ai-career-assistant" className="hover:text-white">
                  AI Career Assistant
                </Link>
              </li>
            </ul>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-primary">
              Navigation
            </h3>

            <ul className="space-y-4 text-zinc-400">
              <li>
                <Link href="/about" className="hover:text-white">
                  About Us
                </Link>
              </li>

              <li>
                <Link href="/contact" className="hover:text-white">
                  Contact
                </Link>
              </li>

              <li>
                <Link href="/help-center" className="hover:text-white">
                  Help Center
                </Link>
              </li>

              <li>
                <Link href="/career-resources" className="hover:text-white">
                  Career Resources
                </Link>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="mb-6 text-lg font-semibold text-primary">
              Resources
            </h3>

            <ul className="space-y-4 text-zinc-400">
              <li>
                <Link href="/blog" className="hover:text-white">
                  Blog
                </Link>
              </li>

              <li>
                <Link href="/newsroom" className="hover:text-white">
                  Newsroom
                </Link>
              </li>

              <li>
                <Link href="/guidelines" className="hover:text-white">
                  Brand Guidelines
                </Link>
              </li>

              <li>
                <Link href="/privacy-policy" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-zinc-500 md:flex-row">
          <p>
            © {new Date().getFullYear()} HireFlow. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-6">
            <Link href="/terms" className="hover:text-white">
              Terms & Conditions
            </Link>

            <Link href="/privacy-policy" className="hover:text-white">
              Privacy Policy
            </Link>

            <Link href="/cookies" className="hover:text-white">
              Cookie Policy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}