import { Trophy, Calendar, BookOpen, Target } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const stats = [
  {
    title: "Total Achievements",
    value: "47",
    change: "+12%",
    changeType: "positive" as const,
    icon: Trophy,
    gradient: "gradient-success"
  },
  {
    title: "Events Attended",
    value: "23",
    change: "+8%",
    changeType: "positive" as const,
    icon: Calendar,
    gradient: "gradient-primary"
  },
  {
    title: "Courses Completed",
    value: "15",
    change: "+5%",
    changeType: "positive" as const,
    icon: BookOpen,
    gradient: "gradient-soft"
  },
  {
    title: "Active Goals",
    value: "8",
    change: "2 pending",
    changeType: "neutral" as const,
    icon: Target,
    gradient: "gradient-primary"
  }
];

export function StatsCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((stat, index) => (
        <Card key={index} className="curve-medium shadow-soft border-0 transition-smooth hover:shadow-glow">
          <CardContent className="p-6">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                <p className="text-3xl font-bold text-foreground mt-2">{stat.value}</p>
                <p className={`text-sm mt-2 ${
                  stat.changeType === 'positive' 
                    ? 'text-success' 
                    : 'text-muted-foreground'
                }`}>
                  {stat.change}
                </p>
              </div>
              <div className={`p-3 rounded-xl ${stat.gradient}`}>
                <stat.icon className="h-6 w-6 text-white" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}