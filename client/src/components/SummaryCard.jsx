import React from 'react';

const SummaryCard = ({ servers }) => {
  // Safely handle missing or undefined input
  const serverList = Array.isArray(servers) ? servers : [];

  // Calculate counts using exact status values from the Server model
  const totalCount = serverList.length;

  const countByStatus = (status) => {
    return serverList.filter((s) => s?.status === status).length;
  };

  const healthyCount = countByStatus('Healthy');
  const warningCount = countByStatus('Warning');
  const criticalCount = countByStatus('Critical');
  const offlineCount = countByStatus('Offline');

  const stats = [
    { label: 'Total Servers', value: totalCount, color: '#6b6375', bgColor: '#fafafa' },
    { label: 'Healthy', value: healthyCount, color: '#155724', bgColor: '#d4edda' },
    { label: 'Warning', value: warningCount, color: '#856404', bgColor: '#fff3cd' },
    { label: 'Critical', value: criticalCount, color: '#721c24', bgColor: '#f8d7da' },
    { label: 'Offline', value: offlineCount, color: '#383d41', bgColor: '#e2e3e5' },
  ];

  return (
    <div
      className="summary-cards"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
        gap: '16px',
        marginBottom: '24px',
      }}
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="summary-card"
          style={{
            backgroundColor: stat.bgColor,
            color: stat.color,
            border: '1px solid #e5e4e7',
            borderRadius: '12px',
            padding: '18px 14px',
            textAlign: 'center',
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.05)',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <p
            style={{
              margin: '0 0 8px 0',
              fontSize: '13px',
              fontWeight: '600',
              textTransform: 'uppercase',
              letterSpacing: '0.5px',
              opacity: '0.8',
            }}
          >
            {stat.label}
          </p>
          <span style={{ fontSize: '32px', fontWeight: '700' }}>{stat.value}</span>
        </div>
      ))}
    </div>
  );
};

export default SummaryCard;
