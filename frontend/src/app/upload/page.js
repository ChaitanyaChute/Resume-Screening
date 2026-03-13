"use client";

import { useState, useRef } from "react";
import Link from "next/link";

export default function UploadPage() {
  const [files, setFiles] = useState([]);
  const [status, setStatus] = useState("idle");
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef(null);

  const handleDragOver = (e) => {
    e.preventDefault();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      setFiles(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files.length > 0) {
      setFiles(Array.from(e.target.files));
    }
  };

  const simulateAnalysis = () => {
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

  return (
    <div className="flex flex-col items-center justify-center min-h-[calc(100vh-160px)] px-4 py-12 w-full max-w-4xl mx-auto">
      
      {status === "idle" && (
        <div className="w-full animate-fade-in text-center">
          <div className="mb-10 text-center max-w-xl mx-auto">
            <h1 className="text-3xl font-medium tracking-tight mb-3">Upload Documents</h1>
            <p className="text-gray-500 font-light">Securely process documents for deterministic ranking.</p>
          </div>

          <div 
            className="w-full max-w-2xl mx-auto border border-dashed border-white/20 rounded-xl p-16 text-center hover:border-white/40 transition-colors cursor-pointer bg-white/[0.02]"
            onDragOver={handleDragOver}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
          >
            <div className="w-12 h-12 border border-white/10 rounded-full flex items-center justify-center mx-auto mb-4 bg-white/5">
              <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
            </div>
            <h3 className="text-sm font-medium mb-1 text-white">Select files to upload</h3>
            <p className="text-gray-500 text-xs mb-6">or drag and drop them here</p>
            
            <input 
              type="file" 
              multiple 
              accept=".pdf" 
              className="hidden" 
              ref={fileInputRef} 
              onChange={handleFileChange}
            />
          </div>

          {files.length > 0 && (
            <div className="mt-8 max-w-2xl mx-auto text-left">
              <div className="space-y-2 mb-8">
                {files.map((file, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg border border-white/10 bg-[#0a0a0a]">
                    <div className="flex items-center gap-3">
                      <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" /></svg>
                      <span className="text-sm text-gray-300 truncate max-w-[200px] sm:max-w-md">{file.name}</span>
                    </div>
                    <span className="text-xs text-gray-600">{(file.size / 1024 / 1024).toFixed(2)} MB</span>
                  </div>
                ))}
              </div>
              
              <div className="flex justify-end">
                <button 
                  onClick={simulateAnalysis}
                  className="px-6 py-2.5 bg-white hover:bg-gray-200 text-black rounded-lg text-sm font-medium transition-all"
                >
                  Process Files
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {(status === "uploading" || status === "analyzing") && (
        <div className="w-full max-w-xs text-center animate-fade-in flex flex-col items-center">
          <div className="relative w-16 h-16 mx-auto mb-6">
            <svg className="animate-spin w-full h-full text-white/20" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"></circle>
              <path className="opacity-75" fill="white" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
          </div>
          <h2 className="text-sm font-medium text-white mb-1">
            {status === "uploading" ? "Uploading" : "Processing"}
          </h2>
          <p className="text-xs text-gray-500 font-light">
            {status === "uploading" ? `${progress}% complete` : "Extracting entities"}
          </p>
          
          {status === "uploading" && (
            <div className="w-full bg-white/10 rounded-full h-1 mt-6 overflow-hidden">
              <div className="bg-white h-1 rounded-full transition-all duration-300" style={{ width: `${progress}%` }}></div>
            </div>
          )}
        </div>
      )}

      {status === "results" && (
        <div className="w-full animate-fade-in">
          <div className="border-b border-white/10 pb-6 mb-8 text-left">
            <h2 className="text-2xl font-medium mb-2 tracking-tight">Processing Results</h2>
            <p className="text-gray-500 text-sm font-light">Extracted entities and scored profiles based on specified criteria.</p>
          </div>

          <div className="grid grid-cols-1 gap-4 mb-8">
            {files.map((file, i) => (
              <div key={i} className="rounded-xl p-6 border border-white/10 bg-[#050505] flex flex-col md:flex-row gap-6 items-start md:items-center">
                
                <div className="relative w-16 h-16 flex-shrink-0">
                  <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                    <path className="text-white/10" strokeWidth="2" stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                    <path className="text-white" strokeWidth="2" strokeDasharray={`${95 - i*8}, 100`} stroke="currentColor" fill="none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center font-medium text-sm">
                    {95 - i*8}
                  </div>
                </div>

                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <h3 className="text-base font-medium text-white">{file.name.replace('.pdf', '')}</h3>
                    <span className="text-xs font-mono text-gray-500">ID: {Math.random().toString(36).substr(2, 6).toUpperCase()}</span>
                  </div>
                  <p className="text-xs text-gray-500 mb-3 font-light">Status: Processed • Quality: Acceptable</p>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-white/5 text-gray-300 text-xs rounded border border-white/10">TypeScript</span>
                    <span className="px-2 py-1 bg-white/5 text-gray-300 text-xs rounded border border-white/10">Architecture</span>
                    {i === 0 && <span className="px-2 py-1 bg-white/5 text-gray-300 text-xs rounded border border-white/10">Management</span>}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-3">
            <button 
              onClick={() => {
                setFiles([]);
                setStatus("idle");
              }}
              className="px-4 py-2 bg-transparent hover:bg-white/5 text-white border border-white/20 rounded-md text-sm font-medium transition-all"
            >
              Process Additional
            </button>
            <Link href="/" className="px-4 py-2 bg-white hover:bg-gray-200 text-black rounded-md text-sm font-medium transition-all">
              Return Home
            </Link>
          </div>
        </div>
      )}

      <style dangerouslySetInnerHTML={{__html: `
        @keyframes fade-in {
          0% { opacity: 0; }
          100% { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 0.4s ease-out forwards;
        }
      `}} />
    </div>
  );
}
