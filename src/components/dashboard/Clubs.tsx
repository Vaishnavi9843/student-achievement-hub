import React from 'react';
import { Users as UsersIcon } from 'lucide-react'; // Renamed to avoid conflict

export function Clubs() {
  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-6 text-foreground">Clubs</h1>
      <p className="text-muted-foreground mb-4">
        Explore student clubs, join new communities, and track your club activities.
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Placeholder for individual club cards */}
        <div className="bg-card p-4 rounded-xl shadow-sm border border-border text-center">
          <div className="h-16 w-16 mx-auto flex items-center justify-center bg-green-100 text-green-700 rounded-full mb-3">
            <UsersIcon className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Code Masters Club</h3>
          <p className="text-sm text-muted-foreground mt-1">For passionate coders and problem-solvers.</p>
          <button className="mt-4 px-4 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            View Details
          </button>
        </div>
        <div className="bg-card p-4 rounded-xl shadow-sm border border-border text-center">
          <div className="h-16 w-16 mx-auto flex items-center justify-center bg-yellow-100 text-yellow-700 rounded-full mb-3">
            <UsersIcon className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Debate & Oratory Society</h3>
          <p className="text-sm text-muted-foreground mt-1">Hone your public speaking and critical thinking skills.</p>
          <button className="mt-4 px-4 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            Join Club
          </button>
        </div>
        <div className="bg-card p-4 rounded-xl shadow-sm border border-border text-center">
          <div className="h-16 w-16 mx-auto flex items-center justify-center bg-red-100 text-red-700 rounded-full mb-3">
            <UsersIcon className="h-8 w-8" />
          </div>
          <h3 className="text-lg font-semibold text-foreground">Eco-Warriors Club</h3>
          <p className="text-sm text-muted-foreground mt-1">Working towards a sustainable and greener campus.</p>
          <button className="mt-4 px-4 py-2 text-sm bg-primary text-white rounded-lg hover:bg-primary/90 transition-colors">
            View Details
          </button>
        </div>
        {/* Add more club cards here */}
      </div>

      <button className="mt-8 px-6 py-3 bg-primary text-white rounded-xl shadow-md hover:bg-primary/90 transition-colors">
        Browse All Clubs
      </button>
    </div>
  );
}

export default Clubs;