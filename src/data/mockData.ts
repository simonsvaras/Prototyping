// mockData.ts

export const mockPlatformOverview = {
  totalInvestors: 154,
  totalIssuers: 23,
  totalActiveBonds: 45,
  totalDraftBonds: 12,
  totalActiveBondNominalValue: 450000000,
  totalFrozenEntities: 2,
  totalTransactions: 1250,
  totalPartners: 5,
};

export const mockUsers = [
  { 
    id: 'u1', 
    email: 'jan.novak@example.com', 
    identityVerificationState: 'VERIFIED', 
    broker: 'Broker A', 
    companyCount: 2,
    walletAddress: '0x12..34abcd',
    passkeys: [{ id: 'pk1', publicKey: 'mfkwengp234...' }]
  },
  { 
    id: 'u2', 
    email: 'peter.smith@example.com', 
    identityVerificationState: 'PENDING', 
    broker: 'Broker B', 
    companyCount: 0,
    walletAddress: '0x99..00efgh',
    passkeys: []
  },
];

export const mockCompanies = [
  { 
    id: 'c1', 
    name: 'Alpha Corp s.r.o.', 
    brokerName: 'Broker A', 
    amlVerificationState: 'VERIFIED', 
    actingUserName: 'Jan Novak', 
    actingUserId: 'u1',
    isFrozen: false,
    walletAddress: '0x88..77aabb',
    website: 'https://alpha.corp',
    registrationDate: '2020-01-15',
    countryCode: 'CZ',
    ownershipStatus: 'UBO_CLEARED',
    riskScore: 'LOW',
    nextPeriodicCheck: '2027-01-15',
    investorStatus: 'ACTIVE',
    issuerProfile: {
      headcountCategory: 'MICRO',
      annualTurnoverCategory: 'UNDER_2M',
      balanceSheetTotalCategory: 'UNDER_2M',
      scoringStatus: 'VALID',
      scoringGrade: 'A',
      scoringDefaultProbability: 2,
      scoringExpirationDate: '2026-12-31',
      issuerStatus: 'APPROVED'
    },
    bonds: [
      { id: 'b1', name: 'Alpha High Yield 2027', bondCount: 1000, bondNominalValue: 10000, maturityDate: '2027-12-31', guaranteeState: 'SECURED' }
    ],
    transactionHistory: [
      { transactionId: 't1', assetName: 'Alpha High Yield 2027', amount: 50, totalFiatValue: 500000, currency: 'CZK', timestamp: '2026-04-01T10:00:00Z', type: 'BUY_PRIMARY', status: 'SUCCESS' }
    ]
  },
  { 
    id: 'c2', 
    name: 'Beta Solutions a.s.', 
    brokerName: 'Broker A', 
    amlVerificationState: 'PENDING', 
    actingUserName: 'Jan Novak', 
    actingUserId: 'u1',
    isFrozen: false,
    walletAddress: '0x33..44ccdd',
    website: 'https://beta.solutions',
    registrationDate: '2021-06-22',
    countryCode: 'SK',
    ownershipStatus: 'PENDING',
    riskScore: 'MEDIUM',
    nextPeriodicCheck: '2026-06-22',
    investorStatus: null,
    issuerProfile: null,
    bonds: [],
    transactionHistory: []
  },
  { 
    id: 'c3', 
    name: 'Gamma Investments', 
    brokerName: 'Broker B', 
    amlVerificationState: 'REJECTED', 
    actingUserName: 'Peter Smith', 
    actingUserId: 'u2',
    isFrozen: true,
    walletAddress: '0x11..22eeff',
    website: null,
    registrationDate: '2019-11-05',
    countryCode: 'DE',
    ownershipStatus: 'REJECTED',
    riskScore: 'HIGH',
    nextPeriodicCheck: null,
    investorStatus: 'BLOCKED',
    issuerProfile: null,
    bonds: [],
    transactionHistory: []
  },
];

export const mockBonds = [
  { 
    id: 'b1', 
    name: 'Alpha High Yield 2027', 
    description: 'High yield corporate bond issued to fund the expansion of Alpha Corp in European markets.',
    issuerCompanyName: 'Alpha Corp s.r.o.', 
    issuerCompanyId: 'c1',
    isin: 'CZ0001234567',
    state: 'ACTIVE', 
    burned: false,
    bondCount: 1000, 
    bondNominalValue: 10000, 
    currency: 'CZK', 
    interestRate: 6.5,
    issueDate: '2022-12-31',
    maturityDate: '2027-12-31', 
    paymentFrequency: 'ANNUAL',
    isGuaranteed: true,
    guaranteeState: 'SECURED',
    documents: [
      { id: 'd1', documentId: 'doc-001', fileName: 'Terms_and_Conditions.pdf', fileType: 'PDF' },
      { id: 'd2', documentId: 'doc-002', fileName: 'Prospectus_Final.pdf', fileType: 'PDF' }
    ],
    marketingAssets: [
      { id: 'ma1', documentId: 'asset-001', fileName: 'Investor_Deck.pptx', fileType: 'PPTX' }
    ],
    guaranteeDocuments: [
      { id: 'gd1', documentId: 'gdoc-001', fileName: 'Guarantee_Agreement.pdf', fileType: 'PDF' }
    ],
    transferHistory: [
      { transferId: 'tr1', txHash: '0x1a2b...3c4d', timestamp: '2023-01-15T12:00:00Z', fromCompanyName: 'Alpha Corp s.r.o.', toCompanyName: 'Peter Smith', amount: 50, pricePerUnit: 10000, totalFiatValue: 500000, currency: 'CZK' },
      { transferId: 'tr2', txHash: '0x5e6f...7g8h', timestamp: '2023-05-20T09:30:00Z', fromCompanyName: 'Peter Smith', toCompanyName: 'Unknown Wallet', amount: 10, pricePerUnit: null, totalFiatValue: null, currency: null }
    ]
  },
  { 
    id: 'b2', 
    name: 'Beta Green Bond 2030', 
    description: 'Green bond for sustainable energy projects.',
    issuerCompanyName: 'Beta Solutions a.s.', 
    issuerCompanyId: 'c2',
    isin: 'SK0007654321',
    state: 'DRAFT', 
    burned: false,
    bondCount: 5000, 
    bondNominalValue: 1000, 
    currency: 'EUR', 
    interestRate: 4.2,
    issueDate: '2024-01-01',
    maturityDate: '2030-06-30', 
    paymentFrequency: 'SEMI_ANNUAL',
    isGuaranteed: false,
    guaranteeState: null,
    documents: [],
    marketingAssets: [],
    guaranteeDocuments: [],
    transferHistory: []
  },
];

export const mockOrders = [
  { 
    id: 'o1', 
    bondId: 'b1', 
    bondName: 'Alpha High Yield 2027', 
    sellerName: 'Issuer (Alpha)', 
    sellerCompanyId: 'c1',
    buyerCompanyId: 'c2',
    buyerName: 'Beta Solutions a.s.',
    amount: 50, 
    pricePerUnit: 10000,
    type: 'PRIMARY_SUBSCRIPTION', 
    tradeState: 'SETTLED_CASE',
    isSettled: true, 
    isActive: false,
    settlement: {
      transactionId: 't1',
      txHash: '0x1a2b...3c4d',
      timestamp: '2026-04-01T10:00:00Z',
      type: 'BUY_PRIMARY',
      amount: 50,
      pricePerUnit: 10000,
      totalFiatValue: 500000,
      currency: 'CZK',
      status: 'SUCCESS'
    }
  },
  { 
    id: 'o2', 
    bondId: 'b1', 
    bondName: 'Alpha High Yield 2027', 
    sellerName: 'Jan Novak', 
    sellerCompanyId: 'c1',
    buyerCompanyId: null,
    buyerName: null,
    amount: 10, 
    pricePerUnit: 10200,
    type: 'SECONDARY_SELL', 
    tradeState: 'OPEN_OFFER',
    isSettled: false, 
    isActive: true,
    settlement: null
  },
];

export const mockTransactions = [
  { 
    id: 't1', 
    txHash: '0x1a2b...3c4d',
    timestamp: '2026-04-01T10:00:00Z', 
    type: 'BUY_PRIMARY', 
    assetName: 'Alpha High Yield 2027', 
    bondId: 'b1',
    counterpartyName: 'Beta Solutions a.s.', 
    counterpartyId: 'c2',
    amount: 50, 
    pricePerUnit: 10000, 
    totalFiatValue: 500000, 
    currency: 'CZK', 
    status: 'SUCCESS',
    orderId: 'o1'
  },
  { 
    id: 't2', 
    txHash: '0x5e6f...7g8h',
    timestamp: '2026-04-02T14:30:00Z', 
    type: 'TRANSFER', 
    assetName: 'Alpha High Yield 2027', 
    bondId: 'b1',
    counterpartyName: 'Unknown', 
    counterpartyId: null,
    amount: 10, 
    pricePerUnit: null, 
    totalFiatValue: null, 
    currency: null, 
    status: 'SUCCESS',
    orderId: null
  },
];
