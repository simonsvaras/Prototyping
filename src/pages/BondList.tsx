import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { FilterBar } from '../components/FilterBar';
import { mockBondList } from '../data/mockData';

export function BondList() {
  const navigate = useNavigate();
  const [filtered, setFiltered] = useState(mockBondList);

  return (
    <div>
      <div className="page-header">
        <h1 className="page-title">Bonds</h1>
      </div>
      <Card>
        <FilterBar
          data={mockBondList}
          onFilter={setFiltered}
          fields={[
            { key: 'name', label: 'Name', type: 'text', placeholder: 'Search by name...' },
            { key: 'issuerCompanyName', label: 'Issuer', type: 'text' },
            { key: 'state', label: 'State', type: 'select', options: [
              { label: 'Active', value: 'ACTIVE' },
              { label: 'Draft', value: 'DRAFT' },
              { label: 'Expired', value: 'EXPIRED' },
            ]},
            { key: 'isGuaranteed', label: 'Guarantee', type: 'select', options: [
              { label: 'Yes', value: 'true' },
              { label: 'No', value: 'false' },
            ]},
          ]}
        />
        <Table
          data={filtered}
          onRowClick={(row) => navigate(`/bonds/${row.bondId}`)}
          columns={[
            { header: 'Name', accessor: 'name' },
            { header: 'Issuer', accessor: 'issuerCompanyName' },
            { header: 'State', accessor: 'state' },
            { header: 'Count', accessor: 'bondCount' },
            { header: 'Nominal Value', accessor: (row) => `${row.bondNominalValue} ${row.currency}` },
            { header: 'Maturity Date', accessor: 'maturityDate' },
            { header: 'Guaranteed', accessor: (row) => row.isGuaranteed ? 'Yes' : 'No' },
          ]}
        />
      </Card>
    </div>
  );
}
