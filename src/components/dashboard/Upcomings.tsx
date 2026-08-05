import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Atom, FileCode2, FileJson } from "lucide-react";

const classes = [
  {
    title: "React Advanced",
    teacher: "Prof. John Smith",
    date: "Tomorrow",
    time: "10:00 AM",
    status: "Online",
    icon: Atom,
    iconColor: "text-sky-500",
    bg: "bg-sky-100",
  },
  {
    title: "TypeScript Basics",
    teacher: "Prof. Sarah Johnson",
    date: "Wed, May 21",
    time: "2:00 PM",
    status: "Online",
    icon: FileCode2,
    iconColor: "text-blue-600",
    bg: "bg-blue-100",
  },
  {
    title: "JavaScript ES6+",
    teacher: "Prof. Mike Brown",
    date: "Fri, May 23",
    time: "11:00 AM",
    status: "Offline",
    icon: FileJson,
    iconColor: "text-yellow-500",
    bg: "bg-yellow-100",
  },
];

export default function UpcomingClasses() {
  return (
    <Card className="w-full h-[250px] rounded-2xl border-gray-100 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-base font-semibold">
          Upcoming Classes
        </CardTitle>

        <CardAction>
          <Button
            variant="link"
            size="sm"
            className="h-auto p-0 text-xs text-blue-600"
          >
            View All
          </Button>
        </CardAction>
      </CardHeader>

      <CardContent className="space-y-2">
        {classes.map((item, index) => {
          const Icon = item.icon;

          return (
            <div key={item.title}>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-md ${item.bg}`}
                  >
                    <Icon className={`h-3.5 w-3.5 ${item.iconColor}`} />
                  </div>

                  <div>
                    <h3 className="text-[11px] font-medium text-foreground">
                      {item.title}
                    </h3>

                    <p className="text-[10px] text-muted-foreground">
                      {item.teacher}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col items-center justify-center gap-2">
                  <p className="text-[11px] font-medium">{item.date}</p>
                  <p className="mt-0.5 text-[10px] text-muted-foreground">
                    {item.time}
                  </p>
                </div>

                <div>
                  <Badge
                    variant="outline"
                    className={`rounded-full border px-1.5 py-0 text-[10px]
                    ${
                      item.status === "Online"
                        ? "border-blue-200 bg-blue-50 text-blue-600"
                        : "border-gray-200 bg-gray-100 text-gray-500"
                    }`}
                  >
                    {item.status}
                  </Badge>
                </div>
              </div>

              {index !== classes.length - 1 && <Separator className="mt-2" />}
            </div>
          );
        })}
      </CardContent>
    </Card>
  );
}
