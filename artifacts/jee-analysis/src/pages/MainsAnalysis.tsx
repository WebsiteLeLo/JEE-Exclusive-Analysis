import { useState } from "react";
import { FileText, Clock, Calculator, BookOpen } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, LineChart, Line, Legend } from "recharts";
import StatCard from "@/components/StatCard";
import { mainsCutoffs, mainsTopicWeightage, mainsYearlyStats, difficultyByYear, marksVsPercentile } from "@/data/jeeData";

const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
const SUBJECTS = ["Physics", "Chemistry", "Mathematics"] as const;
const SUBJECT_COLORS = { Physics: "#3b82f6", Chemistry: "#22c55e", Mathematics: "#f59e0b" };

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-xs">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color ?? "inherit" }}>{p.name}: {p.value}{typeof p.value === "number" && p.value <= 100 && p.name?.includes("%ile") ? " %ile" : ""}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function MainsAnalysis() {
  const [selectedYear, setSelectedYear] = useState(2025);
  const [selectedSubject, setSelectedSubject] = useState<typeof SUBJECTS[number]>("Physics");

  const yearStat = mainsYearlyStats.find(s => s.year === selectedYear)!;
  const cutoffRow = mainsCutoffs.find(c => c.year === selectedYear);
  const topicData = mainsTopicWeightage[selectedSubject]?.[selectedYear] ?? [];
  const percentileData = marksVsPercentile[selectedYear] ?? [];

  const cutoffTrend = mainsCutoffs.map(c => ({
    year: String(c.year),
    General: c.general.toFixed(2),
    "OBC-NCL": c.obcNcl?.toFixed(2) ?? null,
    SC: c.sc.toFixed(2),
    ST: c.st.toFixed(2),
  }));

  const difficultyTrendForYear = difficultyByYear.map(d => ({
    year: String(d.year),
    Physics: d.mainsPhysics,
    Chemistry: d.mainsChemistry,
    Maths: d.mainsMaths,
  }));

  const patternNote: Record<number, string> = {
    2019: "Changed to CBT. 75 Qs, 300 marks. Percentile normalization introduced.",
    2020: "COVID year. Only 2 shifts in Sept. Paper was relatively easier.",
    2021: "4 sessions. Numerical section — attempt any 5 out of 10.",
    2022: "2 sessions. Paper 2 restructured for B.Planning.",
    2023: "Questions reverted to 90 total. Numerical section fully compulsory.",
    2024: "Record 13.8L registrations. Maths was toughest across both sessions.",
    2025: "Record 15.4L unique registrations — highest ever. General cutoff dipped slightly to 93.10 percentile. 2,50,236 qualified for Advanced.",
  };

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE Mains Analysis</h1>
            <p className="text-blue-200 text-sm">2019–2025 — Year-by-Year Breakdown</p>
          </div>
        </div>
        <p className="text-blue-100 text-sm mt-3 max-w-2xl">
          Comprehensive subject-wise weightage, cutoffs, percentile mapping, and difficulty analysis across all JEE Mains sessions.
          Select a year below to view year-specific data.
        </p>
      </div>

      {/* Year Selector */}
      <div className="flex flex-wrap gap-2">
        {YEARS.map(y => (
          <button
            key={y}
            onClick={() => setSelectedYear(y)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
              selectedYear === y
                ? "bg-primary text-primary-foreground border-primary shadow-md"
                : "bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground"
            }`}
            data-testid={`btn-year-${y}`}
          >
            {y}
          </button>
        ))}
      </div>

      {/* Pattern note */}
      {patternNote[selectedYear] && (
        <div className="p-3 bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-800 rounded-lg text-sm text-blue-700 dark:text-blue-300">
          <strong>{selectedYear}:</strong> {patternNote[selectedYear]}
        </div>
      )}

      {/* Year stats cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Registered" value={yearStat ? ((yearStat.registered / 100000).toFixed(2) + "L") : "—"} icon={<Calculator className="w-4 h-4" />} color="blue" />
        <StatCard label="Appeared" value={yearStat ? ((yearStat.appeared / 100000).toFixed(2) + "L") : "—"} icon={<FileText className="w-4 h-4" />} color="purple" />
        <StatCard label="Sessions" value={yearStat?.sessions ?? "—"} subtext="Attempts" icon={<Clock className="w-4 h-4" />} color="green" />
        <StatCard label="Max Marks" value={yearStat?.maxMarks ?? "—"} subtext={yearStat?.mode} icon={<BookOpen className="w-4 h-4" />} color="amber" />
      </div>

      {/* Cutoff for selected year */}
      {cutoffRow && (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            {selectedYear} — Category-wise Cutoffs (Percentile for Advanced Qualification)
          </h3>
          <div className="space-y-3">
            {[
              { label: "General", value: cutoffRow.general },
              { label: "EWS", value: cutoffRow.ews },
              { label: "OBC-NCL", value: cutoffRow.obcNcl },
              { label: "SC", value: cutoffRow.sc },
              { label: "ST", value: cutoffRow.st },
              { label: "PwD", value: cutoffRow.pwd },
            ].map(c => c.value !== null && (
              <div key={c.label} className="flex items-center gap-4">
                <div className="w-20 text-sm font-medium text-foreground shrink-0">{c.label}</div>
                <div className="flex-1">
                  <div className="h-7 bg-muted rounded-lg overflow-hidden">
                    <div
                      className="h-full rounded-lg bg-gradient-to-r from-blue-500 to-blue-600"
                      style={{ width: `${Math.max((c.value! / 100) * 100, 1)}%` }}
                    />
                  </div>
                </div>
                <div className="w-24 text-right text-sm font-bold text-foreground shrink-0">
                  {c.value! < 1 ? c.value!.toFixed(4) : c.value!.toFixed(2)} %ile
                </div>
              </div>
            ))}
          </div>
          <p className="text-xs text-muted-foreground mt-3">Source: NTA official JEE Mains result notification</p>
        </div>
      )}

      {/* Subject topic weightage */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            {selectedYear} — Topic Weightage (No. of Questions)
          </h3>
          <div className="flex gap-2 ml-auto">
            {SUBJECTS.map(s => (
              <button
                key={s}
                onClick={() => setSelectedSubject(s)}
                className={`px-3 py-1 rounded-md text-xs font-semibold transition-all border ${
                  selectedSubject === s
                    ? "text-white border-transparent shadow"
                    : "bg-card text-muted-foreground border-border hover:bg-muted"
                }`}
                style={selectedSubject === s ? { backgroundColor: SUBJECT_COLORS[s], borderColor: SUBJECT_COLORS[s] } : {}}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
        {topicData.length > 0 ? (
          <ResponsiveContainer width="100%" height={topicData.length * 38 + 30}>
            <BarChart data={topicData} layout="vertical" margin={{ top: 0, right: 40, left: 10, bottom: 0 }}>
              <XAxis type="number" domain={[0, 8]} tick={{ fontSize: 11 }} />
              <YAxis type="category" dataKey="topic" tick={{ fontSize: 11 }} width={180} />
              <Tooltip content={({ active, payload, label }) => {
                if (active && payload?.length) return (
                  <div className="bg-card border border-border rounded-lg shadow-lg p-2 text-xs">
                    <p className="font-semibold">{label}</p>
                    <p style={{ color: SUBJECT_COLORS[selectedSubject] }}>{payload[0].value} questions</p>
                  </div>
                );
                return null;
              }} />
              <Bar dataKey="count" name="Questions" fill={SUBJECT_COLORS[selectedSubject]} radius={[0, 4, 4, 0]} label={{ position: "right", fontSize: 11 }} />
            </BarChart>
          </ResponsiveContainer>
        ) : (
          <p className="text-sm text-muted-foreground">Topic weightage data not available for {selectedYear}.</p>
        )}
      </div>

      {/* Marks vs Percentile */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          {selectedYear} — Marks vs Percentile Mapping
        </h3>
        {percentileData.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={percentileData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="marks" tick={{ fontSize: 11 }} label={{ value: "Marks", position: "insideBottom", offset: -2, fontSize: 11 }} />
                <YAxis domain={[70, 100]} tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%ile`} />
                <Tooltip content={({ active, payload, label }) => {
                  if (active && payload?.length) return (
                    <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-xs">
                      <p className="font-semibold">{label} marks</p>
                      <p className="text-primary">{payload[0].value} percentile</p>
                    </div>
                  );
                  return null;
                }} />
                <Line type="monotone" dataKey="percentile" stroke="hsl(var(--chart-1))" strokeWidth={2.5} dot={{ r: 3 }} name="Percentile" />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 overflow-x-auto">
              <table className="text-xs w-full">
                <thead><tr className="border-b border-border">{percentileData.map(p => <th key={p.marks} className="py-2 px-2 text-center text-muted-foreground font-medium">{p.marks}</th>)}</tr></thead>
                <tbody><tr>{percentileData.map(p => <td key={p.marks} className="py-2 px-2 text-center font-semibold text-primary">{p.percentile}</td>)}</tr></tbody>
              </table>
              <p className="text-xs text-muted-foreground mt-1 text-center">Marks → Percentile</p>
            </div>
          </>
        ) : <p className="text-sm text-muted-foreground">Data not available for this year.</p>}
      </div>

      {/* Cutoff trend 2019–2025 */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Cutoff Percentile Trend — All Categories (2019–2025)</h3>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={cutoffTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 10 }} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="General" stroke="hsl(var(--chart-1))" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="OBC-NCL" stroke="hsl(var(--chart-2))" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="SC" stroke="hsl(var(--chart-4))" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="ST" stroke="hsl(var(--chart-5))" strokeWidth={2} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2">Percentile required to qualify for JEE Advanced. NTA official data. EWS category introduced from 2020.</p>
      </div>

      {/* Difficulty trend Mains */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Difficulty Score Trend — JEE Mains (2015–2025)</h3>
        <p className="text-xs text-muted-foreground mb-3">Higher = harder. Scores based on student surveys by major coaching institutes.</p>
        <ResponsiveContainer width="100%" height={230}>
          <LineChart data={difficultyTrendForYear} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis domain={[40, 80]} tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="Physics" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 4, fill: selectedYear === undefined ? "#3b82f6" : undefined }} />
            <Line type="monotone" dataKey="Chemistry" stroke="#22c55e" strokeWidth={2.5} />
            <Line type="monotone" dataKey="Maths" stroke="#f59e0b" strokeWidth={2.5} />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
