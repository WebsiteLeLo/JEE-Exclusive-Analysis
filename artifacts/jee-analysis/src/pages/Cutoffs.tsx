import { Building2, TrendingDown, Award, GraduationCap } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend } from "recharts";
import { topIITCutoffs2024, topNITCutoffs2024, mainsCutoffs2024 } from "@/data/jeeData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-semibold text-sm text-foreground">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }} className="text-sm">
            {p.name}: Rank {p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const rankColor = (rank: number) => {
  if (rank <= 100) return "text-emerald-600 dark:text-emerald-400 font-bold";
  if (rank <= 500) return "text-blue-600 dark:text-blue-400 font-bold";
  if (rank <= 2000) return "text-amber-600 dark:text-amber-400";
  return "text-muted-foreground";
};

export default function Cutoffs() {
  const iitChartData = topIITCutoffs2024.map(d => ({
    name: d.institute.replace("IIT ", ""),
    Opening: d.openingRank,
    Closing: d.closingRank,
  }));

  const nitChartData = topNITCutoffs2024.map(d => ({
    name: d.institute.replace("NIT ", "").replace("BITS ", "BITS ").replace("IIIT ", "IIIT "),
    Opening: d.openingRank,
    Closing: d.closingRank,
  }));

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <TrendingDown className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Cutoffs & Rankings 2024</h1>
            <p className="text-emerald-200 text-sm">IITs, NITs & Top Institutes</p>
          </div>
        </div>
        <p className="text-emerald-100 text-sm mt-3 max-w-2xl">
          Opening and closing ranks for Computer Science Engineering across India's top institutions through JoSAA counselling 2024.
          All ranks are JEE Advanced ranks for IITs and JEE Mains ranks for NITs/IIITs.
        </p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <Award className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>IIT CSE Opening & Closing Ranks 2024</h3>
          <span className="ml-auto text-xs bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300 px-2 py-0.5 rounded-full">JEE Advanced Rank</span>
        </div>
        <ResponsiveContainer width="100%" height={280}>
          <BarChart data={iitChartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="name" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => v.toLocaleString()} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="Opening" name="Opening Rank" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Closing" name="Closing Rank" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} opacity={0.7} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <Building2 className="w-5 h-5 text-blue-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>IIT-wise CSE Cutoffs 2024 — Detailed Table</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-iit-cutoffs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">#</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Institute</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Branch</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Opening Rank</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Closing Rank</th>
              </tr>
            </thead>
            <tbody>
              {topIITCutoffs2024.map((row, i) => (
                <tr key={i} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 text-muted-foreground text-xs">{i + 1}</td>
                  <td className="py-3 px-4 font-medium">{row.institute}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 px-2 py-0.5 rounded-full">{row.branch}</span>
                  </td>
                  <td className={`py-3 px-4 text-center ${rankColor(row.openingRank)}`}>{row.openingRank.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center text-foreground">{row.closingRank.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-3">*General category male candidates. Actual cutoffs vary by category, gender, and state. Data based on JoSAA Round 6 2024.</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <GraduationCap className="w-5 h-5 text-purple-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>NIT / IIIT CSE Opening & Closing Ranks 2024</h3>
          <span className="ml-auto text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300 px-2 py-0.5 rounded-full">JEE Mains Rank</span>
        </div>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={nitChartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="name" tick={{ fontSize: 10 }} />
            <YAxis tick={{ fontSize: 11 }} tickFormatter={(v) => v.toLocaleString()} />
            <Tooltip content={<CustomTooltip />} />
            <Legend />
            <Bar dataKey="Opening" name="Opening Rank" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Closing" name="Closing Rank" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} opacity={0.5} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-5" style={{ fontFamily: "Space Grotesk, sans-serif" }}>NIT / IIIT CSE Cutoffs 2024 — Detailed Table</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-nit-cutoffs">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">#</th>
                <th className="text-left py-3 px-4 font-semibold text-muted-foreground">Institute</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Branch</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Opening Rank</th>
                <th className="text-center py-3 px-4 font-semibold text-muted-foreground">Closing Rank</th>
              </tr>
            </thead>
            <tbody>
              {topNITCutoffs2024.map((row, i) => (
                <tr key={i} className="border-b border-border hover:bg-muted/50 transition-colors">
                  <td className="py-3 px-4 text-muted-foreground text-xs">{i + 1}</td>
                  <td className="py-3 px-4 font-medium">{row.institute}</td>
                  <td className="py-3 px-4 text-center">
                    <span className="text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300 px-2 py-0.5 rounded-full">{row.branch}</span>
                  </td>
                  <td className="py-3 px-4 text-center font-semibold text-foreground">{row.openingRank.toLocaleString()}</td>
                  <td className="py-3 px-4 text-center text-muted-foreground">{row.closingRank.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-muted-foreground mt-3">*Home state quota for NIT Surathkal. Other institutes are all-India quota, General category male candidates.</p>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>JEE Mains Category Cutoffs — Visual Comparison</h3>
        <div className="space-y-4">
          {mainsCutoffs2024.map((c) => (
            <div key={c.category} data-testid={`cutoff-bar-${c.category.toLowerCase()}`}>
              <div className="flex justify-between items-center mb-1">
                <span className="text-sm font-medium text-foreground">{c.category}</span>
                <span className="text-sm font-bold text-primary">{c.cutoff.toFixed(2)} percentile</span>
              </div>
              <div className="h-4 bg-muted rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-teal-500"
                  style={{ width: `${(c.cutoff / 100) * 100}%` }}
                />
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">Approx. CRL Rank: {c.rank.toLocaleString()}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
