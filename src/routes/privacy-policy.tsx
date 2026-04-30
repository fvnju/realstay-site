import { Link, createFileRoute } from "@tanstack/react-router"

export const Route = createFileRoute("/privacy-policy")({
  component: PrivacyPolicy,
  head: () => ({
    meta: [
      {
        title: "Privacy Policy | Realstay",
      },
    ],
  }),
})

const privacyPolicyUrl = "/privacy-policy.pdf"

function PrivacyPolicy() {
  return (
    <main className="min-h-svh bg-[#f7fbff] px-4 py-6 text-[#015DC4] sm:px-6 lg:px-8">
      <div className="mx-auto flex min-h-[calc(100svh-3rem)] max-w-6xl flex-col gap-4">
        <header className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link
              to="/"
              className="text-sm font-medium text-[#015DC4]/75 underline decoration-dashed underline-offset-4 transition-colors hover:text-[#015DC4]"
            >
              Back to Realstay
            </Link>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
              Privacy Policy
            </h1>
          </div>

          <a
            href={privacyPolicyUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-lg bg-[#015DC4] px-5 text-sm font-semibold text-white shadow-[0_16px_30px_-22px_rgba(1,93,196,0.95)] transition-colors hover:bg-[#014b9e] focus-visible:ring-3 focus-visible:ring-[#015DC4]/25 focus-visible:outline-none"
          >
            Open PDF
          </a>
        </header>

        <section className="min-h-0 flex-1 overflow-hidden rounded-lg border border-[#015DC4]/12 bg-white">
          <iframe
            title="Realstay Privacy Policy"
            src={privacyPolicyUrl}
            className="flex min-h-[86svh] w-full flex-1 border-0"
          />
        </section>
      </div>
    </main>
  )
}
