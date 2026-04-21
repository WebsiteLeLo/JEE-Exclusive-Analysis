import { useState } from "react";
import { Target, BookOpen, Award, FileText, Clock, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";
import StatCard from "@/components/StatCard";
import { advancedYearlyStats, advancedCutoffs, advancedTopicWeightage, advancedPaperPattern, difficultyByYear } from "@/data/jeeData";

const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];
const ADV_YEARS = [2015, 2016, 2017, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025];
const SUBJECTS = ["Physics", "Chemistry", "Mathematics"] as const;
const SUBJECT_COLORS = { Physics: "#3b82f6", Chemistry: "#22c55e", Mathematics: "#f59e0b" };

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-xs">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color ?? "inherit" }}>{p.name}: {p.value}{typeof p.value === "number" && (p.name as string).toLowerCase().includes("%") ? "%" : ""}</p>
        ))}
      </div>
    );
  }
  return null;
};

export default function AdvancedAnalysis() {
  const [selectedYear, setSelectedYear] = useState(2025);
  const [selectedSubject, setSelectedSubject] = useState<typeof SUBJECTS[number]>("Physics");

  const yearStat = advancedYearlyStats.find(s => s.year === selectedYear)!;
  const cutoffRow = advancedCutoffs.find(c => c.year === selectedYear)!;
  const topicData = advancedTopicWeightage[selectedSubject]?.[selectedYear] ?? [];
  const patternRow = advancedPaperPattern.find(p => p.year === selectedYear);

  const cutoffTrend = advancedCutoffs.map(c => ({
    year: String(c.year),
    "Gen (marks)": c.genAggregate,
    "OBC (marks)": c.obc,
    "SC/ST (marks)": c.sc,
    "% of Total": c.genPct,
  }));

  const diffAdv = difficultyByYear.map(d => ({
    year: String(d.year),
    Physics: d.advPhysics,
    Chemistry: d.advChemistry,
    Maths: d.advMaths,
  }));

  const radarData = [
    { subject: "Physics", Mains: difficultyByYear.find(d => d.year === selectedYear)?.mainsPhysics ?? 0, Advanced: difficultyByYear.find(d => d.year === selectedYear)?.advPhysics ?? 0 },
    { subject: "Chemistry", Mains: difficultyByYear.find(d => d.year === selectedYear)?.mainsChemistry ?? 0, Advanced: difficultyByYear.find(d => d.year === selectedYear)?.advChemistry ?? 0 },
    { subject: "Maths", Mains: difficultyByYear.find(d => d.year === selectedYear)?.mainsMaths ?? 0, Advanced: difficultyByYear.find(d => d.year === selectedYear)?.advMaths ?? 0 },
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-700 to-purple-900 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE Advanced Analysis</h1>
            <p className="text-purple-200 text-sm">2015–2025 — Complete Year-wise Breakdown</p>
          </div>
        </div>
        <p className="text-purple-100 text-sm mt-3 max-w-2xl">
          Official data from IIT Advanced result portals. Includes qualifying cutoffs, paper pattern changes,
          conducting IIT details, topic-wise weightage, and difficulty comparisons across all years.
        </p>
      </div>

      {/* Year selector */}
      <div>
        <p className="text-xs text-muted-foreground mb-2">Select year for detailed analysis:</p>
        <div className="flex flex-wrap gap-2">
          {ADV_YEARS.map(y => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
                selectedYear === y
                  ? "bg-purple-600 text-white border-purple-600 shadow-md"
                  : "bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground"
              }`}
              data-testid={`btn-adv-year-${y}`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* Year stat cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Conducting IIT" value={yearStat?.conductedBy?.replace("IIT ", "") ?? "—"} subtext="Rotating organizer" icon={<BookOpen className="w-4 h-4" />} color="purple" />
        <StatCard label="Appeared" value={yearStat ? ((yearStat.appeared / 1000).toFixed(0) + "K") : "—"} subtext="Registered candidates" icon={<FileText className="w-4 h-4" />} color="blue" />
        <StatCard label="Qualified" value={yearStat?.qualified.toLocaleString() ?? "—"} subtext="In merit list" icon={<Award className="w-4 h-4" />} color="green" />
        <StatCard label="Total Marks" value={yearStat?.totalMarks ?? "—"} subtext={`IIT Seats: ${yearStat?.iitSeats.toLocaleString()}`} icon={<Clock className="w-4 h-4" />} color="amber" />
      </div>

      {/* Paper pattern for selected year */}
      {patternRow && (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-semibold text-foreground mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            {selectedYear} — Paper Pattern
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
            <div className="bg-muted/40 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">Paper 1 Marks</p>
              <p className="text-2xl font-bold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{patternRow.p1Marks}</p>
            </div>
            <div className="bg-muted/40 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">Paper 2 Marks</p>
              <p className="text-2xl font-bold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{patternRow.p2Marks}</p>
            </div>
            <div className="bg-muted/40 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground">Negative Marking</p>
              <p className="text-lg font-bold text-foreground">{patternRow.negMarking ? "Yes" : "No"}</p>
            </div>
          </div>
          <div className="flex flex-wrap gap-2 mb-3">
            {patternRow.types.map(t => (
              <span key={t} className="px-2 py-0.5 text-xs bg-purple-100 dark:bg-purple-900/50 text-purple-700 dark:text-purple-300 rounded-full">{t}</span>
            ))}
          </div>
          <p className="text-sm text-muted-foreground">{patternRow.note}</p>
        </div>
      )}

      {/* Cutoffs for selected year */}
      {cutoffRow && (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            {selectedYear} — Qualifying Cutoffs (Official IIT data)
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm" data-testid="table-adv-cutoffs-year">
              <thead>
                <tr className="border-b border-border">
                  <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Category</th>
                  <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Min Aggregate</th>
                  <th className="text-center py-2 px-3 font-semibold text-muted-foreground">% of {cutoffRow.totalMarks}</th>
                  <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Subject Min</th>
                </tr>
              </thead>
              <tbody>
                {[
                  { cat: "General (CRL)", agg: cutoffRow.genAggregate, sub: cutoffRow.genSubject },
                  { cat: "OBC-NCL / EWS", agg: cutoffRow.obc, sub: Math.round(cutoffRow.obc / 3) },
                  { cat: "SC / ST / PwD", agg: cutoffRow.sc, sub: Math.round(cutoffRow.sc / 3) },
                ].map(r => (
                  <tr key={r.cat} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-2 px-3 font-medium">{r.cat}</td>
                    <td className="py-2 px-3 text-center font-bold text-purple-600 dark:text-purple-400">{r.agg}</td>
                    <td className="py-2 px-3 text-center text-muted-foreground">{((r.agg / cutoffRow.totalMarks) * 100).toFixed(1)}%</td>
                    <td className="py-2 px-3 text-center text-muted-foreground">≥{r.sub} per subject</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-3 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg flex gap-2">
            <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
            <p className="text-xs text-amber-700 dark:text-amber-300">
              Both conditions must be met: minimum aggregate AND minimum marks in each individual subject. Failing either disqualifies the candidate.
            </p>
          </div>
        </div>
      )}

      {/* Cutoff trend all years */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Qualifying Cutoff Trend — General Category (2015–2025)</h3>
        <p className="text-xs text-muted-foreground mb-3">Minimum aggregate marks for General CRL. Note: Total marks differ across years.</p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div>
            <p className="text-xs text-muted-foreground mb-2 font-medium">Absolute Marks</p>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={cutoffTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="Gen (marks)" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="OBC (marks)" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="SC/ST (marks)" fill="hsl(var(--chart-5))" radius={[4, 4, 0, 0]} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-2 font-medium">As % of Total (General CRL)</p>
            <ResponsiveContainer width="100%" height={200}>
              <LineChart data={cutoffTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="year" tick={{ fontSize: 10 }} />
                <YAxis domain={[15, 40]} tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="% of Total" stroke="hsl(var(--chart-1))" strokeWidth={2.5} dot={{ r: 4 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Topic Weightage */}
      {YEARS.includes(selectedYear as any) && (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <div className="flex flex-wrap items-center gap-3 mb-5">
            <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
              {selectedYear} — Topic Weightage (% of marks)
            </h3>
            <div className="flex gap-2 ml-auto">
              {SUBJECTS.map(s => (
                <button
                  key={s}
                  onClick={() => setSelectedSubject(s)}
                  className={`px-3 py-1 rounded-md text-xs font-semibold transition-all border ${selectedSubject === s ? "text-white border-transparent" : "bg-card text-muted-foreground border-border hover:bg-muted"}`}
                  style={selectedSubject === s ? { backgroundColor: SUBJECT_COLORS[s], borderColor: SUBJECT_COLORS[s] } : {}}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          {topicData.length > 0 ? (
            <ResponsiveContainer width="100%" height={topicData.length * 40 + 30}>
              <BarChart data={topicData} layout="vertical" margin={{ top: 0, right: 50, left: 10, bottom: 0 }}>
                <XAxis type="number" domain={[0, 25]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                <YAxis type="category" dataKey="topic" tick={{ fontSize: 11 }} width={200} />
                <Tooltip content={({ active, payload, label }) => active && payload?.length ? (
                  <div className="bg-card border border-border rounded-lg shadow-lg p-2 text-xs">
                    <p className="font-semibold">{label}</p>
                    <p style={{ color: SUBJECT_COLORS[selectedSubject] }}>{payload[0].value}% of marks</p>
                  </div>
                ) : null} />
                <Bar dataKey="pct" name="% of marks" fill={SUBJECT_COLORS[selectedSubject]} radius={[0, 4, 4, 0]} label={{ position: "right", fontSize: 11, formatter: (v: number) => `${v}%` }} />
              </BarChart>
            </ResponsiveContainer>
          ) : <p className="text-sm text-muted-foreground">Topic weightage data available for 2019–2025 only.</p>}
        </div>
      )}

      {/* Mains vs Advanced difficulty radar */}
      {YEARS.includes(selectedYear as any) && (
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-semibold text-foreground mb-5" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            {selectedYear} — Mains vs Advanced Difficulty Comparison
          </h3>
          <ResponsiveContainer width="100%" height={280}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="hsl(var(--border))" />
              <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
              <PolarRadiusAxis domain={[30, 80]} tick={{ fontSize: 10 }} />
              <Radar name="JEE Mains" dataKey="Mains" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.25} />
              <Radar name="JEE Advanced" dataKey="Advanced" stroke="hsl(var(--chart-4))" fill="hsl(var(--chart-4))" fillOpacity={0.25} />
              <Legend />
              <Tooltip />
            </RadarChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* Advanced difficulty trend */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Difficulty Score Trend — JEE Advanced (2015–2025)</h3>
        <p className="text-xs text-muted-foreground mb-3">Higher = harder. Based on coaching institute analysis and AIR 1–100 student interviews.</p>
        <ResponsiveContainer width="100%" height={230}>
          <LineChart data={diffAdv} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis domain={[30, 75]} tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="Physics" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="Chemistry" stroke="#22c55e" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="Maths" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* All years cutoff table */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>All Years — Qualifying Cutoffs Summary</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-all-adv-cutoffs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Year</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Total</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Gen</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Gen %</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">OBC</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">SC/ST</th>
                <th className="text-left py-2 px-3 font-semibold text-muted-foreground">IIT</th>
              </tr>
            </thead>
            <tbody>
              {[...advancedCutoffs].reverse().map((c) => {
                const adv = advancedYearlyStats.find(a => a.year === c.year);
                return (
                  <tr key={c.year} className={`border-b border-border hover:bg-muted/50 transition-colors ${selectedYear === c.year ? "bg-purple-50 dark:bg-purple-950/20" : ""}`}>
                    <td className="py-2 px-3 font-bold text-primary">{c.year}</td>
                    <td className="py-2 px-3 text-center text-muted-foreground">{c.totalMarks}</td>
                    <td className="py-2 px-3 text-center font-bold text-purple-600 dark:text-purple-400">{c.genAggregate}</td>
                    <td className="py-2 px-3 text-center text-muted-foreground">{c.genPct}%</td>
                    <td className="py-2 px-3 text-center">{c.obc}</td>
                    <td className="py-2 px-3 text-center">{c.sc}</td>
                    <td className="py-2 px-3 text-xs text-muted-foreground">{adv?.conductedBy}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
