import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { 
  Download,
  Share,
  Eye,
  Calendar,
  MapPin,
  Mail,
  Phone,
  GraduationCap,
  Trophy,
  Code,
  Globe,
  Award,
  Target
} from "lucide-react";
import { useRef } from "react";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";

interface Education {
  school: string;
  course: string;
  year: string;
}
interface Language {
  name: string;
  level: string;
}
interface Software {
  name: string;
  level: number;
}
interface ProfileData {
  name: string;
  email: string;
  phone: string;
  location: string;
  about: string;
  education: Education[];
  languages: Language[];
  skills: string[];
  softSkills: string[];
  softwares: Software[];
  imageUrl: string;
}

interface PortfolioProps {
  profile: ProfileData;
}

const Portfolio: React.FC<PortfolioProps> = ({ profile }) => {
  const portfolioRef = useRef<HTMLDivElement>(null);

  const handleDownloadPDF = async () => {
    if (!portfolioRef.current) return;

    try {
      const canvas = await html2canvas(portfolioRef.current, {
        scale: 2,
        useCORS: true,
        allowTaint: true
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4"
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;
      const ratio = Math.min(pdfWidth / imgWidth, pdfHeight / imgHeight);
      const imgX = (pdfWidth - imgWidth * ratio) / 2;
      const imgY = 0;

      pdf.addImage(imgData, "PNG", imgX, imgY, imgWidth * ratio, imgHeight * ratio);
      pdf.save(`${profile.name.replace(/\s+/g, "_")}_Portfolio.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
    }
  };

  return (
    <div className="flex min-h-screen bg-background">
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="h-16 border-b border-border bg-card flex items-center justify-between px-6">
          <div>
            <h1 className="text-xl font-semibold text-foreground">Digital Portfolio</h1>
            <p className="text-sm text-muted-foreground">
              Comprehensive showcase of achievements and projects
            </p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" size="sm">
              <Eye className="h-4 w-4 mr-2" />
              Preview
            </Button>
            <Button variant="outline" size="sm">
              <Share className="h-4 w-4 mr-2" />
              Share Portfolio
            </Button>
            <Button size="sm" className="gradient-primary text-white" onClick={handleDownloadPDF}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
          </div>
        </div>

        {/* Portfolio Content */}
        <main className="flex-1 p-6 overflow-auto">
          <div ref={portfolioRef} className="max-w-4xl mx-auto space-y-8 bg-background p-8 rounded-lg">
            {/* Header Section */}
            <div className="text-center border-b border-border pb-8">
              <Avatar className="h-32 w-32 mx-auto mb-4">
                <AvatarImage src={profile.imageUrl} />
                <AvatarFallback className="text-2xl gradient-primary text-white">
                  {profile.name.split(" ").map(n => n[0]).join("")}
                </AvatarFallback>
              </Avatar>

              <h1 className="text-4xl font-bold text-foreground mb-2">{profile.name}</h1>
              <p className="text-xl text-muted-foreground mb-4">{profile.about}</p>

              <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Mail className="h-4 w-4" />
                  {profile.email}
                </div>
                <div className="flex items-center gap-1">
                  <Phone className="h-4 w-4" />
                  {profile.phone}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {profile.location}
                </div>
                <div className="flex items-center gap-1">
                  <Globe className="h-4 w-4" />
                  linkedin.com/in/{profile.name.toLowerCase().replace(/\s+/g, "")}
                </div>
              </div>
            </div>

            {/* Summary */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4">Professional Summary</h2>
              <p className="text-muted-foreground leading-relaxed">{profile.about}</p>
            </section>

            {/* Education */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <GraduationCap className="h-6 w-6" />
                Education
              </h2>
              {profile.education.map((edu, idx) => (
                <Card key={idx}>
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="text-lg font-semibold text-foreground">{edu.course}</h3>
                        <p className="text-muted-foreground">{edu.school}</p>
                      </div>
                      <p className="text-sm text-muted-foreground">{edu.year}</p>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </section>

            {/* Skills */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Target className="h-6 w-6" />
                Technical Skills
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {profile.skills.map((skill, idx) => (
                        <Badge key={idx} variant="secondary">{skill}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">Soft Skills</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2">
                      {profile.softSkills.map((soft, idx) => (
                        <Badge key={idx} variant="secondary">{soft}</Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            </section>

            {/* Languages */}
            <section>
              <h2 className="text-2xl font-bold text-foreground mb-4 flex items-center gap-2">
                <Award className="h-6 w-6" />
                Languages
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {profile.languages.map((lang, idx) => (
                  <Card key={idx}>
                    <CardContent className="p-4">
                      <h3 className="font-semibold text-foreground">{lang.name}</h3>
                      <p className="text-sm text-muted-foreground">{lang.level}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>

            {/* Footer */}
            <div className="text-center pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground">
                Generated on {new Date().toLocaleDateString()} | Smart Student Hub Portfolio
              </p>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Portfolio;
