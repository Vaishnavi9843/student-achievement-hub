import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  User, 
  Mail, 
  Phone, 
  MapPin, 
  Calendar, 
  GraduationCap,
  BookOpen,
  Trophy,
  Target,
  Users,
  Edit,
  Download,
  Share
} from "lucide-react";

type Education = {
  school: string;
  course: string;
  year: string;
};

type Language = {
  name: string;
  level: string;
};

type Software = {
  name: string;
  level: number;   
  imageUrl?: string;
};

type ProfileData = {
  name: string;
  email: string;
  phone: string;
  location: string;
  about: string;
  studentId: string;
  course: string;
  graduationYear: string;
  totalCredits: number;
  cgpa: number;
  education: Education[];
  languages: Language[];
  skills: string[];
  softSkills: string[];
  softwares: Software[];
};

interface ProfileProps {
  profile: ProfileData;
}

const Profile: React.FC<ProfileProps> = ({ profile }) => {
  const achievements = [
    { title: "Dean's List", date: "Spring 2024", type: "Academic" },
    { title: "Best Project Award", date: "March 2024", type: "Technical" },
    { title: "Volunteer of the Month", date: "February 2024", type: "Service" },
    { title: "Hackathon Winner", date: "January 2024", type: "Competition" }
  ];

  const activities = [
    { name: "AI/ML Workshop", date: "April 2024", status: "Completed", credits: 2 },
    { name: "IEEE Conference", date: "March 2024", status: "Completed", credits: 3 },
    { name: "Leadership Seminar", date: "February 2024", status: "Completed", credits: 1 },
    { name: "Industry Visit", date: "January 2024", status: "Completed", credits: 1 }
  ];

  return (
    <div className="flex min-h-screen bg-background">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
          <div>
            <h1 className="text-xl font-semibold text-foreground">Student Profile</h1>
            <p className="text-sm text-muted-foreground">Manage your personal information and achievements</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </Button>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share
            </Button>
            <Button size="sm" className="gradient-primary text-white">
              <Download className="h-4 w-4 mr-2" />
              Download CV
            </Button>
          </div>
        </div>

        {/* Profile Content */}
        <main className="flex-1 p-6 space-y-6">
          {/* Profile Header */}
          <Card className="p-6">
            <div className="flex items-start gap-6">
              <Avatar className="h-24 w-24">
                <AvatarImage src="/placeholder.svg" />
                <AvatarFallback className="text-xl gradient-primary text-white">
                  {profile.name[0]}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold text-foreground">{profile.name}</h2>
                  <Badge className="gradient-primary text-white">Active Student</Badge>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <GraduationCap className="h-4 w-4" />
                    {profile.course}
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="h-4 w-4" />
                    Class of {profile.graduationYear}
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="h-4 w-4" />
                    {profile.email}
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4" />
                    {profile.phone}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin className="h-4 w-4" />
                    {profile.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Student ID: {profile.studentId}
                  </div>
                </div>
              </div>
              
              <div className="text-right">
                <div className="text-2xl font-bold text-primary">{profile.totalCredits}</div>
                <div className="text-sm text-muted-foreground">Total Credits</div>
                <div className="text-xl font-semibold text-foreground mt-2">{profile.cgpa}</div>
                <div className="text-sm text-muted-foreground">CGPA</div>
              </div>
            </div>
          </Card>

          {/* Stats Overview */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="p-4 text-center hover-lift">
              <Trophy className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{achievements.length}</div>
              <div className="text-sm text-muted-foreground">Achievements</div>
            </Card>
            <Card className="p-4 text-center hover-lift">
              <Target className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{activities.length}</div>
              <div className="text-sm text-muted-foreground">Activities</div>
            </Card>
            <Card className="p-4 text-center hover-lift">
              <BookOpen className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">{profile.education.length}</div>
              <div className="text-sm text-muted-foreground">Courses</div>
            </Card>
            <Card className="p-4 text-center hover-lift">
              <Users className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <div className="text-2xl font-bold text-foreground">5</div>
              <div className="text-sm text-muted-foreground">Events and Clubs</div>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Recent Achievements */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="h-5 w-5 text-yellow-500" />
                  Recent Achievements
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {achievements.map((achievement, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <div>
                      <h4 className="font-medium text-foreground">{achievement.title}</h4>
                      <p className="text-sm text-muted-foreground">{achievement.date}</p>
                    </div>
                    <Badge variant="outline">{achievement.type}</Badge>
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Recent Activities */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Target className="h-5 w-5 text-green-500" />
                  Recent Activities
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {activities.map((activity, index) => (
                  <div key={index} className="flex items-center justify-between p-3 rounded-lg bg-secondary">
                    <div>
                      <h4 className="font-medium text-foreground">{activity.name}</h4>
                      <p className="text-sm text-muted-foreground">{activity.date}</p>
                    </div>
                    <div className="text-right">
                      <Badge className="mb-1">{activity.status}</Badge>
                      <div className="text-sm text-muted-foreground">{activity.credits} credits</div>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          {/* Skills */}
          <Card>
            <CardHeader>
              <CardTitle>Skills & Competencies</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {profile.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="px-3 py-1">
                    {skill}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    </div>
  );
};

export default Profile;
