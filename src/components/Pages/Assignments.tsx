import { useMemo, useState } from "react";
import AFilters from "../Assignment/AFilters";
import AHeader from "../Assignment/AHeader";
import APagination from "../Assignment/APagination";
import ATable from "../Assignment/ATable";
import { assignments } from "../Assignment/data";

const PAGE_SIZE = 6;

function Assignments() {
  const [search, setSearch] = useState("");
  const [course, setCourse] = useState("All Courses");
  const [status, setStatus] = useState("All Statuses");
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    return assignments.filter((item) => {
      const matchSearch = item.title
        .toLowerCase()
        .includes(search.toLowerCase());
      const matchCourse = course === "All Courses" || item.course === course;
      const matchStatus = status === "All Statuses" || item.status === status;
      return matchSearch && matchCourse && matchStatus;
    });
  }, [search, course, status]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const start = (currentPage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);
  const showingFrom = filtered.length === 0 ? 0 : start + 1;
  const showingTo = Math.min(start + PAGE_SIZE, filtered.length);

  return (
    <div className="min-h-full lg:pl-14 lg:pr-10">
      <AHeader />

      <AFilters
        search={search}
        course={course}
        status={status}
        onSearchChange={(value) => {
          setSearch(value);
          setPage(1);
        }}
        onCourseChange={(value) => {
          setCourse(value);
          setPage(1);
        }}
        onStatusChange={(value) => {
          setStatus(value);
          setPage(1);
        }}
      />

      <div className="mt-2 overflow-hidden rounded-2xl border border-gray-200 bg-card p-3 shadow-sm sm:p-4 md:p-5 dark:border-gray-700">
        <ATable items={pageItems} />

        <APagination
          page={currentPage}
          totalPages={totalPages}
          showingFrom={showingFrom}
          showingTo={showingTo}
          total={filtered.length}
          onPageChange={setPage}
        />
      </div>
    </div>
  );
}

export default Assignments;
