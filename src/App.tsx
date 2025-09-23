import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

// Pages
import Index from "./pages/Index";
import Reports from "./pages/Reports";
import SampleReports from "./pages/SampleReports";
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";  // ✅ Import your login.tsx page

// Dashboard Components
import Achievements from "./components/dashboard/Achievements";
import Activities from "./components/dashboard/Activities";
import Courses from "./components/dashboard/Courses";
import Events from "./components/dashboard/Events";
import Clubs from "./components/dashboard/Clubs";
import Portfolio from "./components/dashboard/PortfolioPDF";
import Analytics from "./components/dashboard/Analytics";
import Profile from "./components/dashboard/Profile";
import ClubsAndEvents from "./components/dashboard/ClubsAndEvents";

// import Settings from './components/dashboard/Settings';

// Layout
import DashboardLayout from "./components/layout/DashboardLayout";

// Create instance of QueryClient
const queryClient = new QueryClient();

// ✅ Extended dummy profile to satisfy ProfileProps.ProfileData
const dummyProfile = {
  name: "Aditi Mane",
  email: "aditimane12@gmail.com",
  phone: "8446509804",
  location: "Pune,Maharashtra",
  about: "A passionate student and developer.",
  education: [
    { school: "I2IT PUNE", course: "", year: "2024" },
    { school: "High School B", course: "Science Stream", year: "2020" },
  ],
  languages: [
    { name: "English", level: "Fluent" },
    { name: "Spanish", level: "Intermediate" },
  ],
  skills: [
    "JavaScript",
    "TypeScript",
    "React",
    "Node.js",
    "Tailwind CSS",
    "Next.js",
  ],
  softSkills: [
    "Teamwork",
    "Communication",
    "Problem-solving",
    "Time management",
  ],
  softwares: [
    { name: "Photoshop", level: 4 },
    { name: "Figma", level: 5 },
    { name: "VSCode", level: 5 },
    { name: "Illustrator", level: 3 },
  ],
  imageUrl: "/images/profile.jpg",

  // ✅ Extra fields required by ProfileProps.ProfileData
  studentId: "STU12345",
  course: "BSc Computer Science",
  graduationYear: "2025",
  totalCredits: 120,
  cgpa: 3.8,
};

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Index />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/sample-reports" element={<SampleReports />} />
          <Route path="/login" element={<Login />} />  {/* ✅ Added Login Route */}

          {/* Protected or Dashboard Routes with Layout */}
          <Route path="/" element={<DashboardLayout />}>
            <Route path="achievements" element={<Achievements />} />
            <Route path="activities" element={<Activities />} />
            <Route path="courses" element={<Courses />} />
            <Route path="events" element={<Events />} />
            <Route path="clubs" element={<Clubs />} />
            <Route
              path="portfolio"
              element={<Portfolio profile={dummyProfile} />}
            />
            <Route path="profile" element={<Profile profile={dummyProfile} />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="clubs-events" element={<ClubsAndEvents />} />
          </Route>

          {/* 404 Catch-All */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
