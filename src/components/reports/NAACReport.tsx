import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Building, Calendar, Trophy, BookOpen, Users, Target } from "lucide-react";

export function NAACReport() {
  const studentData = {
    personalInfo: {
      name: "Demo Student",
      studentId: "CS2024001",
      program: "B.Tech Computer Science",
      batch: "2021-2025",
      cgpa: "8.75",
      department: "Computer Science & Engineering"
    },
    academicPerformance: [
      { semester: "Sem 1", sgpa: "8.2", credits: "24", grade: "A" },
      { semester: "Sem 2", sgpa: "8.5", credits: "26", grade: "A" },
      { semester: "Sem 3", sgpa: "8.8", credits: "25", grade: "A+" },
      { semester: "Sem 4", sgpa: "8.9", credits: "24", grade: "A+" },
      { semester: "Sem 5", sgpa: "9.1", credits: "23", grade: "A+" },
      { semester: "Sem 6", sgpa: "8.7", credits: "22", grade: "A" }
    ],
    coCurricularActivities: [
      { activity: "IEEE Student Chapter - Secretary", year: "2023-24", category: "Leadership", points: 40 },
      { activity: "National Level Coding Competition - 2nd Place", year: "2023", category: "Competition", points: 50 },
      { activity: "Technical Workshop on AI/ML", year: "2023", category: "Workshop", points: 25 },
      { activity: "Blood Donation Camp Volunteer", year: "2024", category: "Social Service", points: 20 },
      { activity: "Inter-College Cultural Fest Participant", year: "2023", category: "Cultural", points: 15 }
    ],
    researchPublications: [
      { title: "Machine Learning Approaches in Healthcare", journal: "IEEE Student Journal", year: "2024", impact: "Q2" },
      { title: "Blockchain in Supply Chain Management", conference: "ICICT 2024", year: "2024", type: "Conference" }
    ],
    communityService: [
      { activity: "Rural Digital Literacy Program", hours: 40, year: "2023", location: "Nearby Villages" },
      { activity: "Environment Conservation Drive", hours: 25, year: "2024", location: "Campus & City" },
      { activity: "Senior Citizen Tech Support", hours: 30, year: "2023", location: "Community Center" }
    ],
    industryInteraction: [
      { company: "TechCorp Solutions", role: "Software Development Intern", duration: "3 months", year: "2023" },
      { company: "StartupHub", role: "AI Research Intern", duration: "2 months", year: "2024" },
      { event: "Industry Expert Lecture Series", participation: "Attended 8 sessions", year: "2023-24" }
    ],
    skillDevelopment: [
      { course: "Advanced Machine Learning", provider: "Coursera", completion: "2023", certificate: "Yes" },
      { course: "Cloud Computing AWS", provider: "AWS Academy", completion: "2024", certificate: "Yes" },
      { course: "Full Stack Development", provider: "Internal Workshop", completion: "2023", certificate: "Yes" }
    ]
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6 p-6 bg-white text-black">
      {/* Header */}
      <div className="text-center border-b-2 border-gray-300 pb-6">
        <div className="flex items-center justify-center gap-3 mb-4">
          <Building className="h-8 w-8 text-blue-600" />
          <h1 className="text-3xl font-bold text-gray-800">NAAC ACCREDITATION REPORT</h1>
        </div>
        <h2 className="text-xl font-semibold text-gray-600">Student Achievement Portfolio</h2>
        <p className="text-sm text-gray-500 mt-2">Academic Year: 2021-2025</p>
      </div>

      {/* Student Information */}
      <Card className="border-2 border-blue-200">
        <CardHeader className="bg-blue-50">
          <CardTitle className="text-xl text-blue-800">Student Information</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 gap-4">
            <div><strong>Name:</strong> {studentData.personalInfo.name}</div>
            <div><strong>Student ID:</strong> {studentData.personalInfo.studentId}</div>
            <div><strong>Program:</strong> {studentData.personalInfo.program}</div>
            <div><strong>Batch:</strong> {studentData.personalInfo.batch}</div>
            <div><strong>Department:</strong> {studentData.personalInfo.department}</div>
            <div><strong>CGPA:</strong> <Badge className="bg-green-100 text-green-800">{studentData.personalInfo.cgpa}</Badge></div>
          </div>
        </CardContent>
      </Card>

      {/* Academic Performance */}
      <Card className="border-2 border-green-200">
        <CardHeader className="bg-green-50">
          <CardTitle className="text-xl text-green-800 flex items-center gap-2">
            <BookOpen className="h-5 w-5" />
            Academic Performance Record
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse border border-gray-300">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border border-gray-300 p-2">Semester</th>
                  <th className="border border-gray-300 p-2">SGPA</th>
                  <th className="border border-gray-300 p-2">Credits</th>
                  <th className="border border-gray-300 p-2">Grade</th>
                </tr>
              </thead>
              <tbody>
                {studentData.academicPerformance.map((sem, index) => (
                  <tr key={index}>
                    <td className="border border-gray-300 p-2">{sem.semester}</td>
                    <td className="border border-gray-300 p-2">{sem.sgpa}</td>
                    <td className="border border-gray-300 p-2">{sem.credits}</td>
                    <td className="border border-gray-300 p-2">
                      <Badge className={sem.grade === 'A+' ? 'bg-green-500' : 'bg-blue-500'}>{sem.grade}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      {/* Co-Curricular Activities */}
      <Card className="border-2 border-purple-200">
        <CardHeader className="bg-purple-50">
          <CardTitle className="text-xl text-purple-800 flex items-center gap-2">
            <Trophy className="h-5 w-5" />
            Co-Curricular Activities & Achievements
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {studentData.coCurricularActivities.map((activity, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold">{activity.activity}</h4>
                  <p className="text-sm text-gray-600">{activity.year} • {activity.category}</p>
                </div>
                <Badge className="bg-purple-100 text-purple-800">+{activity.points} pts</Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-purple-100 rounded-lg">
            <strong>Total Activity Points: 150</strong>
          </div>
        </CardContent>
      </Card>

      {/* Research & Publications */}
      <Card className="border-2 border-orange-200">
        <CardHeader className="bg-orange-50">
          <CardTitle className="text-xl text-orange-800 flex items-center gap-2">
            <Target className="h-5 w-5" />
            Research & Publications
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {studentData.researchPublications.map((pub, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <h4 className="font-semibold">{pub.title}</h4>
                <p className="text-sm text-gray-600">
                  {pub.journal && `Journal: ${pub.journal}`}
                  {pub.conference && `Conference: ${pub.conference}`}
                  {pub.impact && ` • Impact Factor: ${pub.impact}`}
                  {pub.type && ` • Type: ${pub.type}`}
                  • Year: {pub.year}
                </p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Community Service */}
      <Card className="border-2 border-teal-200">
        <CardHeader className="bg-teal-50">
          <CardTitle className="text-xl text-teal-800 flex items-center gap-2">
            <Users className="h-5 w-5" />
            Community Service & Social Impact
          </CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {studentData.communityService.map((service, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold">{service.activity}</h4>
                  <p className="text-sm text-gray-600">{service.year} • {service.location}</p>
                </div>
                <Badge className="bg-teal-100 text-teal-800">{service.hours} hours</Badge>
              </div>
            ))}
          </div>
          <div className="mt-4 p-3 bg-teal-100 rounded-lg">
            <strong>Total Service Hours: 95</strong>
          </div>
        </CardContent>
      </Card>

      {/* Industry Interaction */}
      <Card className="border-2 border-indigo-200">
        <CardHeader className="bg-indigo-50">
          <CardTitle className="text-xl text-indigo-800">Industry Interaction & Professional Development</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {studentData.industryInteraction.map((item, index) => (
              <div key={index} className="p-3 bg-gray-50 rounded-lg">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    {item.company && (
                      <>
                        <h4 className="font-semibold">{item.company}</h4>
                        <p className="text-sm text-gray-600">{item.role} • {item.duration} • {item.year}</p>
                      </>
                    )}
                    {item.event && (
                      <>
                        <h4 className="font-semibold">{item.event}</h4>
                        <p className="text-sm text-gray-600">{item.participation} • {item.year}</p>
                      </>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Skill Development */}
      <Card className="border-2 border-pink-200">
        <CardHeader className="bg-pink-50">
          <CardTitle className="text-xl text-pink-800">Skill Development & Certifications</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="space-y-3">
            {studentData.skillDevelopment.map((skill, index) => (
              <div key={index} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <h4 className="font-semibold">{skill.course}</h4>
                  <p className="text-sm text-gray-600">{skill.provider} • {skill.completion}</p>
                </div>
                <Badge className={skill.certificate === 'Yes' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                  {skill.certificate === 'Yes' ? 'Certified' : 'Completed'}
                </Badge>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Summary */}
      <Card className="border-2 border-gray-300">
        <CardHeader className="bg-gray-100">
          <CardTitle className="text-xl text-gray-800">NAAC Assessment Summary</CardTitle>
        </CardHeader>
        <CardContent className="p-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-3 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">8.75</div>
              <div className="text-sm text-gray-600">Overall CGPA</div>
            </div>
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">150</div>
              <div className="text-sm text-gray-600">Activity Points</div>
            </div>
            <div className="text-center p-3 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">95</div>
              <div className="text-sm text-gray-600">Service Hours</div>
            </div>
            <div className="text-center p-3 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-600">2</div>
              <div className="text-sm text-gray-600">Publications</div>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-green-100 border-l-4 border-green-500">
            <h4 className="font-semibold text-green-800">NAAC Grade Assessment: A+</h4>
            <p className="text-sm text-green-700 mt-1">
              Student demonstrates exceptional academic performance, significant co-curricular involvement, 
              research contributions, and strong community service commitment.
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Footer */}
      <div className="text-center text-sm text-gray-500 border-t pt-4">
        <p>Report Generated on: {new Date().toLocaleDateString()}</p>
        <p>Smart Student Hub - NAAC Accreditation Management System</p>
      </div>
    </div>
  );
}
