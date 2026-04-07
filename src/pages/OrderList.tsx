import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { FilterBar } from '../components/FilterBar';
import { mockOrders } from '../data/mockData';

export function OrderList() {
  const navigate = useNavigate();
  const [filtered, setFiltered] = useState(mockOrders);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Payment Orders</h1>
      </div>
      <Card>
        <FilterBar
          data={mockOrders}
          onFilter={setFiltered}
          fields={[
            { key: 'id', label: 'Order ID', type: 'text' },
            { key: 'bondId', label: 'Bond ID', type: 'text' },
            { key: 'sellerName', label: 'Seller', type: 'text' },
            { key: 'type', label: 'Order Type', type: 'select', options: [
              { label: 'Primary Subscription', value: 'PRIMARY_SUBSCRIPTION' },
              { label: 'Secondary Sell', value: 'SECONDARY_SELL' },
              { label: 'Secondary Buy', value: 'SECONDARY_BUY' },
            ]},
            { key: 'isSettled', label: 'Settled', type: 'select', options: [
              { label: 'Yes', value: 'true' },
              { label: 'No', value: 'false' },
            ]},
            { key: 'isActive', label: 'Active', type: 'select', options: [
              { label: 'Yes', value: 'true' },
              { label: 'No', value: 'false' },
            ]},
          ]}
        />
        <Table
          data={filtered}
          onRowClick={(row) => navigate(`/orders/${row.id}`)}
          columns={[
            { header: 'Order ID', accessor: 'id' },
            { header: 'Bond ID', accessor: (row) => (
              <span
                style={{ color: 'var(--color-primary)', cursor: 'pointer' }}
                onClick={(e) => { e.stopPropagation(); navigate(`/bonds/${row.bondId}`); }}
              >
                {row.bondId}
              </span>
            )},
            { header: 'Bond Name', accessor: 'bondName' },
            { header: 'Seller', accessor: 'sellerName' },
            { header: 'Type', accessor: 'type' },
            { header: 'Trade State', accessor: 'tradeState' },
            { header: 'Amount', accessor: 'amount' },
            { header: 'Settled', accessor: (row) => row.isSettled ? 'Yes' : 'No' },
            { header: 'Active', accessor: (row) => row.isActive ? 'Yes' : 'No' },
          ]}
        />
      </Card>
    </div>
  );
}
