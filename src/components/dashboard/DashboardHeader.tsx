import { Search, Bell, Mail, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function DashboardHeader() {
  return (
    <header className="flex items-center justify-between p-6 bg-card border-b border-border">
      {/* Welcome Section */}
      <div className="flex-1">
        <h1 className="text-2xl font-bold text-foreground">Hello John Smith</h1>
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
        <Button variant="ghost" size="icon" className="relative curve-soft">
          <Bell className="h-5 w-5" />
          <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-warning"></span>
        </Button>
        
        <Button variant="ghost" size="icon" className="curve-soft">
          <Mail className="h-5 w-5" />
        </Button>

        <div className="flex items-center gap-2 ml-4">
          <div className="h-8 w-8 rounded-full gradient-primary flex items-center justify-center">
            <User className="h-4 w-4 text-white" />
          </div>
          <div className="text-right">
            <p className="text-sm font-medium">John Smith</p>
            <p className="text-xs text-muted-foreground">Computer Science</p>
          </div>
        </div>
      </div>
    </header>
  );
}