import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { mockBonds } from '../data/mockData';

export function BondList() {
  const navigate = useNavigate();

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Bonds</h1>
      </div>
      <Card title="Issuance & Assets">
        <Table 
          data={mockBonds}
          onRowClick={(row) => navigate(`/bonds/${row.id}`)}
          columns={[
            { header: 'Name', accessor: 'name' },
            { header: 'Issuer', accessor: 'issuerCompanyName' },
            { header: 'State', accessor: 'state' },
            { header: 'Maturity Date', accessor: 'maturityDate' },
            { header: 'Guaranteed', accessor: (row) => row.isGuaranteed ? 'Yes' : 'No' }
          ]}
        />
      </Card>
    </div>
  );
}
