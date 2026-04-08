import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { FilterBar } from '../components/FilterBar';
import { mockTransactionDetailsById, mockTransactionList } from '../data/mockData';

export function TransactionList() {
  const navigate = useNavigate();
  const [filtered, setFiltered] = useState(mockTransactionList);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Transactions</h1>
      </div>
      <Card>
        <FilterBar
          data={mockTransactionList}
          onFilter={setFiltered}
          fields={[
            { key: 'transactionId', label: 'ID', type: 'text' },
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
          onRowClick={(row) => navigate(`/transactions/${row.transactionId}`)}
          columns={[
            { header: 'ID', accessor: 'transactionId' },
            { header: 'Timestamp', accessor: 'timestamp' },
            { header: 'Type', accessor: 'type' },
            { header: 'Asset', accessor: (row) => (
              <span
                style={{ color: 'var(--color-primary)', cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  const bondId = mockTransactionDetailsById[row.transactionId]?.bond?.bondId;
                  if (bondId) {
                    navigate(`/bonds/${bondId}`);
                  }
                }}
              >
                {row.assetName}
              </span>
            )},
            { header: 'Counterparty', accessor: (row) => mockTransactionDetailsById[row.transactionId]?.company?.companyId ? (
              <span
                style={{ color: 'var(--color-primary)', cursor: 'pointer' }}
                onClick={(e) => {
                  e.stopPropagation();
                  const companyId = mockTransactionDetailsById[row.transactionId]?.company?.companyId;
                  if (companyId) {
                    navigate(`/companies/${companyId}`);
                  }
                }}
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
