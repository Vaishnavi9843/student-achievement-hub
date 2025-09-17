import { useState } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { StudentSidebar } from "@/components/layout/StudentSidebar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { NAACReport } from "@/components/reports/NAACReport";
import { HODReport } from "@/components/reports/HODReport";
import { Download, FileText, Printer, Share } from "lucide-react";

const SampleReports = () => {
  const [activeReport, setActiveReport] = useState<"naac" | "hod" | null>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleDownload = (type: string) => {
    // Simulate PDF download
    const link = document.createElement('a');
    link.href = '#';
    link.download = `${type}_Report_${new Date().toISOString().split('T')[0]}.pdf`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  if (activeReport) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Print-friendly header */}
        <div className="bg-white shadow-sm p-4 mb-6 print:hidden">
          <div className="max-w-4xl mx-auto flex justify-between items-center">
            <Button 
              variant="outline" 
              onClick={() => setActiveReport(null)}
              className="curve-soft"
            >
              ← Back to Reports
            </Button>
            
            <div className="flex gap-2">
              <Button 
                variant="outline" 
                size="sm" 
                onClick={handlePrint}
                className="curve-soft"
              >
                <Printer className="h-4 w-4 mr-2" />
                Print
              </Button>
              <Button 
                variant="outline" 
                size="sm" 
                onClick={() => handleDownload(activeReport)}
                className="curve-soft"
              >
                <Download className="h-4 w-4 mr-2" />
                Download PDF
              </Button>
              <Button 
                variant="outline" 
                size="sm"
                className="curve-soft"
              >
                <Share className="h-4 w-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </div>

        {/* Report Content */}
        {activeReport === "naac" && <NAACReport />}
        {activeReport === "hod" && <HODReport />}
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-background">
      <StudentSidebar />
      
      <div className="flex-1 flex flex-col">
        <DashboardHeader />
        
        <main className="flex-1 p-6">
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-foreground">Sample Generated Reports</h1>
            <p className="text-muted-foreground mt-2">
              Preview the actual content and format of NAAC and HOD reports
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* NAAC Report Preview */}
            <Card className="curve-medium shadow-soft border-0 transition-smooth hover:shadow-glow">
              <CardHeader>
                <CardTitle className="text-xl font-semibold flex items-center gap-3">
                  <div className="p-3 rounded-xl gradient-primary">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div>NAAC Accreditation Report</div>
                    <p className="text-sm text-muted-foreground font-normal">
                      Complete student portfolio for accreditation
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="bg-secondary/50 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2">Report Includes:</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>• Student Information & Academic Records</div>
                    <div>• Co-curricular Activities & Achievements</div>
                    <div>• Research Publications & Projects</div>
                    <div>• Community Service & Social Impact</div>
                    <div>• Industry Interaction & Internships</div>
                    <div>• Skill Development & Certifications</div>
                    <div>• NAAC Grade Assessment Summary</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1 curve-soft gradient-primary text-white shadow-soft"
                    onClick={() => setActiveReport("naac")}
                  >
                    View Sample Report
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    className="curve-soft"
                    onClick={() => handleDownload("NAAC")}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {/* HOD Report Preview */}
            <Card className="curve-medium shadow-soft border-0 transition-smooth hover:shadow-glow">
              <CardHeader>
                <CardTitle className="text-xl font-semibold flex items-center gap-3">
                  <div className="p-3 rounded-xl gradient-success">
                    <FileText className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <div>Head of Department Report</div>
                    <p className="text-sm text-muted-foreground font-normal">
                      Comprehensive departmental analysis
                    </p>
                  </div>
                </CardTitle>
              </CardHeader>
              
              <CardContent className="space-y-4">
                <div className="bg-secondary/50 p-4 rounded-xl">
                  <h4 className="font-semibold mb-2">Report Includes:</h4>
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div>• Department Overview & Statistics</div>
                    <div>• Academic Performance Analysis</div>
                    <div>• Faculty Performance Metrics</div>
                    <div>• Placement & Career Statistics</div>
                    <div>• Student Clubs & Activities</div>
                    <div>• Infrastructure & Resources</div>
                    <div>• Executive Summary & Recommendations</div>
                  </div>
                </div>

                <div className="flex gap-2">
                  <Button 
                    className="flex-1 curve-soft gradient-success text-white shadow-soft"
                    onClick={() => setActiveReport("hod")}
                  >
                    View Sample Report
                  </Button>
                  <Button 
                    variant="outline" 
                    size="icon"
                    className="curve-soft"
                    onClick={() => handleDownload("HOD")}
                  >
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Additional Info */}
          <Card className="mt-6 curve-medium shadow-soft border-0">
            <CardHeader>
              <CardTitle className="text-lg">Report Features</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="text-center p-4">
                  <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-2">
                    <FileText className="h-6 w-6 text-primary" />
                  </div>
                  <h4 className="font-semibold">Professional Format</h4>
                  <p className="text-sm text-muted-foreground">Clean, structured layout with institutional branding</p>
                </div>
                <div className="text-center p-4">
                  <div className="h-12 w-12 rounded-full bg-success/10 flex items-center justify-center mx-auto mb-2">
                    <Download className="h-6 w-6 text-success" />
                  </div>
                  <h4 className="font-semibold">Export Ready</h4>
                  <p className="text-sm text-muted-foreground">Download as PDF, print, or share digitally</p>
                </div>
                <div className="text-center p-4">
                  <div className="h-12 w-12 rounded-full bg-warning/10 flex items-center justify-center mx-auto mb-2">
                    <Printer className="h-6 w-6 text-warning" />
                  </div>
                  <h4 className="font-semibold">Print Optimized</h4>
                  <p className="text-sm text-muted-foreground">Formatted for professional printing and documentation</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default SampleReports;