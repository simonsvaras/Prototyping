import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { mockOrders } from '../data/mockData';

export function OrderDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const order = mockOrders.find(o => o.id === id);

  if (!order) {
    return <div>Order not found</div>;
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} className="action-btn" style={{ padding: '0.5rem 1rem' }}>Back</button>
        <h1 className="page-title" style={{ margin: 0 }}>Order: {order.id}</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Card title="Base Information">
          <div className="grid-3">
            <div><label>Order ID:</label> <div>{order.id}</div></div>
            <div>
              <label>Bond:</label> 
              <div 
                className="text-primary hover:underline cursor-pointer" 
                onClick={() => navigate(`/bonds/${order.bondId}`)}
              >
                {order.bondName}
              </div>
            </div>
            <div><label>Amount:</label> <div>{order.amount}</div></div>
            <div><label>Price per Unit:</label> <div>{order.pricePerUnit ? `${order.pricePerUnit}` : 'N/A'}</div></div>
          </div>
        </Card>

        <Card title="Trade Context">
          <div className="grid-3">
            <div><label>Order Type:</label> <div>{order.type}</div></div>
            <div><label>Trade State:</label> <div>{order.tradeState}</div></div>
            <div>
              <label>Seller:</label> 
              <div 
                className={order.sellerCompanyId ? "text-primary hover:underline cursor-pointer" : ""} 
                onClick={() => order.sellerCompanyId && navigate(`/companies/${order.sellerCompanyId}`)}
              >
                {order.sellerName}
              </div>
            </div>
            <div>
              <label>Buyer:</label> 
              <div 
                className={order.buyerCompanyId ? "text-primary hover:underline cursor-pointer" : ""} 
                onClick={() => order.buyerCompanyId && navigate(`/companies/${order.buyerCompanyId}`)}
              >
                {order.buyerName || 'N/A'}
              </div>
            </div>
          </div>
        </Card>

        {order.settlement ? (
          <Card title="Settlement Context">
            <div className="grid-3">
              <div>
                <label>Transaction ID:</label> 
                <div 
                  className="text-primary hover:underline cursor-pointer" 
                  onClick={() => navigate(`/transactions/${order.settlement!.transactionId}`)}
                >
                  {order.settlement.transactionId}
                </div>
              </div>
              <div><label>Tx Hash:</label> <div>{order.settlement.txHash}</div></div>
              <div><label>Timestamp:</label> <div>{order.settlement.timestamp}</div></div>
              <div><label>Type:</label> <div>{order.settlement.type}</div></div>
              <div><label>Total Fiat Value:</label> <div>{order.settlement.totalFiatValue} {order.settlement.currency}</div></div>
              <div><label>Status:</label> <div>{order.settlement.status}</div></div>
            </div>
          </Card>
        ) : (
          <Card title="Settlement Context">
            <p style={{ opacity: 0.7 }}>No settlement data available yet.</p>
          </Card>
        )}
      </div>
    </div>
  );
}
