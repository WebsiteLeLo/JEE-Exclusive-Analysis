import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, PieChart, Pie, Legend } from "recharts";

interface Topic {
  name: string;
  weight: number;
  difficulty: string;
}

interface SubjectData {
  subject: string;
  color: string;
  topics: Topic[];
}

interface Props {
  data: SubjectData[];
  title: string;
}

const difficultyColor = {
  easy: "#22c55e",
  moderate: "#f59e0b",
  hard: "#ef4444",
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-card border border-border rounded-lg shadow-lg p-3">
        <p className="font-semibold text-sm text-foreground">{label}</p>
        <p className="text-primary text-sm">{payload[0].value}% weightage</p>
        <p className="text-xs text-muted-foreground capitalize mt-1">
          Difficulty: <span style={{ color: difficultyColor[payload[0]?.payload?.difficulty as keyof typeof difficultyColor] }}>
            {payload[0]?.payload?.difficulty}
          </span>
        </p>
      </div>
    );
  }
  return null;
};

export default function SubjectWeightageChart({ data, title }: Props) {
  return (
    <div>
      <h3 className="text-lg font-semibold text-foreground mb-4" style={{ fontFamily: "Space Grotesk, sans-serif" }}>{title}</h3>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {data.map((subject) => (
          <div key={subject.subject} className="bg-card border border-border rounded-xl p-4 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-3 h-3 rounded-full" style={{ backgroundColor: subject.color }} />
              <h4 className="font-semibold text-foreground">{subject.subject}</h4>
            </div>
            <ResponsiveContainer width="100%" height={subject.topics.length * 40 + 20}>
              <BarChart
                data={subject.topics}
                layout="vertical"
                margin={{ top: 0, right: 30, left: 0, bottom: 0 }}
              >
                <XAxis type="number" domain={[0, 40]} tick={{ fontSize: 11 }} tickFormatter={(v) => `${v}%`} />
                <YAxis type="category" dataKey="name" tick={{ fontSize: 11 }} width={130} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="weight" radius={[0, 4, 4, 0]}>
                  {subject.topics.map((entry, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={difficultyColor[entry.difficulty as keyof typeof difficultyColor]}
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-4 mt-2 pt-2 border-t border-border">
              {Object.entries(difficultyColor).map(([key, color]) => (
                <div key={key} className="flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ backgroundColor: color }} />
                  <span className="text-xs text-muted-foreground capitalize">{key}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
