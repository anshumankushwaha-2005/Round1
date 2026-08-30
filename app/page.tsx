import FloatingCard from "@/components/FloatingCard";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden flex items-center px-6 sm:px-10 lg:px-20 py-20 lg:py-0">
      <ThemeToggle />

      {/* blurred background blobs */}
      <div className="blob w-72 h-40 -left-10 top-16 -rotate-6" />
      <div className="blob w-56 h-28 left-[8%] bottom-24 rotate-3" />
      <div className="blob w-60 h-60 right-[5%] top-12 rounded-[40%]" />
      <div className="blob w-40 h-40 right-[20%] bottom-12 rounded-[35%]" />
      <div className="blob w-48 h-24 right-0 top-1/2 rotate-12" />

      <div className="relative z-10 w-full max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center">
        {/* left side - text content */}
        <div className="max-w-xl">
          <p className="text-sm font-semibold tracking-wide text-indigo-500 dark:text-indigo-300 mb-3">
            FOR MODERN LAW FIRMS
          </p>

          <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] leading-[1.1] font-extrabold text-ink dark:text-white">
            A single platform to{" "}
            <span className="text-indigo-600 dark:text-indigo-400">manage</span>{" "}
            every part of your{" "}
            <span className="text-indigo-600 dark:text-indigo-400">
              legal work
            </span>
          </h1>

          <p className="mt-5 text-lg text-slate-500 dark:text-slate-300 leading-relaxed">
            Track matters, coordinate schedules, manage clients, centralize
            documents, and handle communication — all in one system.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <button className="px-7 py-3 rounded-full bg-ink dark:bg-white text-white dark:text-ink font-semibold hover:opacity-90 transition shadow-lg">
              Start free trial
            </button>
            <button className="px-7 py-3 rounded-full border-2 border-ink/15 dark:border-white/20 text-ink dark:text-white font-semibold hover:bg-white dark:hover:bg-white/10 transition">
              Watch demo
            </button>
          </div>
        </div>

        {/* right side - floating cards */}
        <div className="relative h-[400px] sm:h-[460px] lg:h-[540px] w-full hidden sm:block">
          <FloatingCard
            color="blue"
            icon="billing"
            label="Billing"
            position="left-[8%] top-[38%]"
            rotation="rotate-[-6deg]"
            delay={0.1}
          />

          <FloatingCard
            color="orange"
            icon="matters"
            label="Matters"
            position="left-[2%] top-[62%]"
            rotation="rotate-[8deg]"
            floatClass="float-delay-1"
            delay={0.25}
          />

          <FloatingCard
            color="dark"
            icon="tasks"
            label="Tasks"
            position="left-[26%] top-[85%]"
            rotation="rotate-[-4deg]"
            floatClass="float-delay-2"
            delay={0.4}
          />

          <FloatingCard
            color="plum"
            icon="documents"
            label="Documents"
            position="right-[4%] top-[78%]"
            rotation="rotate-[5deg]"
            floatClass="float-delay-3"
            delay={0.55}
          />

          <FloatingCard
            variant="portal"
            name="John Doe - Portal"
            message="Hey! Could you please review a document for me?"
            meta="MAT-2233 · 2h ago"
            avatarSrc="https://i.pravatar.cc/64?img=13"
            position="right-[5%] top-[8%]"
            rotation="rotate-[4deg]"
            floatClass="float-delay-4"
            delay={0.7}
          />
        </div>

        {/* mobile fallback - simple feature list */}
        <div className="sm:hidden flex flex-wrap gap-3 mt-2">
          {["Billing", "Matters", "Tasks", "Documents"].map((item) => (
            <span
              key={item}
              className="px-4 py-2 rounded-full bg-indigo-100 dark:bg-indigo-900/40 text-indigo-700 dark:text-indigo-300 text-sm font-medium"
            >
              {item}
            </span>
          ))}
        </div>
      </div>
    </main>
  );
}
