import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Card } from '../components/Card';
import { Table } from '../components/Table';
import { mockCompanies } from '../data/mockData';

export function CompanyDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const company = mockCompanies.find(c => c.id === id);

  if (!company) {
    return <div>Company not found</div>;
  }

  return (
    <div>
      <div className="page-header" style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <button onClick={() => navigate(-1)} className="action-btn" style={{ padding: '0.5rem 1rem' }}>Back</button>
        <h1 className="page-title" style={{ margin: 0 }}>Company: {company.name}</h1>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
        <Card title="Base Information">
          <div className="grid-3">
            <div><label>ID:</label> <div>{company.id}</div></div>
            <div><label>Name:</label> <div>{company.name}</div></div>
            <div>
              <label>Acting User:</label> 
              <div 
                className="text-primary hover:underline cursor-pointer" 
                onClick={() => navigate(`/users/${company.actingUserId}`)}
              >
                {company.actingUserName}
              </div>
            </div>
            <div><label>Broker:</label> <div>{company.brokerName}</div></div>
            <div><label>Wallet Address:</label> <div>{company.walletAddress}</div></div>
            <div><label>Website:</label> <div>{company.website || 'N/A'}</div></div>
            <div><label>Registration Date:</label> <div>{company.registrationDate}</div></div>
            <div><label>Country Code:</label> <div>{company.countryCode}</div></div>
            <div><label>Ownership Status:</label> <div>{company.ownershipStatus}</div></div>
          </div>
        </Card>

        <Card title="Compliance Information">
          <div className="grid-3">
            <div><label>AML Verification:</label> <div>{company.amlVerificationState}</div></div>
            <div><label>Risk Score:</label> <div>{company.riskScore}</div></div>
            <div><label>Next Periodic Check:</label> <div>{company.nextPeriodicCheck || 'N/A'}</div></div>
            <div><label>Frozen:</label> <div>{company.isFrozen ? 'Yes' : 'No'}</div></div>
          </div>
        </Card>

        {company.investorStatus && (
          <Card title="Investor Profile">
            <div><label>Investor Status:</label> <div>{company.investorStatus}</div></div>
          </Card>
        )}

        {company.issuerProfile && (
          <Card title="Issuer Profile">
            <div className="grid-3">
              <div><label>Headcount:</label> <div>{company.issuerProfile.headcountCategory}</div></div>
              <div><label>Turnover:</label> <div>{company.issuerProfile.annualTurnoverCategory}</div></div>
              <div><label>Balance Sheet:</label> <div>{company.issuerProfile.balanceSheetTotalCategory}</div></div>
              <div><label>Scoring Status:</label> <div>{company.issuerProfile.scoringStatus}</div></div>
              <div><label>Scoring Grade:</label> <div>{company.issuerProfile.scoringGrade}</div></div>
              <div><label>Default Probability:</label> <div>{company.issuerProfile.scoringDefaultProbability}%</div></div>
              <div><label>Issuer Status:</label> <div>{company.issuerProfile.issuerStatus}</div></div>
            </div>
          </Card>
        )}

        <Card title="Associated Bonds">
          <Table 
            data={company.bonds}
            columns={[
              { header: 'Bond Name', accessor: 'name' },
              { header: 'Count', accessor: 'bondCount' },
              { header: 'Nominal Value', accessor: 'bondNominalValue' },
              { header: 'Maturity', accessor: 'maturityDate' },
              { header: 'Guarantee', accessor: 'guaranteeState' },
            ]}
          />
        </Card>

        <Card title="Transaction History (Investor)">
          <Table 
            data={company.transactionHistory}
            columns={[
              { header: 'Transaction ID', accessor: 'transactionId' },
              { header: 'Type', accessor: 'type' },
              { header: 'Asset Name', accessor: 'assetName' },
              { header: 'Amount', accessor: 'amount' },
              { header: 'Total Value', accessor: (row) => `${row.totalFiatValue} ${row.currency}` },
              { header: 'Date', accessor: 'timestamp' },
              { header: 'Status', accessor: 'status' },
            ]}
          />
        </Card>
      </div>
    </div>
  );
}
