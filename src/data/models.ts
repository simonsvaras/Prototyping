export type Currency = 'CZK' | 'EUR';
export type CompanyPreviewType = 'INVESTOR' | 'ISSUER';
export type PartnerStatus = 'ACTIVE' | 'INACTIVE';
export type AmlVerificationStatus = 'VERIFIED' | 'PENDING' | 'REJECTED';
export type BondState = 'ACTIVE' | 'DRAFT' | 'EXPIRED';
export type TxStatus = 'SUCCESS' | 'PENDING' | 'FAILED';
export type TxType =
  | 'ISSUANCE'
  | 'BUY_PRIMARY'
  | 'BUY_SECONDARY'
  | 'SELL_SECONDARY'
  | 'TRANSFER'
  | 'REDEMPTION';
export type PaymentFrequency = 'ANNUAL' | 'SEMI_ANNUAL' | 'QUARTERLY';
export type PaymentOrderType = 'PRIMARY_SUBSCRIPTION' | 'SECONDARY_SELL' | 'SECONDARY_BUY';
export type PaymentOrderTradeState =
  | 'OPEN_OFFER'
  | 'MATCHED_TRADE'
  | 'PENDING_PAYMENT'
  | 'SETTLED_CASE'
  | 'CANCELLED'
  | 'EXPIRED';

export interface PlatformOverviewSummary {
  totalInvestors: number;
  latestInvestors: OverviewCompanyPreviewItem[];
  totalIssuers: number;
  latestIssuers: OverviewCompanyPreviewItem[];
  totalActiveBonds: number;
  latestActiveBonds: OverviewBondPreviewItem[];
  totalDraftBonds: number;
  latestDraftBonds: OverviewBondPreviewItem[];
  totalActiveBondNominalValue: number;
  totalFrozenEntities: number;
  totalTransactions: number;
  latestTransactions: OverviewTransactionPreviewItem[];
  totalPartners: number;
  latestPartners: OverviewPartnerPreviewItem[];
}

export interface OverviewCompanyPreviewItem {
  companyId: string;
  name: string;
  brokerName: string;
  createdAt: string | null;
  companyType: CompanyPreviewType;
}

export interface OverviewBondPreviewItem {
  bondId: string;
  name: string;
  issuerName: string;
  state: BondState;
  bondNominalValue: number;
  currency: Currency;
  createdAt: string | null;
}

export interface OverviewTransactionPreviewItem {
  transactionId: string;
  timestamp: string;
  type: TxType;
  assetName: string;
  counterpartyName: string;
  amount: number;
  currency: Currency | null;
  status: TxStatus;
}

export interface OverviewPartnerPreviewItem {
  partnerId: string;
  legalName: string;
  status: PartnerStatus;
  primaryContactEmail: string | null;
  createdAt: string | null;
}

export interface CompanyListItem {
  companyId: string;
  name: string;
  brokerId: string | null;
  brokerName: string | null;
  amlVerificationState: AmlVerificationStatus;
  actingUserId: string | null;
  actingUserName: string | null;
  isFrozen: boolean;
}

export interface CompanyDetail {
  companyId: string;
  name: string;
  actingUser: CompanyActingUserRef | null;
  broker: CompanyBrokerRef | null;
  walletAddress: string;
  website: string | null;
  registrationDate: string | null;
  countryCode: string | null;
  ownershipStatus: string | null;
  amlVerificationState: AmlVerificationStatus;
  riskScore: string | null;
  nextPeriodicCheck: string | null;
  investorProfile: CompanyInvestorProfile | null;
  issuerProfile: CompanyIssuerProfile | null;
  issuedBonds: CompanyBondSummary[];
  transactionHistory: CompanyTransactionSummary[];
}

export interface CompanyActingUserRef {
  userId: string;
  email: string | null;
  displayName: string | null;
}

export interface CompanyBrokerRef {
  brokerId: string;
  brokerName: string;
  brokerDetailAvailable: boolean;
}

export interface CompanyInvestorProfile {
  investorStatus: string;
}

export interface CompanyIssuerProfile {
  headcountCategory: string | null;
  annualTurnoverCategory: string | null;
  balanceSheetTotalCategory: string | null;
  scoringStatus: string | null;
  scoringGrade: string | null;
  scoringDefaultProbability: number | null;
  scoringExpirationDate: string | null;
  issuerStatus: string | null;
}

export interface CompanyBondSummary {
  bondId: string;
  name: string;
  bondCount: number;
  bondNominalValue: number;
  maturityDate: string;
  guaranteeState: string | null;
}

export interface CompanyTransactionSummary {
  transactionId: string;
  assetName: string;
  amount: number;
  totalFiatValue: number | null;
  currency: Currency | null;
  timestamp: string;
  type: TxType;
  status: TxStatus;
}

export interface UserListItem {
  userId: string;
  email: string;
  identityVerificationState: string;
  brokerId: string | null;
  brokerName: string | null;
  companyCount: number;
}

export interface UserDetail {
  userId: string;
  email: string;
  walletAddress: string;
  identityVerificationState: string;
  broker: UserBrokerRef | null;
  passkeys: UserPasskeyItem[];
  companies: UserCompanySummary[];
}

export interface UserBrokerRef {
  brokerId: string;
  brokerName: string;
}

export interface UserPasskeyItem {
  passkeyPublicKey: string;
}

export interface UserCompanySummary {
  companyId: string;
  companyName: string;
  companyWalletAddress: string;
  brokerName: string | null;
  amlVerificationState: AmlVerificationStatus;
  isFrozen: boolean;
}

export interface BondListItem {
  bondId: string;
  name: string;
  issuerCompanyId: string;
  issuerCompanyName: string;
  state: BondState;
  bondCount: number;
  bondNominalValue: number;
  currency: Currency;
  maturityDate: string;
  isGuaranteed: boolean;
  guaranteeState: string | null;
}

export interface BondDetail {
  bondId: string;
  name: string;
  description: string | null;
  issuer: BondIssuerRef;
  isin: string;
  state: BondState;
  burned: boolean;
  guaranteeState: string | null;
  bondCount: number;
  bondNominalValue: number;
  currency: Currency;
  interestRate: number;
  issueDate: string;
  maturityDate: string;
  paymentFrequency: PaymentFrequency;
  documents: BondDocumentItem[];
  marketingAssets: BondMarketingAssetItem[];
  guaranteeDocuments: BondGuaranteeDocumentItem[];
  transferHistory: BondTransferSummary[];
}

export interface BondIssuerRef {
  companyId: string;
  companyName: string;
  brokerId: string | null;
  brokerName: string | null;
  walletAddress: string | null;
}

export interface BondDocumentItem {
  id: string;
  bondId: string;
  documentId: string;
  fileName: string;
  fileType: string;
}

export interface BondMarketingAssetItem {
  id: string;
  bondId: string;
  documentId: string;
  fileName: string;
  fileType: string;
}

export interface BondGuaranteeDocumentItem {
  id: string;
  bondId: string;
  documentId: string;
  fileName: string;
  fileType: string;
}

export interface BondTransferSummary {
  transferId: string;
  txHash: string;
  timestamp: string;
  fromWalletAddress: string | null;
  fromCompanyId: string | null;
  fromCompanyName: string | null;
  toWalletAddress: string | null;
  toCompanyId: string | null;
  toCompanyName: string | null;
  amount: number;
  pricePerUnit: number | null;
  totalFiatValue: number | null;
  currency: Currency | null;
}

export interface PaymentOrderListItem {
  orderId: string;
  bondId: string;
  bondName: string | null;
  sellerName: string;
  amount: number;
  orderType: PaymentOrderType;
  isSettled: boolean;
  isActive: boolean;
}

export interface PaymentOrderDetail {
  orderId: string;
  bondId: string;
  bondName: string | null;
  amount: number;
  pricePerUnit: number | null;
  orderType: PaymentOrderType;
  tradeState: PaymentOrderTradeState;
  issuerCompany: PaymentCompanyRef | null;
  sellerCompany: PaymentCompanyRef | null;
  buyerCompany: PaymentCompanyRef | null;
  settlement: PaymentOrderSettlementRef | null;
}

export interface PaymentCompanyRef {
  companyId: string | null;
  companyName: string | null;
  walletAddress: string | null;
  detailAvailable: boolean;
}

export interface PaymentOrderSettlementRef {
  transactionId: string;
  txHash: string;
  timestamp: string;
  type: TxType;
  amount: number;
  pricePerUnit: number | null;
  totalFiatValue: number | null;
  currency: Currency | null;
  status: TxStatus;
}

export interface TransactionListItem {
  transactionId: string;
  timestamp: string;
  type: TxType;
  assetName: string;
  counterpartyName: string;
  amount: number;
  pricePerUnit: number | null;
  totalFiatValue: number | null;
  currency: Currency | null;
  status: TxStatus;
}

export interface TransactionDetail {
  transactionId: string;
  txHash: string;
  timestamp: string;
  type: TxType;
  status: TxStatus;
  counterpartyName: string;
  assetName: string;
  amount: number;
  pricePerUnit: number | null;
  totalFiatValue: number | null;
  currency: Currency | null;
  bond: TransactionBondRef | null;
  company: PaymentCompanyRef | null;
  relatedOrder: TransactionOrderRef | null;
}

export interface TransactionBondRef {
  bondId: string | null;
  bondName: string | null;
  bondDetailAvailable: boolean;
}

export interface TransactionOrderRef {
  orderId: string | null;
  orderType: PaymentOrderType | null;
  orderDetailAvailable: boolean;
}
