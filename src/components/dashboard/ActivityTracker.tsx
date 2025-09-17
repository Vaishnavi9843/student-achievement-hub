import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Calendar, MapPin, Clock } from "lucide-react";

const recentActivities = [
  {
    id: 1,
    title: "ML Workshop by IEEE",
    type: "Workshop",
    date: "2024-01-15",
    location: "Tech Lab A",
    status: "completed",
    points: 25
  },
  {
    id: 2,
    title: "Web Development Bootcamp",
    type: "Course",
    date: "2024-01-10",
    location: "Online",
    status: "pending_approval",
    points: 40
  },
  {
    id: 3,
    title: "Community Service Drive",
    type: "Volunteer",
    date: "2024-01-08",
    location: "City Center",
    status: "completed",
    points: 30
  },
  {
    id: 4,
    title: "Hackathon 2024",
    type: "Competition",
    date: "2024-01-05",
    location: "Main Auditorium",
    status: "in_progress",
    points: 50
  }
];

const getStatusColor = (status: string) => {
  switch (status) {
    case 'completed':
      return 'bg-success text-success-foreground';
    case 'pending_approval':
      return 'bg-warning text-warning-foreground';
    case 'in_progress':
      return 'bg-primary text-primary-foreground';
    default:
      return 'bg-muted text-muted-foreground';
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'completed':
      return 'Completed';
    case 'pending_approval':
      return 'Pending Approval';
    case 'in_progress':
      return 'In Progress';
    default:
      return 'Unknown';
  }
};

export function ActivityTracker() {
  return (
    <Card className="curve-medium shadow-soft border-0">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-semibold">Recent Activities</CardTitle>
        <Button className="curve-soft gradient-primary text-white shadow-soft">
          <Plus className="h-4 w-4 mr-2" />
          Add Activity
        </Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {recentActivities.map((activity) => (
          <div
            key={activity.id}
            className="flex items-center justify-between p-4 rounded-xl bg-secondary/50 transition-smooth hover:bg-secondary"
          >
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="font-semibold text-foreground">{activity.title}</h3>
                <Badge className={`${getStatusColor(activity.status)} curve-soft`}>
                  {getStatusText(activity.status)}
                </Badge>
              </div>
              <div className="flex items-center gap-4 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {new Date(activity.date).toLocaleDateString()}
                </div>
                <div className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" />
                  {activity.location}
                </div>
                <div className="flex items-center gap-1">
                  <Clock className="h-4 w-4" />
                  {activity.type}
                </div>
              </div>
            </div>
            <div className="text-right">
              <div className="text-2xl font-bold text-primary">+{activity.points}</div>
              <div className="text-xs text-muted-foreground">credits</div>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}