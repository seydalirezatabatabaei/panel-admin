import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Check, FileText, Users } from "lucide-react";

const activities = [
  {
    title: "Completed Assignment: React Components",
    time: "2 hours ago",
    icon: Check,
    iconColor: "text-green-600",
    bg: "bg-green-100",
  },
  {
    title: "Submitted Quiz: JavaScript Basics",
    time: "1 day ago",
    icon: FileText,
    iconColor: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "Joined Course: Context API Masterclass",
    time: "3 days ago",
    icon: Users,
    iconColor: "text-purple-600",
    bg: "bg-purple-100",
  },
];

export default function RecentActivities() {
  return (
    <Card className="w-full h-[250px] rounded-2xl border-gray-100 shadow-sm">
      <CardHeader className="pb-2">
        <CardTitle className="text-left text-base font-semibold">
          Recent Activities
        </CardTitle>
      </CardHeader>

      <CardContent className="space-y-2">
        {activities.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title} className="flex items-center gap-2">
              <div
                className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${item.bg}`}
              >
                <Icon className={`h-3.5 w-3.5 ${item.iconColor}`} />
              </div>
              <div className="min-w-0 flex flex-col items-start">
                <h3 className="whitespace-nowrap text-[11px] font-medium leading-tight text-foreground">
                  {item.title}
                </h3>

                <p className="whitespace-nowrap text-[10px] leading-tight text-muted-foreground">
                  {item.time}
                </p>
              </div>
            </div>
          );
        })}
        <div className="flex items-center gap-2 pt-2">
          <div className="h-7 w-7 shrink-0" />

          <a
            href="#"
            className="text-xs font-medium text-indigo-600 hover:underline"
          >
            View All Activities
          </a>
        </div>
      </CardContent>
    </Card>
  );
}
