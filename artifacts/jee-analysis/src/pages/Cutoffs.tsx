import { useState } from "react";
import { Building2, TrendingDown, Award, GraduationCap } from "lucide-react";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend, LineChart, Line } from "recharts";
import { iitCseCutoffs, nitCseCutoffs } from "@/data/jeeData";

const YEARS = [2019, 2020, 2021, 2022, 2023, 2024, 2025];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-xs">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color }}>
            {p.name}: Rank {p.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

export default function Cutoffs() {
  const [selectedYear, setSelectedYear] = useState(2025);

  const iitData = iitCseCutoffs[selectedYear] ?? [];
  const nitData = nitCseCutoffs[selectedYear] ?? [];

  // Trend for IIT Bombay CSE closing rank
  const iitBombayTrend = YEARS.map(y => ({
    year: String(y),
    "IIT Bombay Closing": iitCseCutoffs[y]?.find(i => i.institute === "IIT Bombay")?.closing ?? null,
    "IIT Delhi Closing": iitCseCutoffs[y]?.find(i => i.institute === "IIT Delhi")?.closing ?? null,
    "IIT Madras Closing": iitCseCutoffs[y]?.find(i => i.institute === "IIT Madras")?.closing ?? null,
    "IIT Kanpur Closing": iitCseCutoffs[y]?.find(i => i.institute === "IIT Kanpur")?.closing ?? null,
  }));

  // NIT Trichy closing rank trend
  const nitTrend = YEARS.map(y => ({
    year: String(y),
    "NIT Trichy": nitCseCutoffs[y]?.find(n => n.institute === "NIT Trichy")?.closing ?? null,
    "NIT Warangal": nitCseCutoffs[y]?.find(n => n.institute === "NIT Warangal")?.closing ?? null,
    "IIIT Hyd": nitCseCutoffs[y]?.find(n => n.institute === "IIIT Hyderabad")?.closing ?? null,
  }));

  const iitChartData = iitData.map(d => ({
    name: d.institute.replace("IIT ", ""),
    Opening: d.opening,
    Closing: d.closing,
  }));

  const nitChartData = nitData.map(d => ({
    name: d.institute.replace("NIT ", "").replace("IIIT ", "IIIT "),
    Opening: d.opening,
    Closing: d.closing,
  }));

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-emerald-600 to-teal-700 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <TrendingDown className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Cutoffs & Rankings</h1>
            <p className="text-emerald-200 text-sm">2019–2025 — IITs, NITs & IIIT CSE Closing Ranks</p>
          </div>
        </div>
        <p className="text-emerald-100 text-sm mt-3 max-w-2xl">
          Opening and closing ranks for Computer Science Engineering from JoSAA counselling.
          IIT data uses JEE Advanced rank; NIT/IIIT data uses JEE Mains rank. All ranks are General Category, All-India quota.
        </p>
      </div>

      {/* Year selector */}
      <div>
        <p className="text-xs text-muted-foreground mb-2">Select year to view cutoffs:</p>
        <div className="flex flex-wrap gap-2">
          {YEARS.map(y => (
            <button
              key={y}
              onClick={() => setSelectedYear(y)}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all border ${
                selectedYear === y
                  ? "bg-emerald-600 text-white border-emerald-600 shadow-md"
                  : "bg-card text-muted-foreground border-border hover:bg-muted hover:text-foreground"
              }`}
              data-testid={`btn-cutoff-year-${y}`}
            >
              {y}
            </button>
          ))}
        </div>
      </div>

      {/* IIT Cutoffs for selected year */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <Award className="w-5 h-5 text-amber-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            IIT CSE — Opening & Closing Ranks ({selectedYear})
          </h3>
          <span className="ml-auto text-xs bg-amber-100 text-amber-700 dark:bg-amber-900/50 dark:text-amber-300 px-2 py-0.5 rounded-full">JEE Adv. Rank</span>
        </div>
        {iitChartData.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height={220}>
              <BarChart data={iitChartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => v.toLocaleString()} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Opening" name="Opening Rank" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Closing" name="Closing Rank" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} opacity={0.75} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm" data-testid={`table-iit-cutoffs-${selectedYear}`}>
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 font-semibold text-muted-foreground">#</th>
                    <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Institute</th>
                    <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Branch</th>
                    <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Opening Rank</th>
                    <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Closing Rank</th>
                  </tr>
                </thead>
                <tbody>
                  {iitData.map((row, i) => (
                    <tr key={row.institute} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-2 px-3 text-muted-foreground text-xs">{i + 1}</td>
                      <td className="py-2 px-3 font-medium">{row.institute}</td>
                      <td className="py-2 px-3 text-center"><span className="text-xs bg-blue-100 text-blue-700 dark:bg-blue-900/50 dark:text-blue-300 px-2 py-0.5 rounded-full">CSE</span></td>
                      <td className="py-2 px-3 text-center font-bold text-emerald-600 dark:text-emerald-400">{row.opening}</td>
                      <td className="py-2 px-3 text-center font-semibold text-foreground">{row.closing}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : <p className="text-sm text-muted-foreground">Data not available for this year.</p>}
      </div>

      {/* NIT Cutoffs */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-5">
          <GraduationCap className="w-5 h-5 text-purple-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            NIT / IIIT CSE — Opening & Closing Ranks ({selectedYear})
          </h3>
          <span className="ml-auto text-xs bg-purple-100 text-purple-700 dark:bg-purple-900/50 dark:text-purple-300 px-2 py-0.5 rounded-full">JEE Mains Rank</span>
        </div>
        {nitChartData.length > 0 ? (
          <>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={nitChartData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                <XAxis dataKey="name" tick={{ fontSize: 10 }} />
                <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => v.toLocaleString()} />
                <Tooltip content={<CustomTooltip />} />
                <Legend wrapperStyle={{ fontSize: 11 }} />
                <Bar dataKey="Opening" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Closing" fill="hsl(var(--chart-4))" radius={[4, 4, 0, 0]} opacity={0.5} />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 overflow-x-auto">
              <table className="w-full text-sm" data-testid={`table-nit-cutoffs-${selectedYear}`}>
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 font-semibold text-muted-foreground">#</th>
                    <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Institute</th>
                    <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Opening</th>
                    <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Closing</th>
                  </tr>
                </thead>
                <tbody>
                  {nitData.map((row, i) => (
                    <tr key={row.institute} className="border-b border-border hover:bg-muted/50 transition-colors">
                      <td className="py-2 px-3 text-muted-foreground text-xs">{i + 1}</td>
                      <td className="py-2 px-3 font-medium">{row.institute}</td>
                      <td className="py-2 px-3 text-center font-bold text-purple-600 dark:text-purple-400">{row.opening.toLocaleString()}</td>
                      <td className="py-2 px-3 text-center text-foreground">{row.closing.toLocaleString()}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </>
        ) : <p className="text-sm text-muted-foreground">Data not available.</p>}
      </div>

      {/* Historical trend */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Building2 className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>IIT CSE Closing Rank Trend (2019–2025)</h3>
        </div>
        <p className="text-xs text-muted-foreground mb-4">Lower closing rank = harder to get in. Rising ranks indicate more IIT seats or higher difficulty.</p>
        <ResponsiveContainer width="100%" height={240}>
          <LineChart data={iitBombayTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => v.toLocaleString()} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="IIT Bombay Closing" stroke="hsl(var(--chart-1))" strokeWidth={2.5} dot={{ r: 4 }} connectNulls />
            <Line type="monotone" dataKey="IIT Delhi Closing" stroke="hsl(var(--chart-2))" strokeWidth={2.5} dot={{ r: 4 }} connectNulls />
            <Line type="monotone" dataKey="IIT Madras Closing" stroke="hsl(var(--chart-4))" strokeWidth={2.5} dot={{ r: 4 }} connectNulls />
            <Line type="monotone" dataKey="IIT Kanpur Closing" stroke="hsl(var(--chart-3))" strokeWidth={2.5} dot={{ r: 4 }} connectNulls />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>NIT / IIIT CSE Closing Rank Trend (2019–2025)</h3>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={nitTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => v.toLocaleString()} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="NIT Trichy" stroke="hsl(var(--chart-4))" strokeWidth={2.5} dot={{ r: 4 }} connectNulls />
            <Line type="monotone" dataKey="NIT Warangal" stroke="hsl(var(--chart-5))" strokeWidth={2.5} dot={{ r: 4 }} connectNulls />
            <Line type="monotone" dataKey="IIIT Hyd" stroke="hsl(var(--chart-2))" strokeWidth={2.5} dot={{ r: 4 }} connectNulls />
          </LineChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2">*All India quota, General category male candidates. Home state quotas have lower ranks.</p>
      </div>
    </div>
  );
}
