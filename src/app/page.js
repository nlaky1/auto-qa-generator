"use client";

import { useState, useEffect } from "react";
import { Play, FileCode2, Copy, Download, CheckCircle2, Sparkles, AlertCircle, Loader2 } from "lucide-react";
import Prism from "prismjs";
import "prismjs/components/prism-javascript";
import "prismjs/components/prism-typescript";
import { motion } from "framer-motion";

export default function Home() {
  const [prompt, setPrompt] = useState("");
  const [framework, setFramework] = useState("playwright");
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedCode, setGeneratedCode] = useState("");
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (generatedCode) {
      Prism.highlightAll();
    }
  }, [generatedCode]);

  const handleGenerate = async () => {
    if (!prompt.trim()) {
      setError("Please enter a user story or acceptance criteria first.");
      return;
    }
    
    setError("");
    setIsGenerating(true);
    setGeneratedCode("");

    try {
      const response = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt, framework }),
      });

      if (!response.ok) throw new Error("Failed to generate code. Please try again.");

      const data = await response.json();
      
      // Simulate typing effect for the generated code
      const code = data.code;
      let currentIndex = 0;
      
      const interval = setInterval(() => {
        if (currentIndex <= code.length) {
          setGeneratedCode(code.slice(0, currentIndex));
          currentIndex += 5; // Speed of typing effect
        } else {
          clearInterval(interval);
          setIsGenerating(false);
        }
      }, 10);
      
    } catch (err) {
      setError(err.message);
      setIsGenerating(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedCode], { type: "text/javascript" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `test_${framework}_${Date.now()}.spec.js`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      
      {/* Hero Section */}
      <div className="text-center max-w-3xl mx-auto mb-12">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-sm font-medium mb-6"
        >
          <Sparkles className="w-4 h-4" />
          <span>AI-Powered Test Automation</span>
        </motion.div>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-4xl md:text-5xl font-extrabold tracking-tight mb-4"
        >
          From User Story to <br/>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-500">
            Production Test Script
          </span>
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-lg text-zinc-400"
        >
          Paste your acceptance criteria below. Our fine-tuned AI will instantly generate robust, reliable Playwright or Cypress automation code.
        </motion.p>
      </div>

      <div className="grid lg:grid-cols-2 gap-8 items-start">
        
        {/* Left Column: Input */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.3 }}
          className="glass-panel rounded-2xl p-6 flex flex-col h-[600px]"
        >
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold flex items-center gap-2">
              <FileCode2 className="w-5 h-5 text-blue-400" />
              Requirements
            </h2>
            
            {/* Framework Toggle */}
            <div className="flex bg-zinc-900/80 rounded-lg p-1 border border-white/5">
              <button
                onClick={() => setFramework("playwright")}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  framework === "playwright" 
                    ? "bg-zinc-800 text-white shadow-sm" 
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Playwright
              </button>
              <button
                onClick={() => setFramework("cypress")}
                className={`px-4 py-1.5 rounded-md text-sm font-medium transition-all ${
                  framework === "cypress" 
                    ? "bg-zinc-800 text-white shadow-sm" 
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                Cypress
              </button>
            </div>
          </div>

          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="e.g. As a user, I want to be able to login with valid credentials (admin@test.com / password123). I should be redirected to the dashboard and see a 'Welcome Admin' message. If I use invalid credentials, I should see an error message."
            className="flex-1 w-full bg-zinc-950/50 border border-white/10 rounded-xl p-4 text-zinc-300 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-blue-500/50 resize-none font-mono text-sm leading-relaxed"
          />

          {error && (
            <div className="mt-4 p-3 rounded-lg bg-red-500/10 border border-red-500/20 text-red-400 text-sm flex items-center gap-2">
              <AlertCircle className="w-4 h-4" />
              {error}
            </div>
          )}

          <button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="mt-6 w-full py-3 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl font-medium transition-all transform active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg shadow-blue-500/20"
          >
            {isGenerating ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                Generating Script...
              </>
            ) : (
              <>
                <Play className="w-5 h-5" />
                Generate {framework === 'playwright' ? 'Playwright' : 'Cypress'} Test
              </>
            )}
          </button>
        </motion.div>

        {/* Right Column: Output */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.4 }}
          className="glass-panel rounded-2xl flex flex-col h-[600px] overflow-hidden"
        >
          <div className="flex items-center justify-between p-4 border-b border-white/5 bg-zinc-900/50">
            <h2 className="text-sm font-mono text-zinc-400 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse"></span>
              generated_test.spec.js
            </h2>
            
            <div className="flex items-center gap-2">
              <button 
                onClick={handleCopy}
                disabled={!generatedCode || isGenerating}
                className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-md transition-colors disabled:opacity-50"
                title="Copy to clipboard"
              >
                {copied ? <CheckCircle2 className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
              </button>
              <button 
                onClick={handleDownload}
                disabled={!generatedCode || isGenerating}
                className="p-2 text-zinc-400 hover:text-white hover:bg-white/10 rounded-md transition-colors disabled:opacity-50"
                title="Download file"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="flex-1 bg-[#0d0d12] overflow-auto relative">
            {!generatedCode && !isGenerating && (
              <div className="absolute inset-0 flex items-center justify-center text-zinc-600 font-mono text-sm">
                // Output will appear here...
              </div>
            )}
            
            <pre className="p-6 m-0 h-full">
              <code className="language-javascript">
                {generatedCode}
              </code>
            </pre>
          </div>
        </motion.div>

      </div>
    </div>
  );
}
