import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAppearanceStore } from "@/stores/appearanceStore";

type APaginationProps = {
  page: number;
  totalPages: number;
  showingFrom: number;
  showingTo: number;
  total: number;
  onPageChange: (page: number) => void;
};

export default function APagination({
  page,
  totalPages,
  showingFrom,
  showingTo,
  total,
  onPageChange,
}: APaginationProps) {
  const accent = useAppearanceStore((s) => s.getAccent());

  return (
    <div className="mt-4 flex flex-col items-start justify-between gap-3 border-t border-gray-200 pt-4 sm:flex-row sm:items-center dark:border-gray-700">
      <p className="text-[13px] text-muted-foreground">
        Showing {showingFrom} to {showingTo} of {total} assignments
      </p>

      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="icon-xs"
          className="size-8 rounded-md border-gray-200 bg-card text-muted-foreground shadow-none hover:bg-muted dark:border-gray-700"
          disabled={page === 1}
          onClick={() => onPageChange(Math.max(1, page - 1))}
        >
          <ChevronLeft className="size-4" />
        </Button>

        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <Button
            key={num}
            size="icon-xs"
            variant={num === page ? "default" : "outline"}
            className={
              num === page
                ? "size-8 rounded-md border-transparent text-[13px] text-white shadow-none hover:opacity-90"
                : "size-8 rounded-md border-gray-200 bg-card text-[13px] text-muted-foreground shadow-none hover:bg-muted dark:border-gray-700"
            }
            style={num === page ? { backgroundColor: accent } : undefined}
            onClick={() => onPageChange(num)}
          >
            {num}
          </Button>
        ))}

        <Button
          variant="outline"
          size="icon-xs"
          className="size-8 rounded-md border-gray-200 bg-card text-muted-foreground shadow-none hover:bg-muted dark:border-gray-700"
          disabled={page === totalPages}
          onClick={() => onPageChange(Math.min(totalPages, page + 1))}
        >
          <ChevronRight className="size-4" />
        </Button>
      </div>
    </div>
  );
}
