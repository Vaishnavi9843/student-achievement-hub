import React from 'react';

export function Activities() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-foreground">Activities</h1>
      <p className="text-muted-foreground mb-4">
        Track and manage your participation in seminars, workshops, volunteering, and other co-curricular activities.
      </p>

      <div className="grid grid-cols-1 gap-6">
        {/* Placeholder for individual activity cards */}
        <div className="bg-card p-4 rounded-xl shadow-sm border border-border flex items-start space-x-4">
          <div className="h-10 w-10 flex-shrink-0 flex items-center justify-center bg-blue-100 text-blue-600 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14.5 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7.5L14.5 2z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <line x1="10" y1="9" x2="8" y2="9" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">AI in Healthcare Seminar</h3>
            <p className="text-sm text-muted-foreground mt-1">Attended a 2-day national seminar on Artificial Intelligence applications in medical diagnostics.</p>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
              <span>Jan 15-16, 2024</span>
              <span className="h-1 w-1 bg-muted-foreground rounded-full"></span>
              <span>Computer Science Dept.</span>
              <span className="inline-block ml-auto px-3 py-1 text-xs font-medium bg-green-100 text-green-700 rounded-full">Approved</span>
            </div>
          </div>
        </div>
        <div className="bg-card p-4 rounded-xl shadow-sm border border-border flex items-start space-x-4">
          <div className="h-10 w-10 flex-shrink-0 flex items-center justify-center bg-purple-100 text-purple-600 rounded-full">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" />
              <rect x="8" y="2" width="8" height="4" rx="1" ry="1" />
              <path d="M12 10v4" />
              <path d="M14 12H10" />
            </svg>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-foreground">College Green Initiative Volunteer</h3>
            <p className="text-sm text-muted-foreground mt-1">Participated in campus tree plantation and waste segregation drives.</p>
            <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-2">
              <span>Feb 2024</span>
              <span className="h-1 w-1 bg-muted-foreground rounded-full"></span>
              <span>Community Service Club</span>
              <span className="inline-block ml-auto px-3 py-1 text-xs font-medium bg-orange-100 text-orange-700 rounded-full">Pending Approval</span>
            </div>
          </div>
        </div>
        {/* Add more activity cards here */}
      </div>

      <button className="mt-8 px-6 py-3 bg-primary text-white rounded-xl shadow-md hover:bg-primary/90 transition-colors">
        Upload New Activity
      </button>
    </div>
  );
}

export default Activities;