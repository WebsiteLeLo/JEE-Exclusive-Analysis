import { TrendingUp, Map, Users, BarChart2 } from "lucide-react";
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
  Legend, BarChart, Bar, AreaChart, Area
} from "recharts";
import { difficultyComparison, stateWiseToppers, registrationTrend } from "@/data/jeeData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-semibold text-sm text-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="text-sm">
            {p.name}: {p.value}{typeof p.value === "number" && p.value < 200 ? "%" : ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const participationTrend = registrationTrend.map(d => ({
  year: d.year,
  Mains: d.mains,
  Advanced: d.advanced,
  Ratio: ((d.advanced / d.mains) * 100).toFixed(1),
}));

const iqr2019to2024 = [
  { year: "2019", mainsCutoff: 89.75, advancedCutoff: 124 },
  { year: "2020", mainsCutoff: 90.37, advancedCutoff: 126 },
  { year: "2021", mainsCutoff: 87.89, advancedCutoff: 87 },
  { year: "2022", mainsCutoff: 88.41, advancedCutoff: 96 },
  { year: "2023", mainsCutoff: 90.70, advancedCutoff: 91 },
  { year: "2024", mainsCutoff: 90.77, advancedCutoff: 127 },
];

const subjectTrendData = [
  { year: "2019", physics: 18, chemistry: 15, maths: 22, biology: 0 },
  { year: "2020", physics: 16, chemistry: 17, maths: 24, biology: 0 },
  { year: "2021", physics: 17, chemistry: 14, maths: 26, biology: 0 },
  { year: "2022", physics: 19, chemistry: 16, maths: 22, biology: 0 },
  { year: "2023", physics: 20, chemistry: 15, maths: 25, biology: 0 },
  { year: "2024", physics: 18, chemistry: 16, maths: 27, biology: 0 },
];

const genderData = [
  { year: "2020", male: 68, female: 32 },
  { year: "2021", male: 66, female: 34 },
  { year: "2022", male: 65, female: 35 },
  { year: "2023", male: 63, female: 37 },
  { year: "2024", male: 61, female: 39 },
];

export default function Trends() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-orange-600 to-rose-700 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Year-over-Year Trends</h1>
            <p className="text-orange-200 text-sm">2019–2024 Historical Analysis</p>
          </div>
        </div>
        <p className="text-orange-100 text-sm mt-3 max-w-2xl">
          Analyzing how JEE Mains and Advanced have evolved over six years — difficulty patterns,
          cutoff variations, subject-wise trends, and participation demographics.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <TrendingUp className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Difficulty Score Trend — Mains vs Advanced</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">Difficulty scores represent the average percentage of students who found the exam hard. Higher = harder paper.</p>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={difficultyComparison} margin={{ top: 5, right: 30, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 12 }} />
            <YAxis domain={[30, 80]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Line type="monotone" dataKey="mainsPhysics" name="Mains Physics" stroke="#3b82f6" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="mainsChemistry" name="Mains Chemistry" stroke="#22c55e" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="mainsMaths" name="Mains Maths" stroke="#f59e0b" strokeWidth={2} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="advPhysics" name="Adv Physics" stroke="#3b82f6" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
            <Line type="monotone" dataKey="advChemistry" name="Adv Chemistry" stroke="#22c55e" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
            <Line type="monotone" dataKey="advMaths" name="Adv Maths" stroke="#f59e0b" strokeWidth={2} strokeDasharray="5 5" dot={{ r: 3 }} />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2">Solid lines = Mains; Dashed lines = Advanced. Maths consistently harder across both exams.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-semibold text-foreground mb-5" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Cutoff Score Trends (2019–2024)</h3>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={iqr2019to2024} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Line type="monotone" dataKey="mainsCutoff" name="Mains Cutoff %ile" stroke="hsl(var(--chart-1))" strokeWidth={2.5} dot={{ r: 4 }} />
              <Line type="monotone" dataKey="advancedCutoff" name="Adv. Min Marks" stroke="hsl(var(--chart-4))" strokeWidth={2.5} dot={{ r: 4 }} />
            </LineChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground mt-2">JEE Advanced minimum qualifying marks dropped significantly in 2021 due to COVID-19 affected paper.</p>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <h3 className="text-base font-semibold text-foreground mb-5" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Gender Participation Trend</h3>
          <ResponsiveContainer width="100%" height={220}>
            <AreaChart data={genderData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" tick={{ fontSize: 12 }} />
              <YAxis domain={[0, 100]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Area type="monotone" dataKey="male" name="Male %" stackId="1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.6} />
              <Area type="monotone" dataKey="female" name="Female %" stackId="1" stroke="hsl(var(--chart-4))" fill="hsl(var(--chart-4))" fillOpacity={0.6} />
            </AreaChart>
          </ResponsiveContainer>
          <p className="text-xs text-muted-foreground mt-2">Female participation in JEE has been steadily increasing — from 32% in 2020 to 39% in 2024.</p>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <Map className="w-5 h-5 text-emerald-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>State-wise Performance — JEE 2024</h3>
        </div>
        <p className="text-sm text-muted-foreground mb-4">Qualified candidates (scoring 99+ percentile) from top performing states. Rajasthan leads due to Kota coaching ecosystem.</p>
        <div className="space-y-3">
          {stateWiseToppers.sort((a, b) => b.percentile99Plus - a.percentile99Plus).map((s, i) => (
            <div key={s.state} className="flex items-center gap-3" data-testid={`state-bar-${s.state.toLowerCase().replace(" ", "-")}`}>
              <div className="w-6 text-xs text-muted-foreground font-medium shrink-0">{i + 1}</div>
              <div className="w-32 shrink-0 text-sm font-medium text-foreground">{s.state}</div>
              <div className="flex-1">
                <div className="h-6 bg-muted rounded-lg overflow-hidden relative">
                  <div
                    className="h-full rounded-lg flex items-center justify-end pr-2 text-white text-xs font-bold"
                    style={{
                      width: `${(s.percentile99Plus / 1820) * 100}%`,
                      background: `hsl(${(i * 25 + 140) % 360}, 70%, 45%)`,
                    }}
                  >
                    {s.percentile99Plus.toLocaleString()}
                  </div>
                </div>
              </div>
              <div className="w-24 text-right text-xs text-muted-foreground shrink-0">
                {s.count.toLocaleString()} appeared
              </div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-4">* 99+ percentile scorers out of total state appearances</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <BarChart2 className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Total Registrations Trend (2018–2024)</h3>
        </div>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={participationTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 12 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
            <Tooltip content={({ active, payload, label }) => {
              if (active && payload && payload.length) {
                return (
                  <div className="bg-card border border-border rounded-lg shadow-lg p-3">
                    <p className="font-semibold text-sm text-foreground mb-1">{label}</p>
                    {payload.map((p: any) => (
                      <p key={p.name} style={{ color: p.color }} className="text-sm">
                        {p.name}: {(p.value / 100000).toFixed(2)}L
                      </p>
                    ))}
                  </div>
                );
              }
              return null;
            }} />
            <Legend />
            <Bar dataKey="Mains" name="JEE Mains" fill="hsl(var(--chart-3))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Advanced" name="JEE Advanced" fill="hsl(var(--chart-5))" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2">2024 saw the highest-ever JEE Mains registrations at 13.8 lakh, driven by more students taking multiple sessions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h4 className="font-semibold text-sm text-foreground mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Key Trend: Mathematics</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Maths difficulty score has been <span className="text-red-600 dark:text-red-400 font-medium">consistently rising</span> since 2021.</p>
            <p>2024 saw the highest difficulty (72% hard) since 2018. Calculus and Coordinate Geometry are the core bottlenecks.</p>
            <p className="text-xs">Recommendation: Spend 40% of prep time on Maths alone.</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h4 className="font-semibold text-sm text-foreground mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Key Trend: Chemistry</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Chemistry has been the <span className="text-emerald-600 dark:text-emerald-400 font-medium">most stable and scoring</span> subject across 6 years.</p>
            <p>Inorganic Chemistry from NCERT continues to be the most reliable scoring section. Organic mechanisms vary year to year.</p>
            <p className="text-xs">Recommendation: Complete NCERT first, then P-block & coordination chemistry.</p>
          </div>
        </div>
        <div className="bg-card border border-border rounded-xl p-5 shadow-sm">
          <h4 className="font-semibold text-sm text-foreground mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Key Trend: Physics</h4>
          <div className="space-y-2 text-sm text-muted-foreground">
            <p>Physics difficulty <span className="text-amber-600 dark:text-amber-400 font-medium">fluctuates significantly</span> between shifts but has trended slightly harder.</p>
            <p>Modern Physics (Atoms, Photoelectric) remains a consistent scoring topic. Mechanics and EMI are typically harder.</p>
            <p className="text-xs">Recommendation: Master Modern Physics first for quick scoring chapters.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
