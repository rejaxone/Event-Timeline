import React, { useState, useEffect } from 'react';
import EventCard from './components/EventCard';
import NewEventModal from './components/NewEventModal';
import { Plus } from 'lucide-react';

const INITIAL_EVENTS = [
  {
    id: '1',
    title: 'AI Web App Hackathon',
    type: 'competition',
    startDate: new Date().toISOString().split('T')[0],
    endDate: new Date(Date.now() + 1000 * 60 * 60 * 48).toISOString(), // 48 hours from now
    description: 'Build a next-gen web app using AI agents.',
    submissionLink: 'https://devpost.com',
    sourceLink: 'https://example.com'
  }
];

function App() {
  const [events, setEvents] = useState(() => {
    const saved = localStorage.getItem('timeline_events');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return INITIAL_EVENTS;
      }
    }
    return INITIAL_EVENTS;
  });

  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem('timeline_events', JSON.stringify(events));
  }, [events]);

  const handleAddEvent = (newEvent) => {
    setEvents(prev => [...prev, newEvent].sort((a, b) => new Date(a.startDate) - new Date(b.startDate)));
  };

  const handleDeleteEvent = (id) => {
    if (window.confirm('Are you sure you want to delete this event?')) {
      setEvents(prev => prev.filter(e => e.id !== id));
    }
  };

  return (
    <div className="app-container">
      <header className="header">
        <h1 className="header-title">My Timeline</h1>
        <button onClick={() => setIsModalOpen(true)} className="btn btn-primary">
          <Plus size={20} />
          Add Event
        </button>
      </header>

      <main>
        {events.length > 0 ? (
          <div className="timeline-container">
            {events.map((event) => (
              <EventCard
                key={event.id}
                event={event}
                onDelete={handleDeleteEvent}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state glass-panel">
            <h2>No events found.</h2>
            <p className="mt-2 text-muted">Click "Add Event" to start tracking your projects and competitions!</p>
          </div>
        )}
      </main>

      {isModalOpen && (
        <NewEventModal
          onClose={() => setIsModalOpen(false)}
          onAdd={handleAddEvent}
        />
      )}
    </div>
  );
}

export default App;
