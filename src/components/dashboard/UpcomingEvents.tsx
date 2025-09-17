import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar, Clock, MapPin, ExternalLink } from "lucide-react";

const upcomingEvents = [
  {
    id: 1,
    title: "AI/ML Symposium 2024",
    date: "2024-01-25",
    time: "10:00 AM",
    location: "Main Auditorium",
    type: "Conference",
    credits: 40,
    deadline: "2024-01-23"
  },
  {
    id: 2,
    title: "Career Fair",
    date: "2024-01-28",
    time: "2:00 PM",
    location: "Campus Grounds",
    type: "Fair",
    credits: 20,
    deadline: "2024-01-26"
  },
  {
    id: 3,
    title: "Coding Competition",
    date: "2024-02-02",
    time: "9:00 AM",
    location: "Computer Lab",
    type: "Competition",
    credits: 60,
    deadline: "2024-01-30"
  },
  {
    id: 4,
    title: "Research Paper Workshop",
    date: "2024-02-05",
    time: "11:00 AM",
    location: "Library Hall",
    type: "Workshop",
    credits: 35,
    deadline: "2024-02-03"
  }
];

export function UpcomingEvents() {
  return (
    <Card className="curve-medium shadow-soft border-0">
      <CardHeader>
        <CardTitle className="text-xl font-semibold">Upcoming Events</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {upcomingEvents.map((event) => (
          <div
            key={event.id}
            className="p-4 rounded-xl border border-border transition-smooth hover:shadow-soft"
          >
            <div className="flex justify-between items-start mb-3">
              <div className="flex-1">
                <h3 className="font-semibold text-foreground mb-1">{event.title}</h3>
                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="h-4 w-4" />
                    {new Date(event.date).toLocaleDateString()}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="h-4 w-4" />
                    {event.time}
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="h-4 w-4" />
                    {event.location}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-lg font-bold text-primary">+{event.credits}</div>
                <div className="text-xs text-muted-foreground">credits</div>
              </div>
            </div>
            
            <div className="flex justify-between items-center">
              <div className="text-xs text-muted-foreground">
                Registration deadline: {new Date(event.deadline).toLocaleDateString()}
              </div>
              <Button size="sm" className="curve-soft gradient-primary text-white">
                Register
                <ExternalLink className="h-3 w-3 ml-1" />
              </Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}