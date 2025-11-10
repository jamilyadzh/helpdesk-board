'use client';

import TicketCard from './TicketCard';

export default function TicketList({ tickets = [], queuedMap = {}, onAddToQueue }) {
  if (!tickets || tickets.length === 0) {
    return null;
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          queued={!!queuedMap[ticket.id]}
          onAdd={() => onAddToQueue(ticket.id)}
        />
      ))}
    </div>
  );
}
