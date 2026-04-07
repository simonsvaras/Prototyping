import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { mockUsers } from '../data/mockData';

export function UserList() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Users</h1>
      </div>
      <Card title="All Users">
        <Table 
          data={mockUsers}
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
