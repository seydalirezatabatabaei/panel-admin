import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";

type ASearchProps = {
  value: string;
  onChange: (value: string) => void;
};

export default function ASearch({ value, onChange }: ASearchProps) {
  return (
    <div className="relative min-w-0 flex-1">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Search assignments..."
        className="h-9 w-full rounded-lg border-gray-200 bg-card pl-9 text-[13px] text-foreground shadow-none placeholder:text-muted-foreground dark:border-gray-700"
      />
    </div>
  );
}
