'use client';

function formatDate(iso) {
  try {
    const d = new Date(iso);
    return d.toLocaleString();
  } catch {
    return iso;
  }
}

export default function TicketCard({ ticket, queued = false, onAdd }) {
  return (
    <div className="border rounded p-4 bg-white shadow-sm flex flex-col justify-between">
      <div>
        <div className="flex items-start justify-between gap-3">
          <h4 className="font-semibold text-lg">{ticket.title}</h4>
          <div className="text-xs text-gray-500">{ticket.id}</div>
        </div>

        <p className="text-sm text-gray-700 mt-2 line-clamp-3">{ticket.description}</p>

        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          <span className="px-2 py-1 border rounded">{ticket.priority}</span>
          <span className="px-2 py-1 border rounded">{ticket.status}</span>
          <span className="px-2 py-1 border rounded">{ticket.assignee}</span>
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs text-gray-500">Updated: {formatDate(ticket.updatedAt)}</div>

        <div className="flex items-center gap-2">
          <button
            className={`px-3 py-1 rounded border text-sm ${queued ? 'bg-gray-100 text-gray-500 cursor-not-allowed' : 'bg-sky-50'}`}
            onClick={onAdd}
            disabled={queued}
          >
            {queued ? 'In Queue' : 'Add to My Queue'}
          </button>
        </div>
      </div>

      {queued && (
        <div className="mt-2 text-xs text-gray-500">This ticket is already in your queue.</div>
      )}
    </div>
  );
}
