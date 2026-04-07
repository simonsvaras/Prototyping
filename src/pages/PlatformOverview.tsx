import React from 'react';
import { mockPlatformOverview } from '../data/mockData';
import { Card } from '../components/Card';

export function PlatformOverview() {
  const data = mockPlatformOverview;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Platform Overview</h1>
      </div>
      
      <div className="grid-3">
        <Card title="Investors / Issuers">
          <div className="stat-value">{data.totalInvestors} / {data.totalIssuers}</div>
        </Card>
        
        <Card title="Active Bonds">
          <div className="stat-value">{data.totalActiveBonds}</div>
          <div style={{ opacity: 0.8, marginTop: '0.5rem' }}>Draft: {data.totalDraftBonds}</div>
        </Card>
        
        <Card title="Transaction Count">
          <div className="stat-value">{data.totalTransactions}</div>
          <div style={{ opacity: 0.8, marginTop: '0.5rem' }}>Partners: {data.totalPartners}</div>
        </Card>
      </div>

      <div style={{ marginTop: '2rem' }}>
        <Card title="Quick Actions & System Health">
          <p>System is operating normally. All services are active.</p>
          <p>Frozen Entities: <strong style={{ color: '#ef4444' }}>{data.totalFrozenEntities}</strong></p>
        </Card>
      </div>
    </div>
  );
}
