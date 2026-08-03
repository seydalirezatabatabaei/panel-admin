export type AssignmentStatus = "Pending" | "Completed" | "In Progress";

export type Assignment = {
  id: number;
  title: string;
  course: string;
  dueDate: string;
  dueHint: string;
  dueHintColor: "red" | "green" | "blue" | "orange";
  status: AssignmentStatus;
  submission: string;
};

export const assignments: Assignment[] = [
  {
    id: 1,
    title: "React Components Project",
    course: "React Advanced",
    dueDate: "May 22, 2025",
    dueHint: "2 days left",
    dueHintColor: "red",
    status: "Pending",
    submission: "Not Submitted",
  },
  {
    id: 2,
    title: "JavaScript Fundamentals Quiz",
    course: "JS Basics",
    dueDate: "May 20, 2025",
    dueHint: "Completed",
    dueHintColor: "green",
    status: "Completed",
    submission: "18 May 2025",
  },
  {
    id: 3,
    title: "CSS Layout Challenge",
    course: "Web Design",
    dueDate: "May 25, 2025",
    dueHint: "5 days left",
    dueHintColor: "red",
    status: "In Progress",
    submission: "50% Submitted",
  },
  {
    id: 4,
    title: "Node.js API Project",
    course: "Backend Dev",
    dueDate: "May 30, 2025",
    dueHint: "10 days left",
    dueHintColor: "blue",
    status: "Pending",
    submission: "Not Submitted",
  },
  {
    id: 5,
    title: "Database Design Assignment",
    course: "SQL Mastery",
    dueDate: "May 18, 2025",
    dueHint: "Completed",
    dueHintColor: "green",
    status: "Completed",
    submission: "15 May 2025",
  },
  {
    id: 6,
    title: "TypeScript Advanced Topics",
    course: "TS Pro",
    dueDate: "June 5, 2025",
    dueHint: "16 days left",
    dueHintColor: "blue",
    status: "In Progress",
    submission: "25% Submitted",
  },
  {
    id: 7,
    title: "UI Design Critique",
    course: "Web Design",
    dueDate: "June 8, 2025",
    dueHint: "19 days left",
    dueHintColor: "blue",
    status: "Pending",
    submission: "Not Submitted",
  },
  {
    id: 8,
    title: "Express Middleware Lab",
    course: "Backend Dev",
    dueDate: "June 10, 2025",
    dueHint: "21 days left",
    dueHintColor: "blue",
    status: "In Progress",
    submission: "10% Submitted",
  },
  {
    id: 9,
    title: "Hooks Deep Dive",
    course: "React Advanced",
    dueDate: "June 12, 2025",
    dueHint: "23 days left",
    dueHintColor: "blue",
    status: "Pending",
    submission: "Not Submitted",
  },
  {
    id: 10,
    title: "Async JS Practice",
    course: "JS Basics",
    dueDate: "May 15, 2025",
    dueHint: "Completed",
    dueHintColor: "green",
    status: "Completed",
    submission: "12 May 2025",
  },
  {
    id: 11,
    title: "SQL Joins Worksheet",
    course: "SQL Mastery",
    dueDate: "June 1, 2025",
    dueHint: "12 days left",
    dueHintColor: "blue",
    status: "In Progress",
    submission: "40% Submitted",
  },
  {
    id: 12,
    title: "Generics Workshop",
    course: "TS Pro",
    dueDate: "June 15, 2025",
    dueHint: "26 days left",
    dueHintColor: "blue",
    status: "Pending",
    submission: "Not Submitted",
  },
];

export const courses = [
  "All Courses",
  "React Advanced",
  "JS Basics",
  "Web Design",
  "Backend Dev",
  "SQL Mastery",
  "TS Pro",
];

export const statuses = ["All Statuses", "Pending", "Completed", "In Progress"];
