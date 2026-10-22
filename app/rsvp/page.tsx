"use client";

import React, { useState, useEffect, useMemo } from "react";
import Link from "next/link";
import { fetchRSVPsFromBackend, RSVPRecord, RSVPStats } from "@/lib/api";

export default function RSVPPage() {
  const [data, setData] = useState<RSVPRecord[]>([]);
  const [stats, setStats] = useState<RSVPStats | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<"all" | "attending" | "not_attending" | "bride" | "groom" | "both">("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [expandedRow, setExpandedRow] = useState<number | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);

  // Load RSVPs
  const loadData = async (isManualRefresh = false) => {
    if (isManualRefresh) setRefreshing(true);
    try {
      const response = await fetchRSVPsFromBackend();
      if (response && response.success) {
        setData(response.data);
        setStats(response.stats);
        setError(null);
      } else {
        setError("Unable to load RSVP records from the server.");
      }
    } catch (err: any) {
      setError(err?.message || "Failed to load data.");
    } finally {
      setLoading(false);
      if (isManualRefresh) {
        setTimeout(() => setRefreshing(false), 500);
      }
    }
  };

  useEffect(() => {
    loadData();
    // Auto-refresh every 30 seconds for live updates
    const interval = setInterval(() => {
      loadData();
    }, 30000);
    return () => clearInterval(interval);
  }, []);

  // Filtered and searched data
  const filteredData = useMemo(() => {
    return data.filter((item) => {
      // Filter by selection
      if (selectedFilter === "attending" && item.attending !== "yes") return false;
      if (selectedFilter === "not_attending" && item.attending !== "no") return false;
      if (selectedFilter === "bride" && item.family_side !== "bride") return false;
      if (selectedFilter === "groom" && item.family_side !== "groom") return false;
      if (selectedFilter === "both" && item.family_side !== "both") return false;

      // Filter by search query
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const matchesName = item.guest_name.toLowerCase().includes(query);
        const matchesSide = item.family_side.toLowerCase().includes(query);
        const matchesAnswers = JSON.stringify(item.answers || {}).toLowerCase().includes(query);
        return matchesName || matchesSide || matchesAnswers;
      }

      return true;
    });
  }, [data, selectedFilter, searchQuery]);

  // Download CSV export
  const exportToCSV = () => {
    if (!data.length) return;

    const headers = ["ID", "Guest Name", "Family Side", "Attending", "Submitted At", "Details"];
    const rows = data.map((r) => [
      r.id,
      `"${r.guest_name.replace(/"/g, '""')}"`,
      r.family_side,
      r.attending === "yes" ? "Attending" : "Not Attending",
      new Date(r.submitted_at).toLocaleString(),
      `"${JSON.stringify(r.answers || {}).replace(/"/g, '""')}"`,
    ]);

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `iqra_ashar_rsvps_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Copy brief summary to clipboard
  const copySummary = () => {
    if (!stats) return;
    const text = `🌸 *Iqra & Ashar Nikah RSVP Summary*\n` +
      `📅 Total Responses: ${stats.total}\n` +
      `✅ Attending: ${stats.attending} (${stats.total > 0 ? Math.round((stats.attending / stats.total) * 100) : 0}%)\n` +
      `💌 Wishes from Afar: ${stats.notAttending}\n` +
      `👰 Bride's Side (Shaikh): ${stats.brideSide}\n` +
      `🤵 Groom's Side (Khan): ${stats.groomSide}\n` +
      `🤝 Both/Friends: ${stats.bothSides}\n` +
      `🔗 Live: https://iqraasharnikah.vercel.app/rsvp`;

    navigator.clipboard.writeText(text).then(() => {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2500);
    });
  };

  // Percentage calculations
  const total = stats?.total || 0;
  const attendingPct = total > 0 ? Math.round(((stats?.attending || 0) / total) * 100) : 0;
  const bridePct = total > 0 ? Math.round(((stats?.brideSide || 0) / total) * 100) : 0;
  const groomPct = total > 0 ? Math.round(((stats?.groomSide || 0) / total) * 100) : 0;
  const bothPct = total > 0 ? Math.round(((stats?.bothSides || 0) / total) * 100) : 0;

  // Circular gauge math
  const radius = 38;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (attendingPct / 100) * circumference;

  return (
    <div className="min-h-[100dvh] h-[100dvh] overflow-y-auto bg-gradient-to-b from-[#181312] via-[#201917] to-[#14100f] text-[#fbf7ee] font-sans selection:bg-[#d4af37]/30">
      {/* Mobile-first centered frame */}
      <div className="max-w-md mx-auto min-h-full flex flex-col px-4 pt-5 pb-12">
        
        {/* Top Navigation Bar */}
        <header className="flex items-center justify-between gap-2 pb-4 border-b border-[#d4af37]/20">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2c221e]/80 border border-[#d4af37]/30 text-xs text-[#e8d5b5] hover:bg-[#3d302b] transition active:scale-95"
          >
            <svg className="w-3.5 h-3.5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            <span>Invitation</span>
          </Link>

          {/* Live indicator & Refresh */}
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-950/70 border border-emerald-500/40 text-[10px] font-medium text-emerald-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              Live DB
            </span>

            <button
              onClick={() => loadData(true)}
              disabled={refreshing}
              aria-label="Refresh data"
              className="p-1.5 rounded-full bg-[#2c221e]/80 border border-[#d4af37]/30 text-[#e8d5b5] hover:bg-[#3d302b] active:scale-90 transition"
              title="Refresh RSVPs"
            >
              <svg
                className={`w-3.5 h-3.5 text-[#d4af37] ${refreshing ? "animate-spin" : ""}`}
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
            </button>
          </div>
        </header>

        {/* Hero Title Section */}
        <section className="pt-4 pb-3 text-center">
          <span className="font-urdu text-sm text-[#d4af37] block mb-0.5">
            مہمانوں کی شرکت کے اعداد و شمار
          </span>
          <h1 className="font-serif text-2xl font-bold tracking-wide text-transparent bg-clip-text bg-gradient-to-r from-[#fae8c8] via-[#e5c583] to-[#c59d5f]">
            RSVP Intelligence
          </h1>
          <p className="text-[11px] text-[#c7b39b] mt-0.5">
            Live attendance tracker & family analytics for Iqra & Ashar
          </p>
        </section>

        {/* Quick KPI Stat Cards (2x2 Grid) */}
        <section className="grid grid-cols-2 gap-2.5 my-3">
          {/* Total Responses */}
          <div className="bg-[#241c19]/90 border border-[#d4af37]/25 rounded-2xl p-3.5 shadow-lg backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-[#d4af37]/5 rounded-full -mr-6 -mt-6 pointer-events-none" />
            <span className="text-[10px] uppercase tracking-wider text-[#b8a082] block font-medium">
              Total RSVPs
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold text-[#fbf7ee] font-serif">
                {loading ? "..." : total}
              </span>
              <span className="text-[10px] text-[#d4af37]/80">responses</span>
            </div>
            <div className="text-[10px] text-emerald-400 mt-1 flex items-center gap-1">
              <span>●</span> Recorded in PostgreSQL
            </div>
          </div>

          {/* Attendance Rate */}
          <div className="bg-[#241c19]/90 border border-[#d4af37]/25 rounded-2xl p-3.5 shadow-lg backdrop-blur-sm relative overflow-hidden">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-500/5 rounded-full -mr-6 -mt-6 pointer-events-none" />
            <span className="text-[10px] uppercase tracking-wider text-[#b8a082] block font-medium">
              Attendance
            </span>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-2xl font-bold text-emerald-300 font-serif">
                {loading ? "..." : `${attendingPct}%`}
              </span>
              <span className="text-[10px] text-[#c7b39b]">joyfully coming</span>
            </div>
            <div className="text-[10px] text-[#d4af37] mt-1">
              {stats ? `${stats.attending} Attending • ${stats.notAttending} Afar` : "..."}
            </div>
          </div>

          {/* Bride's Side */}
          <div className="bg-[#241c19]/90 border border-[#d4af37]/25 rounded-2xl p-3.5 shadow-lg backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-[#b8a082] font-medium">
                Bride&apos;s Side
              </span>
              <span className="text-xs">🌸</span>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-bold text-[#fbf7ee] font-serif">
                {loading ? "..." : stats?.brideSide || 0}
              </span>
              <span className="text-[10px] text-[#d4af37]">({bridePct}%)</span>
            </div>
            <div className="text-[10px] text-[#a8937b] mt-0.5">Shaikh Family</div>
          </div>

          {/* Groom's Side */}
          <div className="bg-[#241c19]/90 border border-[#d4af37]/25 rounded-2xl p-3.5 shadow-lg backdrop-blur-sm">
            <div className="flex items-center justify-between">
              <span className="text-[10px] uppercase tracking-wider text-[#b8a082] font-medium">
                Groom&apos;s Side
              </span>
              <span className="text-xs">👑</span>
            </div>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-xl font-bold text-[#fbf7ee] font-serif">
                {loading ? "..." : stats?.groomSide || 0}
              </span>
              <span className="text-[10px] text-[#d4af37]">({groomPct}%)</span>
            </div>
            <div className="text-[10px] text-[#a8937b] mt-0.5">Khan Family</div>
          </div>
        </section>

        {/* Visual Charts Section */}
        <section className="my-2 space-y-2.5">
          {/* Chart 1: Circular Attendance Gauge + Breakdown */}
          <div className="bg-[#251d1a]/80 border border-[#d4af37]/25 rounded-2xl p-4 shadow-lg backdrop-blur-md">
            <h2 className="text-xs font-semibold text-[#e8d5b5] flex items-center justify-between mb-3">
              <span>Attendance Breakdown</span>
              <span className="text-[10px] text-[#a8937b] font-normal">Real-time ratio</span>
            </h2>

            <div className="flex items-center gap-4">
              {/* Radial SVG Donut Gauge */}
              <div className="relative flex-shrink-0 w-24 h-24 flex items-center justify-center">
                <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
                  {/* Background Track */}
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    className="stroke-[#3a2c26]"
                    strokeWidth="8"
                    fill="transparent"
                  />
                  {/* Attendance Arc */}
                  <circle
                    cx="50"
                    cy="50"
                    r={radius}
                    stroke="url(#goldGradient)"
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={isNaN(strokeDashoffset) ? circumference : strokeDashoffset}
                    strokeLinecap="round"
                    fill="transparent"
                    className="transition-all duration-1000 ease-out"
                  />
                  <defs>
                    <linearGradient id="goldGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#d4af37" />
                      <stop offset="100%" stopColor="#10b981" />
                    </linearGradient>
                  </defs>
                </svg>

                {/* Center Percentage Label */}
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-base font-bold text-[#fae8c8] font-serif leading-none">
                    {loading ? "..." : `${attendingPct}%`}
                  </span>
                  <span className="text-[8px] uppercase tracking-wider text-[#b8a082] mt-0.5">
                    Attending
                  </span>
                </div>
              </div>

              {/* Legend & Count details */}
              <div className="flex-1 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                    <span className="text-[#fbf7ee]">Insha&apos;Allah Attending</span>
                  </div>
                  <span className="font-semibold text-emerald-300">{stats?.attending || 0}</span>
                </div>

                <div className="flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-600/80" />
                    <span className="text-[#c7b39b]">Duas from Afar</span>
                  </div>
                  <span className="font-semibold text-[#c7b39b]">{stats?.notAttending || 0}</span>
                </div>

                <div className="pt-1 border-t border-[#d4af37]/10 flex items-center justify-between text-[11px] text-[#a8937b]">
                  <span>Total RSVP Submissions</span>
                  <span className="font-bold text-[#fbf7ee]">{total}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Chart 2: Family Affiliation Progress Bars */}
          <div className="bg-[#251d1a]/80 border border-[#d4af37]/25 rounded-2xl p-4 shadow-lg backdrop-blur-md">
            <h2 className="text-xs font-semibold text-[#e8d5b5] flex items-center justify-between mb-3">
              <span>Family Affiliation Distribution</span>
              <span className="text-[10px] text-[#a8937b] font-normal">Bride vs Groom</span>
            </h2>

            <div className="space-y-3">
              {/* Bride's Side */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#fae8c8] flex items-center gap-1">
                    <span>🌸</span> Bride&apos;s Side (Shaikh)
                  </span>
                  <span className="font-medium text-[#d4af37]">{stats?.brideSide || 0} ({bridePct}%)</span>
                </div>
                <div className="w-full bg-[#382b26] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#d4af37] to-[#e8c785] h-full rounded-full transition-all duration-700"
                    style={{ width: `${bridePct}%` }}
                  />
                </div>
              </div>

              {/* Groom's Side */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#fae8c8] flex items-center gap-1">
                    <span>👑</span> Groom&apos;s Side (Khan)
                  </span>
                  <span className="font-medium text-[#d4af37]">{stats?.groomSide || 0} ({groomPct}%)</span>
                </div>
                <div className="w-full bg-[#382b26] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#b59560] to-[#cb9f8f] h-full rounded-full transition-all duration-700"
                    style={{ width: `${groomPct}%` }}
                  />
                </div>
              </div>

              {/* Both / Friends */}
              <div>
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-[#fae8c8] flex items-center gap-1">
                    <span>🤝</span> Mutual / Dear Friends
                  </span>
                  <span className="font-medium text-[#d4af37]">{stats?.bothSides || 0} ({bothPct}%)</span>
                </div>
                <div className="w-full bg-[#382b26] h-2 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-[#8c6f3d] to-[#d4af37] h-full rounded-full transition-all duration-700"
                    style={{ width: `${bothPct}%` }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Action Toolbar: CSV Export & Copy WhatsApp Summary */}
        <section className="flex gap-2 my-2">
          <button
            onClick={exportToCSV}
            disabled={!data.length}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-[#2c221e] border border-[#d4af37]/35 text-xs font-medium text-[#fae8c8] hover:bg-[#3d302b] active:scale-98 transition disabled:opacity-50"
          >
            <svg className="w-3.5 h-3.5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
            </svg>
            <span>Export CSV</span>
          </button>

          <button
            onClick={copySummary}
            disabled={!stats}
            className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gradient-to-r from-[#d4af37]/20 to-[#b59560]/20 border border-[#d4af37]/40 text-xs font-medium text-[#fae8c8] hover:bg-[#d4af37]/30 active:scale-98 transition disabled:opacity-50"
          >
            {copiedSummary ? (
              <>
                <svg className="w-3.5 h-3.5 text-emerald-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                </svg>
                <span className="text-emerald-300">Summary Copied!</span>
              </>
            ) : (
              <>
                <svg className="w-3.5 h-3.5 text-[#d4af37]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" />
                </svg>
                <span>Copy Summary</span>
              </>
            )}
          </button>
        </section>

        {/* Search Bar & View Mode Toggle */}
        <section className="my-2 space-y-2">
          <div className="relative">
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by guest name or side..."
              className="w-full pl-9 pr-8 py-2 bg-[#221a17] border border-[#d4af37]/30 rounded-xl text-xs text-[#fbf7ee] placeholder-[#8f7a6a] focus:outline-none focus:border-[#d4af37] transition"
            />
            <svg
              className="w-3.5 h-3.5 text-[#8f7a6a] absolute left-3 top-1/2 -translate-y-1/2"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8f7a6a] hover:text-[#fbf7ee] text-xs"
              >
                ✕
              </button>
            )}
          </div>

          {/* Filter Pills & View Mode */}
          <div className="flex items-center justify-between gap-1 overflow-x-auto pb-1 no-scrollbar">
            <div className="flex items-center gap-1.5">
              {[
                { key: "all", label: `All (${data.length})` },
                { key: "attending", label: `Attending (${stats?.attending || 0})` },
                { key: "not_attending", label: `Afar (${stats?.notAttending || 0})` },
                { key: "bride", label: `Bride (${stats?.brideSide || 0})` },
                { key: "groom", label: `Groom (${stats?.groomSide || 0})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setSelectedFilter(tab.key as any)}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-medium whitespace-nowrap transition active:scale-95 ${
                    selectedFilter === tab.key
                      ? "bg-[#d4af37] text-[#1e1714] font-semibold shadow-md"
                      : "bg-[#251d1a] border border-[#d4af37]/20 text-[#c7b39b] hover:border-[#d4af37]/50"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Cards vs Table toggle */}
            <div className="flex items-center bg-[#251d1a] border border-[#d4af37]/25 rounded-lg p-0.5 flex-shrink-0">
              <button
                onClick={() => setViewMode("cards")}
                aria-label="Cards view"
                className={`p-1 rounded text-xs transition ${
                  viewMode === "cards" ? "bg-[#d4af37] text-[#1c1512]" : "text-[#a8937b]"
                }`}
                title="Cards view"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
              </button>
              <button
                onClick={() => setViewMode("table")}
                aria-label="Table view"
                className={`p-1 rounded text-xs transition ${
                  viewMode === "table" ? "bg-[#d4af37] text-[#1c1512]" : "text-[#a8937b]"
                }`}
                title="Table view"
              >
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                </svg>
              </button>
            </div>
          </div>
        </section>

        {/* Data List: Cards or Table */}
        <section className="my-2 flex-1">
          {loading ? (
            <div className="space-y-2.5 py-6">
              {[1, 2, 3].map((n) => (
                <div key={n} className="bg-[#241c19]/60 border border-[#d4af37]/15 rounded-2xl p-4 animate-pulse">
                  <div className="flex justify-between items-center mb-2">
                    <div className="h-4 bg-[#3d2e27] rounded w-1/2" />
                    <div className="h-4 bg-[#3d2e27] rounded w-1/4" />
                  </div>
                  <div className="h-3 bg-[#3d2e27]/70 rounded w-1/3" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="bg-rose-950/40 border border-rose-500/30 rounded-2xl p-4 text-center my-4">
              <span className="text-xl block mb-1">⚠️</span>
              <p className="text-xs text-rose-300 font-medium">{error}</p>
              <button
                onClick={() => loadData(true)}
                className="mt-2.5 px-3 py-1 bg-rose-900/60 border border-rose-400/40 rounded-full text-[11px] text-rose-200"
              >
                Retry Connection
              </button>
            </div>
          ) : filteredData.length === 0 ? (
            <div className="bg-[#241c19]/60 border border-[#d4af37]/20 rounded-2xl p-6 text-center my-4">
              <span className="text-2xl block mb-1">💌</span>
              <p className="text-xs text-[#fae8c8] font-medium">No RSVP records found</p>
              <p className="text-[10px] text-[#a8937b] mt-0.5">
                {searchQuery
                  ? "Try changing your search keywords or filter."
                  : "Submissions submitted through the invitation will appear here live."}
              </p>
            </div>
          ) : viewMode === "cards" ? (
            /* Cards View */
            <div className="space-y-2.5">
              {filteredData.map((item) => {
                const isExpanded = expandedRow === item.id;
                const isAttending = item.attending === "yes";
                const sideColor =
                  item.family_side === "bride"
                    ? "bg-rose-950/40 border-rose-500/30 text-rose-300"
                    : item.family_side === "groom"
                    ? "bg-amber-950/40 border-amber-500/30 text-amber-300"
                    : "bg-blue-950/40 border-blue-500/30 text-blue-300";

                const sideLabel =
                  item.family_side === "bride"
                    ? "Bride's Side"
                    : item.family_side === "groom"
                    ? "Groom's Side"
                    : "Both / Friends";

                const formattedDate = new Date(item.submitted_at).toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  hour: "2-digit",
                  minute: "2-digit",
                });

                return (
                  <div
                    key={item.id}
                    onClick={() => setExpandedRow(isExpanded ? null : item.id)}
                    className="bg-[#251d1a]/85 border border-[#d4af37]/25 rounded-2xl p-3.5 shadow-md hover:border-[#d4af37]/50 transition cursor-pointer active:scale-[0.99]"
                  >
                    {/* Guest Header */}
                    <div className="flex items-start justify-between gap-2">
                      <div className="flex items-center gap-2.5">
                        {/* Avatar Initials */}
                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#d4af37]/30 to-[#8c6f3d]/40 border border-[#d4af37]/40 flex items-center justify-center text-xs font-bold text-[#fae8c8] font-serif flex-shrink-0">
                          {item.guest_name.charAt(0).toUpperCase()}
                        </div>
                        <div>
                          <h3 className="text-sm font-semibold text-[#fae8c8] leading-snug">
                            {item.guest_name}
                          </h3>
                          <div className="flex items-center gap-1.5 mt-0.5">
                            <span className={`px-2 py-0.5 rounded-full border text-[9px] font-medium ${sideColor}`}>
                              {sideLabel}
                            </span>
                            <span className="text-[10px] text-[#a8937b]">#{item.id}</span>
                          </div>
                        </div>
                      </div>

                      {/* Attendance Badge */}
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-semibold border flex-shrink-0 ${
                          isAttending
                            ? "bg-emerald-950/60 border-emerald-500/40 text-emerald-300"
                            : "bg-amber-950/50 border-amber-500/40 text-amber-300"
                        }`}
                      >
                        {isAttending ? "✓ Attending" : "✉ Afar"}
                      </span>
                    </div>

                    {/* Timestamp & Expand Hint */}
                    <div className="flex items-center justify-between mt-2.5 pt-2 border-t border-[#d4af37]/10 text-[10px] text-[#a8937b]">
                      <span>{formattedDate}</span>
                      <span className="text-[#d4af37] flex items-center gap-0.5">
                        {isExpanded ? "Hide details ▲" : "View details ▼"}
                      </span>
                    </div>

                    {/* Expandable Answers Section */}
                    {isExpanded && (
                      <div className="mt-2.5 pt-2.5 border-t border-[#d4af37]/15 space-y-1.5 text-xs text-[#fae8c8]/90">
                        <div className="bg-[#1e1714] rounded-xl p-2.5 border border-[#d4af37]/15">
                          <span className="text-[10px] uppercase tracking-wider text-[#d4af37] block font-semibold mb-1">
                            Submission Payload
                          </span>
                          {Object.entries(item.answers || {}).length === 0 ? (
                            <span className="text-[11px] text-[#8f7a6a] italic">No extra questions recorded</span>
                          ) : (
                            <div className="space-y-1">
                              {Object.entries(item.answers || {}).map(([key, val]) => (
                                <div key={key} className="flex justify-between items-start text-[11px] gap-2">
                                  <span className="text-[#b8a082] capitalize">{key}:</span>
                                  <span className="text-[#fbf7ee] font-medium text-right break-all">
                                    {typeof val === "object" ? JSON.stringify(val) : String(val)}
                                  </span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ) : (
            /* Table View */
            <div className="bg-[#241c19]/90 border border-[#d4af37]/25 rounded-2xl overflow-hidden shadow-lg">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs border-collapse">
                  <thead>
                    <tr className="bg-[#1c1513] border-b border-[#d4af37]/20 text-[10px] uppercase tracking-wider text-[#b8a082]">
                      <th className="py-2.5 px-3">#</th>
                      <th className="py-2.5 px-3">Guest</th>
                      <th className="py-2.5 px-3">Status</th>
                      <th className="py-2.5 px-3">Side</th>
                      <th className="py-2.5 px-3 whitespace-nowrap">Date</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#d4af37]/10">
                    {filteredData.map((row) => (
                      <tr key={row.id} className="hover:bg-[#2e231f]/50 transition">
                        <td className="py-2.5 px-3 font-mono text-[10px] text-[#a8937b]">#{row.id}</td>
                        <td className="py-2.5 px-3 font-medium text-[#fae8c8]">{row.guest_name}</td>
                        <td className="py-2.5 px-3">
                          <span
                            className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-semibold ${
                              row.attending === "yes"
                                ? "bg-emerald-950/70 border border-emerald-500/40 text-emerald-300"
                                : "bg-amber-950/60 border border-amber-500/40 text-amber-300"
                            }`}
                          >
                            {row.attending === "yes" ? "Attending" : "Afar"}
                          </span>
                        </td>
                        <td className="py-2.5 px-3 capitalize text-[10px] text-[#c7b39b]">{row.family_side}</td>
                        <td className="py-2.5 px-3 text-[10px] text-[#8f7a6a] whitespace-nowrap">
                          {new Date(row.submitted_at).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                          })}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </section>

        {/* Footer Note */}
        <footer className="pt-6 pb-2 text-center text-[10px] text-[#8f7a6a] border-t border-[#d4af37]/15 mt-4">
          <span>Iqra & Ashar Nikah • Powered by PostgreSQL & Render API</span>
        </footer>

      </div>
    </div>
  );
}
