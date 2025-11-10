'use client';

export default function MyQueueSummary({ queue = {}, tickets = [], onRemove, onClear }) {
  const ids = Object.keys(queue);
  const queuedTickets = ids.map((id) => tickets.find((t) => t.id === id)).filter(Boolean);

  return (
    <div className="border rounded p-3 bg-white shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold">My Queue</h3>
        <span className="text-sm text-gray-600">{ids.length} selected</span>
      </div>

      {ids.length === 0 ? (
        <p className="text-sm text-gray-500 mt-2">No tickets in your queue.</p>
      ) : (
        <ul className="mt-2 space-y-2 max-h-40 overflow-auto">
          {queuedTickets.map((t) => (
            <li key={t.id} className="flex items-center justify-between">
              <div>
                <div className="text-sm font-medium">{t.title}</div>
                <div className="text-xs text-gray-500">{t.id}</div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  className="text-sm px-2 py-1 border rounded"
                  onClick={() => onRemove(t.id)}
                >
                  Remove
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-3 flex justify-end gap-2">
        <button
          className="text-sm px-3 py-1 border rounded bg-red-50 text-red-600"
          onClick={onClear}
          disabled={ids.length === 0}
        >
          Clear Queue
        </button>
      </div>
    </div>
  );
}
