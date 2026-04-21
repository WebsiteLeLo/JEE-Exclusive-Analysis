import { TrendingUp, Users, MapPin, Calendar } from "lucide-react";
import {
  AreaChart, Area, LineChart, Line, BarChart, Bar,
  XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, Legend,
} from "recharts";
import {
  mainsYearlyStats, advancedYearlyStats, advancedCutoffs,
  genderTrend, stateWiseToppers, difficultyByYear,
} from "@/data/jeeData";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-xs">
        <p className="font-semibold text-foreground mb-1">{label}</p>
        {payload.map((p: any) => (
          <p key={p.name} style={{ color: p.color ?? "hsl(var(--foreground))" }}>
            {p.name}: {typeof p.value === "number" && p.value > 1000 ? p.value.toLocaleString() : p.value}
            {typeof p.value === "number" && p.value <= 100 && (p.name.includes("%") || p.name.includes("Female") || p.name.includes("Male")) ? "%" : ""}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const registrationData = mainsYearlyStats.map(m => {
  const adv = advancedYearlyStats.find(a => a.year === m.year);
  return {
    year: String(m.year),
    "Mains Registered": m.registered,
    "Mains Appeared": m.appeared,
    "Adv. Appeared": adv?.appeared ?? 0,
    "IIT Seats": adv?.iitSeats ?? 0,
  };
});

const qualifiedData = advancedYearlyStats.map(a => ({
  year: String(a.year),
  Qualified: a.qualified,
  "IIT Seats": a.iitSeats,
}));

const genderData = genderTrend.map(g => ({
  year: String(g.year),
  Male: g.male,
  Female: g.female,
}));

const stateData2024 = stateWiseToppers[2024] ?? [];

const advCutoffTrend = advancedCutoffs.map(c => ({
  year: String(c.year),
  "Gen % of Total": c.genPct,
  "Gen Marks": c.genAggregate,
  "Total Marks": c.totalMarks,
}));

const statChangeCards = [
  { label: "Mains Registrations", from: "13.0L", to: "15.4L", change: "+18%", desc: "2015 → 2025" },
  { label: "IIT Seats", from: "10,006", to: "18,160", change: "+81%", desc: "2015 → 2025" },
  { label: "Adv. Qualified", from: "26,456", to: "54,378", change: "+106%", desc: "2015 → 2025" },
  { label: "Female Participation", from: "26%", to: "40%", change: "+14pp", desc: "2015 → 2025" },
];

export default function Trends() {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-6 text-white">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
            <TrendingUp className="w-5 h-5" />
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Long-term Trends</h1>
            <p className="text-amber-100 text-sm">2015–2025 — Registration, Participation, Gender & Geography</p>
          </div>
        </div>
        <p className="text-amber-100 text-sm mt-3 max-w-2xl">
          Decade-long trends in JEE participation, IIT seat expansion, cutoff evolution, gender diversification,
          and state-wise performance — all sourced from official NTA, IIT, and JoSAA publications.
        </p>
      </div>

      {/* Decade comparison cards */}
      <div>
        <h2 className="text-base font-semibold text-foreground mb-3" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          One Decade of Change (2015 → 2025)
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {statChangeCards.map(c => (
            <div key={c.label} className="bg-card border border-border rounded-xl p-4 shadow-sm">
              <p className="text-xs text-muted-foreground mb-2">{c.label}</p>
              <p className="text-sm text-muted-foreground">{c.from} → <span className="text-foreground font-bold text-base">{c.to}</span></p>
              <div className="mt-2">
                <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">{c.change}</span>
                <span className="text-xs text-muted-foreground ml-1">{c.desc}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Registration trend */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Calendar className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            JEE Mains & Advanced — Registration Trend (2015–2025)
          </h3>
        </div>
        <ResponsiveContainer width="100%" height={240}>
          <AreaChart data={registrationData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => `${(v / 100000).toFixed(0)}L`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Area type="monotone" dataKey="Mains Registered" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.2} strokeWidth={2} />
            <Area type="monotone" dataKey="Mains Appeared" stroke="hsl(var(--chart-2))" fill="hsl(var(--chart-2))" fillOpacity={0.2} strokeWidth={2} />
            <Area type="monotone" dataKey="Adv. Appeared" stroke="hsl(var(--chart-4))" fill="hsl(var(--chart-4))" fillOpacity={0.2} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2">Note: 2020 dip due to COVID-19. Sharp 2021 spike from 4 sessions. 2024 hit record 13.8L.</p>
      </div>

      {/* IIT seats vs qualified */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          JEE Advanced Qualified vs IIT Total Seats (2015–2025)
        </h3>
        <ResponsiveContainer width="100%" height={230}>
          <BarChart data={qualifiedData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis tick={{ fontSize: 10 }} tickFormatter={(v) => v.toLocaleString()} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="Qualified" fill="hsl(var(--chart-2))" radius={[4, 4, 0, 0]} />
            <Bar dataKey="IIT Seats" fill="hsl(var(--chart-1))" radius={[4, 4, 0, 0]} opacity={0.7} />
          </BarChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2">Qualified ÷ IIT Seats ratio ranged from 2.6x (2015) to 2.7x (2024). More candidates compete per IIT seat over time.</p>
      </div>

      {/* Advanced cutoff % trend */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          JEE Advanced Cutoff as % of Total (General CRL, 2015–2025)
        </h3>
        <p className="text-xs text-muted-foreground mb-3">Total marks varied each year. Percentage normalizes for fair comparison. 2024 was the hardest relative cutoff since 2017.</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={advCutoffTrend} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis domain={[15, 40]} tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Line type="monotone" dataKey="Gen % of Total" stroke="hsl(var(--chart-4))" strokeWidth={2.5} dot={{ r: 5, fill: "hsl(var(--chart-4))" }} />
          </LineChart>
        </ResponsiveContainer>
        <div className="mt-3 overflow-x-auto">
          <table className="text-xs w-full">
            <thead>
              <tr className="border-b border-border">
                {advCutoffTrend.map(c => <th key={c.year} className="py-2 px-2 text-center text-muted-foreground font-medium">{c.year}</th>)}
              </tr>
            </thead>
            <tbody>
              <tr className="border-b border-border">
                {advCutoffTrend.map(c => <td key={c.year} className="py-2 px-2 text-center font-medium">{c["Gen Marks"]}/{c["Total Marks"]}</td>)}
              </tr>
              <tr>
                {advCutoffTrend.map(c => <td key={c.year} className="py-2 px-2 text-center font-bold text-primary">{c["Gen % of Total"]}%</td>)}
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Gender trend */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <Users className="w-5 h-5 text-pink-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            Gender Participation Trend (2015–2025)
          </h3>
        </div>
        <p className="text-xs text-muted-foreground mb-3">Female participation has grown from 26% to 39% — a significant positive shift in a decade.</p>
        <ResponsiveContainer width="100%" height={230}>
          <AreaChart data={genderData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis domain={[0, 100]} tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Area type="monotone" dataKey="Male" stackId="1" stroke="hsl(var(--chart-1))" fill="hsl(var(--chart-1))" fillOpacity={0.6} strokeWidth={2} />
            <Area type="monotone" dataKey="Female" stackId="1" stroke="#ec4899" fill="#ec4899" fillOpacity={0.6} strokeWidth={2} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

      {/* Difficulty trend */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
          JEE Mains vs Advanced Difficulty — Mathematics (2015–2025)
        </h3>
        <p className="text-xs text-muted-foreground mb-3">Mains Maths consistently rated harder. Advanced Maths difficulty dipped 2019–2023 before rising again in 2024.</p>
        <ResponsiveContainer width="100%" height={220}>
          <LineChart data={difficultyByYear.map(d => ({ year: String(d.year), "Mains Maths": d.mainsMaths, "Adv. Maths": d.advMaths, "Mains Physics": d.mainsPhysics, "Adv. Physics": d.advPhysics }))} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
            <XAxis dataKey="year" tick={{ fontSize: 11 }} />
            <YAxis domain={[30, 80]} tick={{ fontSize: 10 }} tickFormatter={(v) => `${v}%`} />
            <Tooltip content={<CustomTooltip />} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Line type="monotone" dataKey="Mains Maths" stroke="#f59e0b" strokeWidth={2.5} dot={{ r: 3 }} />
            <Line type="monotone" dataKey="Adv. Maths" stroke="#8b5cf6" strokeWidth={2.5} dot={{ r: 3 }} strokeDasharray="6 3" />
            <Line type="monotone" dataKey="Mains Physics" stroke="#3b82f6" strokeWidth={1.5} dot={{ r: 2 }} />
            <Line type="monotone" dataKey="Adv. Physics" stroke="#60a5fa" strokeWidth={1.5} dot={{ r: 2 }} strokeDasharray="4 2" />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* State-wise toppers */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-red-500" />
          <h3 className="text-base font-semibold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>
            State-wise JEE Appearance (2024) — Top 8 States
          </h3>
        </div>
        <p className="text-xs text-muted-foreground mb-4">Total candidates and those scoring 99+ percentile. Data from NTA official state-wise report 2024.</p>
        <ResponsiveContainer width="100%" height={260}>
          <BarChart data={stateData2024} layout="vertical" margin={{ top: 0, right: 60, left: 20, bottom: 0 }}>
            <XAxis type="number" tick={{ fontSize: 10 }} tickFormatter={(v) => v >= 1000 ? `${(v / 1000).toFixed(0)}K` : v} />
            <YAxis type="category" dataKey="state" tick={{ fontSize: 11 }} width={100} />
            <Tooltip content={({ active, payload, label }) => {
              if (active && payload?.length) return (
                <div className="bg-card border border-border rounded-lg shadow-lg p-3 text-xs">
                  <p className="font-semibold">{label}</p>
                  {payload.map((p: any) => <p key={p.name} style={{ color: p.color }}>{p.name}: {p.value?.toLocaleString()}</p>)}
                </div>
              );
              return null;
            }} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
            <Bar dataKey="count" name="Total Appeared (est.)" fill="hsl(var(--chart-1))" radius={[0, 4, 4, 0]} opacity={0.8} />
            <Bar dataKey="percentile99Plus" name="99+ Percentile" fill="hsl(var(--chart-4))" radius={[0, 4, 4, 0]} />
          </BarChart>
        </ResponsiveContainer>
        <p className="text-xs text-muted-foreground mt-2">Rajasthan leads due to Kota coaching ecosystem. Andhra Pradesh & Telangana strong due to intensive school programs.</p>
      </div>

      {/* Complete Year-on-year table */}
      <div className="bg-card border border-border rounded-xl p-6 shadow-sm">
        <h3 className="text-base font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>Complete Year-on-Year Snapshot (2015–2025)</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm" data-testid="table-yoy">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Year</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Mains Reg.</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Adv. Appeared</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Adv. Qualified</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">IIT Seats</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Gen Cutoff %</th>
                <th className="text-center py-2 px-3 font-semibold text-muted-foreground">Female %</th>
                <th className="text-left py-2 px-3 font-semibold text-muted-foreground">Conducted By</th>
              </tr>
            </thead>
            <tbody>
              {[...advancedYearlyStats].reverse().map(adv => {
                const mains = mainsYearlyStats.find(m => m.year === adv.year);
                const cut = advancedCutoffs.find(c => c.year === adv.year);
                const gen = genderTrend.find(g => g.year === adv.year);
                return (
                  <tr key={adv.year} className="border-b border-border hover:bg-muted/50 transition-colors">
                    <td className="py-2 px-3 font-bold text-primary">{adv.year}</td>
                    <td className="py-2 px-3 text-center">{mains ? `${(mains.registered / 100000).toFixed(1)}L` : "—"}</td>
                    <td className="py-2 px-3 text-center">{(adv.appeared / 1000).toFixed(0)}K</td>
                    <td className="py-2 px-3 text-center font-semibold text-emerald-600 dark:text-emerald-400">{adv.qualified.toLocaleString()}</td>
                    <td className="py-2 px-3 text-center">{adv.iitSeats.toLocaleString()}</td>
                    <td className="py-2 px-3 text-center font-semibold text-amber-600 dark:text-amber-400">{cut?.genPct ?? "—"}%</td>
                    <td className="py-2 px-3 text-center">{gen ? `${gen.female}%` : "—"}</td>
                    <td className="py-2 px-3 text-xs text-muted-foreground">{adv.conductedBy}</td>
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
