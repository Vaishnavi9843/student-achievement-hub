import { StatsCards } from "@/components/dashboard/StatsCards";
import { ActivityTracker } from "@/components/dashboard/ActivityTracker";
import { ProgressOverview } from "@/components/dashboard/ProgressOverview";
import { UpcomingEvents } from "@/components/dashboard/UpcomingEvents";
import { QuickReports } from "@/components/dashboard/QuickReports";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StudentSidebar } from "@/components/layout/StudentSidebar";

const Index = () => {
  return (
    <div
      className="flex min-h-screen bg-cover bg-center"
      style={{ backgroundImage: "url('/i2it_college.jpeg')" }} // ✅ replace with your actual file name
    >
      {/* Sidebar */}
      <StudentSidebar />

      {/* Main Content with translucent overlay */}
      <div className="flex-1 flex flex-col bg-white/70 backdrop-blur-sm">
        {/* Header */}
        <DashboardHeader />

        {/* Dashboard Content */}
        <main className="flex-1 p-6 space-y-6">
          {/* Stats Cards */}
          <StatsCards />

          {/* Main Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Activity Tracker - Takes 2 columns */}
            <div className="lg:col-span-2">
              <ActivityTracker />
            </div>

            {/* Progress Overview */}
            <div>
              <ProgressOverview />
            </div>
          </div>

          {/* Bottom Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Upcoming Events */}
            <UpcomingEvents />

            {/* Quick Reports */}
            <QuickReports />
          </div>
        </main>
      </div>
    </div>
  );
};

export default Index;
