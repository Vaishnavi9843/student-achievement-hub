import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

const progressData = [
  {
    category: "Academic Excellence",
    current: 85,
    target: 100,
    color: "bg-success"
  },
  {
    category: "Extracurricular",
    current: 67,
    target: 80,
    color: "bg-primary"
  },
  {
    category: "Community Service",
    current: 45,
    target: 60,
    color: "bg-warning"
  },
  {
    category: "Professional Development",
    current: 72,
    target: 90,
    color: "bg-accent"
  }
];

export function ProgressOverview() {
  return (
    <Card className="curve-medium shadow-soft border-0">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Progress Overview</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {progressData.map((item, index) => (
          <div key={index} className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="font-medium text-foreground">{item.category}</span>
              <span className="text-sm text-muted-foreground">
                {item.current}/{item.target}
              </span>
            </div>
            <Progress 
              value={(item.current / item.target) * 100} 
              className="h-2"
            />
            <div className="flex justify-between items-center text-xs text-muted-foreground">
              <span>{Math.round((item.current / item.target) * 100)}% Complete</span>
              <span>{item.target - item.current} points to go</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}