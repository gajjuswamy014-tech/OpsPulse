
import { useMemo, useState } from 'react';
import ServerCard from './ServerCard';

function ServerList({ servers, loading, error, onEdit, onDelete }) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  const filteredServers = useMemo(() => {
    const serverList = Array.isArray(servers) ? servers : [];

    return serverList.filter((server) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        (server.name || '').toLowerCase().includes(searchText) ||
        (server.hostname || '').toLowerCase().includes(searchText) ||
        (server.ipAddress || '').toLowerCase().includes(searchText);

      const matchesStatus =
        statusFilter === 'All' || server.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [servers, search, statusFilter]);

  return (
    <section style={{ marginTop: '30px' }}>
      <h2 style={{ color: '#1e293b' }}>Your Servers</h2>

      <div style={{
        display: 'flex',
        gap: '12px',
        flexWrap: 'wrap',
        marginBottom: '20px'
      }}>
        <input
          type="text"
          placeholder="Search by name, hostname or IP..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{
            flex: '1',
            minWidth: '220px',
            padding: '12px',
            border: '1px solid #d1d5db',
            borderRadius: '8px'
          }}
        />

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          style={{
            padding: '12px',
            border: '1px solid #d1d5db',
            borderRadius: '8px',
            background: '#ffffff'
          }}
        >
          <option value="All">All Statuses</option>
          <option value="Healthy">Healthy</option>
          <option value="Warning">Warning</option>
          <option value="Critical">Critical</option>
          <option value="Offline">Offline</option>
        </select>
      </div>

      {loading && <p>Loading servers...</p>}
      {error && <p style={{ color: '#dc2626' }}>{error}</p>}

      {!loading && !error && filteredServers.length === 0 && (
        <p style={{ color: '#64748b' }}>
          {servers.length === 0
            ? 'No servers found. Add a server to get started.'
            : 'No servers match your search or selected filter.'}
        </p>
      )}

      {!loading && !error && filteredServers.length > 0 && (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
          gap: '20px'
        }}>
          {filteredServers.map((server) => (
            <ServerCard
              key={server._id}
              server={server}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </section>
  );
}

export default ServerList;
