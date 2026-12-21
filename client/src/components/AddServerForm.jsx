
import { useState } from 'react';
import { createServer } from '../api/serverApi';

function AddServerForm({ onServerAdded }) {
  const [formData, setFormData] = useState({
    name: '',
    hostname: '',
    ipAddress: '',
    environment: 'Development',
    status: 'Offline',
    cpuUsage: 0,
    memoryUsage: 0,
    uptime: 0,
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: ['cpuUsage', 'memoryUsage', 'uptime'].includes(name)
        ? Number(value)
        : value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      await createServer(formData);

      setFormData({
        name: '',
        hostname: '',
        ipAddress: '',
        environment: 'Development',
        status: 'Offline',
        cpuUsage: 0,
        memoryUsage: 0,
        uptime: 0,
      });

      setSuccess('Server added successfully!');
      if (onServerAdded) {
        await onServerAdded();
      }
    } catch (err) {
      setError(err.message || 'Unable to add server.');
    } finally {
      setLoading(false);
    }
  };

  const inputStyle = {
    width: '100%',
    padding: '10px',
    marginTop: '6px',
    marginBottom: '14px',
    border: '1px solid #cbd5e1',
    borderRadius: '6px',
    boxSizing: 'border-box',
  };

  return (
    <section style={{
      background: '#ffffff',
      padding: '22px',
      borderRadius: '10px',
      marginBottom: '25px',
      boxShadow: '0 2px 8px rgba(0,0,0,0.06)',
    }}>
      <h2 style={{ color: '#1e293b', marginTop: 0 }}>Add New Server</h2>

      <form onSubmit={handleSubmit}>
        <label>Server Name *</label>
        <input
          style={inputStyle}
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Production Server"
          required
        />

        <label>Hostname *</label>
        <input
          style={inputStyle}
          name="hostname"
          value={formData.hostname}
          onChange={handleChange}
          placeholder="server.example.com"
          required
        />

        <label>IP Address</label>
        <input
          style={inputStyle}
          name="ipAddress"
          value={formData.ipAddress}
          onChange={handleChange}
          placeholder="192.168.1.10"
        />

        <label>Environment</label>
        <select
          style={inputStyle}
          name="environment"
          value={formData.environment}
          onChange={handleChange}
        >
          <option>Development</option>
          <option>Testing</option>
          <option>Production</option>
        </select>

        <label>Status</label>
        <select
          style={inputStyle}
          name="status"
          value={formData.status}
          onChange={handleChange}
        >
          <option>Healthy</option>
          <option>Warning</option>
          <option>Critical</option>
          <option>Offline</option>
        </select>

        <label>CPU Usage (%)</label>
        <input
          style={inputStyle}
          type="number"
          name="cpuUsage"
          min="0"
          max="100"
          value={formData.cpuUsage}
          onChange={handleChange}
        />

        <label>Memory Usage (%)</label>
        <input
          style={inputStyle}
          type="number"
          name="memoryUsage"
          min="0"
          max="100"
          value={formData.memoryUsage}
          onChange={handleChange}
        />

        <label>Uptime (hours)</label>
        <input
          style={inputStyle}
          type="number"
          name="uptime"
          min="0"
          value={formData.uptime}
          onChange={handleChange}
        />

        {error && <p style={{ color: '#dc2626' }}>{error}</p>}
        {success && <p style={{ color: '#15803d' }}>{success}</p>}

        <button
          type="submit"
          disabled={loading}
          style={{
            background: '#2563eb',
            color: '#ffffff',
            padding: '11px 20px',
            border: 'none',
            borderRadius: '6px',
            cursor: 'pointer',
          }}
        >
          {loading ? 'Adding...' : 'Add Server'}
        </button>
      </form>
    </section>
  );
}

export default AddServerForm;
