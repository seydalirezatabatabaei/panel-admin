import { Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { useAppearanceStore } from "@/stores/appearanceStore";
import { courses, statuses } from "./data";
import ASearch from "./ASearch";

type AFiltersProps = {
  search: string;
  course: string;
  status: string;
  onSearchChange: (value: string) => void;
  onCourseChange: (value: string) => void;
  onStatusChange: (value: string) => void;
};

export default function AFilters({
  search,
  course,
  status,
  onSearchChange,
  onCourseChange,
  onStatusChange,
}: AFiltersProps) {
  const accent = useAppearanceStore((s) => s.getAccent());

  return (
    <div className="mb-6 flex flex-col gap-3 md:flex-row md:items-end md:gap-3">
      <div className="min-w-0 flex-1 md:max-w-none md:flex-[1.6]">
        <ASearch value={search} onChange={onSearchChange} />
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:flex md:items-end md:gap-3">
        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-medium text-muted-foreground">
            Filter by Course
          </label>
          <Select
            value={course}
            onValueChange={(value) => {
              if (value) onCourseChange(value);
            }}
            items={courses.map((item) => ({ label: item, value: item }))}
          >
            <SelectTrigger className="h-9 w-full rounded-lg border-gray-200 bg-card text-[13px] text-foreground shadow-none md:w-[138px] dark:border-gray-700">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {courses.map((item) => (
                <SelectItem key={item} value={item} className="text-[13px]">
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex flex-col gap-1">
          <label className="text-[11px] font-medium text-muted-foreground">
            Filter by Status
          </label>
          <Select
            value={status}
            onValueChange={(value) => {
              if (value) onStatusChange(value);
            }}
            items={statuses.map((item) => ({ label: item, value: item }))}
          >
            <SelectTrigger className="h-9 w-full rounded-lg border-gray-200 bg-card text-[13px] text-foreground shadow-none md:w-[138px] dark:border-gray-700">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statuses.map((item) => (
                <SelectItem key={item} value={item} className="text-[13px]">
                  {item}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>

      <Button
        className="h-9 shrink-0 rounded-lg px-3.5 text-[13px] font-medium text-white hover:opacity-90"
        style={{ backgroundColor: accent }}
      >
        <Plus className="size-4" />
        New Assignment
      </Button>
    </div>
  );
}
