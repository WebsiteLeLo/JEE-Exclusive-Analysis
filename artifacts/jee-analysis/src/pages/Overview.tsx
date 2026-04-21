import { Users, GraduationCap, Trophy, BookOpen, TrendingUp, Award, AlertCircle, CheckCircle2, Info } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, LineChart, Line, CartesianGrid, Legend } from "recharts";
import StatCard from "@/components/StatCard";
import { overviewStats, registrationTrend, keyInsights, marksVsPercentile } from "@/data/jeeData";

function formatLakh(n: number) {
  return (n / 100000).toFixed(2) + "L";
}

const insightIconMap = {
  warning: <AlertCircle className="w-4 h-4" />,
  success: <CheckCircle2 className="w-4 h-4" />,
  info: <Info className="w-4 h-4" />,
};

const insightColorMap = {
  warning: "border-amber-300 bg-amber-50 dark:bg-amber-950/40 dark:border-amber-800",
  success: "border-emerald-300 bg-emerald-50 dark:bg-emerald-950/40 dark:border-emerald-800",
  info: "border-blue-300 bg-blue-50 dark:bg-blue-950/40 dark:border-blue-800",
};

const insightTextColorMap = {
  warning: "text-amber-700 dark:text-amber-300",
  success: "text-emerald-700 dark:text-emerald-300",
  info: "text-blue-700 dark:text-blue-300",
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-semibold text-sm text-foreground">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="text-sm">
            {p.name}: {(p.value / 100000).toFixed(1)}L
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const PercentileTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-semibold text-sm text-foreground">{label} marks</p>
        <p className="text-primary text-sm">{payload[0].value} percentile</p>
      </div>
    );
  }
  return null;
};

export default function Overview() {
  return (
    <div className="space-y-8">
      <div className="hero-gradient rounded-2xl p-8 text-white">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 bg-white/15 rounded-full px-3 py-1 text-sm font-medium mb-4">
            <Trophy className="w-4 h-4" />
            <span>JEE 2024 — Complete Analysis</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            JEE Mains & Advanced<br />2024 Detailed Analysis
          </h1>
          <p className="text-blue-100 text-base md:text-lg leading-relaxed mb-6">
            A comprehensive breakdown of exam patterns, subject-wise weightage, difficulty levels,
            cutoffs, and performance statistics for India's most competitive entrance examination.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="bg-white/10 rounded-xl px-4 py-3">
              <p className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>13.8L+</p>
              <p className="text-blue-200 text-xs">Total Registrations</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-3">
              <p className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>2.5L</p>
              <p className="text-blue-200 text-xs">Qualified for Advanced</p>
            </div>
            <div className="bg-white/10 rounded-xl px-4 py-3">
              <p className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>17,385</p>
              <p className="text-blue-200 text-xs">IIT Seats</p>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE Mains 2024 — At a Glance</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Total Registered"
            value={formatLakh(overviewStats.mainsRegistered)}
            subtext="Record high registrations"
            icon={<Users className="w-4 h-4" />}
            color="blue"
          />
          <StatCard
            label="Appeared"
            value={formatLakh(overviewStats.mainsAppeared)}
            subtext="87.8% attendance rate"
            icon={<BookOpen className="w-4 h-4" />}
            color="purple"
          />
          <StatCard
            label="Qualified for Advanced"
            value={formatLakh(overviewStats.mainsQualified)}
            subtext="Top 2.5L candidates"
            icon={<GraduationCap className="w-4 h-4" />}
            color="green"
          />
          <StatCard
            label="General Cutoff"
            value="90.77"
            subtext="Percentile threshold"
            icon={<Award className="w-4 h-4" />}
            color="amber"
          />
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE Advanced 2024 — At a Glance</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <StatCard
            label="Advanced Registered"
            value={formatLakh(overviewStats.advancedRegistered)}
            subtext="Qualified from Mains"
            icon={<Users className="w-4 h-4" />}
            color="blue"
          />
          <StatCard
            label="Advanced Appeared"
            value={formatLakh(overviewStats.advancedAppeared)}
            subtext="92.9% attendance"
            icon={<BookOpen className="w-4 h-4" />}
            color="purple"
          />
          <StatCard
            label="Qualified"
            value="47,521"
            subtext="Rank in merit list"
            icon={<GraduationCap className="w-4 h-4" />}
            color="green"
          />
          <StatCard
            label="Total IIT Seats"
            value="17,385"
            subtext="Across 23 IITs"
            icon={<Trophy className="w-4 h-4" />}
            color="amber"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <TrendingUp className="w-5 h-5 text-primary" />
            <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Registration Trend (2018–2024)</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={registrationTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="year" tick={{ fontSize: 12 }} />
              <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
              <Tooltip content={<CustomTooltip />} />
              <Legend />
              <Bar dataKey="mains" name="JEE Mains" fill="hsl(var(--chart-1))" radius={[3, 3, 0, 0]} />
              <Bar dataKey="advanced" name="JEE Advanced" fill="hsl(var(--chart-4))" radius={[3, 3, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <Award className="w-5 h-5 text-amber-500" />
            <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Marks vs Percentile (JEE Mains)</h3>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={marksVsPercentile} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
              <XAxis dataKey="marks" tick={{ fontSize: 12 }} label={{ value: "Marks", position: "insideBottom", offset: -2, fontSize: 11 }} />
              <YAxis domain={[70, 100]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%ile`} />
              <Tooltip content={<PercentileTooltip />} />
              <Line type="monotone" dataKey="percentile" stroke="hsl(var(--chart-1))" strokeWidth={2.5} dot={{ r: 3 }} name="Percentile" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div>
        <h2 className="text-xl font-bold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Key Insights & Takeaways</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {keyInsights.map((insight, i) => (
            <div
              key={i}
              className={`rounded-xl border p-4 ${insightColorMap[insight.type as keyof typeof insightColorMap]}`}
              data-testid={`insight-card-${i}`}
            >
              <div className={`flex items-center gap-2 mb-2 ${insightTextColorMap[insight.type as keyof typeof insightTextColorMap]}`}>
                {insightIconMap[insight.type as keyof typeof insightIconMap]}
                <span className="font-semibold text-sm">{insight.title}</span>
                <span className="ml-auto text-xs font-normal opacity-70 bg-black/10 dark:bg-white/10 px-2 py-0.5 rounded-full">{insight.exam}</span>
              </div>
              <p className="text-sm text-muted-foreground">{insight.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
