import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, TrendingUp, Users, Award, BookOpen, Target } from "lucide-react";

export function HODReport() {
  const departmentData = {
    departmentInfo: {
      name: "Computer Science & Engineering",
      hod: "Dr. Sarah Johnson",
      academicYear: "2023-24",
      totalStudents: 247,
      faculty: 18,
      courses: 23
    },
    studentPerformance: {
      overall: {
        averageCGPA: "7.85",
        passPercentage: "94.5%",
        distinction: "32%",
        firstClass: "48%"
      },
      yearWise: [
        { year: "Final Year", students: 62, avgCGPA: "8.1", placement: "89%" },
        { year: "Third Year", students: 65, avgCGPA: "7.9", internship: "76%" },
        { year: "Second Year", students: 58, avgCGPA: "7.7", projects: "45" },
        { year: "First Year", students: 62, avgCGPA: "7.6", adaptation: "Good" }
      ]
    },
    achievements: [
      { category: "Academic Excellence", count: 89, description: "Students with CGPA > 8.5" },
      { category: "Research Papers", count: 23, description: "Published in conferences/journals" },
      { category: "Competition Winners", count: 34, description: "National/International level" },
      { category: "Innovation Projects", count: 18, description: "Patent applications filed" },
      { category: "Industry Certifications", count: 156, description: "Professional certifications earned" }
    ],
    facultyMetrics: [
      { metric: "Student-Faculty Ratio", value: "13:1", status: "Excellent" },
      { metric: "Faculty with PhD", value: "16/18", status: "Outstanding" },
      { metric: "Research Publications", value: "45", status: "Very Good" },
      { metric: "Industry Experience", value: "12/18", status: "Good" }
    ],
    placements: {
      overall: "89%",
      averagePackage: "₹8.5 LPA",
      highestPackage: "₹45 LPA",
      companies: 34,
      topRecruiters: ["Microsoft", "Google", "Amazon", "TCS", "Infosys", "Wipro"]
    },
    clubActivities: [
      { club: "IEEE Student Branch", members: 45, events: 12, achievements: "Best Student Branch Award" },
      { club: "Coding Club", members: 67, events: 18, achievements: "5 National Competition Wins" },
      { club: "AI/ML Society", members: 38, events: 8, achievements: "Published 3 Research Papers" },
      { club: "Entrepreneurship Cell", members: 29, events: 6, achievements: "2 Startups Incubated" }
    ],
    infrastructure: {
      labs: 8,
      computers: 180,
      software: "Latest versions of all development tools",
      library: "15,000+ technical books, 200+ journals"
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-6 bg-white text-black">
      {/* Header */}
      <div className="text-center border-b-2 border-gray-300 pb-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <GraduationCap className="h-8 w-8 text-green-600" />
          <h1 className="text-3xl font-bold text-gray-800">HEAD OF DEPARTMENT REPORT</h1>
        </div>
        <h2 className="text-xl font-semibold text-gray-600">{departmentData.departmentInfo.name}</h2>
        <p className="text-sm text-gray-500 mt-2">Academic Year: {departmentData.departmentInfo.academicYear}</p>
        <p className="text-sm text-gray-500">HOD: {departmentData.departmentInfo.hod}</p>
      </div>

      {/* Department Overview */}
      <Card className="border-2 border-green-200">
        <CardHeader className="bg-green-50">
          <CardTitle className="text-xl text-green-800">Department Overview</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-3xl font-bold text-blue-600">{departmentData.departmentInfo.totalStudents}</div>
              <div className="text-sm text-gray-600">Total Students</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-3xl font-bold text-purple-600">{departmentData.departmentInfo.faculty}</div>
              <div className="text-sm text-gray-600">Faculty Members</div>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-3xl font-bold text-orange-600">{departmentData.departmentInfo.courses}</div>
              <div className="text-sm text-gray-600">Active Courses</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Academic Performance */}
      <Card className="border-2 border-blue-200">
        <CardHeader className="bg-blue-50">
          <CardTitle className="text-xl text-blue-800 flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Academic Performance Analysis
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-3 bg-green-100 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{departmentData.studentPerformance.overall.averageCGPA}</div>
              <div className="text-sm text-gray-600">Average CGPA</div>
            </div>
            <div className="text-center p-3 bg-blue-100 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{departmentData.studentPerformance.overall.passPercentage}</div>
              <div className="text-sm text-gray-600">Pass Rate</div>
            </div>
            <div className="text-center p-3 bg-purple-100 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{departmentData.studentPerformance.overall.distinction}</div>
              <div className="text-sm text-gray-600">Distinction</div>
            </div>
            <div className="text-center p-3 bg-orange-100 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{departmentData.studentPerformance.overall.firstClass}</div>
              <div className="text-sm text-gray-600">First Class</div>
            </div>
          </div>

          <h4 className="font-semibold mb-3">Year-wise Performance</h4>
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-2">Year</th>
                  <th className="border border-gray-300 p-2">Students</th>
                  <th className="border border-gray-300 p-2">Avg CGPA</th>
                  <th className="border border-gray-300 p-2">Key Metric</th>
                </tr>
              </thead>
              <tbody>
                {departmentData.studentPerformance.yearWise.map((year, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 p-2 font-medium">{year.year}</td>
                    <td className="border border-gray-300 p-2">{year.students}</td>
                    <td className="border border-gray-300 p-2">{year.avgCGPA}</td>
                    <td className="border border-gray-300 p-2">
                      {year.placement && <Badge className="bg-green-500">Placement: {year.placement}</Badge>}
                      {year.internship && <Badge className="bg-blue-500">Internship: {year.internship}</Badge>}
                      {year.projects && <Badge className="bg-purple-500">Projects: {year.projects}</Badge>}
                      {year.adaptation && <Badge className="bg-orange-500">Adaptation: {year.adaptation}</Badge>}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Department Achievements */}
      <Card className="border-2 border-purple-200">
        <CardHeader className="bg-purple-50">
          <CardTitle className="text-xl text-purple-800 flex items-center gap-2">
            <Award className="h-5 w-5" />
            Department Achievements
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {departmentData.achievements.map((achievement, index) => (
              <div key={index} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold">{achievement.category}</h4>
                  <p className="text-sm text-gray-600">{achievement.description}</p>
                </div>
                <div className="text-2xl font-bold text-purple-600">{achievement.count}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Faculty Metrics */}
      <Card className="border-2 border-indigo-200">
        <CardHeader className="bg-indigo-50">
          <CardTitle className="text-xl text-indigo-800 flex items-center gap-2">
            <Users className="h-5 w-5" />
            Faculty Performance Metrics
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {departmentData.facultyMetrics.map((metric, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-medium">{metric.metric}</h4>
                  <p className="text-lg font-semibold">{metric.value}</p>
                </div>
                <Badge className={
                  metric.status === 'Outstanding' ? 'bg-green-500' :
                  metric.status === 'Excellent' ? 'bg-blue-500' :
                  metric.status === 'Very Good' ? 'bg-purple-500' : 'bg-orange-500'
                }>
                  {metric.status}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Placement Statistics */}
      <Card className="border-2 border-green-200">
        <CardHeader className="bg-green-50">
          <CardTitle className="text-xl text-green-800 flex items-center gap-2">
            <Target className="h-5 w-5" />
            Placement & Career Statistics
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
            <div className="text-center p-3 bg-green-100 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{departmentData.placements.overall}</div>
              <div className="text-sm text-gray-600">Placement Rate</div>
            </div>
            <div className="text-center p-3 bg-blue-100 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{departmentData.placements.averagePackage}</div>
              <div className="text-sm text-gray-600">Average Package</div>
            </div>
            <div className="text-center p-3 bg-purple-100 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">{departmentData.placements.highestPackage}</div>
              <div className="text-sm text-gray-600">Highest Package</div>
            </div>
            <div className="text-center p-3 bg-orange-100 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">{departmentData.placements.companies}</div>
              <div className="text-sm text-gray-600">Companies Visited</div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-2">Top Recruiting Companies:</h4>
            <div className="flex flex-wrap gap-2">
              {departmentData.placements.topRecruiters.map((company, index) => (
                <Badge key={index} className="bg-green-100 text-green-800">{company}</Badge>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Club Activities */}
      <Card className="border-2 border-orange-200">
        <CardHeader className="bg-orange-50">
          <CardTitle className="text-xl text-orange-800 flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Student Clubs & Societies
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            {departmentData.clubActivities.map((club, index) => (
              <div key={index} className="p-4 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold">{club.club}</h4>
                  <div className="text-right">
                    <div className="text-sm text-gray-600">{club.members} members</div>
                    <div className="text-sm text-gray-600">{club.events} events</div>
                  </div>
                </div>
                <p className="text-sm text-green-600 font-medium">🏆 {club.achievements}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Infrastructure */}
      <Card className="border-2 border-teal-200">
        <CardHeader className="bg-teal-50">
          <CardTitle className="text-xl text-teal-800">Infrastructure & Resources</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-3 bg-gray-50 rounded-lg">
              <h4 className="font-semibold">Laboratory Facilities</h4>
              <p className="text-2xl font-bold text-teal-600">{departmentData.infrastructure.labs}</p>
              <p className="text-sm text-gray-600">Specialized labs with {departmentData.infrastructure.computers} computers</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg">
              <h4 className="font-semibold">Library Resources</h4>
              <p className="text-sm text-gray-600">{departmentData.infrastructure.library}</p>
            </div>
            <div className="p-3 bg-gray-50 rounded-lg col-span-full">
              <h4 className="font-semibold">Software & Tools</h4>
              <p className="text-sm text-gray-600">{departmentData.infrastructure.software}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Executive Summary */}
      <Card className="border-2 border-gray-300">
        <CardHeader className="bg-gray-100">
          <CardTitle className="text-xl text-gray-800">Executive Summary & Recommendations</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-4">
            <div className="p-4 bg-green-100 border-l-4 border-green-500">
              <h4 className="font-semibold text-green-800">Strengths</h4>
              <ul className="text-sm text-green-700 mt-2 space-y-1">
                <li>• Excellent academic performance with 94.5% pass rate</li>
                <li>• Outstanding placement record of 89%</li>
                <li>• Strong research output with 23 publications</li>
                <li>• Active student clubs and high participation</li>
              </ul>
            </div>
            
            <div className="p-4 bg-yellow-100 border-l-4 border-yellow-500">
              <h4 className="font-semibold text-yellow-800">Areas for Improvement</h4>
              <ul className="text-sm text-yellow-700 mt-2 space-y-1">
                <li>• Increase industry collaboration programs</li>
                <li>• Enhance first-year student adaptation programs</li>
                <li>• Expand international exchange opportunities</li>
                <li>• Strengthen alumni network engagement</li>
              </ul>
            </div>

            <div className="p-4 bg-blue-100 border-l-4 border-blue-500">
              <h4 className="font-semibold text-blue-800">Future Goals (Next Academic Year)</h4>
              <ul className="text-sm text-blue-700 mt-2 space-y-1">
                <li>• Target 95% placement rate</li>
                <li>• Establish 2 new industry partnerships</li>
                <li>• Launch entrepreneurship incubation program</li>
                <li>• Increase research publications by 25%</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 border-t pt-4">
        <p>Report Generated on: {new Date().toLocaleDateString()}</p>
        <p>Prepared by: {departmentData.departmentInfo.hod}, Head of Department</p>
        <p>Smart Student Hub - Department Management System</p>
      </div>
    </div>
  );
}
