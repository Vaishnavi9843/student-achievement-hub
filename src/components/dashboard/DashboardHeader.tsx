import { Search, User } from "lucide-react";
import { Input } from "@/components/ui/input";

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between p-6 bg-card border-b border-border">
      {/* Welcome Section */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-foreground">Hello Demo Student</h1>
        <p className="text-muted-foreground">Have a nice day at work!</p>
      </div>

      {/* Search Bar */}
      <div className="relative mx-8 flex-1 max-w-md">
        <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          placeholder="Search activities, courses..."
          className="pl-10 curve-soft border-muted"
        />
      </div>

      {/* Actions */}
      <div className="flex items-center gap-3">

        <div className="flex items-center gap-2 ml-4">
          <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center">
            <User className="h-4 w-4 text-white" />
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">Demo Student</p>
            <p className="text-xs text-muted-foreground">Computer Science</p>
          </div>
        </div>
      </div>
    </header>
  );
}