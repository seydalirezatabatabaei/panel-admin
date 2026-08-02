import { UserProfile1 } from "../dashboard/Profile";
import StatisticsCard from "../dashboard/Statistics";

function DashboardPage() {
  return (
    <div className="grid gap-6 lg:grid-cols-5 p-5">
      <div className="lg:col-span-2 min-w-0">
        <UserProfile1 />
      </div>

      <div className="lg:col-span-3 min-w-0">
        <StatisticsCard />
      </div>
    </div>
  );
}

export default DashboardPage;
