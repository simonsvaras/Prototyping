import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { mockCompanies } from '../data/mockData';

export function CompanyList() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Companies</h1>
      </div>
      <Card title="All Companies">
        <Table 
          data={mockCompanies}
          onRowClick={(row) => navigate(`/companies/${row.id}`)}
          columns={[
            { header: 'Name', accessor: 'name' },
            { header: 'Broker', accessor: 'brokerName' },
            { header: 'AML State', accessor: 'amlVerificationState' },
            { header: 'Acting User', accessor: 'actingUserName' },
            { header: 'Frozen', accessor: (row) => row.isFrozen ? 'Yes' : 'No' }
          ]}
        />
      </Card>
    </div>
  );
}
