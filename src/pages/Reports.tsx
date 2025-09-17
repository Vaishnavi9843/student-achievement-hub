import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StudentSidebar } from "@/components/layout/StudentSidebar";
import { ReportGenerator } from "@/components/reports/ReportGenerator";

const Reports = () => {
  return (
    <div className="flex min-h-screen bg-background">
      {/* Sidebar */}
      <StudentSidebar />
      
      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <DashboardHeader />
        
        {/* Reports Content */}
        <main className="flex-1 p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">Report Generation</h1>
            <p className="text-muted-foreground mt-2">
              Generate comprehensive PDF reports for NAAC accreditation and departmental reviews
            </p>
          </div>
          
          <ReportGenerator />
        </main>
      </div>
    </div>
  );
};

export default Reports;