import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { FilterBar } from '../components/FilterBar';
import { mockTransactions } from '../data/mockData';

export function TransactionList() {
  const navigate = useNavigate();
  const [filtered, setFiltered] = useState(mockTransactions);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Transactions</h1>
      </div>
      <Card>
        <FilterBar
          data={mockTransactions}
          onFilter={setFiltered}
          fields={[
            { key: 'id', label: 'ID', type: 'text' },
            { key: 'type', label: 'Type', type: 'select', options: [
              { label: 'Issuance', value: 'ISSUANCE' },
              { label: 'Buy Primary', value: 'BUY_PRIMARY' },
              { label: 'Buy Secondary', value: 'BUY_SECONDARY' },
              { label: 'Sell Secondary', value: 'SELL_SECONDARY' },
              { label: 'Transfer', value: 'TRANSFER' },
              { label: 'Redemption', value: 'REDEMPTION' },
            ]},
            { key: 'assetName', label: 'Asset Name', type: 'text' },
            { key: 'counterpartyName', label: 'Counterparty', type: 'text' },
            { key: 'currency', label: 'Currency', type: 'select', options: [
              { label: 'CZK', value: 'CZK' },
              { label: 'EUR', value: 'EUR' },
            ]},
            { key: 'status', label: 'Status', type: 'select', options: [
              { label: 'Success', value: 'SUCCESS' },
              { label: 'Pending', value: 'PENDING' },
              { label: 'Failed', value: 'FAILED' },
            ]},
          ]}
        />
        <Table
          data={filtered}
          onRowClick={(row) => navigate(`/transactions/${row.id}`)}
          columns={[
            { header: 'ID', accessor: 'id' },
            { header: 'Timestamp', accessor: 'timestamp' },
            { header: 'Type', accessor: 'type' },
            { header: 'Asset', accessor: (row) => (
              <span
                style={{ color: 'var(--color-primary)', cursor: 'pointer' }}
                onClick={(e) => { e.stopPropagation(); navigate(`/bonds/${row.bondId}`); }}
              >
                {row.assetName}
              </span>
            )},
            { header: 'Counterparty', accessor: (row) => row.counterpartyId ? (
              <span
                style={{ color: 'var(--color-primary)', cursor: 'pointer' }}
                onClick={(e) => { e.stopPropagation(); navigate(`/companies/${row.counterpartyId}`); }}
              >
                {row.counterpartyName}
              </span>
            ) : row.counterpartyName },
            { header: 'Amount', accessor: 'amount' },
            { header: 'Price / Unit', accessor: (row) => row.pricePerUnit ?? 'N/A' },
            { header: 'Total Fiat', accessor: (row) => row.totalFiatValue ? `${row.totalFiatValue} ${row.currency}` : 'N/A' },
            { header: 'Status', accessor: 'status' },
          ]}
        />
      </Card>
    </div>
  );
}
