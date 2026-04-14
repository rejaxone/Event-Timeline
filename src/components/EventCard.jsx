import React, { useState, useEffect } from 'react';
import { calculateCountdown, getEventStatus } from '../utils';
import { Calendar, Link as LinkIcon, Trash2, Clock, Globe } from 'lucide-react';

export default function EventCard({ event, onDelete }) {
  const [countdown, setCountdown] = useState(calculateCountdown(event.endDate));
  const status = getEventStatus(event.startDate, event.endDate);

  useEffect(() => {
    if (status !== 'past') {
      const timer = setInterval(() => {
        setCountdown(calculateCountdown(event.endDate));
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [event.endDate, status]);

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    });
  };

  return (
    <div className="event-card-wrapper">
      <div className={`timeline-dot ${status === 'ongoing' ? 'ongoing' : ''}`} />
      <div className="event-card glass-panel">
        <div className="event-header">
          <div>
            <span className={`event-type ${event.type}`}>
              {event.type}
            </span>
            <h3 className="event-title mt-2">{event.title}</h3>
            
            <div className="event-meta">
              <div className="meta-item">
                <Calendar size={16} />
                <span>{formatDate(event.startDate)} - {formatDate(event.endDate)}</span>
              </div>
              <div className="meta-item">
                <span className={`status-badge ${status}`}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </span>
              </div>
            </div>

            {event.description && (
              <p className="mt-4 text-muted" style={{ marginTop: '1rem', color: 'var(--text-muted)' }}>
                {event.description}
              </p>
            )}

            <div className="event-links" style={{ marginTop: '1.5rem' }}>
              {event.submissionLink && (
                <a href={event.submissionLink} target="_blank" rel="noopener noreferrer" className="event-link">
                  <LinkIcon size={16} />
                  Submission Link
                </a>
              )}
              {event.sourceLink && (
                <a href={event.sourceLink} target="_blank" rel="noopener noreferrer" className="event-link">
                  <Globe size={16} />
                  Event Source
                </a>
              )}
            </div>
          </div>
          
          <button onClick={() => onDelete(event.id)} className="delete-btn" aria-label="Delete event">
            <Trash2 size={20} />
          </button>
        </div>

        {status === 'ongoing' && (
          <div className="countdown-box">
            <div className="countdown-unit">
              <span className="countdown-value">{countdown.days}</span>
              <span className="countdown-label">Days</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-value">{countdown.hours}</span>
              <span className="countdown-label">Hours</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-value">{countdown.minutes}</span>
              <span className="countdown-label">Mins</span>
            </div>
            <div className="countdown-unit">
              <span className="countdown-value">{countdown.seconds}</span>
              <span className="countdown-label">Secs</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
