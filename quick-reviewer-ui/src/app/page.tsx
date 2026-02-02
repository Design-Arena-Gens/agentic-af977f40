import Image from "next/image";
import {
  Bell,
  ChevronDown,
  Circle,
  Copy,
  Grid,
  Link as LinkIcon,
  Lock,
  LogOut,
  Search,
  Shield,
  Star,
  Users,
} from "lucide-react";
import type { ReactNode } from "react";

function SidebarLink({
  label,
  active = false,
  count,
  icon,
}: {
  label: string;
  active?: boolean;
  count?: number;
  icon: ReactNode;
}) {
  return (
    <button
      className={[
        "flex w-full items-center gap-3 rounded-xl px-4 py-2.5 text-sm font-medium transition-colors",
        active
          ? "bg-white/95 text-slate-900 shadow-sm"
          : "text-slate-500 hover:bg-white/70 hover:text-slate-800",
      ].join(" ")}
    >
      <span className="text-slate-500">{icon}</span>
      <span className="flex-1 text-left">{label}</span>
      {typeof count === "number" && (
        <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs font-semibold text-slate-600">
          {count}
        </span>
      )}
    </button>
  );
}

function SecondaryLink({ label }: { label: string }) {
  return (
    <button className="flex w-full items-center justify-between rounded-xl px-4 py-2.5 text-sm text-slate-500 transition-colors hover:bg-white/70 hover:text-slate-700">
      <span>{label}</span>
      <ChevronDown className="h-4 w-4 text-slate-400" />
    </button>
  );
}

function DocumentCard({
  color,
  title,
  meta,
  active,
}: {
  color: string;
  title: string;
  meta: string;
  active?: boolean;
}) {
  return (
    <div
      className={[
        "flex h-32 w-60 flex-col justify-between rounded-2xl border border-white/60 bg-white/80 p-4 backdrop-blur transition",
        active ? "ring-2 ring-[#f97316]" : "",
      ].join(" ")}
    >
      <div
        className="flex h-12 w-12 items-center justify-center rounded-xl text-white shadow-inner"
        style={{ background: color }}
      >
        <Grid className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm font-semibold text-slate-900">{title}</p>
        <p className="text-xs text-slate-400">{meta}</p>
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <div className="relative flex min-h-screen w-full bg-[#f6f2ec] text-slate-800">
      <aside className="flex w-[270px] flex-col border-r border-white/60 bg-[#fcf9f5]/70 px-6 py-8 backdrop-blur-xl">
        <header className="mb-8 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#f97316] text-white shadow-lg">
            <Circle className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm font-semibold tracking-wide text-slate-900">
              Quick
            </p>
            <p className="text-xs uppercase tracking-[0.35em] text-slate-400">
              Reviewer
            </p>
          </div>
        </header>
        <div className="mb-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
            I have
          </p>
          <nav className="flex flex-col gap-2">
            <SidebarLink
              label="My Documents"
              active
              count={4}
              icon={<DotIcon />}
            />
            <SidebarLink
              label="Shared With Me"
              icon={<Users className="h-4 w-4" />}
              count={2}
            />
            <SidebarLink label="Recent" icon={<ClockIcon />} />
            <SidebarLink
              label="Starred"
              icon={<Star className="h-4 w-4" />}
              count={6}
            />
            <SidebarLink label="Drafts" icon={<Grid className="h-4 w-4" />} />
          </nav>
        </div>
        <div className="mb-6 space-y-2">
          <SecondaryLink label="Statuses" />
          <SecondaryLink label="Team" />
          <SecondaryLink label="Mail Settings" />
          <SecondaryLink label="Workflow" />
          <SecondaryLink label="Support / Feedback" />
        </div>
        <div className="mt-auto space-y-3 rounded-2xl bg-white/70 p-4 shadow-inner">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 overflow-hidden rounded-xl">
              <Image
                src="https://i.pravatar.cc/100?img=12"
                alt="User avatar"
                width={40}
                height={40}
                className="h-full w-full object-cover"
                priority
              />
            </div>
            <div>
              <p className="text-sm font-semibold text-slate-900">
                Olivia Stone
              </p>
              <p className="text-xs text-slate-400">olivia@quickreviewer.io</p>
            </div>
            <ChevronDown className="ml-auto h-4 w-4 text-slate-400" />
          </div>
          <button className="flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white py-2 text-sm font-medium text-slate-600 transition hover:border-[#f97316] hover:text-[#f97316]">
            <LogOut className="h-4 w-4" />
            Log out
          </button>
        </div>
      </aside>
      <div className="relative flex flex-1 flex-col">
        <header className="flex items-center justify-between border-b border-white/60 bg-[#fcf9f5]/70 px-8 py-6 backdrop-blur">
          <div>
            <h1 className="text-2xl font-semibold text-slate-900">
              My Documents
            </h1>
            <p className="text-sm text-slate-400">
              Share, track, and collaborate on creative reviews in one place.
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="group flex items-center rounded-full bg-white px-4 py-2 text-sm text-slate-400 shadow-inner ring-1 ring-white/80 focus-within:ring-[#f97316]">
              <Search className="mr-2 h-4 w-4 text-slate-300 group-focus-within:text-[#f97316]" />
              <input
                placeholder="Search"
                className="w-40 bg-transparent text-sm text-slate-600 outline-none placeholder:text-slate-300"
              />
            </div>
            <button className="relative flex h-10 w-10 items-center justify-center rounded-full bg-white text-slate-500 shadow-inner ring-1 ring-white/80">
              <Bell className="h-4 w-4" />
              <span className="absolute right-2 top-2 inline-flex h-2 w-2 animate-ping rounded-full bg-[#f97316]" />
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-[#f97316]" />
            </button>
            <button className="flex items-center gap-2 rounded-full bg-[#f97316] px-4 py-2 text-sm font-medium text-white shadow-lg shadow-[#f97316]/40 transition hover:bg-[#ea6d12]">
              <LinkIcon className="h-4 w-4" />
              New Share
            </button>
          </div>
        </header>
        <main className="relative flex-1 overflow-hidden bg-[#f6f2ec]">
          <div className="grid grid-cols-3 gap-6 px-8 py-10">
            <DocumentCard
              active
              color="linear-gradient(135deg,#f97316,#fbbf24)"
              title="Campaign Shots"
              meta="Updated 5 mins ago"
            />
            <DocumentCard
              color="linear-gradient(135deg,#6366f1,#8b5cf6)"
              title="Brand Moodboard"
              meta="Updated 2hrs ago"
            />
            <DocumentCard
              color="linear-gradient(135deg,#10b981,#34d399)"
              title="UI Components"
              meta="Updated 1 day ago"
            />
            <DocumentCard
              color="linear-gradient(135deg,#0ea5e9,#38bdf8)"
              title="Video Storyboard"
              meta="Updated 3 days ago"
            />
            <DocumentCard
              color="linear-gradient(135deg,#ec4899,#f472b6)"
              title="Product Deck"
              meta="Updated 1 week ago"
            />
            <DocumentCard
              color="linear-gradient(135deg,#facc15,#f97316)"
              title="Launch Plan"
              meta="Updated 2 weeks ago"
            />
          </div>

          <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-slate-900/30 backdrop-blur-sm">
            <div className="pointer-events-auto w-[640px] rounded-3xl bg-white shadow-2xl shadow-slate-900/20">
              <div className="flex items-center justify-between border-b border-slate-100 px-8 py-6">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.25em] text-[#f97316]">
                    Share
                  </p>
                  <h2 className="text-xl font-semibold text-slate-900">
                    “File name”
                  </h2>
                  <p className="text-xs text-slate-400">
                    Control who can access this and how they can use it
                  </p>
                </div>
                <button className="h-10 w-10 rounded-full border border-slate-200 text-slate-400 transition hover:border-slate-300 hover:text-slate-600">
                  <span className="sr-only">Close</span>
                  <svg
                    viewBox="0 0 24 24"
                    className="m-auto h-5 w-5"
                    stroke="currentColor"
                    strokeWidth={1.8}
                    strokeLinecap="round"
                  >
                    <path d="M6 6l12 12" />
                    <path d="M18 6l-12 12" />
                  </svg>
                </button>
              </div>
              <div className="border-b border-slate-100 px-8">
                <div className="flex gap-6 text-sm font-medium text-slate-500">
                  <button className="relative py-4 text-[#f97316]">
                    Public link
                    <span className="absolute inset-x-0 bottom-0 h-1 rounded-full bg-[#f97316]" />
                  </button>
                  <button className="py-4 transition hover:text-slate-700">
                    Share access
                  </button>
                  <button className="py-4 transition hover:text-slate-700">
                    Settings
                  </button>
                </div>
              </div>
              <div className="space-y-6 px-8 py-6">
                <section className="rounded-2xl border border-slate-100 bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                    Access level
                  </p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <label className="group flex cursor-pointer flex-col gap-2 rounded-2xl border border-transparent bg-white p-4 shadow-sm transition hover:border-[#f97316] hover:shadow-md">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-3 text-sm font-semibold text-slate-900">
                          <span className="grid h-5 w-5 place-items-center rounded-full border border-[#f97316]/60 bg-[#f97316]/20">
                            <span className="h-2.5 w-2.5 rounded-full bg-[#f97316]" />
                          </span>
                          View &amp; comment
                        </span>
                        <Shield className="h-4 w-4 text-[#f97316]" />
                      </div>
                      <p className="text-xs text-slate-400">
                        Can view and leave feedback before approval.
                      </p>
                    </label>
                    <label className="group flex cursor-pointer flex-col gap-2 rounded-2xl border border-dashed border-slate-200 bg-white/60 p-4 transition hover:border-[#f97316] hover:bg-white">
                      <div className="flex items-center justify-between">
                        <span className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                          <span className="grid h-5 w-5 place-items-center rounded-full border border-slate-200">
                            <span className="h-2.5 w-2.5 rounded-full bg-white" />
                          </span>
                          View only
                        </span>
                        <Circle className="h-4 w-4 text-slate-300" />
                      </div>
                      <p className="text-xs text-slate-400">
                        Can view only, no commenting permitted.
                      </p>
                    </label>
                  </div>
                </section>
                <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center justify-between gap-4">
                    <div className="min-w-0">
                      <p className="text-xs font-semibold uppercase tracking-[0.25em] text-slate-400">
                        Shareable link
                      </p>
                      <p className="mt-2 truncate text-[13px] leading-snug text-slate-500">
                        https://marketingassetsofmarketingmarykateassetsactinghttps://marketingassets...
                      </p>
                    </div>
                    <button className="flex shrink-0 items-center gap-2 rounded-xl bg-[#f97316] px-4 py-2 text-sm font-semibold text-white shadow-md transition hover:bg-[#ea6d12]">
                      <Copy className="h-4 w-4" />
                      Copy Link
                    </button>
                  </div>
                </section>
                <section className="flex items-center justify-between rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f97316]/10 text-[#f97316]">
                      <Lock className="h-5 w-5" />
                    </span>
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        Password protection
                      </p>
                      <p className="text-xs text-slate-400">
                        Require password to access this (TFA)
                      </p>
                    </div>
                  </div>
                  <label className="relative inline-flex h-6 w-12 cursor-pointer items-center rounded-full bg-slate-200">
                    <input type="checkbox" className="peer sr-only" disabled />
                    <span className="absolute left-1 h-4 w-4 rounded-full bg-white shadow transition peer-checked:translate-x-6 peer-checked:bg-[#f97316]" />
                  </label>
                </section>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

function ClockIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      className="h-4 w-4"
    >
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7.5v5l3 1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function DotIcon() {
  return (
    <span className="relative inline-flex h-4 w-4 items-center justify-center">
      <span className="absolute inline-flex h-4 w-4 rounded-full bg-[#f97316]/15" />
      <span className="relative inline-flex h-2 w-2 rounded-full bg-[#f97316]" />
    </span>
  );
}
