import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { mockUserDetailsById } from '../data/mockData';

export function UserDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const user = id ? mockUserDetailsById[id] : undefined;

  if (!user) {
    return <div>User not found</div>;
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} className="action-btn" style={{ padding: '0.5rem 1rem' }}>Back</button>
        <h1 className="page-title" style={{ margin: 0 }}>User: {user.email}</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Card title="Base Information">
          <div className="grid-3">
            <div><label>ID:</label> <div>{user.userId}</div></div>
            <div><label>Email:</label> <div>{user.email}</div></div>
            <div><label>Wallet Address:</label> <div>{user.walletAddress}</div></div>
            <div><label>ID Verification:</label> <div>{user.identityVerificationState}</div></div>
            <div><label>Broker:</label> <div>{user.broker?.brokerName ?? 'N/A'}</div></div>
          </div>
        </Card>

        <Card title="Passkeys">
          <Table 
            data={user.passkeys}
            columns={[
              { header: 'Public Key', accessor: 'passkeyPublicKey' },
            ]}
          />
        </Card>

        <Card title="Associated Companies (Acting User)">
          <Table 
            data={user.companies}
            onRowClick={(row) => navigate(`/companies/${row.companyId}`)}
            columns={[
              { header: 'Name', accessor: 'companyName' },
              { header: 'Wallet Address', accessor: 'companyWalletAddress' },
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
