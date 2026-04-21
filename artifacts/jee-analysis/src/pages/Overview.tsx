import { Users, GraduationCap, Trophy, BookOpen, TrendingUp, Award, Info } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend, AreaChart, Area } from "recharts";
import StatCard from "@/components/StatCard";
import { mainsYearlyStats, advancedYearlyStats, difficultyByYear, keyPatternChanges } from "@/data/jeeData";

function fmt(n: number) {
  if (n >= 100000) return (n / 100000).toFixed(2) + "L";
  return n.toLocaleString();
}

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-xs">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>{p.name}: {typeof p.value === "number" && p.value > 1000 ? fmt(p.value) : p.value}{typeof p.value === "number" && (p.name as string).toLowerCase().includes("%") ? "%" : ""}</p>
        ))}
      </div>
    );
  }
  return null;
};

const latest = mainsYearlyStats[mainsYearlyStats.length - 1];
const latestAdv = advancedYearlyStats[advancedYearlyStats.length - 1];

const combinedTrend = mainsYearlyStats.map(m => {
  const adv = advancedYearlyStats.find(a => a.year === m.year);
  return {
    year: String(m.year),
    "Mains Reg.": m.registered,
    "Mains Appeared": m.appeared,
    "Adv. Appeared": adv?.appeared ?? 0,
    "Adv. Qualified": adv?.qualified ?? 0,
  };
});

const advQualifiedTrend = advancedYearlyStats.map(a => ({
  year: String(a.year),
  "Qualified": a.qualified,
  "IIT Seats": a.iitSeats,
}));

export default function Overview() {
  return (
    <div className="space-y-8">
      <div className="hero-gradient rounded-2xl p-8 text-white">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-3 py-1 text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            <span>10-Year Historical Analysis: 2015–2024</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            JEE Mains & Advanced<br />Complete Historical Analysis
          </h1>
          <p className="text-blue-100 text-base leading-relaxed mb-6">
            A decade of JEE data — real statistics from NTA official results, IIT Advanced portals and JoSAA counselling
            reports spanning 2015 to 2024. Registration trends, cutoffs, difficulty analysis, and cutoff evolution.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white/10 rounded-xl px-4 py-3">
              <p className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>13.8L+</p>
              <p className="text-blue-200 text-xs">2024 Registrations (record)</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-3">
              <p className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>2.5L</p>
              <p className="text-blue-200 text-xs">2024 Advanced Qualifiers</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-3">
              <p className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>17,385</p>
              <p className="text-blue-200 text-xs">IIT Seats (2023–24)</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-3">
              <p className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>10</p>
              <p className="text-blue-200 text-xs">Years of Data</p>
            </div>
          </div>
        </div>
      </div>

      {/* Latest year at-a-glance */}
      <div>
        <h2 className="text-xl font-bold text-foreground mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE 2024 — Latest Year Snapshot</h2>
        <p className="text-sm text-muted-foreground mb-4">Official NTA/IIT Madras data</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard label="Mains Registered" value={fmt(latest.registered)} subtext="Record high" icon={<Users className="w-4 h-4" />} color="blue" />
          <StatCard label="Mains Appeared" value={fmt(latest.appeared)} subtext="87.8% attendance" icon={<BookOpen className="w-4 h-4" />} color="purple" />
          <StatCard label="Adv. Qualified" value={latestAdv.qualified.toLocaleString()} subtext="Final merit list" icon={<GraduationCap className="w-4 h-4" />} color="green" />
          <StatCard label="IIT Seats" value={latestAdv.iitSeats.toLocaleString()} subtext="Across 23 IITs" icon={<Trophy className="w-4 h-4" />} color="amber" />
        </div>
      </div>

      {/* Multi-year stats table */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Year-wise Registration & Participation (JEE Mains)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-mains-yearly">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Year</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Registered</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Appeared</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Sessions</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Mode</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Max Marks</th>
              </tr>
            </thead>
            <tbody>
              {[...mainsYearlyStats].reverse().map((row) => (
                <tr key={row.year} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-2 px-3 font-bold text-primary">{row.year}</td>
                  <td className="py-2 px-3 text-center">{fmt(row.registered)}</td>
                  <td className="py-2 px-3 text-center">{fmt(row.appeared)}</td>
                  <td className="py-2 px-3 text-center">{row.sessions}</td>
                  <td className="py-2 px-3 text-center text-xs text-muted-foreground">{row.mode}</td>
                  <td className="py-2 px-3 text-center font-semibold">{row.maxMarks}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Registration trend chart */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Registrations Trend (2015–2024)</h3>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <BarChart data={combinedTrend} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="Mains Reg." fill="hsl(var(--chart-1))" radius={[3, 3, 0, 0]} />
              <Bar dataKey="Adv. Appeared" fill="hsl(var(--chart-4))" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Advanced Qualified vs IIT Seats (2015–2024)</h3>
          </div>
          <ResponsiveContainer width="100%" height={230}>
            <AreaChart data={advQualifiedTrend} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" tick={{ fontSize: 11 }} />
              <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => v.toLocaleString()} />
              <Tooltip content={<CustomTooltip />} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="Qualified" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.3} strokeWidth={2} />
              <Area type="monotone" dataKey="IIT Seats" stroke="hsl(var(--chart-3))" fill="hsl(var(--chart-3))" fillOpacity={0.3} strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Advanced yearly stats table */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Year-wise JEE Advanced Statistics</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-advanced-yearly">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Year</th>
                <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Conducting IIT</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Appeared</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Qualified</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Total Marks</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">IIT Seats</th>
              </tr>
            </thead>
            <tbody>
              {[...advancedYearlyStats].reverse().map((row) => (
                <tr key={row.year} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-2 px-3 font-bold text-primary">{row.year}</td>
                  <td className="py-2 px-3 text-sm">{row.conductedBy}</td>
                  <td className="py-2 px-3 text-center">{fmt(row.appeared)}</td>
                  <td className="py-2 px-3 text-center font-semibold text-emerald-600 dark:text-emerald-400">{row.qualified.toLocaleString()}</td>
                  <td className="py-2 px-3 text-center">{row.totalMarks}</td>
                  <td className="py-2 px-3 text-center">{row.iitSeats.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Difficulty trend */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Subject Difficulty Trend — Mains (2015–2024)</h3>
        <p className="text-xs text-muted-foreground mb-4">Difficulty score: % of students who rated the subject as hard (coaching institute exit polls + NTA analysis)</p>
        <ResponsiveContainer width="100%" height={260}>
          <LineChart data={difficultyByYear.map(d => ({ ...d, year: String(d.year) }))} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis domain={[30, 80]} tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="mainsPhysics" name="Physics" stroke="#3b82f6" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="mainsChemistry" name="Chemistry" stroke="#22c55e" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="mainsMaths" name="Maths" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Key pattern changes */}
      <div>
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Major Pattern & Policy Changes Over the Years</h3>
        <div className="space-y-3">
          {[...keyPatternChanges].reverse().map((item) => (
            <div key={item.year} className="flex gap-4 p-4 bg-card border border-border rounded-xl shadow-sm">
              <div className="shrink-0">
                <span className="inline-block bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full">{item.year}</span>
              </div>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.change}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
