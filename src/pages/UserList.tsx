import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { FilterBar } from '../components/FilterBar';
import { mockUsers } from '../data/mockData';

export function UserList() {
  const navigate = useNavigate();
  const [filtered, setFiltered] = useState(mockUsers);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Users</h1>
      </div>
      <Card>
        <FilterBar
          data={mockUsers}
          onFilter={setFiltered}
          fields={[
            { key: 'email', label: 'Email', type: 'text', placeholder: 'Search by email...' },
            { key: 'walletAddress', label: 'Wallet Address', type: 'text' },
            { key: 'broker', label: 'Broker', type: 'text' },
            { key: 'identityVerificationState', label: 'ID Verification', type: 'select', options: [
              { label: 'Verified', value: 'VERIFIED' },
              { label: 'Pending', value: 'PENDING' },
              { label: 'Rejected', value: 'REJECTED' },
            ]},
          ]}
        />
        <Table
          data={filtered}
          onRowClick={(row) => navigate(`/users/${row.id}`)}
          columns={[
            { header: 'Email', accessor: 'email' },
            { header: 'ID Verification', accessor: 'identityVerificationState' },
            { header: 'Broker', accessor: 'broker' },
            { header: 'Companies', accessor: 'companyCount' },
          ]}
        />
      </Card>
    </div>
  );
}
