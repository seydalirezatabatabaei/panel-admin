import { ChevronLeft, ChevronRight } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const weekDays = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const dates = ["18", "19", "20", "21", "22", "23", "24"];

export function WeeklyCalendar() {
  return (
    <Card className="h-[250px] w-full rounded-2xl border-gray-100 shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between pb-1 px-4">
        <CardTitle className="text-sm font-semibold">Calendar</CardTitle>

        <Button variant="link" className="h-auto p-0 text-[11px] text-blue-600">
          View Calendar
        </Button>
      </CardHeader>

      <CardContent className="space-y-4 px-4">
        <div className="flex items-center justify-between">
          <Button variant="ghost" size="icon" className="h-6 w-6">
            <ChevronLeft className="h-3.5 w-3.5" />
          </Button>

          <span className="text-xs font-medium">May 2023</span>

          <Button variant="ghost" size="icon" className="h-6 w-6">
            <ChevronRight className="h-3.5 w-3.5" />
          </Button>
        </div>

        <div className="grid grid-cols-7 gap-1 text-center">
          {weekDays.map((day) => (
            <span key={day} className="text-[9px] text-muted-foreground">
              {day}
            </span>
          ))}

          {dates.map((date) => (
            <div
              key={date}
              className={`mx-auto flex h-7 w-7 items-center justify-center rounded-full text-[11px]
              ${
                date === "20" ? "bg-purple-500 text-white" : "text-foreground"
              }`}
            >
              {date}
            </div>
          ))}
        </div>

        <div
          className="
          rounded-lg
          border
          border-gray-200
          border-l-4
          border-l-purple-500
          px-3
          py-1.5
          "
        >
          <p className="text-left text-[11px] font-medium">React Advanced</p>

          <p className="text-left text-[9px] text-muted-foreground">10AM - 12PM</p>
        </div>
      </CardContent>
    </Card>
  );
}
