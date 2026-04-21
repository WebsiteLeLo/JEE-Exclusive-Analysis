import { FileText, Zap, Clock, Calculator, BookOpen, BarChart2 } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Legend } from "recharts";
import SubjectWeightageChart from "@/components/SubjectWeightageChart";
import StatCard from "@/components/StatCard";
import { subjectWeightageMain, questionTypeDistributionMain, mainsCutoffs2024, shiftDifficulty2024, class11vs12weightage } from "@/data/jeeData";

const shiftRadarData = shiftDifficulty2024.map(s => ({
  shift: s.shift.replace("Session ", "S").replace(" - ", " "),
  Physics: s.physics,
  Chemistry: s.chemistry,
  Maths: s.maths,
}));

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

const difficultyLabel = (score: number) => {
  if (score >= 70) return { label: "Hard", color: "text-red-600 dark:text-red-400" };
  if (score >= 60) return { label: "Moderate-Hard", color: "text-amber-600 dark:text-amber-400" };
  if (score >= 50) return { label: "Moderate", color: "text-amber-500 dark:text-amber-300" };
  return { label: "Easy", color: "text-emerald-600 dark:text-emerald-400" };
};

export default function MainsAnalysis() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <FileText className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE Mains 2024</h1>
            <p className="text-blue-200 text-sm">Detailed Paper Analysis</p>
          </div>
        </div>
        <p className="text-blue-100 text-sm mt-3 max-w-2xl">
          JEE Mains 2024 was conducted in two sessions (January and April) across multiple shifts.
          Total of 300 marks — 90 questions split equally across Physics, Chemistry, and Mathematics.
        </p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total Marks" value="300" subtext="Equal across 3 subjects" icon={<Calculator className="w-4 h-4" />} color="blue" />
        <StatCard label="Questions" value="90" subtext="30 per subject" icon={<FileText className="w-4 h-4" />} color="purple" />
        <StatCard label="Duration" value="3 Hours" subtext="180 minutes" icon={<Clock className="w-4 h-4" />} color="green" />
        <StatCard label="Sessions" value="2" subtext="Jan + Apr 2024" icon={<BookOpen className="w-4 h-4" />} color="amber" />
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-1" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Exam Pattern — JEE Mains 2024</h3>
        <p className="text-sm text-muted-foreground mb-4">Each subject has 20 MCQs (4 marks each, -1 for wrong) + 10 Numerical Value Type (4 marks, no negative)</p>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-exam-pattern">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Section</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Questions</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Attempt</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">+ve Marks</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">-ve Marks</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Max Marks</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="py-3 px-4 font-medium">MCQ (Single Correct)</td>
                <td className="py-3 px-4 text-center">20</td>
                <td className="py-3 px-4 text-center">All 20</td>
                <td className="py-3 px-4 text-center text-emerald-600 dark:text-emerald-400 font-medium">+4</td>
                <td className="py-3 px-4 text-center text-red-600 dark:text-red-400 font-medium">-1</td>
                <td className="py-3 px-4 text-center font-bold">80</td>
              </tr>
              <tr className="border-b border-border hover:bg-muted/50 transition-colors">
                <td className="py-3 px-4 font-medium">Numerical Value Type</td>
                <td className="py-3 px-4 text-center">10</td>
                <td className="py-3 px-4 text-center">Any 5</td>
                <td className="py-3 px-4 text-center text-emerald-600 dark:text-emerald-400 font-medium">+4</td>
                <td className="py-3 px-4 text-center text-muted-foreground">0</td>
                <td className="py-3 px-4 text-center font-bold">20</td>
              </tr>
              <tr className="bg-muted/30">
                <td className="py-3 px-4 font-bold" colSpan={1}>Per Subject Total</td>
                <td className="py-3 px-4 text-center font-bold" colSpan={1}>30</td>
                <td className="py-3 px-4 text-center text-muted-foreground">—</td>
                <td className="py-3 px-4 text-center text-muted-foreground">—</td>
                <td className="py-3 px-4 text-center text-muted-foreground">—</td>
                <td className="py-3 px-4 text-center font-bold text-primary">100</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      <SubjectWeightageChart data={subjectWeightageMain} title="Topic-wise Weightage Analysis — JEE Mains 2024" />

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <BarChart2 className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Difficulty Analysis Across Shifts</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-shift-difficulty">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Shift</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Physics</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Chemistry</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Maths</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Overall</th>
              </tr>
            </thead>
            <tbody>
              {shiftDifficulty2024.map((s, i) => {
                const phy = difficultyLabel(s.physics);
                const che = difficultyLabel(s.chemistry);
                const mat = difficultyLabel(s.maths);
                return (
                  <tr key={i} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-3 px-4 font-medium text-xs md:text-sm">{s.shift}</td>
                    <td className={`py-3 px-4 text-center text-xs font-semibold ${phy.color}`}>{phy.label}</td>
                    <td className={`py-3 px-4 text-center text-xs font-semibold ${che.color}`}>{che.label}</td>
                    <td className={`py-3 px-4 text-center text-xs font-semibold ${mat.color}`}>{mat.label}</td>
                    <td className="py-3 px-4 text-center text-xs font-bold text-foreground">{s.overall}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <BarChart2 className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Class 11 vs Class 12 Weightage</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {class11vs12weightage.map((item) => (
            <div key={item.exam} className="space-y-3">
              <p className="font-semibold text-sm text-foreground">{item.exam}</p>
              <div className="space-y-2">
                <div>
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Class XI</span>
                    <span>{item.class11}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-blue-500 rounded-full"
                      style={{ width: `${item.class11}%` }}
                    />
                  </div>
                </div>
                <div>
                  <div className="flex justify-between text-xs text-muted-foreground mb-1">
                    <span>Class XII</span>
                    <span>{item.class12}%</span>
                  </div>
                  <div className="h-3 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-purple-500 rounded-full"
                      style={{ width: `${item.class12}%` }}
                    />
                  </div>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">Class XII topics slightly dominate — focus on NCERT Class 12 thoroughly.</p>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE Mains 2024 — Category-wise Cutoffs</h3>
        <div className="space-y-3">
          {mainsCutoffs2024.map((c) => (
            <div key={c.category} className="flex items-center gap-4" data-testid={`cutoff-mains-${c.category.toLowerCase()}`}>
              <div className="w-24 shrink-0 text-sm font-medium text-foreground">{c.category}</div>
              <div className="flex-1">
                <div className="h-8 bg-muted rounded-lg overflow-hidden relative">
                  <div
                    className="h-full bg-gradient-to-r from-blue-500 to-blue-600 rounded-lg transition-all duration-500 flex items-center justify-end pr-3"
                    style={{ width: `${(c.cutoff / 100) * 100}%` }}
                  >
                    <span className="text-white text-xs font-bold">{c.cutoff.toFixed(2)}</span>
                  </div>
                </div>
              </div>
              <div className="w-20 text-right text-xs text-muted-foreground shrink-0">Rank: {c.rank.toLocaleString()}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-muted-foreground mt-4">Percentile scores for JEE Advanced qualification (Session 2 final cutoff)</p>
      </div>
    </div>
  );
}
