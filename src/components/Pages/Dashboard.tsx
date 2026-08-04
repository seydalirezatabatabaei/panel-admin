import RecentActivities from "../dashboard/Activities";
import { UserProfile1 } from "../dashboard/Profile";
import StatisticsCard from "../dashboard/Statistics";
import UpcomingClasses from "../dashboard/Upcomings";

function DashboardPage() {
  return (
    <div className="flex flex-col gap-5 pt-5">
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
    </div>
  );
}

export default DashboardPage;
