import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Download, 
  FileText, 
  GraduationCap, 
  Building, 
  Calendar,
  Trophy,
  Target,
  BookOpen,
  Users
} from "lucide-react";

const reportTypes = [
  {
    id: "naac",
    title: "NAAC Accreditation Report",
    description: "Comprehensive report for NAAC accreditation including all student achievements, activities, and institutional metrics.",
    icon: Building,
    gradient: "gradient-primary",
    includes: [
      "Academic Performance Records",
      "Co-curricular Activities",
      "Research & Publications", 
      "Community Service Hours",
      "Industry Interactions",
      "Skill Development Programs",
      "Innovation & Entrepreneurship",
      "Student Feedback Analysis"
    ],
    estimatedTime: "5-10 minutes",
    format: "PDF (50-80 pages)"
  },
  {
    id: "hod",
    title: "Head of Department Report",
    description: "Detailed departmental report focusing on student progress, achievements, and departmental performance metrics.",
    icon: GraduationCap,
    gradient: "gradient-success",
    includes: [
      "Student Academic Progress",
      "Department-wise Achievements",
      "Faculty-Student Interactions",
      "Placement Statistics",
      "Project & Internship Reports",
      "Club & Society Participation",
      "Awards & Recognitions",
      "Performance Analytics"
    ],
    estimatedTime: "3-5 minutes",
    format: "PDF (30-50 pages)"
  }
];

const quickStats = [
  { label: "Total Students", value: "1,247", icon: Users },
  { label: "Active Programs", value: "23", icon: BookOpen },
  { label: "Achievements", value: "892", icon: Trophy },
  { label: "Events This Year", value: "156", icon: Calendar }
];

export function ReportGenerator() {
  const handleGenerateReport = (reportType: string) => {
    // Simulate PDF generation
    console.log(`Generating ${reportType} report...`);
    // In a real app, this would call an API to generate the PDF
  };

  return (
    <div className="space-y-6">
      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {quickStats.map((stat, index) => (
          <Card key={index} className="curve-medium shadow-soft border-0">
            <CardContent className="flex items-center p-4">
              <div className={`p-2 rounded-lg gradient-primary mr-3`}>
                <stat.icon className="h-5 w-5 text-white" />
              </div>
              <div>
                <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Report Types */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {reportTypes.map((report) => (
          <Card key={report.id} className="curve-medium shadow-soft border-0 transition-smooth hover:shadow-glow">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={`p-3 rounded-xl ${report.gradient}`}>
                    <report.icon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <CardTitle className="text-xl font-semibold">{report.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">
                      {report.description}
                    </p>
                  </div>
                </div>
              </div>
            </CardHeader>
            
            <CardContent className="space-y-4">
              {/* Report Details */}
              <div className="space-y-3">
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Generation Time:</span>
                  <Badge variant="secondary" className="curve-soft">
                    {report.estimatedTime}
                  </Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground">Format:</span>
                  <Badge variant="secondary" className="curve-soft">
                    {report.format}
                  </Badge>
                </div>
              </div>

              {/* Includes Section */}
              <div>
                <h4 className="font-medium text-foreground mb-2">Report Includes:</h4>
                <div className="grid grid-cols-2 gap-2">
                  {report.includes.map((item, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="h-1.5 w-1.5 rounded-full bg-primary"></div>
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              {/* Generate Button */}
              <Button 
                className={`w-full curve-soft ${report.gradient} text-white shadow-soft transition-bounce hover:shadow-glow`}
                onClick={() => window.open('/sample-reports', '_blank')}
              >
                <Download className="h-4 w-4 mr-2" />
                View Sample Report
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Recent Reports */}
      <Card className="curve-medium shadow-soft border-0">
        <CardHeader>
          <CardTitle className="text-xl font-semibold">Recent Reports</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {[
              { name: "NAAC_Report_2024_Q1.pdf", date: "2024-01-15", size: "12.4 MB", type: "NAAC" },
              { name: "HOD_Monthly_Report_Dec.pdf", date: "2024-01-01", size: "8.7 MB", type: "HOD" },
              { name: "NAAC_Annual_Report_2023.pdf", date: "2023-12-31", size: "18.2 MB", type: "NAAC" }
            ].map((file, index) => (
              <div key={index} className="flex items-center justify-between p-3 rounded-xl bg-secondary/50 hover:bg-secondary transition-smooth">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-primary/10">
                    <FileText className="h-4 w-4 text-primary" />
                  </div>
                  <div>
                    <p className="font-medium text-foreground">{file.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {new Date(file.date).toLocaleDateString()} • {file.size}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant="secondary" className="curve-soft">
                    {file.type}
                  </Badge>
                  <Button size="sm" variant="ghost" className="curve-soft">
                    <Download className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}