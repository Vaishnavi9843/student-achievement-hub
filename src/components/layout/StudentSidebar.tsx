import { 
  LayoutDashboard, 
  Trophy, 
  BookOpen, 
  Calendar, 
  Users, 
  FileText, 
  BarChart3, 
  Settings, 
  GraduationCap,
  Target,
  FileOutput,
  LogIn // ✅ Import login icon
} from "lucide-react";
import { NavLink } from "react-router-dom";
import { cn } from "@/lib/utils";

const navigationItems = [
  { title: "Dashboard", url: "/", icon: LayoutDashboard },
  { title: "Achievements", url: "/achievements", icon: Trophy },
  { title: "Activities", url: "/activities", icon: Target },
  { title: "Courses", url: "/courses", icon: BookOpen },
  { title: "Events", url: "/events", icon: Calendar },
  { title: "Clubs", url: "/clubs", icon: Users },
  { title: "Portfolio", url: "/portfolio", icon: FileText },
  { title: "Reports", url: "/reports", icon: FileOutput },
  { title: "Analytics", url: "/analytics", icon: BarChart3 },
  { title: "Profile", url: "/profile", icon: GraduationCap },
  { title: "Settings", url: "/settings", icon: Settings },
];

export function StudentSidebar() {
  return (
    <div className="flex h-screen w-64 flex-col bg-card shadow-medium">
      {/* Logo/Header */}
      <div className="flex items-center gap-3 p-6 border-b border-border">
        <img 
          src="/logo-image.png"   // <-- put your logo in public/logo.png
          alt="Student Hub Logo" 
          className="h-10 w-10 object-contain rounded-xl"
        />
        <div>
          <h2 className="text-lg font-semibold text-foreground">I2IT</h2>
          <p className="text-sm text-muted-foreground">Student Hub</p>
        </div>
      </div>

      {/* ✅ Sign In / Sign Up Section */}
      <div className="p-4 border-b border-border">
        <NavLink
          to="/login"   // <-- this will redirect to login.tsx route
          className="flex items-center gap-3 rounded-xl px-4 py-3 bg-primary text-white text-sm font-medium shadow-soft hover:bg-primary/90 transition-smooth"
        >
          <LogIn className="h-5 w-5" />
          Sign In / Sign Up
        </NavLink>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-4">
        {navigationItems.map((item) => (
          <NavLink
            key={item.title}
            to={item.url}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition-smooth",
                isActive
                  ? "gradient-primary text-white shadow-soft"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )
            }
          >
            <item.icon className="h-5 w-5" />
            {item.title}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-border">
        <div className="flex items-center gap-3 p-3 rounded-xl bg-secondary">
          <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center">
            <span className="text-xs font-semibold text-white">JS</span>
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground truncate">John Smith</p>
            <p className="text-xs text-muted-foreground">Student ID: CS2024001</p>
          </div>
        </div>
      </div>
    </div>
  );
}
