
import { useEffect, useState } from 'react';
import { fetchHealth } from '../api/serverApi';

function ServerHealthIndicator() {
  const [health, setHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let isMounted = true;

    const checkHealth = async () => {
      try {
        const data = await fetchHealth();

        if (isMounted) {
          setHealth(data);
          setError('');
        }
      } catch (err) {
        if (isMounted) {
          setHealth(null);
          setError(err.message || 'Backend connection failed');
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    };

    checkHealth();

    const interval = setInterval(checkHealth, 30000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  const databaseConnected =
    health?.data?.database === 'connected' ||
    health?.data?.database?.status === 'connected' ||
    health?.data?.database?.connected === true;

  const backendConnected = Boolean(health?.success);

  const getStatusStyle = (connected) => ({
    color: connected ? '#166534' : '#991b1b',
    backgroundColor: connected ? '#dcfce7' : '#fee2e2',
    padding: '5px 12px',
    borderRadius: '20px',
    fontSize: '13px',
    fontWeight: '600',
  });

  return (
    <div
      style={{
        background: '#ffffff',
        padding: '18px',
        borderRadius: '12px',
        border: '1px solid #e5e7eb',
        marginBottom: '24px',
      }}
    >
      <h3 style={{ marginTop: 0, color: '#1e293b' }}>
        System Health
      </h3>

      {loading ? (
        <p>Checking system health...</p>
      ) : (
        <>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '14px',
              gap: '12px',
            }}
          >
            <strong>Backend API</strong>
            <span style={getStatusStyle(backendConnected)}>
              {backendConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>

          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              gap: '12px',
            }}
          >
            <strong>MongoDB</strong>
            <span style={getStatusStyle(databaseConnected)}>
              {databaseConnected ? 'Connected' : 'Disconnected'}
            </span>
          </div>

          {error && (
            <p style={{ color: '#b91c1c', fontSize: '13px' }}>
              {error}
            </p>
          )}
        </>
      )}
    </div>
  );
}

export default ServerHealthIndicator;
