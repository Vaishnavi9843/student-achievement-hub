import React from 'react';
import { Calendar as CalendarIcon } from 'lucide-react'; // Renamed to avoid conflict with the component

export function Events() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-foreground">Events</h1>
      <p className="text-muted-foreground mb-4">
        Stay updated with upcoming college events, workshops, and deadlines.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Placeholder for individual event cards */}
        <div className="bg-card p-4 rounded-xl shadow-sm border border-border flex items-start space-x-4">
          <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-indigo-100 text-indigo-600 rounded-full">
            <CalendarIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Annual Tech Fest: InnovateX</h3>
            <p className="text-sm text-muted-foreground mt-1">Join us for a week of innovation, coding competitions, and guest lectures.</p>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
              <span>April 20-25, 2024</span>
              <span className="h-1 w-1 bg-muted-foreground rounded-full"></span>
              <span>Main Auditorium</span>
              <a href="#" className="text-primary hover:underline ml-auto">Register Now</a>
            </div>
          </div>
        </div>
        <div className="bg-card p-4 rounded-xl shadow-sm border border-border flex items-start space-x-4">
          <div className="flex-shrink-0 h-10 w-10 flex items-center justify-center bg-pink-100 text-pink-600 rounded-full">
            <CalendarIcon className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">Career Fair 2024</h3>
            <p className="text-sm text-muted-foreground mt-1">Connect with top companies for internships and full-time opportunities.</p>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
              <span>May 10, 2024</span>
              <span className="h-1 w-1 bg-muted-foreground rounded-full"></span>
              <span>Sports Complex</span>
              <a href="#" className="text-primary hover:underline ml-auto">View Details</a>
            </div>
          </div>
        </div>
        {/* Add more event cards here */}
      </div>

      <button className="mt-8 px-6 py-3 bg-primary text-white rounded-xl shadow-md hover:bg-primary/90 transition-colors">
        View All Events
      </button>
    </div>
  );
}

export default Events;