import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { FilterBar } from '../components/FilterBar';
import { mockCompanyDetailsById, mockCompanyList } from '../data/mockData';

export function CompanyList() {
  const navigate = useNavigate();
  const [filtered, setFiltered] = useState(mockCompanyList);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Companies</h1>
      </div>
      <Card>
        <FilterBar
          data={mockCompanyList}
          onFilter={setFiltered}
          fields={[
            { key: 'name', label: 'Name', type: 'text', placeholder: 'Search by name...' },
            {
              key: 'walletAddress',
              label: 'Wallet Address',
              type: 'text',
              getValue: (row) => mockCompanyDetailsById[row.companyId]?.walletAddress,
            },
            { key: 'brokerName', label: 'Broker', type: 'text' },
            { key: 'amlVerificationState', label: 'AML State', type: 'select', options: [
              { label: 'Verified', value: 'VERIFIED' },
              { label: 'Pending', value: 'PENDING' },
              { label: 'Rejected', value: 'REJECTED' },
            ]},
            { key: 'isFrozen', label: 'Frozen', type: 'select', options: [
              { label: 'Yes', value: 'true' },
              { label: 'No', value: 'false' },
            ]},
          ]}
        />
        <Table
          data={filtered}
          onRowClick={(row) => navigate(`/companies/${row.companyId}`)}
          columns={[
            { header: 'Name', accessor: 'name' },
            { header: 'Broker', accessor: 'brokerName' },
            { header: 'AML State', accessor: 'amlVerificationState' },
            { header: 'Acting User', accessor: 'actingUserName' },
            { header: 'Frozen', accessor: (row) => row.isFrozen ? 'Yes' : 'No' },
          ]}
        />
      </Card>
    </div>
  );
}
