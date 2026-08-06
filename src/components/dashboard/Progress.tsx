import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Atom, FileCode2, Server } from "lucide-react";

export function YourProgress() {
  const courses = [
    {
      name: "React Development",
      progress: 75,
      icon: Atom,
      iconColor: "text-sky-500",
      bg: "bg-sky-100",
    },
    {
      name: "TypeScript Fundamentals",
      progress: 45,
      icon: FileCode2,
      iconColor: "text-blue-600",
      bg: "bg-blue-100",
    },
    {
      name: "Node.js & Express",
      progress: 60,
      icon: Server,
      iconColor: "text-yellow-500",
      bg: "bg-yellow-100",
    },
  ];

  return (
    <Card className="h-[250px] rounded-2xl border-gray-100 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-sm font-semibold">Your Progress</CardTitle>

        <a href="#" className="text-xs text-blue-500 hover:text-blue-600">
          View all
        </a>
      </CardHeader>

      <CardContent className="space-y-3">
        {courses.map((course) => {
          const Icon = course.icon;

          return (
            <div
              key={course.name}
              className="grid grid-cols-[28px_150px_1fr_45px] items-center gap-3"
            >
              <div
                className={`flex h-7 w-7 items-center justify-center rounded-md ${course.bg}`}
              >
                <Icon className={`h-3.5 w-3.5 ${course.iconColor}`} />
              </div>

              <span className="text-[11px] text-left font-medium">
                {course.name}
              </span>

              <Progress value={course.progress} className="h-1.5" />

              <span className="text-[11px] text-muted-foreground text-right">
                {course.progress}%
              </span>
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
