import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  Users,
  BookOpen,
  GraduationCap,
  TrendingUp,
  ChevronDown,
} from "lucide-react";

const stats = [
  {
    icon: Users,
    value: "125",
    label: "Students",
    color: "text-blue-500",
    bg: "bg-blue-50",
  },
  {
    icon: BookOpen,
    value: "18",
    label: "Courses",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
  {
    icon: GraduationCap,
    value: "8",
    label: "Teachers",
    color: "text-violet-500",
    bg: "bg-violet-50",
  },
  {
    icon: TrendingUp,
    value: "92%",
    label: "Progress",
    color: "text-emerald-500",
    bg: "bg-emerald-50",
  },
];

export default function StatisticsCard() {
  return (
    <Card className="w-full h-[250px] rounded-2xl border border-gray-100 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <h3 className="text-base font-semibold text-gray-900">Statistics</h3>
        <button className="flex items-center gap-1 rounded-lg border border-gray-200 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-50">
          This Month
          <ChevronDown className="h-4 w-4" />
        </button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {stats.map(({ icon: Icon, value, label, color, bg }) => (
            <div
              key={label}
              className="h-35 flex flex-col items-center gap-2 rounded-xl border border-gray-100 bg-slate-50 py-6 text-center"
            >
              <div
                className={`flex h-10 w-10 items-center justify-center rounded-full ${bg}`}
              >
                <Icon className={`h-5 w-5 ${color}`} />
              </div>
              <span className="text-2xl font-bold text-gray-900">{value}</span>
              <span className="text-sm text-gray-500">{label}</span>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
