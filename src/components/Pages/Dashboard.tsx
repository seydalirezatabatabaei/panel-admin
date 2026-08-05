import RecentActivities from "../dashboard/Activities";
import { WeeklyCalendar } from "../dashboard/Calendar";
import { UserProfile1 } from "../dashboard/Profile";
import { YourProgress } from "../dashboard/Progress";
import StatisticsCard from "../dashboard/Statistics";
import UpcomingClasses from "../dashboard/Upcomings";

function DashboardPage() {
  return (
    <div className="flex flex-col gap-5 py-5 pt-10">
      <div className="flex flex-col gap-3 text-left px-8 py-3">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <h2 className="text-sm text-muted-foreground">
          Welcome back, Ali. Here's what's happening.
        </h2>
      </div>
      <div className="grid gap-6 lg:grid-cols-5 px-5">
        <div className="lg:col-span-2 min-w-0">
          <UserProfile1 />
        </div>
        <div className="lg:col-span-3 min-w-0">
          <StatisticsCard />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-4 px-5">
        <div className="lg:col-span-2 min-w-0">
          <UpcomingClasses />
        </div>
        <div className="lg:col-span-2 min-w-0">
          <RecentActivities />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-5 px-5">
        <div className="lg:col-span-3 min-w-0">
          <YourProgress />
        </div>
        <div className="lg:col-span-2 min-w-0">
          <WeeklyCalendar />
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
