
import { useCallback, useEffect, useState } from 'react';
import './App.css';

import SummaryCard from './components/SummaryCard';
import ServerHealthIndicator from './components/ServerHealthIndicator';
import ServerList from './components/ServerList';
import AddServerForm from './components/AddServerForm';

import {
  fetchServers,
  updateServer,
  deleteServer,
} from './api/serverApi';

function App() {
  const [servers, setServers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch all servers
  const loadServers = useCallback(async () => {
    try {
      setError('');
      const data = await fetchServers();
      setServers(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message || 'Unable to load servers.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadServers();
  }, [loadServers]);

  // Edit server
  const handleEdit = async (server) => {
    const name = window.prompt(
      'Enter server name:',
      server.name
    );

    if (name === null) return;

    const hostname = window.prompt(
      'Enter hostname:',
      server.hostname
    );

    if (hostname === null) return;

    const ipAddress = window.prompt(
      'Enter IP address:',
      server.ipAddress || ''
    );

    if (ipAddress === null) return;

    if (!name.trim() || !hostname.trim()) {
      window.alert('Server name and hostname are required.');
      return;
    }

    try {
      await updateServer(server._id, {
        ...server,
        name: name.trim(),
        hostname: hostname.trim(),
        ipAddress: ipAddress.trim(),
      });

      await loadServers();

      window.alert('Server updated successfully!');
    } catch (err) {
      window.alert(
        err.message || 'Unable to update server.'
      );
    }
  };

  // Delete server
  const handleDelete = async (server) => {
    const confirmed = window.confirm(
      `Are you sure you want to delete "${server.name}"?`
    );

    if (!confirmed) return;

    try {
      await deleteServer(server._id);

      await loadServers();

      window.alert('Server deleted successfully!');
    } catch (err) {
      window.alert(
        err.message || 'Unable to delete server.'
      );
    }
  };

  return (
    <div
      style={{
        minHeight: '100vh',
        background: '#f4f6f9',
        padding: '30px',
      }}
    >
      <header style={{ marginBottom: '30px' }}>
        <h1 style={{ margin: 0, color: '#1e293b' }}>
          OpsPulse Dashboard
        </h1>

        <p style={{ color: '#64748b' }}>
          Monitor and manage your server health
        </p>
      </header>

      <SummaryCard servers={servers} />

      <ServerHealthIndicator />

      <AddServerForm onServerAdded={loadServers} />

      <ServerList
        servers={servers}
        loading={loading}
        error={error}
        onEdit={handleEdit}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
