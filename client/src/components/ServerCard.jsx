const ServerCard = ({
  server,
  onEdit,
  onDelete,
}) => {
  // Safely extract fields; use 'N/A' or 'Unknown' when missing.
  const name = server?.name ?? 'N/A';
  const hostname = server?.hostname ?? 'N/A';
  const status = server?.status ?? 'Unknown';

  // CPU / memory are optional – show them only if the values exist (not null/undefined).
  const cpuUsage = server?.cpuUsage;
  const memoryUsage = server?.memoryUsage;

  // Style for each possible status so it is easy to see at a glance.
  const statusStyles = {
    Healthy: { backgroundColor: '#d4edda', color: '#155724' },
    Warning: { backgroundColor: '#fff3cd', color: '#856404' },
    Critical: { backgroundColor: '#f8d7da', color: '#721c24' },
    Offline: { backgroundColor: '#e2e3e5', color: '#383d41' },
    Unknown: { backgroundColor: '#e2e3e5', color: '#383d41' },
  };

  return (
    <div
      className="server-card"
      style={{
        padding: '16px',
        border: '1px solid #e5e4e7',
        borderRadius: '8px',
        marginBottom: '12px',
        backgroundColor: '#fff',
      }}
    >
      <h2 style={{ margin: '0 0 8px 0', fontSize: '20px', color: '#6b6375' }}>{name}</h2>
      <p style={{ margin: '4px 0 0 0', fontSize: '14px', color: '#08060d' }}>
        Hostname: {hostname}
      </p>

      {/* Status badge */}
      <div style={{ marginTop: '8px' }}>
        <span
          style={{
            display: 'inline-block',
            padding: '2px 10px',
            borderRadius: '12px',
            fontSize: '13px',
            fontWeight: 'bold',
            ...(statusStyles[status] || statusStyles.Unknown),
          }}
        >
          Status: {status}
        </span>
      </div>

      {/* CPU and Memory usage (only if present) */}
      {(typeof cpuUsage === 'number') && (
        <div style={{ marginTop: '8px', fontSize: '14px', color: '#6b6375' }}>
          CPU Usage: {cpuUsage}%
        </div>
      )}
      {(typeof memoryUsage === 'number') && (
        <div style={{ marginTop: '4px', fontSize: '14px', color: '#6b6375' }}>
          Memory Usage: {memoryUsage}%
        </div>
      )}

      {/* Edit and Delete buttons */}
      <div style={{ display: 'flex', gap: '8px', marginTop: '8px' }}>
        <button
          onClick={() => typeof onEdit === 'function' && onEdit(server)}
          style={{
            padding: '6px 12px',
            backgroundColor: '#aa3bff',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          Edit
        </button>
        <button
          onClick={() => typeof onDelete === 'function' && onDelete(server)}
          style={{
            padding: '6px 12px',
            backgroundColor: '#dc3545',
            color: '#fff',
            border: 'none',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '14px',
          }}
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default ServerCard;
