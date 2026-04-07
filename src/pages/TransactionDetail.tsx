import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { mockTransactions } from '../data/mockData';

export function TransactionDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const tx = mockTransactions.find(t => t.id === id);

  if (!tx) {
    return <div>Transaction not found</div>;
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} className="action-btn" style={{ padding: '0.5rem 1rem' }}>Back</button>
        <h1 className="page-title" style={{ margin: 0 }}>Transaction: {tx.id}</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Card title="Base Information">
          <div className="grid-3">
            <div><label>Transaction ID:</label> <div>{tx.id}</div></div>
            <div><label>Tx Hash:</label> <div>{tx.txHash}</div></div>
            <div><label>Timestamp:</label> <div>{tx.timestamp}</div></div>
            <div><label>Type:</label> <div>{tx.type}</div></div>
            <div><label>Status:</label> <div>{tx.status}</div></div>
          </div>
        </Card>

        <Card title="Asset & Counterparty Context">
          <div className="grid-3">
            <div>
              <label>Asset Name:</label> 
              <div 
                className={tx.bondId ? "text-primary hover:underline cursor-pointer" : ""} 
                onClick={() => tx.bondId && navigate(`/bonds/${tx.bondId}`)}
              >
                {tx.assetName}
              </div>
            </div>
            <div>
              <label>Counterparty:</label> 
              <div 
                className={tx.counterpartyId ? "text-primary hover:underline cursor-pointer" : ""} 
                onClick={() => tx.counterpartyId && navigate(`/companies/${tx.counterpartyId}`)}
              >
                {tx.counterpartyName}
              </div>
            </div>
            {tx.orderId && (
              <div>
                <label>Related Order:</label> 
                <div 
                  className="text-primary hover:underline cursor-pointer" 
                  onClick={() => navigate(`/orders/${tx.orderId}`)}
                >
                  {tx.orderId}
                </div>
              </div>
            )}
          </div>
        </Card>

        <Card title="Financial Context">
          <div className="grid-3">
            <div><label>Amount (Tokens):</label> <div>{tx.amount}</div></div>
            <div><label>Price per Unit:</label> <div>{tx.pricePerUnit ? `${tx.pricePerUnit} ${tx.currency}` : 'N/A'}</div></div>
            <div><label>Total Fiat Value:</label> <div>{tx.totalFiatValue ? `${tx.totalFiatValue} ${tx.currency}` : 'N/A'}</div></div>
          </div>
        </Card>
      </div>
    </div>
  );
}
