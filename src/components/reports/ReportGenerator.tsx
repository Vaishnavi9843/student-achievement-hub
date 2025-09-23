import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Download, 
  FileText, 
  GraduationCap, 
  Building, 
  Calendar,
  Trophy,
  Target,
  BookOpen,
  Users,
  Filter
} from "lucide-react";
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const reportTypes = [
  {
    id: "naac",
    title: "NAAC Accreditation Report",
    description: "Comprehensive Self-Study Report (SSR) structured around 7 Key Criteria with qualitative and quantitative data for college-level accreditation.",
    icon: Building,
    gradient: "gradient-primary",
    includes: [
      "Curricular Aspects & Academic Flexibility",
      "Teaching-Learning & Evaluation Methods",
      "Research, Innovations & Extension Activities",
      "Infrastructure & Learning Resources",
      "Student Support & Progression",
      "Governance, Leadership & Management",
      "Institutional Values & Best Practices",
      "Faculty Publications & Research Projects",
      "MoUs & Industry Collaborations",
      "NSS/NCC Community Service Records",
      "IQAC Activities & Quality Assurance",
      "Green Campus & Gender Equity Initiatives",
      "Alumni Engagement & Placement Records",
      "ICT Infrastructure & E-Learning Resources",
      "Financial Management & Audit Reports",
      "Complete Annexures with Supporting Documents"
    ],
    estimatedTime: "8-15 minutes",
    format: "PDF (80-120 pages)"
  },
  {
    id: "hod",
    title: "Head of Department Report",
    description: "Comprehensive departmental report focusing on academic activities, faculty achievements, and student progress within the academic year.",
    icon: GraduationCap,
    gradient: "gradient-success",
    includes: [
      "Department Overview & Vision-Mission",
      "Faculty Profile & Qualifications",
      "Academic Results Analysis & Performance",
      "Teaching-Learning Methods & Innovations",
      "Research & Development Activities",
      "Faculty Publications & Conference Participation",
      "Student Achievements & Competitive Exams",
      "Placement & Internship Statistics",
      "Co-curricular & Extra-curricular Events",
      "Student Associations & Technical Clubs",
      "Extension & Community Service Activities",
      "Infrastructure & Lab Equipment Updates",
      "Value-added Certification Courses",
      "Faculty Development Programs (FDPs)",
      "Future Plans & Course Introduction",
      "Complete Event Documentation & Records"
    ],
    estimatedTime: "5-8 minutes",
    format: "PDF (40-60 pages)"
  }
];

const filterOptions = {
  departments: ["All Departments", "Computer Science", "Information Technology", "Electronics", "Mechanical", "Civil", "Chemical"],
  classes: ["All Classes", "First Year", "Second Year", "Third Year", "Final Year"],
  divisions: ["All Divisions", "A", "B", "C", "D"],
  years: ["All Years", "2024", "2023", "2022", "2021"]
};

// Base data for different combinations
const baseStats = {
  total: { students: 1247, programs: 23, achievements: 892, events: 156 },
  perDepartment: {
    "Computer Science": { students: 280, programs: 5, achievements: 180, events: 32 },
    "Information Technology": { students: 245, programs: 4, achievements: 165, events: 28 },
    "Electronics": { students: 210, programs: 4, achievements: 140, events: 24 },
    "Mechanical": { students: 195, programs: 3, achievements: 125, events: 22 },
    "Civil": { students: 180, programs: 4, achievements: 115, events: 26 },
    "Chemical": { students: 137, programs: 3, achievements: 67, events: 24 }
  },
  perClass: {
    "First Year": { multiplier: 0.3 },
    "Second Year": { multiplier: 0.28 },
    "Third Year": { multiplier: 0.24 },
    "Final Year": { multiplier: 0.18 }
  },
  perDivision: {
    "A": { multiplier: 0.3 },
    "B": { multiplier: 0.28 },
    "C": { multiplier: 0.24 },
    "D": { multiplier: 0.18 }
  },
  perYear: {
    "2024": { multiplier: 1.0 },
    "2023": { multiplier: 0.85 },
    "2022": { multiplier: 0.72 },
    "2021": { multiplier: 0.65 }
  }
};

export function ReportGenerator() {
  const [filters, setFilters] = useState({
    department: "",
    class: "",
    division: "",
    year: ""
  });

  const handleFilterChange = (key: string, value: string) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  // Calculate dynamic stats based on filters
  const calculateStats = () => {
    let stats = { ...baseStats.total };

    // Apply department filter
    if (filters.department) {
      const deptStats = baseStats.perDepartment[filters.department as keyof typeof baseStats.perDepartment];
      if (deptStats) {
        stats = { ...deptStats };
      }
    }

    // Apply class filter
    if (filters.class) {
      const classMultiplier = baseStats.perClass[filters.class as keyof typeof baseStats.perClass]?.multiplier || 1;
      stats.students = Math.round(stats.students * classMultiplier);
      stats.achievements = Math.round(stats.achievements * classMultiplier);
      stats.events = Math.round(stats.events * classMultiplier);
    }

    // Apply division filter
    if (filters.division) {
      const divisionMultiplier = baseStats.perDivision[filters.division as keyof typeof baseStats.perDivision]?.multiplier || 1;
      stats.students = Math.round(stats.students * divisionMultiplier);
      stats.achievements = Math.round(stats.achievements * divisionMultiplier);
      stats.events = Math.round(stats.events * divisionMultiplier);
    }

    // Apply year filter
    if (filters.year) {
      const yearMultiplier = baseStats.perYear[filters.year as keyof typeof baseStats.perYear]?.multiplier || 1;
      stats.achievements = Math.round(stats.achievements * yearMultiplier);
      stats.events = Math.round(stats.events * yearMultiplier);
    }

    return [
      { label: "Total Students", value: stats.students.toLocaleString(), icon: Users },
      { label: "Active Programs", value: stats.programs.toString(), icon: BookOpen },
      { label: "Achievements", value: stats.achievements.toLocaleString(), icon: Trophy },
      { label: "Events This Year", value: stats.events.toString(), icon: Calendar }
    ];
  };

  const quickStats = calculateStats();

  const generatePDF = async (reportType: string) => {
    try {
      const reportContent = document.createElement('div');
      const currentStats = calculateStats();
      
      const naacContent = `
        <div style="page-break-after: always;">
          <h2 style="color: #1e40af; border-bottom: 3px solid #3b82f6; padding-bottom: 10px; margin-bottom: 25px;">1. Curricular Aspects</h2>
          <div style="background: linear-gradient(135deg, #f0f9ff, #dbeafe); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #1e40af; margin-bottom: 15px;">Curriculum Design & Development</h3>
            <p style="line-height: 1.6; color: #374151;">The institution follows a comprehensive curriculum design process that incorporates industry requirements, academic standards, and skill development needs.</p>
          </div>
          <div style="background: #f8fafc; padding: 15px; border-left: 4px solid #3b82f6; margin-bottom: 15px;">
            <h4 style="color: #1e40af;">Academic Flexibility (CBCS & Electives)</h4>
            <p style="color: #4b5563;">Credit-based choice system with interdisciplinary electives: <strong>85% implementation</strong></p>
          </div>
          <div style="background: #f8fafc; padding: 15px; border-left: 4px solid #3b82f6; margin-bottom: 15px;">
            <h4 style="color: #1e40af;">Feedback System</h4>
            <p style="color: #4b5563;">Multi-stakeholder feedback from students, alumni, employers: <strong>92% response rate</strong></p>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #059669; border-bottom: 3px solid #10b981; padding-bottom: 10px; margin-bottom: 25px;">2. Teaching–Learning & Evaluation</h2>
          <div style="background: linear-gradient(135deg, #f0fdf4, #dcfce7); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #059669; margin-bottom: 15px;">Student Profile & Admission Process</h3>
            <p style="line-height: 1.6; color: #374151;">Transparent admission process with merit-based selection and equal opportunity principles.</p>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; margin-bottom: 20px;">
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0;">
              <h4 style="color: #059669;">Student-Teacher Ratio</h4>
              <p style="font-size: 28px; font-weight: bold; color: #059669; margin: 10px 0;">15:1</p>
            </div>
            <div style="background: #f8fafc; padding: 15px; border-radius: 8px; border: 1px solid #e2e8f0;">
              <h4 style="color: #059669;">ICT-Enabled Classes</h4>
              <p style="font-size: 28px; font-weight: bold; color: #059669; margin: 10px 0;">78%</p>
            </div>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #dc2626; border-bottom: 3px solid #ef4444; padding-bottom: 10px; margin-bottom: 25px;">3. Research, Innovations & Extension</h2>
          <div style="background: linear-gradient(135deg, #fef2f2, #fecaca); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #dc2626; margin-bottom: 15px;">Research Publications & Projects</h3>
            <p style="line-height: 1.6; color: #374151;">Active research culture with faculty and student publications in peer-reviewed journals.</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px; margin-bottom: 20px;">
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <p style="font-size: 24px; font-weight: bold; color: #dc2626;">156</p>
              <p style="color: #6b7280; font-size: 14px;">Publications</p>
            </div>
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <p style="font-size: 24px; font-weight: bold; color: #dc2626;">23</p>
              <p style="color: #6b7280; font-size: 14px;">Patents Filed</p>
            </div>
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <p style="font-size: 24px; font-weight: bold; color: #dc2626;">45</p>
              <p style="color: #6b7280; font-size: 14px;">MoUs</p>
            </div>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #7c3aed; border-bottom: 3px solid #8b5cf6; padding-bottom: 10px; margin-bottom: 25px;">4. Infrastructure & Learning Resources</h2>
          <div style="background: linear-gradient(135deg, #faf5ff, #e9d5ff); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #7c3aed; margin-bottom: 15px;">Physical & Digital Infrastructure</h3>
            <p style="line-height: 1.6; color: #374151;">State-of-the-art facilities with modern laboratories, digital libraries, and ICT infrastructure.</p>
          </div>
          <div style="background: #f8fafc; padding: 15px; border-left: 4px solid #8b5cf6; margin-bottom: 15px;">
            <h4 style="color: #7c3aed;">Digital Resources & E-Learning</h4>
            <p style="color: #4b5563;">NPTEL/SWAYAM subscriptions, e-journals access: <strong>24/7 availability</strong></p>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #ea580c; border-bottom: 3px solid #f97316; padding-bottom: 10px; margin-bottom: 25px;">5. Student Support & Progression</h2>
          <div style="background: linear-gradient(135deg, #fff7ed, #fed7aa); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #ea580c; margin-bottom: 15px;">Comprehensive Student Support</h3>
            <p style="line-height: 1.6; color: #374151;">Holistic support system including academic, financial, and career guidance services.</p>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div style="background: white; padding: 15px; border-radius: 8px; border: 2px solid #fed7aa;">
              <h4 style="color: #ea580c;">Placement Rate</h4>
              <p style="font-size: 28px; font-weight: bold; color: #ea580c;">87%</p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; border: 2px solid #fed7aa;">
              <h4 style="color: #ea580c;">Alumni Engagement</h4>
              <p style="font-size: 28px; font-weight: bold; color: #ea580c;">72%</p>
            </div>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #0891b2; border-bottom: 3px solid #06b6d4; padding-bottom: 10px; margin-bottom: 25px;">6. Governance, Leadership & Management</h2>
          <div style="background: linear-gradient(135deg, #f0fdfa, #ccfbf1); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #0891b2; margin-bottom: 15px;">Institutional Governance</h3>
            <p style="line-height: 1.6; color: #374151;">Transparent governance structure with participatory decision-making and quality assurance mechanisms.</p>
          </div>
          <div style="background: #f8fafc; padding: 15px; border-left: 4px solid #06b6d4; margin-bottom: 15px;">
            <h4 style="color: #0891b2;">IQAC Activities</h4>
            <p style="color: #4b5563;">Regular quality audits, academic reviews, and improvement initiatives</p>
          </div>
        </div>

        <div>
          <h2 style="color: #be185d; border-bottom: 3px solid #ec4899; padding-bottom: 10px; margin-bottom: 25px;">7. Institutional Values & Best Practices</h2>
          <div style="background: linear-gradient(135deg, #fdf2f8, #fce7f3); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #be185d; margin-bottom: 15px;">Values & Best Practices</h3>
            <p style="line-height: 1.6; color: #374151;">Commitment to sustainability, inclusivity, and innovative pedagogical practices.</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
            <div style="background: white; padding: 15px; border-radius: 8px; border: 2px solid #fce7f3;">
              <h4 style="color: #be185d;">Green Initiatives</h4>
              <p style="color: #4b5563;">Solar power, waste management, water conservation</p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; border: 2px solid #fce7f3;">
              <h4 style="color: #be185d;">Gender Equity</h4>
              <p style="color: #4b5563;">Women empowerment programs, safe campus initiatives</p>
            </div>
          </div>
        </div>
      `;

      const hodContent = `
        <div style="page-break-after: always;">
          <h2 style="color: #1e40af; border-bottom: 3px solid #3b82f6; padding-bottom: 10px; margin-bottom: 25px;">1. Department Overview</h2>
          <div style="background: linear-gradient(135deg, #f0f9ff, #dbeafe); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #1e40af; margin-bottom: 15px;">Vision & Mission</h3>
            <p style="line-height: 1.6; color: #374151;">Department vision focuses on excellence in technical education, research innovation, and industry collaboration.</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px;">
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <p style="font-size: 24px; font-weight: bold; color: #1e40af;">${currentStats[0].value}</p>
              <p style="color: #6b7280; font-size: 14px;">Students</p>
            </div>
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <p style="font-size: 24px; font-weight: bold; color: #1e40af;">24</p>
              <p style="color: #6b7280; font-size: 14px;">Faculty</p>
            </div>
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1);">
              <p style="font-size: 24px; font-weight: bold; color: #1e40af;">12</p>
              <p style="color: #6b7280; font-size: 14px;">Programs</p>
            </div>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #059669; border-bottom: 3px solid #10b981; padding-bottom: 10px; margin-bottom: 25px;">2. Academic Activities</h2>
          <div style="background: linear-gradient(135deg, #f0fdf4, #dcfce7); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #059669; margin-bottom: 15px;">Teaching Methods & Results</h3>
            <p style="line-height: 1.6; color: #374151;">Innovative teaching methodologies with focus on practical learning and industry-oriented curriculum.</p>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div style="background: white; padding: 15px; border-radius: 8px; border: 2px solid #dcfce7;">
              <h4 style="color: #059669;">Pass Percentage</h4>
              <p style="font-size: 28px; font-weight: bold; color: #059669;">89.5%</p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; border: 2px solid #dcfce7;">
              <h4 style="color: #059669;">Guest Lectures</h4>
              <p style="font-size: 28px; font-weight: bold; color: #059669;">36</p>
            </div>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #dc2626; border-bottom: 3px solid #ef4444; padding-bottom: 10px; margin-bottom: 25px;">3. Research & Development</h2>
          <div style="background: linear-gradient(135deg, #fef2f2, #fecaca); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #dc2626; margin-bottom: 15px;">Faculty & Student Research</h3>
            <p style="line-height: 1.6; color: #374151;">Active research ecosystem with publications, conferences, and student project initiatives.</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px;">
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; border: 2px solid #fecaca;">
              <p style="font-size: 24px; font-weight: bold; color: #dc2626;">42</p>
              <p style="color: #6b7280; font-size: 14px;">Publications</p>
            </div>
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; border: 2px solid #fecaca;">
              <p style="font-size: 24px; font-weight: bold; color: #dc2626;">18</p>
              <p style="color: #6b7280; font-size: 14px;">Conferences</p>
            </div>
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; border: 2px solid #fecaca;">
              <p style="font-size: 24px; font-weight: bold; color: #dc2626;">67</p>
              <p style="color: #6b7280; font-size: 14px;">Projects</p>
            </div>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #7c3aed; border-bottom: 3px solid #8b5cf6; padding-bottom: 10px; margin-bottom: 25px;">4. Student Achievements</h2>
          <div style="background: linear-gradient(135deg, #faf5ff, #e9d5ff); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #7c3aed; margin-bottom: 15px;">Placements & Competitive Exams</h3>
            <p style="line-height: 1.6; color: #374151;">Outstanding student performance in placements, competitive examinations, and technical competitions.</p>
          </div>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
            <div style="background: white; padding: 15px; border-radius: 8px; border: 2px solid #e9d5ff;">
              <h4 style="color: #7c3aed;">Placement Rate</h4>
              <p style="font-size: 28px; font-weight: bold; color: #7c3aed;">85%</p>
            </div>
            <div style="background: white; padding: 15px; border-radius: 8px; border: 2px solid #e9d5ff;">
              <h4 style="color: #7c3aed;">GATE Qualified</h4>
              <p style="font-size: 28px; font-weight: bold; color: #7c3aed;">34</p>
            </div>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #ea580c; border-bottom: 3px solid #f97316; padding-bottom: 10px; margin-bottom: 25px;">5. Faculty Achievements</h2>
          <div style="background: linear-gradient(135deg, #fff7ed, #fed7aa); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #ea580c; margin-bottom: 15px;">Professional Development</h3>
            <p style="line-height: 1.6; color: #374151;">Continuous faculty development through training programs, workshops, and academic collaborations.</p>
          </div>
          <div style="background: #f8fafc; padding: 15px; border-left: 4px solid #f97316; margin-bottom: 15px;">
            <h4 style="color: #ea580c;">FDPs & Workshops Attended: 28</h4>
            <p style="color: #4b5563;">Faculty actively participating in skill enhancement programs</p>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #0891b2; border-bottom: 3px solid #06b6d4; padding-bottom: 10px; margin-bottom: 25px;">6. Co-curricular & Extra-curricular</h2>
          <div style="background: linear-gradient(135deg, #f0fdfa, #ccfbf1); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #0891b2; margin-bottom: 15px;">Department Events & Activities</h3>
            <p style="line-height: 1.6; color: #374151;">Rich co-curricular program including technical events, cultural activities, and community service.</p>
          </div>
          <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 15px;">
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; border: 2px solid #ccfbf1;">
              <p style="font-size: 24px; font-weight: bold; color: #0891b2;">${currentStats[3].value}</p>
              <p style="color: #6b7280; font-size: 14px;">Events</p>
            </div>
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; border: 2px solid #ccfbf1;">
              <p style="font-size: 24px; font-weight: bold; color: #0891b2;">12</p>
              <p style="color: #6b7280; font-size: 14px;">Clubs</p>
            </div>
            <div style="text-align: center; padding: 15px; background: white; border-radius: 8px; border: 2px solid #ccfbf1;">
              <p style="font-size: 24px; font-weight: bold; color: #0891b2;">8</p>
              <p style="color: #6b7280; font-size: 14px;">Hackathons</p>
            </div>
          </div>
        </div>

        <div style="page-break-after: always;">
          <h2 style="color: #be185d; border-bottom: 3px solid #ec4899; padding-bottom: 10px; margin-bottom: 25px;">7. Infrastructure & Future Plans</h2>
          <div style="background: linear-gradient(135deg, #fdf2f8, #fce7f3); padding: 20px; border-radius: 12px; margin-bottom: 20px;">
            <h3 style="color: #be185d; margin-bottom: 15px;">Lab Equipment & Future Goals</h3>
            <p style="line-height: 1.6; color: #374151;">Modern laboratory facilities with plans for expansion and industry collaboration enhancement.</p>
          </div>
          <div style="background: #f8fafc; padding: 15px; border-left: 4px solid #ec4899; margin-bottom: 15px;">
            <h4 style="color: #be185d;">Next Year Goals</h4>
            <p style="color: #4b5563;">• New course introductions<br>• Industry partnerships expansion<br>• Research facility upgrades</p>
          </div>
        </div>
      `;
      
      reportContent.innerHTML = `
        <div style="font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; line-height: 1.6; color: #2d3748;">
          <!-- Cover Page -->
          <div style="text-align: center; padding: 60px 40px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border-radius: 0; margin-bottom: 0; page-break-after: always;">
            <div style="background: rgba(255,255,255,0.1); padding: 40px; border-radius: 20px; backdrop-filter: blur(10px);">
              <h1 style="font-size: 48px; font-weight: bold; margin-bottom: 20px; text-shadow: 2px 2px 4px rgba(0,0,0,0.3);">
                ${reportType === 'naac' ? 'NAAC ACCREDITATION REPORT' : 'HEAD OF DEPARTMENT REPORT'}
              </h1>
              <div style="width: 100px; height: 4px; background: white; margin: 30px auto; border-radius: 2px;"></div>
              <h2 style="font-size: 24px; font-weight: 300; margin-bottom: 40px; opacity: 0.9;">
                ${reportType === 'naac' ? 'College Level Assessment' : 'Department Level Assessment'}
              </h2>
              <div style="background: rgba(255,255,255,0.15); padding: 25px; border-radius: 15px; margin: 40px 0;">
                <h3 style="font-size: 20px; margin-bottom: 20px; font-weight: 600;">Report Filters Applied</h3>
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 15px; text-align: left;">
                  <div><strong>Department:</strong> ${filters.department || 'All Departments'}</div>
                  <div><strong>Class:</strong> ${filters.class || 'All Classes'}</div>
                  <div><strong>Division:</strong> ${filters.division || 'All Divisions'}</div>
                  <div><strong>Academic Year:</strong> ${filters.year || 'All Years'}</div>
                </div>
              </div>
              <p style="font-size: 16px; margin-top: 40px; opacity: 0.8;">
                Generated on ${new Date().toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>

          <!-- Executive Summary -->
          <div style="padding: 40px; page-break-after: always;">
            <h1 style="color: #2d3748; font-size: 36px; margin-bottom: 30px; text-align: center; border-bottom: 3px solid #4a5568; padding-bottom: 15px;">
              Executive Summary
            </h1>
            
            <div style="background: linear-gradient(135deg, #f7fafc, #edf2f7); padding: 30px; border-radius: 15px; margin-bottom: 30px; border-left: 6px solid #4299e1;">
              <h2 style="color: #2b6cb0; margin-bottom: 20px; font-size: 24px;">Report Overview</h2>
              <p style="font-size: 18px; line-height: 1.8; color: #4a5568; margin-bottom: 20px;">
                This comprehensive ${reportType === 'naac' ? 'NAAC accreditation' : 'departmental'} report presents a detailed analysis of academic performance, 
                institutional metrics, and quality indicators for the selected criteria. The data compilation ensures 
                accuracy and completeness across all assessment parameters.
              </p>
              <p style="font-size: 16px; color: #718096;">
                The report follows ${reportType === 'naac' ? '7 key NAAC criteria' : 'departmental assessment standards'} 
                with both qualitative insights and quantitative metrics to provide a holistic view of institutional excellence.
              </p>
            </div>

            <!-- Key Performance Indicators -->
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 25px; margin-bottom: 30px;">
              ${currentStats.map((stat, index) => `
                <div style="background: white; padding: 25px; border-radius: 12px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); border-top: 4px solid ${
                  ['#4299e1', '#48bb78', '#ed8936', '#9f7aea'][index % 4]
                };">
                  <div style="display: flex; align-items: center; margin-bottom: 15px;">
                    <div style="width: 12px; height: 12px; border-radius: 50%; background: ${
                      ['#4299e1', '#48bb78', '#ed8936', '#9f7aea'][index % 4]
                    }; margin-right: 10px;"></div>
                    <h3 style="color: #2d3748; font-size: 16px; margin: 0;">${stat.label}</h3>
                  </div>
                  <p style="font-size: 32px; font-weight: bold; color: ${
                    ['#4299e1', '#48bb78', '#ed8936', '#9f7aea'][index % 4]
                  }; margin: 0;">${stat.value}</p>
                </div>
              `).join('')}
            </div>
          </div>

          <!-- Main Content -->
          <div style="padding: 40px;">
            ${reportType === 'naac' ? naacContent : hodContent}
            
            <!-- Annexures Section -->
            <div style="margin-top: 50px; padding-top: 30px; border-top: 3px solid #e2e8f0;">
              <h2 style="color: #2d3748; font-size: 28px; margin-bottom: 25px;">📋 Annexures & Supporting Documents</h2>
              <div style="background: #f7fafc; padding: 25px; border-radius: 12px; border-left: 6px solid #4299e1;">
                <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 15px;">
                  ${reportType === 'naac' ? `
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                      <h4 style="color: #2b6cb0; margin-bottom: 10px;">📊 Statistical Data</h4>
                      <p style="color: #4a5568; font-size: 14px;">Faculty list, student statistics, exam results, placement records</p>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                      <h4 style="color: #2b6cb0; margin-bottom: 10px;">🤝 Partnerships</h4>
                      <p style="color: #4a5568; font-size: 14px;">MoUs, industry collaborations, audit reports</p>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                      <h4 style="color: #2b6cb0; margin-bottom: 10px;">📸 Documentation</h4>
                      <p style="color: #4a5568; font-size: 14px;">Event photographs, facility images, activity records</p>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                      <h4 style="color: #2b6cb0; margin-bottom: 10px;">🏆 Achievements</h4>
                      <p style="color: #4a5568; font-size: 14px;">Awards, recognitions, quality certifications</p>
                    </div>
                  ` : `
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                      <h4 style="color: #2b6cb0; margin-bottom: 10px;">📚 Academic Records</h4>
                      <p style="color: #4a5568; font-size: 14px;">Publications list, event photos, placement records</p>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                      <h4 style="color: #2b6cb0; margin-bottom: 10px;">🎓 Student Data</h4>
                      <p style="color: #4a5568; font-size: 14px;">Achievement list, project records, competition results</p>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                      <h4 style="color: #2b6cb0; margin-bottom: 10px;">🔬 Research Output</h4>
                      <p style="color: #4a5568; font-size: 14px;">Publication copies, patent documents, project reports</p>
                    </div>
                    <div style="background: white; padding: 15px; border-radius: 8px;">
                      <h4 style="color: #2b6cb0; margin-bottom: 10px;">📋 Administrative</h4>
                      <p style="color: #4a5568; font-size: 14px;">MoU copies, event documentation, facility updates</p>
                    </div>
                  `}
                </div>
              </div>
            </div>

            <!-- Footer -->
            <div style="margin-top: 60px; padding: 30px; background: linear-gradient(135deg, #667eea, #764ba2); color: white; border-radius: 15px; text-align: center;">
              <h3 style="margin-bottom: 15px; font-size: 20px;">Student Portal Report System</h3>
              <p style="margin-bottom: 10px; opacity: 0.9;">Automated Report Generation & Analytics</p>
              <p style="font-size: 14px; opacity: 0.7;">
                Report generated on ${new Date().toLocaleTimeString()} | 
                ${new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
            </div>
          </div>
        </div>
      `;
      
      document.body.appendChild(reportContent);
      
      const canvas = await html2canvas(reportContent, {
        scale: 1.5,
        useCORS: true,
        allowTaint: true,
        backgroundColor: '#ffffff'
      });
      
      document.body.removeChild(reportContent);
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF('p', 'mm', 'a4');
      const imgWidth = 210;
      const pageHeight = 295;
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      
      let position = 0;
      
      pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
      
      while (heightLeft >= 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }
      
      const filterSuffix = [
        filters.department && filters.department !== 'All Departments' ? filters.department.replace(/\s+/g, '_') : '',
        filters.class && filters.class !== 'All Classes' ? filters.class.replace(/\s+/g, '_') : '',
        filters.division && filters.division !== 'All Divisions' ? `Div_${filters.division}` : '',
        filters.year && filters.year !== 'All Years' ? filters.year : ''
      ].filter(Boolean).join('_');
      
      const fileName = `${reportType.toUpperCase()}_Report_${filterSuffix ? `${filterSuffix}_` : ''}${new Date().toISOString().split('T')[0]}.pdf`;
      pdf.save(fileName);
      
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters Section */}
      <Card className="curve-medium shadow-soft border-0">
        <CardHeader>
          <CardTitle className="text-xl font-semibold flex items-center gap-2">
            <Filter className="h-5 w-5" />
            Report Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Department</label>
              <Select value={filters.department} onValueChange={(value) => handleFilterChange('department', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Department" />
                </SelectTrigger>
                <SelectContent>
                  {filterOptions.departments.map((dept) => (
                    <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Class</label>
              <Select value={filters.class} onValueChange={(value) => handleFilterChange('class', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Class" />
                </SelectTrigger>
                <SelectContent>
                  {filterOptions.classes.map((cls) => (
                    <SelectItem key={cls} value={cls}>{cls}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Division</label>
              <Select value={filters.division} onValueChange={(value) => handleFilterChange('division', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Division" />
                </SelectTrigger>
                <SelectContent>
                  {filterOptions.divisions.map((div) => (
                    <SelectItem key={div} value={div}>Division {div}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            
            <div className="space-y-2">
              <label className="text-sm font-medium text-foreground">Year</label>
              <Select value={filters.year} onValueChange={(value) => handleFilterChange('year', value)}>
                <SelectTrigger>
                  <SelectValue placeholder="Select Year" />
                </SelectTrigger>
                <SelectContent>
                  {filterOptions.years.map((year) => (
                    <SelectItem key={year} value={year}>{year}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardContent>
      </Card>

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

              {/* Generate Buttons */}
              <div className="flex gap-2">
                <Button 
                  className={`flex-1 curve-soft ${report.gradient} text-white shadow-soft transition-bounce hover:shadow-glow`}
                  onClick={() => generatePDF(report.id)}
                >
                  <Download className="h-4 w-4 mr-2" />
                  Generate PDF
                </Button>
                <Button 
                  variant="outline"
                  className="curve-soft"
                  onClick={() => window.open('/sample-reports', '_blank')}
                >
                  <FileText className="h-4 w-4 mr-2" />
                  View Sample
                </Button>
              </div>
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
