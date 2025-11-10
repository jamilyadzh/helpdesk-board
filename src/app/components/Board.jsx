'use client';

import { useState, useEffect } from 'react';

export default function Board() {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  const [search, setSearch] = useState('');

  // Fetch tickets
  useEffect(() => {
    async function fetchTickets() {
      try {
        const res = await fetch('/api/tickets');
        if (!res.ok) throw new Error('Failed to fetch tickets');
        const data = await res.json();
        setTickets(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchTickets();
  }, []);

  // Handle filtering + searching
  const filteredTickets = tickets.filter((ticket) => {
    const matchesStatus =
      statusFilter === 'All' || ticket.status === statusFilter;
    const matchesPriority =
      priorityFilter === 'All' || ticket.priority === priorityFilter;
    const matchesSearch =
      ticket.title.toLowerCase().includes(search.toLowerCase()) ||
      ticket.description.toLowerCase().includes(search.toLowerCase());
    return matchesStatus && matchesPriority && matchesSearch;
  });

  // Group tickets by status (for columns)
  const groupedTickets = {
    Open: filteredTickets.filter((t) => t.status === 'Open'),
    'In Progress': filteredTickets.filter((t) => t.status === 'In Progress'),
    Resolved: filteredTickets.filter((t) => t.status === 'Resolved'),
  };

  if (loading) return <p className="text-center text-gray-500">Loading tickets...</p>;
  if (error) return <p className="text-center text-red-600">Error: {error}</p>;

  return (
    <div className="space-y-6">
      {/* Top controls */}
      <div className="flex flex-wrap gap-4 items-center justify-between">
        <div className="flex gap-2">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="border rounded-md px-3 py-2 bg-white shadow-sm"
          >
            <option value="All">All Statuses</option>
            <option value="Open">Open</option>
            <option value="In Progress">In Progress</option>
            <option value="On Hold">On Hold</option>
            <option value="Resolved">Resolved</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="border rounded-md px-3 py-2 bg-white shadow-sm"
          >
            <option value="All">All Priorities</option>
            <option value="Low">Low</option>
            <option value="Medium">Medium</option>
            <option value="High">High</option>
            <option value="Critical">Critical</option>
          </select>
        </div>

        <input
          type="text"
          placeholder="Search tickets..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="border rounded-md px-3 py-2 w-64 shadow-sm"
        />
      </div>

      {/* Board layout */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {Object.entries(groupedTickets).map(([status, items]) => (
          <div key={status} className="bg-gray-50 rounded-lg p-4 shadow-md">
            <h2 className="text-lg font-semibold mb-3 border-b pb-1">{status}</h2>
            {items.length === 0 ? (
              <p className="text-sm text-gray-500 italic">No tickets</p>
            ) : (
              <div className="space-y-3">
                {items.map((ticket) => (
                  <div
                    key={ticket.id}
                    className="bg-white border rounded-md p-3 shadow-sm hover:shadow transition"
                  >
                    <h3 className="font-medium">{ticket.title}</h3>
                    <p className="text-sm text-gray-600 mb-2 line-clamp-2">{ticket.description}</p>
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Priority: {ticket.priority}</span>
                      <span>Assignee: {ticket.assignee}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">
                      Updated {new Date(ticket.updatedAt).toLocaleString()}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
