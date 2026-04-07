import React from 'react';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { mockOrders } from '../data/mockData';

export function OrderList() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Payment Orders</h1>
      </div>
      <Card title="Market & Payment Intentions">
        <Table 
          data={mockOrders}
          columns={[
            { header: 'Order ID', accessor: 'id' },
            { header: 'Bond', accessor: 'bondName' },
            { header: 'Seller', accessor: 'sellerName' },
            { header: 'Type', accessor: 'type' },
            { header: 'Settled', accessor: (row) => row.isSettled ? 'Yes' : 'No' },
            { header: 'Active', accessor: (row) => row.isActive ? 'Yes' : 'No' }
          ]}
        />
      </Card>
    </div>
  );
}
