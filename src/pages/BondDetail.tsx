import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { mockBondDetailsById, mockTransactionIdByTxHash } from '../data/mockData';

export function BondDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const bond = id ? mockBondDetailsById[id] : undefined;

  if (!bond) {
    return <div>Bond not found</div>;
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} className="action-btn" style={{ padding: '0.5rem 1rem' }}>Back</button>
        <h1 className="page-title" style={{ margin: 0 }}>Bond: {bond.name}</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Card title="Base Information">
          <div className="grid-3">
            <div><label>ID:</label> <div>{bond.bondId}</div></div>
            <div><label>Name:</label> <div>{bond.name}</div></div>
            <div style={{ gridColumn: '1 / -1' }}><label>Description:</label> <div>{bond.description}</div></div>
            <div>
              <label>Issuer:</label> 
              <div 
                className="text-primary hover:underline cursor-pointer" 
                onClick={() => navigate(`/companies/${bond.issuer.companyId}`)}
              >
                {bond.issuer.companyName}
              </div>
            </div>
            <div><label>ISIN:</label> <div>{bond.isin}</div></div>
            <div><label>State:</label> <div>{bond.state}</div></div>
            <div><label>Burned:</label> <div>{bond.burned ? 'Yes' : 'No'}</div></div>
            <div><label>Guarantee State:</label> <div>{bond.guaranteeState || 'None'}</div></div>
          </div>
        </Card>

        <Card title="Financial Parameters">
          <div className="grid-3">
            <div><label>Bond Count:</label> <div>{bond.bondCount}</div></div>
            <div><label>Nominal Value:</label> <div>{bond.bondNominalValue} {bond.currency}</div></div>
            <div><label>Interest Rate:</label> <div>{bond.interestRate}%</div></div>
            <div><label>Payment Frequency:</label> <div>{bond.paymentFrequency}</div></div>
            <div><label>Issue Date:</label> <div>{bond.issueDate}</div></div>
            <div><label>Maturity Date:</label> <div>{bond.maturityDate}</div></div>
          </div>
        </Card>

        <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))' }}>
          <Card title="Bond Documents">
            <Table 
              data={bond.documents}
              columns={[
                { header: 'File Name', accessor: 'fileName' },
                { header: 'Type', accessor: 'fileType' },
              ]}
            />
          </Card>
          
          <Card title="Marketing Assets">
            <Table 
              data={bond.marketingAssets}
              columns={[
                { header: 'File Name', accessor: 'fileName' },
                { header: 'Type', accessor: 'fileType' },
              ]}
            />
          </Card>

          <Card title="Guarantee Documents">
            <Table 
              data={bond.guaranteeDocuments}
              columns={[
                { header: 'File Name', accessor: 'fileName' },
                { header: 'Type', accessor: 'fileType' },
              ]}
            />
          </Card>
        </div>

        <Card title="Transfer History">
          <Table 
            data={bond.transferHistory}
            onRowClick={(row) => {
              const transactionId = mockTransactionIdByTxHash[row.txHash];
              if (transactionId) {
                navigate(`/transactions/${transactionId}`);
              }
            }}
            columns={[
              {
                header: 'Tx Hash',
                accessor: (row) => {
                  const transactionId = mockTransactionIdByTxHash[row.txHash];
                  return transactionId ? (
                    <span style={{ color: 'var(--color-primary)' }}>{row.txHash}</span>
                  ) : row.txHash;
                },
              },
              { header: 'Date', accessor: 'timestamp' },
              { header: 'From', accessor: 'fromCompanyName' },
              { header: 'To', accessor: 'toCompanyName' },
              { header: 'Amount', accessor: 'amount' },
              { header: 'Price / Unit', accessor: (row) => row.pricePerUnit ? `${row.pricePerUnit} ${row.currency}` : 'N/A' },
              { header: 'Total Fiat', accessor: (row) => row.totalFiatValue ? `${row.totalFiatValue} ${row.currency}` : 'N/A' },
            ]}
          />
        </Card>
      </div>
    </div>
  );
}
