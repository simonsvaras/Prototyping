import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { mockUsers, mockCompanies } from '../data/mockData';

export function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = mockUsers.find(u => u.id === id);

  if (!user) {
    return <div>User not found</div>;
  }

  const relatedCompanies = mockCompanies.filter(c => c.actingUserId === id);

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} className="action-btn" style={{ padding: '0.5rem 1rem' }}>Back</button>
        <h1 className="page-title" style={{ margin: 0 }}>User: {user.email}</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Card title="Base Information">
          <div className="grid-3">
            <div><label>ID:</label> <div>{user.id}</div></div>
            <div><label>Email:</label> <div>{user.email}</div></div>
            <div><label>Wallet Address:</label> <div>{user.walletAddress}</div></div>
            <div><label>ID Verification:</label> <div>{user.identityVerificationState}</div></div>
            <div><label>Broker:</label> <div>{user.broker}</div></div>
          </div>
        </Card>

        <Card title="Passkeys">
          <Table 
            data={user.passkeys}
            columns={[
              { header: 'Passkey ID', accessor: 'id' },
              { header: 'Public Key', accessor: 'publicKey' },
            ]}
          />
        </Card>

        <Card title="Associated Companies (Acting User)">
          <Table 
            data={relatedCompanies}
            onRowClick={(row) => navigate(`/companies/${row.id}`)}
            columns={[
              { header: 'Name', accessor: 'name' },
              { header: 'Wallet Address', accessor: 'walletAddress' },
              { header: 'Broker', accessor: 'brokerName' },
              { header: 'AML State', accessor: 'amlVerificationState' },
              { header: 'Frozen', accessor: (row) => row.isFrozen ? 'Yes' : 'No' }
            ]}
          />
        </Card>
      </div>
    </div>
  );
}
