import { useNavigate } from 'react-router-dom';
import { mockPlatformOverview } from '../data/mockData';

function PreviewList({
  items,
  getLabel,
  onClick,
}: {
  items: any[];
  getLabel: (item: any) => string;
  onClick: (item: any) => void;
}) {
  return (
    <>
      <div style={{ fontSize: '0.7rem', fontWeight: 500, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginTop: '1rem' }}>
        Vytvořené dnes
      </div>
      <ul style={{ listStyle: 'none', marginTop: '0.375rem', display: 'flex', flexDirection: 'column', gap: '0.375rem' }}>
        {items.map((item, i) => (
          <li
            key={i}
            onClick={() => onClick(item)}
            style={{
              padding: '0.375rem 0.5rem',
              borderRadius: '4px',
              fontSize: '0.8125rem',
              cursor: 'pointer',
              color: 'var(--color-primary)',
              border: '1px solid var(--color-border)',
              background: 'var(--color-bg)',
            }}
          >
            {getLabel(item)}
          </li>
        ))}
      </ul>
    </>
  );
}

function StatCard({ label, value, sub, children }: { label: string; value: number | string; sub?: string; children?: React.ReactNode }) {
  return (
    <div className="glass-panel" style={{ padding: '1.25rem' }}>
      <div style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--color-text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
        {label}
      </div>
      <div style={{ fontSize: '2rem', fontWeight: 700, color: 'var(--color-heading)', lineHeight: 1 }}>
        {value}
      </div>
      {sub && <div style={{ fontSize: '0.8125rem', marginTop: '0.25rem', color: 'var(--color-text-muted)' }}>{sub}</div>}
      {children}
    </div>
  );
}

export function PlatformOverview() {
  const navigate = useNavigate();
  const d = mockPlatformOverview;

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Platform Overview</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '1.25rem', marginBottom: '1.5rem' }}>
        <StatCard label="Investors" value={d.totalInvestors}>
          <PreviewList
            items={d.latestInvestors}
            getLabel={(i) => `${i.name} – ${i.brokerName}`}
            onClick={(i) => navigate(`/companies/${i.companyId}`)}
          />
        </StatCard>

        <StatCard label="Issuers" value={d.totalIssuers}>
          <PreviewList
            items={d.latestIssuers}
            getLabel={(i) => `${i.name} – ${i.brokerName}`}
            onClick={(i) => navigate(`/companies/${i.companyId}`)}
          />
        </StatCard>

        <StatCard label="Active Bonds" value={d.totalActiveBonds} sub={`Draft: ${d.totalDraftBonds}`}>
          <PreviewList
            items={d.latestActiveBonds}
            getLabel={(b) => `${b.name} – ${b.bondNominalValue} ${b.currency}`}
            onClick={(b) => navigate(`/bonds/${b.bondId}`)}
          />
        </StatCard>

        <StatCard label="Transactions" value={d.totalTransactions}>
          <PreviewList
            items={d.latestTransactions}
            getLabel={(t) => `${t.type} – ${t.assetName}`}
            onClick={(t) => navigate(`/transactions/${t.transactionId}`)}
          />
        </StatCard>

        <StatCard label="Partners" value={d.totalPartners}>
          <PreviewList
            items={d.latestPartners}
            getLabel={(p) => `${p.legalName} (${p.status})`}
            onClick={() => {}}
          />
        </StatCard>

        <StatCard
          label="Active Nominal Value"
          value={`${(d.totalActiveBondNominalValue / 1_000_000).toFixed(0)} M`}
          sub="CZK equivalent"
        />

        <StatCard
          label="Frozen Entities"
          value={d.totalFrozenEntities}
          sub={d.totalFrozenEntities > 0 ? '⚠ Requires attention' : 'All clear'}
        />
      </div>
    </div>
  );
}
