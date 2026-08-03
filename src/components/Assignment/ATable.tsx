import { Eye, FileText, MoreVertical } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useAppearanceStore } from "@/stores/appearanceStore";
import type { Assignment, AssignmentStatus } from "./data";

const hintColorClass = {
  red: "text-red-500",
  green: "text-emerald-500",
  blue: "text-blue-500",
  orange: "text-orange-500",
};

const statusBadgeClass: Record<AssignmentStatus, string> = {
  Pending:
    "bg-orange-100 text-orange-600 border-transparent dark:bg-orange-500/20 dark:text-orange-300",
  Completed:
    "bg-emerald-100 text-emerald-700 border-transparent dark:bg-emerald-500/20 dark:text-emerald-300",
  "In Progress":
    "bg-sky-100 text-sky-700 border-transparent dark:bg-sky-500/20 dark:text-sky-300",
};

type ATableProps = {
  items: Assignment[];
};

function ActionButtons() {
  return (
    <div className="flex items-center justify-end gap-1">
      <Button
        variant="ghost"
        size="icon-xs"
        className="size-7 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <Eye className="size-4" />
      </Button>
      <Button
        variant="ghost"
        size="icon-xs"
        className="size-7 rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"
      >
        <MoreVertical className="size-4" />
      </Button>
    </div>
  );
}

export default function ATable({ items }: ATableProps) {
  const accent = useAppearanceStore((s) => s.getAccent());

  return (
    <>
      <div className="space-y-3 md:hidden">
        {items.map((item) => (
          <div
            key={item.id}
            className="rounded-xl border border-gray-200 bg-card p-3.5 dark:border-gray-700"
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex min-w-0 items-center gap-2.5">
                <FileText className="size-4 shrink-0" style={{ color: accent }} />
                <div className="min-w-0">
                  <p className="truncate text-[13px] font-medium text-foreground">
                    {item.title}
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {item.course}
                  </p>
                </div>
              </div>
              <ActionButtons />
            </div>

            <div className="mt-3 flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-[13px] text-foreground">{item.dueDate}</p>
                <p className={`text-xs ${hintColorClass[item.dueHintColor]}`}>
                  {item.dueHint}
                </p>
              </div>
              <div className="text-right">
                <Badge
                  className={`mb-1 rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusBadgeClass[item.status]}`}
                >
                  {item.status}
                </Badge>
                <p className="text-xs text-muted-foreground">{item.submission}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="hidden overflow-hidden md:block">
        <Table className="w-full table-fixed text-[13px]">
          <TableHeader>
            <TableRow className="border-gray-200 hover:bg-transparent dark:border-gray-700">
              <TableHead className="h-10 w-[28%] px-3 text-[12px] font-medium text-muted-foreground">
                Assignment
              </TableHead>
              <TableHead className="h-10 w-[14%] px-3 text-[12px] font-medium text-muted-foreground">
                Course
              </TableHead>
              <TableHead className="h-10 w-[16%] px-3 text-[12px] font-medium text-muted-foreground">
                Due Date
              </TableHead>
              <TableHead className="h-10 w-[14%] px-3 text-[12px] font-medium text-muted-foreground">
                Status
              </TableHead>
              <TableHead className="h-10 w-[16%] px-3 text-[12px] font-medium text-muted-foreground">
                Submission
              </TableHead>
              <TableHead className="h-10 w-[12%] px-3 text-right text-[12px] font-medium text-muted-foreground">
                Actions
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((item) => (
              <TableRow
                key={item.id}
                className="border-gray-200 hover:bg-transparent dark:border-gray-700"
              >
                <TableCell className="px-3 py-3.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <FileText
                      className="size-4 shrink-0"
                      style={{ color: accent }}
                    />
                    <span className="truncate font-medium text-foreground">
                      {item.title}
                    </span>
                  </div>
                </TableCell>
                <TableCell className="px-3 py-3.5 text-muted-foreground">
                  <span className="block truncate">{item.course}</span>
                </TableCell>
                <TableCell className="px-3 py-3.5">
                  <div className="text-foreground">{item.dueDate}</div>
                  <div className={`text-xs ${hintColorClass[item.dueHintColor]}`}>
                    {item.dueHint}
                  </div>
                </TableCell>
                <TableCell className="px-3 py-3.5">
                  <Badge
                    className={`rounded-full px-2.5 py-0.5 text-[11px] font-medium ${statusBadgeClass[item.status]}`}
                  >
                    {item.status}
                  </Badge>
                </TableCell>
                <TableCell className="px-3 py-3.5 text-muted-foreground">
                  <span className="block truncate">{item.submission}</span>
                </TableCell>
                <TableCell className="px-3 py-3.5">
                  <ActionButtons />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
