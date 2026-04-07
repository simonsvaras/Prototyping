import React from 'react';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { mockTransactions } from '../data/mockData';

export function TransactionList() {
  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Transactions</h1>
      </div>
      <Card title="Settlement History">
        <Table 
          data={mockTransactions}
          columns={[
            { header: 'Transaction ID', accessor: 'id' },
            { header: 'Type', accessor: 'type' },
            { header: 'Asset', accessor: 'assetName' },
            { header: 'Amount', accessor: 'amount' },
            { header: 'Fiat Value', accessor: 'totalFiatValue' },
            { header: 'Status', accessor: 'status' }
          ]}
        />
      </Card>
    </div>
  );
}
