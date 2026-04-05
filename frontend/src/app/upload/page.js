"use client";

import Link from "next/link";
import { useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  Clock3,
  FileText,
  ShieldCheck,
  Sparkles,
  UploadCloud,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { cn } from "@/lib/utils";

const stopWords = new Set([
  "and",
  "the",
  "with",
  "for",
  "that",
  "this",
  "from",
  "you",
  "your",
  "have",
  "will",
  "are",
  "our",
  "job",
  "role",
  "candidate",
  "experience",
  "required",
]);

export default function UploadPage() {
  const [files, setFiles] = useState([]);
  const [jobDescription, setJobDescription] = useState("");
  const [validationMessage, setValidationMessage] = useState("");
  const [status, setStatus] = useState("idle");
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const jdKeywords = useMemo(() => {
    const normalizedWords = jobDescription
      .toLowerCase()
      .split(/[^a-z0-9+#.]+/)
      .filter((word) => word.length > 2 && !stopWords.has(word));

    return Array.from(new Set(normalizedWords)).slice(0, 6);
  }, [jobDescription]);

  const results = useMemo(
    () =>
      files.map((file, idx) => {
        const normalized = file.name.replace(/\.[^/.]+$/, "");
        const score = Math.max(68, 95 - idx * 7);
        const code = `${normalized.slice(0, 2).toUpperCase()}${String(file.size).slice(-3)}`;
        const tags = jdKeywords.length
          ? jdKeywords.slice(0, 3)
          : idx % 2 === 0
            ? ["RAG", "LLM", "Screening"]
            : ["NLP", "Retrieval", "Evaluation"];

        return {
          name: normalized,
          score,
          code,
          tags,
        };
      }),
    [files, jdKeywords]
  );

  const isBusy = status === "uploading" || status === "analyzing";
  const canRunScreening = files.length > 0 && jobDescription.trim().length > 0;

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFiles(Array.from(e.dataTransfer.files));
      setStatus("idle");
      setValidationMessage("");
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFiles(Array.from(e.target.files));
      setStatus("idle");
      setValidationMessage("");
    }
  };

  const simulateAnalysis = () => {
    if (!jobDescription.trim()) {
      setValidationMessage("Please provide a job description before screening resumes.");
      return;
    }

    if (!files.length) {
      setValidationMessage("Please upload at least one resume to continue.");
      return;
    }

    setValidationMessage("");
    setStatus("uploading");
    setProgress(0);

    const uploadInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(uploadInterval);
          setStatus("analyzing");
          setTimeout(() => {
            setStatus("results");
          }, 1500);
          return 100;
        }

        return prev + 10;
      });
    }, 150);
  };

  const resetFlow = () => {
    setFiles([]);
    setJobDescription("");
    setValidationMessage("");
    setProgress(0);
    setStatus("idle");
  };

  const removeFile = (targetName) => {
    setFiles((prev) => prev.filter((file) => file.name !== targetName));
  };

  return (
    <div className="container-shell relative w-full overflow-hidden py-8 sm:py-12">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Badge>
            <Sparkles className="mr-1 h-3.5 w-3.5" />
            RAG Based Resume Screening
          </Badge>
          <h1 className="mt-3 text-3xl font-semibold text-slate-900 sm:text-4xl">Shortlist Resumes with Job Description</h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Provide a job description, upload resumes, and generate ranked candidate matches using an LLM-powered RAG pipeline.
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-100 bg-emerald-50 px-4 py-2 text-xs font-medium text-emerald-700">
          <span className="inline-flex items-center gap-1.5">
            <ShieldCheck className="h-4 w-4" />
            Secure Processing Flow
          </span>
        </div>
      </div>

      {status === "idle" && (
        <div className="grid gap-6 lg:grid-cols-[1.45fr_0.9fr]">
          <Card className="surface-card rounded-3xl">
            <CardHeader>
              <CardTitle>Screening Inputs</CardTitle>
              <CardDescription>Add job description and candidate resumes to run AI shortlisting.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-5">
              <div>
                <label htmlFor="job-description" className="mb-2 block text-sm font-semibold text-slate-900">
                  Job Description
                </label>
                <textarea
                  id="job-description"
                  value={jobDescription}
                  onChange={(e) => {
                    setJobDescription(e.target.value);
                    setValidationMessage("");
                  }}
                  placeholder="Example: Looking for a Python developer with experience in NLP, FastAPI, vector databases, and LLM based applications..."
                  className="panel-soft h-36 w-full resize-none p-4 text-sm text-slate-700 outline-none transition focus:border-sky-300 focus:ring-2 focus:ring-sky-100"
                />
                <p className="mt-2 text-xs text-slate-500">
                  The system uses this description to retrieve and rank the most relevant resumes.
                </p>
              </div>

              <div
                className={cn(
                  "panel-soft rounded-3xl border-2 border-dashed border-sky-200 p-10 text-center transition-colors sm:p-14 dark:border-slate-700/90",
                  "cursor-pointer hover:border-sky-300"
                )}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    fileInputRef.current?.click();
                  }
                }}
              >
                <span className="mx-auto mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-sky-600">
                  <UploadCloud className="h-7 w-7" />
                </span>
                <h3 className="text-lg font-semibold text-slate-900">Drop resumes here</h3>
                <p className="mt-1 text-sm text-slate-600">or click to browse local files</p>
                <p className="mt-3 text-xs text-slate-500">Accepted format: PDF</p>

                <input
                  type="file"
                  multiple
                  accept=".pdf"
                  className="hidden"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                />
              </div>

              {!!validationMessage && (
                <p className="rounded-xl border border-rose-100 bg-rose-50 px-3 py-2 text-xs font-medium text-rose-600">
                  {validationMessage}
                </p>
              )}

              {files.length > 0 && (
                <div className="space-y-4">
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Selected Files ({files.length})</p>
                  <div className="space-y-2">
                    {files.map((file) => (
                      <div key={file.name} className="panel-soft flex flex-col gap-2 px-4 py-3 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-3 overflow-hidden">
                          <FileText className="h-4 w-4 shrink-0 text-sky-600" />
                          <span className="truncate text-sm text-slate-700">{file.name}</span>
                        </div>
                        <div className="flex items-center gap-3 sm:ml-3 sm:justify-end">
                          <span className="text-xs text-slate-500">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                          <button
                            type="button"
                            className="text-xs font-medium text-rose-500 hover:text-rose-600"
                            onClick={() => removeFile(file.name)}
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:justify-end">
                    <Button variant="outline" className="w-full sm:w-auto" onClick={resetFlow}>Clear</Button>
                    <Button className="w-full sm:w-auto" onClick={simulateAnalysis} disabled={!canRunScreening}>Run AI Screening</Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          <Card className="surface-card rounded-3xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-sky-600" />
                RAG Workflow
              </CardTitle>
              <CardDescription>Pipeline aligned to your problem statement and aim.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 text-sm text-slate-600">
              <div className="panel-soft p-4">
                <p className="font-semibold text-slate-900">1. Understand Job Description</p>
                <p className="mt-1">Extract role requirements and generate retrieval-focused sub-queries.</p>
              </div>
              <div className="panel-soft p-4">
                <p className="font-semibold text-slate-900">2. Retrieve Relevant Resumes</p>
                <p className="mt-1">Search a large resume dataset using embeddings and rank fusion techniques.</p>
              </div>
              <div className="panel-soft p-4">
                <p className="font-semibold text-slate-900">3. LLM Based Shortlisting</p>
                <p className="mt-1">Generate candidate fit scores and concise explanations for recruiters.</p>
              </div>
            </CardContent>
          </Card>
        </div>
      )}

      {isBusy && (
        <Card className="surface-card animate-rise-up mx-auto max-w-xl rounded-3xl">
          <CardHeader className="text-center">
            <span className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-full bg-sky-100 text-sky-600">
              <Clock3 className="h-6 w-6 animate-pulse" />
            </span>
            <CardTitle>{status === "uploading" ? "Uploading Resume Dataset" : "Running RAG + LLM Analysis"}</CardTitle>
            <CardDescription>
              {status === "uploading"
                ? "Preparing resumes for retrieval indexing."
                : "Matching resumes against the provided job description."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <Progress value={status === "uploading" ? progress : 100} />
            <p className="text-center text-xs text-slate-500">
              {status === "uploading" ? `${progress}% complete` : "Generating shortlist recommendations"}
            </p>
          </CardContent>
        </Card>
      )}

      {status === "results" && (
        <div className="space-y-6">
          <Card className="surface-card animate-rise-up rounded-3xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                Shortlisted Candidates
              </CardTitle>
              <CardDescription>
                Ranked results generated from RAG retrieval and LLM evaluation against the job description.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="panel-soft mb-4 p-4">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">Job Description Context</p>
                <p className="mt-2 text-sm text-slate-700">{jobDescription}</p>
              </div>

              <div className="space-y-3">
                {results.map((result) => (
                  <div key={result.code} className="panel-soft p-4">
                    <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{result.name}</p>
                        <p className="text-xs text-slate-500">Candidate ID: {result.code}</p>
                      </div>
                      <Badge variant="success">Match Score: {result.score}</Badge>
                    </div>

                    <Progress value={result.score} />

                    <div className="mt-3 flex flex-wrap gap-2">
                      {result.tags.map((tag) => (
                        <Badge key={tag} variant="secondary">{tag}</Badge>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Separator />

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button variant="outline" className="w-full sm:w-auto" onClick={resetFlow}>Analyze New Batch</Button>
            <Button className="w-full sm:w-auto" asChild>
              <Link href="/">Back to Overview</Link>
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}