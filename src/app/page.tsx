"use client";

import React, { useState } from "react";

interface Ticket {
  id: number;
  title: string;
  technicalDescription: string;
  estimatedPoints: number;
  priority: "LOW" | "MEDIUM" | "HIGH" | string;
}

interface ApiResponse {
  success: boolean;
  feature: string;
  summary: string;
  insertedTicketsCount: number;
  tickets: Ticket[];
}

export default function Home() {
  const [prompt, setPrompt] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<ApiResponse | null>(null);

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prompt.trim()) return;

    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch("http://localhost:3000/tickets/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ prompt }),
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.message || "Something went wrong running compilation layer.");
      }

      const data: ApiResponse = await response.json();
      setResult(data);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : "Failed to reach backend ecosystem.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="max-w-5xl mx-auto px-4 py-12">
      {/* Header Section */}
      <div className="text-center mb-10">
        <h1 className="text-4xl font-extrabold tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-400 mb-3">
          Automated Feature Ticket Creator
        </h1>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          Type a raw feature idea. Gemini will compile it into structured, type-safe development tickets and flush them directly into your SQL database.
        </p>
      </div>

      {/* Input Formulation Dashboard */}
      <div className="bg-slate-800 border border-slate-700 rounded-xl p-6 shadow-xl mb-10">
        <form onSubmit={handleGenerate} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-300 mb-2">
              Raw Feature Requirements Description
            </label>
            <textarea
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              placeholder="e.g., Build a production-grade multi-tenant authorization framework supporting JWT rotation, Google OAuth, session validation middleware, and user profile metadata updates..."
              className="w-full h-36 px-4 py-3 bg-slate-900 border border-slate-700 rounded-lg focus:ring-2 focus:ring-cyan-500 focus:border-transparent outline-none text-slate-200 placeholder-slate-500 font-sans transition"
            />
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={loading || prompt.trim().length < 10}
              className="px-6 py-3 bg-gradient-to-r from-teal-500 to-cyan-500 disabled:from-slate-700 disabled:to-slate-700 text-slate-950 font-bold rounded-lg transition transform active:scale-95 disabled:transform-none disabled:cursor-not-allowed shadow-md"
            >
              {loading ? "Processing Architecture & Saving to DB..." : "Compile & Commit Tickets"}
            </button>
          </div>
        </form>
      </div>

      {/* Error Output Indicator */}
      {error && (
        <div className="p-4 mb-8 bg-red-950/50 border border-red-800 rounded-lg text-red-400 text-sm">
          ⚠️ <strong>Execution Error:</strong> {error}
        </div>
      )}

      {/* Generated Result Workspace Layout */}
      {result && (
        <div className="space-y-6 animation-fade-in">
          <div className="border-l-4 border-teal-400 bg-slate-800/60 p-6 rounded-r-xl border border-slate-700/60">
            <span className="text-xs font-semibold text-teal-400 uppercase tracking-wider block mb-1">
              Database Feature Group Name
            </span>
            <h2 className="text-2xl font-bold text-slate-100 mb-2">{result.feature}</h2>
            <p className="text-slate-300 text-sm leading-relaxed">{result.summary}</p>
            <div className="mt-4 inline-flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-full text-xs text-slate-400 border border-slate-700">
              <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse"></span>
              Committed records row count: <strong>{result.insertedTicketsCount}</strong>
            </div>
          </div>

          <h3 className="text-xl font-bold text-slate-200 pt-4 flex items-center gap-2">
            📋 Generated Development Sub-tasks Array
          </h3>

          <div className="grid gap-6 md:grid-cols-2">
            {result.tickets.map((ticket) => (
              <div
                key={ticket.id}
                className="bg-slate-800 border border-slate-700 hover:border-slate-600 rounded-xl p-5 shadow-md flex flex-col justify-between transition group"
              >
                <div>
                  <div className="flex items-start justify-between gap-4 mb-3">
                    <h4 className="font-bold text-lg text-slate-200 group-hover:text-teal-400 transition">
                      {ticket.title}
                    </h4>
                    <span
                      className={`text-xs px-2.5 py-1 font-bold rounded-md ${
                        ticket.priority === "HIGH"
                          ? "bg-red-950 text-red-400 border border-red-800"
                          : ticket.priority === "MEDIUM"
                          ? "bg-amber-950 text-amber-400 border border-amber-800"
                          : "bg-slate-900 text-slate-400 border border-slate-700"
                      }`}
                    >
                      {ticket.priority}
                    </span>
                  </div>
                  <p className="text-slate-400 text-sm leading-relaxed mb-4 whitespace-pre-wrap">
                    {ticket.technicalDescription}
                  </p>
                </div>

                <div className="pt-3 border-t border-slate-700/60 flex items-center justify-between text-xs text-slate-400">
                  <span>DB Ticket Record ID: <strong className="text-slate-300">#{ticket.id}</strong></span>
                  <span className="bg-slate-900 px-2 py-1 rounded border border-slate-700">
                    Estimation: <strong className="text-cyan-400 font-mono text-sm">{ticket.estimatedPoints}</strong> pts
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </main>
  );
}