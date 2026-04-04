"use client";

import Link from "next/link";
import {
  ArrowRight,
  Check,
  CircleDashed,
  FileSearch2,
  Gauge,
  Plus,
  Quote,
  ShieldCheck,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";

const faqItems = [
  "How does RAG improve resume shortlisting accuracy?",
  "Can I use custom job descriptions for each role?",
  "Which file formats are supported in upload workflow?",
  "How are candidate scores and recommendations generated?",
  "Does the system provide explainable evidence for each score?",
  "Can this be integrated with my existing recruitment process?",
];

const shortlistPreview = [
  { name: "Candidate A", score: 94 },
  { name: "Candidate B", score: 91 },
  { name: "Candidate C", score: 88 },
];

export default function Home() {
  return (
    <div className="relative w-full overflow-hidden pb-6">
      <div className="pointer-events-none absolute left-1/2 top-[-140px] h-[480px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-r from-cyan-200/45 via-sky-200/40 to-blue-200/45 blur-3xl dark:from-indigo-500/8 dark:via-sky-500/7 dark:to-blue-500/8" />

      <section className="container-shell relative pt-10 sm:pt-14">
        <div className="mx-auto max-w-3xl text-center animate-rise-up">
          <h1 className="hero-headline text-4xl text-slate-900 sm:text-5xl lg:text-6xl dark:text-slate-100">
            Evaluate Resumes in Days,
            <span className="hero-accent block bg-gradient-to-r from-sky-600 via-cyan-600 to-blue-600 bg-clip-text text-transparent dark:from-sky-300 dark:via-cyan-300 dark:to-blue-300">
              Not Weeks.
            </span>
          </h1>
          <p className="mx-auto mt-5 max-w-2xl text-base text-slate-600 sm:text-lg dark:text-slate-300">
            A RAG-powered LLM workflow that analyzes job descriptions, retrieves the most relevant candidates, and generates evidence-backed shortlist recommendations.
          </p>

          <div className="mt-7 flex flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
            <Button size="lg" className="w-full sm:w-auto" asChild>
              <Link href="/upload" className="group">
                Start Screening
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto" asChild>
              <Link href="#features">Explore Workflow</Link>
            </Button>
          </div>
        </div>

        <Card className="relative mx-auto mt-12 max-w-5xl overflow-hidden rounded-[28px]">
          <CardHeader className="border-b border-[hsl(var(--border))] pb-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <CardTitle className="text-lg text-slate-900 dark:text-slate-100">Resume Screening Workspace</CardTitle>
              <Badge variant="secondary">Live Demo Snapshot</Badge>
            </div>
            <CardDescription>
              Structured from input to shortlist: Job Description to Resume Retrieval to LLM Evaluation.
            </CardDescription>
          </CardHeader>

          <CardContent className="grid gap-4 p-4 sm:grid-cols-3 sm:p-6">
            <div className="panel-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Job Description</p>
              <p className="mt-2 text-sm text-slate-700 dark:text-slate-300">
                Looking for Python + NLP + FastAPI experience with strong system design fundamentals.
              </p>
            </div>

            <div className="panel-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Resume Retrieval</p>
              <div className="mt-3 space-y-3">
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                    <span>Semantic match</span>
                    <span>91%</span>
                  </div>
                  <Progress value={91} />
                </div>
                <div>
                  <div className="mb-1 flex items-center justify-between text-xs text-slate-600 dark:text-slate-300">
                    <span>Skill overlap</span>
                    <span>84%</span>
                  </div>
                  <Progress value={84} indicatorClassName="bg-emerald-500" />
                </div>
              </div>
            </div>

            <div className="panel-soft p-4">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">Shortlist Output</p>
              <div className="mt-3 space-y-2.5">
                {shortlistPreview.map((candidate) => (
                  <div key={candidate.name} className="panel-strong flex items-center justify-between px-3 py-2.5 text-sm">
                    <span className="font-medium text-slate-700 dark:text-slate-200">{candidate.name}</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/12 px-2.5 py-1 text-[11px] font-semibold text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-300">
                      <Check className="h-3 w-3" />
                      Match {candidate.score}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      <section className="container-shell py-16">
        <div className="mx-auto max-w-2xl text-center">
          <Quote className="mx-auto h-6 w-6 text-slate-500" />
          <p className="mt-4 text-xl font-medium text-slate-700 dark:text-slate-200">The first step of great hiring is finding the right signal in the noise.</p>
          <p className="mt-2 text-xs uppercase tracking-[0.14em] text-slate-500">Recruitment Intelligence Principle</p>
        </div>
      </section>

      <section id="features" className="container-shell py-6 sm:py-10">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="hero-headline text-3xl text-slate-900 sm:text-4xl dark:text-slate-100">Designed for modern high-volume hiring teams</h2>
          <p className="mt-3 text-sm text-slate-600 dark:text-slate-300">A premium screening experience centered on speed, clarity, and explainability.</p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          <Card className="overflow-hidden rounded-3xl">
            <CardHeader>
              <CardTitle className="text-2xl">Screen resumes in hours, not weeks</CardTitle>
              <CardDescription>Fewer manual steps, clearer rationale, faster shortlist decisions.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="panel-soft p-4">
                <div className="mb-3 flex flex-wrap items-center gap-2 text-xs text-slate-500">
                  <Badge variant="secondary">JD Analysis</Badge>
                  <Badge variant="secondary">Vector Retrieval</Badge>
                  <Badge variant="secondary">LLM Scoring</Badge>
                </div>
                <div className="grid gap-3 sm:grid-cols-3">
                  <div className="panel-strong px-3 py-3">
                    <FileSearch2 className="h-4 w-4 text-sky-600" />
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.13em] text-slate-500">Input Understanding</p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">Break role requirements into retrieval-ready prompts.</p>
                  </div>
                  <div className="panel-strong px-3 py-3">
                    <CircleDashed className="h-4 w-4 text-indigo-600" />
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.13em] text-slate-500">Candidate Matching</p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">Retrieve relevant profiles from large resume datasets.</p>
                  </div>
                  <div className="panel-strong px-3 py-3">
                    <Gauge className="h-4 w-4 text-emerald-600" />
                    <p className="mt-2 text-xs font-semibold uppercase tracking-[0.13em] text-slate-500">Explainable Scores</p>
                    <p className="mt-1 text-sm text-slate-700 dark:text-slate-300">Generate rationale-backed ranking for recruiters.</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-4">
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <ShieldCheck className="h-4 w-4 text-sky-600" />
                  Problem Statement
                </CardTitle>
                <CardDescription>
                  Build a RAG-based application using LLMs to shortlist resumes according to job description relevance.
                </CardDescription>
              </CardHeader>
            </Card>
            <Card className="rounded-3xl">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-lg">
                  <Sparkles className="h-4 w-4 text-emerald-600" />
                  Project Aim
                </CardTitle>
                <CardDescription>
                  Improve recruitment efficiency by retrieving and analyzing the most relevant resumes from large candidate pools.
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </div>
      </section>

      <section className="container-shell py-14">
        <div className="mx-auto max-w-3xl">
          <h2 className="hero-headline text-center text-3xl text-slate-900 sm:text-4xl dark:text-slate-100">Frequently Asked Questions</h2>
          <div className="panel-soft mt-8">
            {faqItems.map((item, index) => (
              <div key={item}>
                <div className="flex items-center justify-between px-4 py-4 sm:px-6">
                  <p className="text-sm text-slate-700 dark:text-slate-300">{item}</p>
                  <Plus className="h-4 w-4 text-slate-500" />
                </div>
                {index < faqItems.length - 1 && <Separator />}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container-shell py-16">
        <Card className="rounded-3xl">
          <CardContent className="flex flex-col items-center gap-4 px-6 py-12 text-center">
            <h3 className="hero-headline text-3xl text-slate-900 sm:text-4xl dark:text-slate-100">Supercharge your resume screening workflow.</h3>
            <p className="max-w-2xl text-sm text-slate-600 dark:text-slate-300">Get role-aligned shortlists, score explanations, and a premium recruiter experience in one unified interface.</p>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <Button asChild>
                <Link href="/upload">Start Screening</Link>
              </Button>
              <Button variant="outline" asChild>
                <Link href="#features">Explore Features</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}