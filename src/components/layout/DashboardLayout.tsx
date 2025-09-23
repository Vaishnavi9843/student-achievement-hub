import { Outlet } from "react-router-dom";
import { StudentSidebar } from "../layout/StudentSidebar"; // Adjust path as needed

const DashboardLayout = () => {
  return (
    <div className="flex h-screen">
      <StudentSidebar />
      <div className="flex-1 overflow-y-auto bg-background p-6">
        <Outlet />
      </div>
    </div>
  );
};

export default DashboardLayout;
