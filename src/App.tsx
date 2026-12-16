import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { lazy, Suspense } from "react";

// Pages
import Index from "./pages/Index";
const Reports = lazy(() => import("./pages/Reports"));
const SampleReports = lazy(() => import("./pages/SampleReports"));
import NotFound from "./pages/NotFound";
import Login from "./pages/Login";  // ✅ Import your login.tsx page

// Dashboard Components
const Achievements = lazy(() => import("./components/dashboard/Achievements"));
const Activities = lazy(() => import("./components/dashboard/Activities"));
const Courses = lazy(() => import("./components/dashboard/Courses"));
const Events = lazy(() => import("./components/dashboard/Events"));
const Clubs = lazy(() => import("./components/dashboard/Clubs"));
const Portfolio = lazy(() => import("./components/dashboard/PortfolioPDF"));
const Analytics = lazy(() => import("./components/dashboard/Analytics"));
const Profile = lazy(() => import("./components/dashboard/Profile"));
const ClubsAndEvents = lazy(() => import("./components/dashboard/ClubsAndEvents"));

// import Settings from './components/dashboard/Settings';

// Layout
import DashboardLayout from "./components/layout/DashboardLayout";

// Create instance of QueryClient
const queryClient = new QueryClient();

// ✅ Extended dummy profile to satisfy ProfileProps.ProfileData
const dummyProfile = {
  name: "Demo Student",
  email: "student@example.com",
  phone: "0000000000",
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
        <Suspense fallback={<div className="p-6">Loading...</div>}>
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
        </Suspense>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
