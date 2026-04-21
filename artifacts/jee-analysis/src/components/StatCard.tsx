import { ReactNode } from "react";

interface StatCardProps {
  label: string;
  value: string | number;
  subtext?: string;
  icon?: ReactNode;
  color?: "blue" | "green" | "amber" | "purple" | "red";
}

const colorMap = {
  blue: "from-blue-500/10 to-blue-600/5 border-blue-200 dark:border-blue-800",
  green: "from-emerald-500/10 to-emerald-600/5 border-emerald-200 dark:border-emerald-800",
  amber: "from-amber-500/10 to-amber-600/5 border-amber-200 dark:border-amber-800",
  purple: "from-purple-500/10 to-purple-600/5 border-purple-200 dark:border-purple-800",
  red: "from-red-500/10 to-red-600/5 border-red-200 dark:border-red-800",
};

const iconColorMap = {
  blue: "text-blue-600 dark:text-blue-400 bg-blue-100 dark:bg-blue-900/50",
  green: "text-emerald-600 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-900/50",
  amber: "text-amber-600 dark:text-amber-400 bg-amber-100 dark:bg-amber-900/50",
  purple: "text-purple-600 dark:text-purple-400 bg-purple-100 dark:bg-purple-900/50",
  red: "text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/50",
};

export default function StatCard({ label, value, subtext, icon, color = "blue" }: StatCardProps) {
  return (
    <div className={`rounded-xl border bg-gradient-to-br p-5 ${colorMap[color]} shadow-sm`} data-testid={`stat-card-${label.toLowerCase().replace(/\s+/g, "-")}`}>
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-muted-foreground leading-tight">{label}</p>
        {icon && (
          <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${iconColorMap[color]}`}>
            {icon}
          </div>
        )}
      </div>
      <p className="text-2xl font-bold text-foreground" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{value}</p>
      {subtext && <p className="text-xs text-muted-foreground mt-1">{subtext}</p>}
    </div>
  );
}
