import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { mockTransactionDetailsById } from '../data/mockData';

const TX_STATUS_COLORS: Record<string, string> = {
  SUCCESS: '#22c55e',
  PENDING: '#f59e0b',
  FAILED: '#ef4444',
};

export function TransactionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const tx = id ? mockTransactionDetailsById[id] : undefined;

  if (!tx) {
    return <div>Transaction not found</div>;
  }

  return (
    <div>
      <div className="page-header">
        <button onClick={() => navigate(-1)} className="action-btn" style={{ padding: '0.5rem 1rem' }}>Back</button>
        <h1 className="page-title" style={{ margin: 0 }}>Transaction: {tx.transactionId}</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Card title="Base Information">
          <div className="grid-3">
            <div><label>Transaction ID:</label><div>{tx.transactionId}</div></div>
            <div><label>Tx Hash:</label><div>{tx.txHash}</div></div>
            <div><label>Timestamp:</label><div>{tx.timestamp}</div></div>
            <div><label>Type:</label><div style={{ fontFamily: 'monospace', fontSize: '0.875rem' }}>{tx.type}</div></div>
            <div><label>Status:</label>
              <div style={{ color: TX_STATUS_COLORS[tx.status] ?? 'inherit', fontWeight: 600 }}>
                {tx.status}
              </div>
            </div>
            <div><label>Counterparty:</label>
              <div
                style={tx.company?.companyId ? { color: 'var(--color-primary)', cursor: 'pointer' } : {}}
                onClick={() => tx.company?.companyId && navigate(`/companies/${tx.company.companyId}`)}
              >
                {tx.counterpartyName}
              </div>
            </div>
          </div>
        </Card>

        <Card title="Asset Context">
          <div className="grid-3">
            <div><label>Asset Name:</label>
              <div
                style={tx.bond?.bondId ? { color: 'var(--color-primary)', cursor: 'pointer' } : {}}
                onClick={() => tx.bond?.bondId && navigate(`/bonds/${tx.bond.bondId}`)}
              >
                {tx.assetName}
              </div>
            </div>
            {tx.relatedOrder?.orderId && (
              <div><label>Related Order:</label>
                <div
                  style={{ color: 'var(--color-primary)', cursor: 'pointer' }}
                  onClick={() => navigate(`/orders/${tx.relatedOrder!.orderId}`)}
                >
                  {tx.relatedOrder.orderId}
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card title="Financial Context">
          <div className="grid-3">
            <div><label>Amount (Tokens):</label><div>{tx.amount}</div></div>
            <div><label>Price per Unit:</label><div>{tx.pricePerUnit ? `${tx.pricePerUnit} ${tx.currency}` : 'N/A'}</div></div>
            <div><label>Total Fiat Value:</label><div>{tx.totalFiatValue ? `${tx.totalFiatValue} ${tx.currency}` : 'N/A'}</div></div>
            <div><label>Currency:</label><div>{tx.currency ?? 'N/A'}</div></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
