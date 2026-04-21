import { Zap, Target, BookOpen, Award, FileText, Clock, AlertTriangle } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis } from "recharts";
import SubjectWeightageChart from "@/components/SubjectWeightageChart";
import StatCard from "@/components/StatCard";
import { subjectWeightageAdvanced, advancedCutoffs2024, questionTypeDistributionAdv } from "@/data/jeeData";

const paperDifficulty = [
  { section: "Physics P1", difficulty: 58, overall: 52 },
  { section: "Chemistry P1", difficulty: 55, overall: 52 },
  { section: "Maths P1", difficulty: 72, overall: 52 },
  { section: "Physics P2", difficulty: 50, overall: 48 },
  { section: "Chemistry P2", difficulty: 48, overall: 48 },
  { section: "Maths P2", difficulty: 62, overall: 48 },
];

const radarData = [
  { subject: "Physics", mains: 65, advanced: 53 },
  { subject: "Chemistry", mains: 60, advanced: 51 },
  { subject: "Mathematics", mains: 72, advanced: 67 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-semibold text-sm text-foreground">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="text-sm">
            {p.name}: {p.value}%
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const advancedTips = [
  { subject: "Physics", tip: "Focus on Mechanics, Electrostatics and Optics. JEE Advanced tests deep conceptual understanding — not formula plugging. Practice paper 1 type multi-correct questions.", color: "blue" },
  { subject: "Chemistry", tip: "Organic Chemistry reaction mechanisms are crucial. Named reactions, multi-step synthesis and stereochemistry were heavily tested in 2024. Inorganic coordination chemistry also important.", color: "green" },
  { subject: "Mathematics", tip: "Calculus (both Differential and Integral) had maximum questions. Algebra, especially complex numbers and P&C, were scoring. Avoid lengthy calculation traps in Coordinate Geometry.", color: "amber" },
];

export default function AdvancedAnalysis() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-purple-700 to-purple-900 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <Target className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE Advanced 2024</h1>
            <p className="text-purple-200 text-sm">IIT Madras — Detailed Paper Analysis</p>
          </div>
        </div>
        <p className="text-purple-100 text-sm mt-3 max-w-2xl">
          JEE Advanced 2024 was conducted by IIT Madras on May 26, 2024. It featured two papers of 180 marks each.
          The exam tested deep conceptual understanding and multi-application thinking rather than speed.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Paper 1 Marks" value="180" subtext="3 hours duration" icon={<FileText className="w-4 h-4" />} color="purple" />
        <StatCard label="Paper 2 Marks" value="180" subtext="3 hours duration" icon={<FileText className="w-4 h-4" />} color="blue" />
        <StatCard label="Total Marks" value="360" subtext="Combined P1 + P2" icon={<Award className="w-4 h-4" />} color="amber" />
        <StatCard label="Conducted By" value="IIT Madras" subtext="Rotating IIT organizer" icon={<BookOpen className="w-4 h-4" />} color="green" />
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Question Types — JEE Advanced 2024</h3>
        <p className="text-sm text-muted-foreground mb-4">Unlike Mains, Advanced has multiple question formats with different marking schemes. Negative marking applies to some sections.</p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {["Paper 1", "Paper 2"].map((paper) => (
            <div key={paper}>
              <h4 className="font-semibold text-sm text-foreground mb-3 border-b border-border pb-2">{paper} — Structure</h4>
              <div className="space-y-2">
                {questionTypeDistributionAdv.map((q, i) => (
                  <div key={i} className="flex items-center justify-between py-2 border-b border-border/50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-foreground">{q.type}</p>
                      <p className="text-xs text-muted-foreground">{q.count} questions</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-bold text-primary">{q.marks}</p>
                      <p className="text-xs text-muted-foreground">marks</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-5" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Paper 1 vs Paper 2 — Difficulty Comparison</h3>
        <ResponsiveContainer width="100%" height={250}>
          <BarChart data={paperDifficulty} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="section" tick={{ fontSize: 11 }} />
            <YAxis domain={[40, 80]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Bar dataKey="difficulty" name="Difficulty Score" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="overall" name="Avg Threshold" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} opacity={0.5} />
          </BarChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2">Higher score = more difficult. Paper 1 Maths was considered the toughest section across both papers.</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-5" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Mains vs Advanced — Difficulty Comparison</h3>
        <ResponsiveContainer width="100%" height={280}>
          <RadarChart data={radarData}>
            <PolarGrid stroke="hsl(var(--border))" />
            <PolarAngleAxis dataKey="subject" tick={{ fontSize: 12 }} />
            <PolarRadiusAxis domain={[40, 80]} tick={{ fontSize: 10 }} />
            <Radar name="JEE Mains" dataKey="mains" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.25} />
            <Radar name="JEE Advanced" dataKey="advanced" stroke="hsl(var(--chart-4))" fill="hsl(var(--chart-4))" fillOpacity={0.25} />
            <Legend />
            <Tooltip />
          </RadarChart>
        </ResponsiveContainer>
      </div>

      <SubjectWeightageChart data={subjectWeightageAdvanced} title="Topic-wise Weightage — JEE Advanced 2024" />

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE Advanced 2024 — Qualifying Cutoffs</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-advanced-cutoffs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Category</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Minimum Marks</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">% of Total</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Total (P1+P2)</th>
              </tr>
            </thead>
            <tbody>
              {advancedCutoffs2024.map((c, i) => (
                <tr key={i} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 font-medium">{c.category}</td>
                  <td className="py-3 px-4 text-center font-bold text-primary">{c.minMarks}</td>
                  <td className="py-3 px-4 text-center text-muted-foreground">{c.minPercent}%</td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{c.totalPapers}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-lg flex gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-700 dark:text-amber-300">
            Subject-wise cutoff: Minimum marks in each subject individually are also required. For General — minimum 40 marks in each of P, C, M across both papers combined.
          </p>
        </div>
      </div>

      <div>
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Subject-wise Preparation Tips for JEE Advanced</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {advancedTips.map((t) => (
            <div key={t.subject} className={`bg-card border rounded-xl p-5 shadow-sm border-${t.color}-200 dark:border-${t.color}-800`} data-testid={`tip-${t.subject.toLowerCase()}`}>
              <div className={`inline-block px-2 py-0.5 rounded-full text-xs font-semibold mb-3 ${
                t.color === "blue" ? "bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300" :
                t.color === "green" ? "bg-emerald-100 text-emerald-700 dark:bg-emerald-900/50 dark:text-emerald-300" :
                "bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300"
              }`}>{t.subject}</div>
              <p className="text-sm text-muted-foreground leading-relaxed">{t.tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
