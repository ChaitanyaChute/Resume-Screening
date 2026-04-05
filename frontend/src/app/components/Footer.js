import Link from "next/link";
import { ArrowUpRight, Dot } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { Button } from "@/components/ui/button";

export default function Footer() {
  return (
    <footer className="mt-auto pt-8 sm:pt-12">
      <div className="container-shell">
        <div className="rounded-[28px] border border-slate-200/80 bg-white/80 px-6 py-8 shadow-[0_30px_70px_-44px_rgba(15,23,42,0.45)] backdrop-blur-xl dark:border-slate-700/80 dark:bg-slate-950/80 sm:px-8 sm:py-10">
          <div className="grid gap-8 lg:grid-cols-[1.4fr_1fr_1fr]">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-sky-600 dark:text-sky-300">ResumeIQ Platform</p>
              <h3 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">AI Resume Screening</h3>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Intelligent resume intake and candidate ranking with retrieval-augmented reasoning, transparent scoring, and recruiter-ready insights.
              </p>
              <Button variant="outline" size="sm" className="mt-5" asChild>
                <Link href="/upload" className="group">
                  Open Screening Workspace
                  <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </Button>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Navigation</h4>
              <div className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <Link href="/" className="block transition-colors hover:text-slate-900 dark:hover:text-slate-100">Overview</Link>
                <Link href="/upload" className="block transition-colors hover:text-slate-900 dark:hover:text-slate-100">Upload Workspace</Link>
                <Link href="/#features" className="block transition-colors hover:text-slate-900 dark:hover:text-slate-100">Feature Stack</Link>
                <Link href="/#features" className="block transition-colors hover:text-slate-900 dark:hover:text-slate-100">How It Works</Link>
              </div>
            </div>

            <div>
              <h4 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500 dark:text-slate-400">Platform</h4>
              <div className="mt-4 space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
                <p>RAG Retrieval Engine</p>
                <p>LLM Candidate Evaluation</p>
                <p>Evidence-based Scoring</p>
                <p>Role-specific Ranking</p>
              </div>
            </div>
          </div>

          <Separator className="my-8" />

          <div className="flex flex-col items-start justify-between gap-3 text-xs text-slate-500 dark:text-slate-400 md:flex-row md:items-center">
            <p>
              &copy; {new Date().getFullYear()} ResumeIQ. Built for faster, fairer, and smarter hiring.
            </p>
            <div className="inline-flex items-center text-slate-500 dark:text-slate-400">
              <Dot className="h-5 w-5" />
              <span>Secure document ingestion enabled</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
