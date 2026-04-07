## Účel modulu

Monitoring je read-only backoffice modul, který umožňuje operátorovi sledovat stav všech klíčových entit, procesů a transakcí na platformě bez možnosti provádět zásahy.

## Vymezení scope

### In-Scoupe

- Zobrazení users (investors/issuers)
- Zobrazení companies
- Zobrazení  bondů / issuance
- Zobrazení payments / settlements
- Zobrazení nahraných dokumentů (marketing asset, bond document, guarantee document)
- Filtrace, vyhledávání
- Zobrazení vazeb mezi entitami

### Out of Scope

- Editace entit
- Schvalování issuance
- Zásahy do plateb a procesů
- Risk management (freeze)

---

## Rozdělení modulu

### Platform overview

#### UC-PO-01 Zobrazit souhrnný stav platformy**:**

Admin otevře úvodní přehled platformy a zobrazí si základní souhrnné informace o aktuálním stavu systému

**Výsledek:**

Admin získá okamžitý high-level přehled o stavu celé platformy a může se rozhodnout, do které detailní monitorovací oblasti se potřebuje prokliknout dál.

**Admin chce vidět:**

- celkový počet a náhled posledních vytvořených investorů
- celkový počet a náhled  posledních vytvořených issuerů
- celkový počet aktivních bondů na platformě a jejich náhled posledních vytvořených
- celkový počet bondů v draftu a jejich náhled  posledních vytvořených
- celkovou nominální hodnotu aktivních bondů
- počet entit ve stavu frozen
- celkový počet transakcí na platformě a náhled posledních vytvořených
- celkový počet partnerů a náhled  posledních vytvořených

### Users & Companies

#### **UC-UC-01 Zobrazit seznam company**

Admin zobrazí seznam všech společností na platformě. Seznam slouží jako základní přehled firem evidovaných v systému a jejich aktuálního stavu.

**Pro každou company v seznamu admin uvidí:**

- Jméno
- Brokera
- AML verification state
- Jméno jednatele
- Freeze state

**Výsledek:**

Admin získá základní přehled všech společností a může otevřít detail konkrétní company.

#### **UC-UC-02 Zobrazit detail company**

Admin otevře detail konkrétní společnosti a zobrazí si její úplný profil, statusy a navázané entity.

**Sekce 1: Základní informace:**

- id
- Jméno
- Jméno jednatele
- Jméno brokera
- Adresa walletky
- Website
- Datum registrace
- Country code
- Owner ship status

**Sekce 2: Compliance informace**

- AML verification state
- risk score
- next periodic check

**Sekce 3: Investor info (pokud existuje)**

- Investor statu

**Sekce 4: Issuer info (pokud existuje)**

- Headcount category
- Annual turnover category
- Balance sheet total category
- Scoring status
- Scoring grade
- Scoring default probability
- Scoring expiration date
- Issuer stastus

**Sekce 5: Bondy společnosti (pokud existují)**

Pokud existují bondy emitované touto společností, admin uvidí seznam bondů se základním přehledem:

- Jméno
- Počet
- Nominální hodnotu
- Maturity date
- Stav garance

**Sekce 6: Historie transakcí investora** 

- Asset name
- Amount
- Celková částka

**Výsledek:**

Admin získá kompletní read-only pohled na firmu a může se prokliknout na detail jednatele nebo detail bondu.

#### **UC-UC-03 Zobrazit seznam uživatelů**

Admin zobrazí seznam všech uživatelů na platformě. Seznam slouží jako základní přehled osob evidovaných v systému.

**Pro každého uživatele ze seznamu admin uvidí** 

- Email
- Identity verification state
- Broker
- Počet companies

**Výsledek**

Admin získá základní přehled všech uživatelů a může otevřít detail konkrétního usera.

#### **UC-UC-04 Zobrazit detail uživatele**

Admin otevře detail konkrétního uživatele a zobrazí si jeho identitu, stav a navázané firmy.
**Sekce 1: Základní informace**

- id
- email
- wallet address
- Identity verification state
- broker

**Sekce 2: Passkeys** 
Pokud existují `passkeys`, admin uvidí:

- passkey_public_key

**Sekce 3: Seznam company**

Admin uvidí všechny firmy, ke kterým je user jednatel:

- Jméno compady
- wallet addresu company
- broker
- AML verification state
- Freeze state

**Výsledek:**

Admin získá kompletní read-only pohled na uživatele a může se prokliknout na detail firmy.

#### **UC-UC-05 Navigace mezi vazbami**

Admin se může pohybovat mezi navázanými entitami v rámci detailních stránek.

**Definované prokliky:**

Z detailu company:

- na detail acting usera
- na detail bondu
- na detail brokera
- Na detail transakce
- Na detaile orderu

Z detailu usera:

- na detail company

**Výsledek**

Admin může přirozeně sledovat vztahy mezi entitami bez nutnosti ručně vyhledávat další objekt.

#### **UC-UC-06 Filtrování**

Admin filtruje seznamy company a userů podle zadaných kritérií, aby rychle našel relevantní entity.

**Podporované filtry v seznamu company:**

- Jméno
- Wallet adressy
- Broker
- aml_verification_state
- issuer profile exists: yes / no
- investor profile exists: yes / no
- bonds exist: yes / no
- frozen: yes / no

**Podporované filtry v seznamu userů:**

- id
- Emila
- wallet address
- broker
- identity_verification_state
- has company relation: yes / no
- is acting user: yes / no
- has passkey: yes / no

**Výsledek:**

Admin si zobrazí pouze tu část entit, která odpovídá zadaným kritériím.

### Assets & Issuance

#### **UC-AI-01 Zobrazení seznam bondů / issuance**

Admin zobrazí seznam všech bondů evidovaných na platformě. Seznam slouží jako základní přehled assetů a issuance případů.
**Admin v seznamu uvidí:**

- jméno
- issuer
- state
- počet bondů
- nominální hodnota
- maturity date

#### UC-AI-02 Detail bondu / issuance

Admin otevře detail konkrétního bondu a zobrazí si jeho úplný issuance profil, stav a navázané entity.
****

**Sekce 1: Základní informace**

Admin uvidí:

- jméno
- popis
- issuer (company)
- isin
- state
- burned
- stav garance

**Sekce 2: Finanční paramentry**

- počet bondů
- nominální hodnota
- měna
- úrok
- datum vydání
- maturity date
- Frekvence plateb

**Sekce 3: Bond documents**

Pokud existují bond_documents, admin uvidí seznam:

- id
- bond_id
- document_id
- file_name
- file_type

**Sekce 4: Bond marketing assets**

Pokud existují bond_document_uploads, admin uvidí seznam:

- id
- bond_id
- checksum_sha256
- content_length
- file_type
- file_name

**Sekce 5: Bond guarantee documents**

Pokud existují bond_guarantee_documents, admin uvidí seznam:

- id
- bond_id
- document_id
- file_name
- file_type

**Sekce 6: Historie transferů**

- From
- To
- Amount
- Price
- Total
- Fiat value

**Výsledek**

Admin získá úplný přehled o scoringu a jeho kontextu vůči issuerovi a jeho assetům.

#### UC-AI-03 Navigace mezi vazbami

Admin se může pohybovat mezi navázanými entitami v rámci detailních stránek.

**Definované prokliky**

Z detailu bondu:

- Na detail issuer company
- Na konkrétní settlement

**Výsledek**

Admin může přirozeně sledovat vztahy mezi assetem, issuerem a scoringem bez nutnosti ručně hledat další objekt.

#### UC-AI-06 Filtrování

Admin filtruje seznamy bondů a scoringů podle zadaných kritérií, aby rychle našel relevantní issuance případy.

**Filtrování v seznamu bondů:**

- Název
- Issuer
- Má bond garanci Ano / ne
- Stav

### Payments & Settlements

> **Payment order = záměr obchodovat**
> 

> **Settlement = skutečné provedení obchodu**
> 

#### UC-PS-01 Seznam payment orders

Admin zobrazí seznam orderů a market nabídek evidovaných v Payment service. Seznam slouží jako základní přehled obchodních případů, které čekají na payment, settlement nebo již byly dokončeny.

**Admin v seznamu uvidí:**

- Order ID
- BondId
- Bond Name
- Seller name
- amount
- typ orderu:
    - primary subscription
    - secondary sell offer
    - secondary buy / trade
- informaci, zda již došlo k settlementu
- informaci, zda je order aktivní nebo uzavřený

#### UC-PS-02 Detail payment orderu

Admin otevře detail konkrétního orderu nebo dealu a zobrazí si jeho obchodní a settlement kontext.

**Sekce 1: Základní informace o orderu**

- Order ID
- Bond ID
- Bond Name
- Amount
- Price per Unit

**Sekce 2: Obchodní kontext**

- vazbu na issuer / seller / buyer, pokud je dostupná z navázaných služeb

**Sekce 3: Settlement kontext:**

- txHash
- timestamp
- type
- amount
- pricePerUnit
- totalFiatValue
- currency
- status

### 

#### UC-PS-03 Seznam transakcí / settlement historie

**Popis:**

Admin zobrazí seznam historických transakcí a settlement záznamů evidovaných v Payment service. Seznam slouží jako hlavní přehled dokončených, neúspěšných nebo čekajících payment případů.

Pro každou transakci uvidí:

- id
- timestamp
- type
- assetName
- counterpartyName
- amount
- pricePerUnit
- totalFiatValue
- currency
- status

To přímo odpovídá objektu `TRANSACTION_RECORD`.

#### UC-PS-04 Detail transakce / settlementu

Admin otevře detail konkrétní transakce a zobrazí si její kompletní payment a settlement kontext.

**Sekce 1: Základní informace**

Admin uvidí:

- id
- txHash
- timestamp
- type
- status
- counterpartyName
- Stav transakce:
    - Pending
    - Success
    - Failed

**Sekce 2: Typ transakce**

Admin uvidí, zda jde o:

- `ISSUANCE`
- `BUY_PRIMARY`
- `BUY_SECONDARY`
- `SELL_SECONDARY`
- `TRANSFER`
- `REDEMPTION`

#### UC-PS-04 Navigace mezi vazbami

Admin se může pohybovat mezi navázanými entitami v rámci detailních stránek payment a settlement oblasti.

### Definované prokliky

Ze seznamu orderů:

- na detail orderu / dealu
- na detail bondu

Z detailu orderu:

- na detail bondu
- na detail navázané transakce

Ze seznamu transakcí:

- na detail transakce
- na detail bondu, pokud je bond identifikovatelný
- na detail company, pokud je protistrana identifikovatelná

Z detailu transakce:

- na detail bondu
- na detail company / counterparty
- na detail orderu, pokud existuje vazba

### Alerts

---

## Datové struktury

### Platform Overview - Datové struktury

#### 1.1 `PlatformOverviewSummary`

**Účel:**

Souhrnný objekt pro úvodní dashboard monitoringu.

**Pole:**

- `totalInvestors: Integer`
- `latestInvestors: List<OverviewCompanyPreviewItem>`
- `totalIssuers: Integer`
- `latestIssuers: List<OverviewCompanyPreviewItem>`
- `totalActiveBonds: Integer`
- `latestActiveBonds: List<OverviewBondPreviewItem>`
- `totalDraftBonds: Integer`
- `latestDraftBonds: List<OverviewBondPreviewItem>`
- `totalActiveBondNominalValue: Decimal`
- `totalFrozenEntities: Integer`
- `totalTransactions: Integer`
- `latestTransactions: List<OverviewTransactionPreviewItem>`
- `totalPartners: Integer`
- `latestPartners: List<OverviewPartnerPreviewItem>`

**Zdroj dat:**

- Registry service: companies, bonds, company statusy, broker vazby
- Payment service: transactions
- Partner service: partners/brokers

**Použití v UC:**

- UC-PO-01

---

#### 1.2 `OverviewCompanyPreviewItem`

**Účel:**

Krátký náhled company na dashboardu.

**Pole:**

- `companyId: UUID`
- `name: String`
- `brokerName: String`
- `createdAt: Timestamp | null`
- `companyType: Enum<COMPANY_PREVIEW_TYPE>`
    - `INVESTOR`
    - `ISSUER`

**Zdroj dat:**

- Registry service

**Použití v UC:**

- UC-PO-01

---

#### 1.3 `OverviewBondPreviewItem`

**Účel:**

Krátký náhled bondu na dashboardu.

**Pole:**

- `bondId: UUID`
- `name: String`
- `issuerName: String`
- `state: Enum<BOND_STATE>`
- `bondNominalValue: Decimal`
- `currency: Enum<CURRENCY>`
- `createdAt: Timestamp | null`

**Zdroj dat:**

- Registry service

**Použití v UC:**

- UC-PO-01

---

#### 1.4 `OverviewTransactionPreviewItem`

**Účel:**

Krátký náhled transakce na dashboardu.

**Pole:**

- `transactionId: UUID`
- `timestamp: Timestamp`
- `type: Enum<TX_TYPE>`
- `assetName: String`
- `counterpartyName: String`
- `amount: Integer`
- `currency: Enum<CURRENCY>`
- `status: Enum<TX_STATUS>`

**Zdroj dat:**

- Payment service `TRANSACTION_RECORD`

**Použití v UC:**

- UC-PO-01

---

#### 1.5 `OverviewPartnerPreviewItem`

**Účel:**

Krátký náhled partnera/brokera na dashboardu.

**Pole:**

- `partnerId: UUID`
- `legalName: String`
- `status: Enum<PARTNER_STATUS>`
- `primaryContactEmail: String | null`
- `createdAt: Timestamp | null`

**Zdroj dat:**

- Partner service

**Použití v UC:**

- UC-PO-01

### User & Comapanies - Datové struktury

#### 2.1 `CompanyListItem`

**Účel:**

Jedna položka v seznamu company.

**Pole:**

- `companyId: UUID`
- `name: String`
- `brokerId: UUID | null`
- `brokerName: String | null`
- `amlVerificationState: AML_VERIFICATION_STATUS`
- `actingUserId: UUID | null`
- `actingUserName: String | null`
- `isFrozen: Boolean`

**Poznámka:**

`isFrozen` je odvozený view atribut z `frozenUntil`.

**Zdroj dat:**

- Registry service (`companies`, vazba na acting usera, brokera)

**Použití v UC:**

- UC-UC-01

---

#### 2.2 `CompanyDetail`

**Účel:**

Kompletní detail company v read-only monitoringu.

**Pole:**

- `companyId: UUID`
- `name: String`
- `actingUser: CompanyActingUserRef | null`
- `broker: CompanyBrokerRef | null`
- `walletAddress: String`
- `website: String | null`
- `registrationDate: Date | null`
- `countryCode: COUNTRY_CODE | null`
- `ownershipStatus: OWNERSHIP_STATUS | null`
- `amlVerificationState: AML_VERIFICATION_STATUS`
- `riskScore: RISK_SCORE | null`
- `nextPeriodicCheck: Timestamp | null`
- `investorProfile: CompanyInvestorProfile | null`
- `issuerProfile: CompanyIssuerProfile | null`
- `issuedBonds: List<CompanyBondSummary>`
- `transactionHistory: List<CompanyTransactionSummary>`

**Zdroj dat:**

- Registry service: company + issuer/investor profil + bond vazby
- Payment service: transaction history na company

**Použití v UC:**

- UC-UC-02

---

#### 2.3 `CompanyActingUserRef`

**Účel:**

Reference na jednatele v detailu company.

**Pole:**

- `userId: UUID`
- `email: String | null`
- `displayName: String | null`

**Zdroj dat:**

- Registry service

**Použití v UC:**

- UC-UC-02
- UC-UC-05

---

### 2.4 `CompanyBrokerRef`

**Účel:**

Reference na brokera v detailu company.

**Pole:**

- `brokerId: UUID`
- `brokerName: String`
- `brokerDetailAvailable: Boolean`

**Zdroj dat:**

- Registry / Partner service

**Použití v UC:**

- UC-UC-02
- UC-UC-05

---

#### 2.5 `CompanyInvestorProfile`

**Účel:**

Investor-specific data firmy.

**Pole:**

- `investorStatus: String`

**Zdroj dat:**

- Registry service `investor_details`

**Použití v UC:**

- UC-UC-02

---

#### 2.6 `CompanyIssuerProfile`

**Účel:**

Issuer-specific data firmy včetně aktuálního scoring kontextu.

**Pole:**

- `headcountCategory: HEADCOUNT_CATEGORY | null`
- `annualTurnoverCategory: TURNOVER_CATEGORY | null`
- `balanceSheetTotalCategory: BALANCE_SHEET_CATEGORY | null`
- `scoringStatus: String | null`
- `scoringGrade: SCORING_GRADE | null`
- `scoringDefaultProbability: Integer | null`
- `scoringExpirationDate: Timestamp | null`
- `issuerStatus: String | null`

**Zdroj dat:**

- Registry service: `issuer_details` + current scoring

**Použití v UC:**

- UC-UC-02

---

#### 2.7 `CompanyBondSummary`

**Účel:**

Zkrácený bond zobrazený v detailu company.

**Pole:**

- `bondId: UUID`
- `name: String`
- `bondCount: Integer`
- `bondNominalValue: Decimal`
- `maturityDate: Timestamp`
- `guaranteeState: String | null`

**Zdroj dat:**

- Registry service `bonds`

**Použití v UC:**

- UC-UC-02
- UC-UC-05

---

#### 2.8 `CompanyTransactionSummary`

**Účel:**

Jedna položka transaction history v detailu company.

**Pole:**

- `transactionId: UUID`
- `assetName: String`
- `amount: Integer`
- `totalFiatValue: Decimal | null`
- `currency: Enum<CURRENCY> | null`
- `timestamp: Timestamp`
- `type: Enum<TX_TYPE>`
- `status: Enum<TX_STATUS>`

**Zdroj dat:**

- Payment service `TRANSACTION_RECORD`

**Použití v UC:**

- UC-UC-02
- UC-UC-05

---

#### 2.9 `UserListItem`

**Účel:**

Jedna položka v seznamu uživatelů.

**Pole:**

- `userId: UUID`
- `email: String`
- `identityVerificationState: String`
- `brokerId: UUID | null`
- `brokerName: String | null`
- `companyCount: Integer`

**Zdroj dat:**

- Registry service `users` + company vazby

**Použití v UC:**

- UC-UC-03

---

#### 2.10 `UserDetail`

**Účel:**

Kompletní detail uživatele v read-only monitoringu.

**Pole:**

- `userId: UUID`
- `email: String`
- `walletAddress: String`
- `identityVerificationState: String`
- `broker: UserBrokerRef | null`
- `passkeys: List<UserPasskeyItem>`
- `companies: List<UserCompanySummary>`

**Zdroj dat:**

- Registry service `users`, `passkeys`, company vazby

**Použití v UC:**

- UC-UC-04

---

#### 2.11 `UserBrokerRef`

**Účel:**

Reference na brokera v detailu usera.

**Pole:**

- `brokerId: UUID`
- `brokerName: String`

**Zdroj dat:**

- Registry / Partner service

**Použití v UC:**

- UC-UC-04

---

#### 2.12 `UserPasskeyItem`

**Účel:**

Jedna passkey položka v detailu usera.

**Pole:**

- `passkeyPublicKey: String`

**Zdroj dat:**

- Registry service `passkeys`

**Použití v UC:**

- UC-UC-04

---

#### 2.13 `UserCompanySummary`

**Účel:**

Zkrácená company reference v detailu usera.

**Pole:**

- `companyId: UUID`
- `companyName: String`
- `companyWalletAddress: String`
- `brokerName: String | null`
- `amlVerificationState: AML_VERIFICATION_STATUS`
- `isFrozen: Boolean`

**Zdroj dat:**

- Registry service `companies`

**Použití v UC:**

- UC-UC-04
- UC-UC-05

---

#### 2.14 `CompanyFilters`

**Účel:**

Filtry pro seznam company.

**Pole:**

- `name: String | null`
- `walletAddress: String | null`
- `brokerId: UUID | null`
- `amlVerificationState: AML_VERIFICATION_STATUS | null`
- `hasIssuerProfile: Boolean | null`
- `hasInvestorProfile: Boolean | null`
- `hasBonds: Boolean | null`
- `isFrozen: Boolean | null`

**Zdroj dat:**

- Monitoring FE filter model

**Použití v UC:**

- UC-UC-06

---

#### 2.15 `UserFilters`

**Účel:**

Filtry pro seznam userů.

**Pole:**

- `userId: UUID | null`
- `email: String | null`
- `walletAddress: String | null`
- `brokerId: UUID | null`
- `identityVerificationState: String | null`
- `hasCompanyRelation: Boolean | null`
- `isActingUser: Boolean | null`
- `hasPasskey: Boolean | null`

**Zdroj dat:**

- Monitoring FE filter model

**Použití v UC:**

- UC-UC-06

### Assets & Issuance - Datové struktury

#### 3.1 `BondListItem`

**Účel:**

Jedna položka v seznamu bondů / issuance.

**Pole:**

- `bondId: UUID`
- `name: String`
- `issuerCompanyId: UUID`
- `issuerCompanyName: String`
- `state: BOND_STATE`
- `bondCount: Integer`
- `bondNominalValue: Decimal`
- `currency: CURRENCY`
- `maturityDate: Timestamp`
- `isGuaranteed: Boolean`
- `guaranteeState: String | null`

**Zdroj dat:**

- Registry service `bonds` + vazba na company/issuer

**Použití v UC:**

- UC-AI-01

---

#### 3.2 `BondDetail`

**Účel:**

Kompletní detail bondu / issuance v read-only monitoringu.

**Pole:**

- `bondId: UUID`
- `name: String`
- `description: String | null`
- `issuer: BondIssuerRef`
- `isin: String`
- `state: BOND_STATE`
- `burned: Boolean`
- `guaranteeState: String | null`
- `bondCount: Integer`
- `bondNominalValue: Decimal`
- `currency: CURRENCY`
- `interestRate: Decimal`
- `issueDate: Timestamp`
- `maturityDate: Timestamp`
- `paymentFrequency: PAYMENT_FREQUENCY`
- `documents: List<BondDocumentItem>`
- `marketingAssets: List<BondMarketingAssetItem>`
- `guaranteeDocuments: List<BondGuaranteeDocumentItem>`
- `transferHistory: List<BondTransferSummary>`

**Zdroj dat:**

- Registry service: bond metadata + final documents/assets/guarantee documents
- Indexer + Payment service: transfer history kompozitně přes `txHash`

**Použití v UC:**

- UC-AI-02

---

#### 3.3 `BondIssuerRef`

**Účel:**

Reference na issuer company v detailu bondu.

**Pole:**

- `companyId: UUID`
- `companyName: String`
- `brokerId: UUID | null`
- `brokerName: String | null`
- `walletAddress: String | null`

**Zdroj dat:**

- Registry service company + vazba bond → issuer/company

**Použití v UC:**

- UC-AI-02
- UC-AI-03

---

#### 3.4 `BondDocumentItem`

**Účel:**

Jedna finální bond document položka v detailu bondu.

**Pole:**

- `id: UUID`
- `bondId: UUID`
- `documentId: UUID | String`
- `fileName: String`
- `fileType: BOND_DOCUMENT_FILE_TYPE`

**Zdroj dat:**

- Registry service `bond_documents` / GET bond documents

**Použití v UC:**

- UC-AI-02

---

#### 3.5 `BondMarketingAssetItem`

**Účel:**

Jedna finální marketing asset položka v detailu bondu.

**Pole:**

- `id: UUID`
- `bondId: UUID`
- `documentId: UUID | String`
- `fileName: String`
- `fileType: MARKETING_ASSET_FILE_TYPE`

**Zdroj dat:**

- Registry service `bond_marketing_assets` / GET marketing assets

**Použití v UC:**

- UC-AI-02

---

#### 3.6 `BondGuaranteeDocumentItem`

**Účel:**

Jedna finální guarantee document položka v detailu bondu.

**Pole:**

- `id: UUID`
- `bondId: UUID`
- `documentId: UUID | String`
- `fileName: String`
- `fileType: String`

**Zdroj dat:**

- Registry service guarantee documents model / guarantee document endpoints

**Použití v UC:**

- UC-AI-02

---

#### 3.7 `BondTransferSummary`

**Účel:**

Jedna položka historie transferů konkrétního bondu.

**Pole:**

- `transferId: UUID | String`
- `txHash: String`
- `timestamp: Timestamp`
- `fromWalletAddress: String | null`
- `fromCompanyId: UUID | null`
- `fromCompanyName: String | null`
- `toWalletAddress: String | null`
- `toCompanyId: UUID | null`
- `toCompanyName: String | null`
- `amount: Integer`
- `pricePerUnit: Decimal | null`
- `totalFiatValue: Decimal | null`
- `currency: CURRENCY | null`

**Poznámka:**

> Historie transferů bondu není sourced pouze z jedné služby. Ownership movement pochází z indexeru, zatímco cenový a fiat settlement kontext je doplněn z Payment service přes `txHash`.
> 

**Kompozitní monitoring view model**:

- on-chain část: indexer (ownership movement)
- fiat část: Payment service mapovaná přes `txHash`

**Zdroj dat:**

- Indexer: převody tokenů daného bondu
- Payment service: transakční kontext přes `txHash`

**Použití v UC:**

- UC-AI-02

---

#### 3.8 `BondFilters`

**Účel:**

Filtry pro seznam bondů.

**Pole:**

- `name: String | null`
- `issuerCompanyId: UUID | null`
- `issuerCompanyName: String | null`
- `hasGuarantee: Boolean | null`
- `state: BOND_STATE | null`

**Zdroj dat:**

- Monitoring FE filter model

**Použití v UC:**

- UC-AI-06

### Payments & Settlements - Datové struktury

#### 4.1 `PaymentOrderListItem`

**Účel:**

Jedna položka v seznamu payment orders / market orders.

**Pole:**

- `orderId: UUID`
- `bondId: UUID`
- `bondName: String | null`
- `sellerName: String`
- `amount: Integer`
- `isSettled: Boolean`
- `isActive: Boolean`

**Zdroj dat:**

- Payment service `MARKET_ORDER`
- případně doplnění `bondName` z Registry service

**Použití v UC:**

- UC-PS-01

---

#### 4.3 `PaymentOrderDetail`

**Účel:**

Kompletní detail payment orderu / dealu v read-only monitoringu.

**Pole:**

- `orderId: UUID`
- `bondId: UUID`
- `bondName: String | null`
- `amount: Integer`
- `pricePerUnit: Decimal | null`
- `orderType: PaymentOrderType`
- `tradeState: PaymentOrderTradeState`
- `issuerCompany: PaymentCompanyRef | null`
- `sellerCompany: PaymentCompanyRef | null`
- `buyerCompany: PaymentCompanyRef | null`
- `settlement: PaymentOrderSettlementRef | null`

**Poznámka:**

`tradeState` je monitoringový view atribut pro pochopení obchodního kontextu.

**Zdroj dat:**

- Payment service
- doplnění company/bond referencí z ostatních modulů/služeb, pokud je dostupné

**Použití v UC:**

- UC-PS-02

---

#### 4.4 `PaymentOrderTradeState`

**Účel:**

Monitoringová business interpretace stavu orderu.

**Hodnoty:**

- `OPEN_OFFER`
- `MATCHED_TRADE`
- `PENDING_PAYMENT`
- `SETTLED_CASE`
- `CANCELLED`
- `EXPIRED`

**Poznámka:**

Tohle není náhrada `ORDER_STATUS`, ale view vrstva pro FE.

**Zdroj dat:**

- mapování nad `ORDER_STATUS`

**Použití v UC:**

- UC-PS-02

---

#### 4.5 `PaymentCompanyRef`

**Účel:**

Reference na company v payment/settlement kontextu.

**Pole:**

- `companyId: UUID | null`
- `companyName: String | null`
- `walletAddress: String | null`
- `detailAvailable: Boolean`

**Zdroj dat:**

- Payment service + případné napojení na Registry service

**Použití v UC:**

- UC-PS-02
- UC-PS-04
- UC-PS-05

---

#### 4.6 `PaymentOrderSettlementRef`

**Účel:**

Reference ze settlement kontextu orderu na konkrétní transakci.

**Pole:**

- `transactionId: UUID`
- `txHash: String`
- `timestamp: Timestamp`
- `type: TX_TYPE`
- `amount: Integer`
- `pricePerUnit: Decimal | null`
- `totalFiatValue: Decimal | null`
- `currency: CURRENCY | null`
- `status: TX_STATUS`

**Zdroj dat:**

- Payment service `TRANSACTION_RECORD`

**Použití v UC:**

- UC-PS-02
- UC-PS-05

---

#### 4.7 `TransactionListItem`

**Účel:**

Jedna položka v seznamu transakcí / settlement historie.

**Pole:**

- `transactionId: UUID`
- `timestamp: Timestamp`
- `type: TX_TYPE`
- `assetName: String`
- `counterpartyName: String`
- `amount: Integer`
- `pricePerUnit: Decimal | null`
- `totalFiatValue: Decimal | null`
- `currency: CURRENCY | null`
- `status: TX_STATUS`

**Zdroj dat:**

- Payment service `TRANSACTION_RECORD`

**Použití v UC:**

- UC-PS-03

---

#### 4.8 `TransactionDetail`

**Účel:**

Kompletní detail transakce / settlementu v read-only monitoringu.

**Pole:**

- `transactionId: UUID`
- `txHash: String`
- `timestamp: Timestamp`
- `type: TX_TYPE`
- `status: TX_STATUS`
- `counterpartyName: String`
- `assetName: String`
- `amount: Integer`
- `pricePerUnit: Decimal | null`
- `totalFiatValue: Decimal | null`
- `currency: CURRENCY | null`
- `bond: TransactionBondRef | null`
- `company: PaymentCompanyRef | null`
- `relatedOrder: TransactionOrderRef | null`

**Zdroj dat:**

- Payment service `TRANSACTION_RECORD`
- vazby na bond/order/company dle dostupnosti v kompozitním monitoringu

**Použití v UC:**

- UC-PS-04
- UC-PS-05

---

#### 4.9 `TransactionBondRef`

**Účel:**

Reference na bond v detailu transakce.

**Pole:**

- `bondId: UUID | null`
- `bondName: String | null`
- `bondDetailAvailable: Boolean`

**Zdroj dat:**

- Payment service + případné obohacení z Registry service

**Použití v UC:**

- UC-PS-04
- UC-PS-05

---

#### 4.10 `TransactionOrderRef`

**Účel:**

Reference na navázaný order v detailu transakce.

**Pole:**

- `orderId: UUID | null`
- `orderType: PaymentOrderType | null`
- `orderDetailAvailable: Boolean`

**Zdroj dat:**

- Payment service / monitoring orchestrace

**Použití v UC:**

- UC-PS-04
- UC-PS-05

---

#### 4.11 `PaymentOrderFilters`

**Účel:**

Filtry pro seznam payment orders.

**Pole:**

- `orderId: UUID | null`
- `bondId: UUID | null`
- `sellerName: String | null`
- `orderType: PaymentOrderType | null`
- `isSettled: Boolean | null`
- `isActive: Boolean | null`

**Zdroj dat:**

- Monitoring FE filter model

**Použití v UC:**

- UC-PS-01

---

#### 4.12 `TransactionFilters`

**Účel:**

Filtry pro seznam transakcí / settlement historie.

**Pole:**

- `transactionId: UUID | null`
- `timestampFrom: Timestamp | null`
- `timestampTo: Timestamp | null`
- `type: TX_TYPE | null`
- `assetName: String | null`
- `counterpartyName: String | null`
- `currency: CURRENCY | null`
- `status: TX_STATUS | null`

**Zdroj dat:**

- Monitoring FE filter model

**Použití v UC:**

- UC-PS-03

---

---

## Popis stránek

### Platform Overview

**Účel:**

Poskytnout administrátorovi rychlý high-level přehled o aktuálním stavu celé platformy a identifikovat oblasti, které vyžadují pozornost.

**Co zobrazuje:**

- celkový počet investorů + náhled posledních vytvořených
- celkový počet issuerů + náhled posledních vytvořených
- celkový počet aktivních bondů + náhled posledních vytvořených
- celkový počet bondů v draftu + náhled posledních vytvořených
- celkovou nominální hodnotu aktivních bondů
- počet entit ve stavu frozen
- celkový počet transakcí + náhled posledních vytvořených
- celkový počet partnerů + náhled posledních vytvořených

**Hlavní filtry:**

- (MVP) žádné
- (rozšíření) časové období

**Hlavní akce:**

- open detail entity (klik na preview item)

**Navigace dál:**

- company detail
- bond detail
- transaction detail
- partner detail

### Users & Companies

#### Company List

**Účel:**

Zobrazit všechny společnosti na platformě a jejich základní stav.

**Co zobrazuje:**

- název company
- broker
- AML verification state
- jméno jednatele
- freeze state

**Hlavní filtry:**

- jméno
- wallet address
- broker
- AML verification state
- issuer profile exists (ano/ne)
- investor profile exists (ano/ne)
- bonds exist (ano/ne)
- frozen (ano/ne)

**Hlavní akce:**

- open company detail

**Navigace dál:**

- company detail

#### Company Detail

**Účel:**

Zobrazit kompletní profil společnosti včetně jejích rolí, vazeb a aktivit.

**Co zobrazuje:**

**Základní informace**

- id
- název
- jednatel
- broker
- wallet address
- website
- datum registrace
- country code
- ownership status

**Compliance**

- AML verification state
- risk score
- next periodic check

**Investor info (pokud existuje)**

- investor status

**Issuer info (pokud existuje)**

- headcount category
- annual turnover category
- balance sheet category
- scoring status
- scoring grade
- scoring default probability
- scoring expiration
- issuer status

**Bondy**

- název
- počet
- nominální hodnota
- maturity date
- stav garance

**Transaction history**

- asset name
- amount
- total fiat value

**Hlavní filtry:**

- (na bondy / transactions tabulce)
    - název bondu
    - datum
    - typ transakce
    - status

**Hlavní akce:**

- open bond detail
- open user detail
- open transaction detail

**Navigace dál:**

- user detail (jednatel)
- bond detail
- transaction detail
- broker detail

#### Users List

**Účel:**

Zobrazit všechny uživatele platformy.

**Co zobrazuje:**

- email
- identity verification state
- broker
- počet companies

**Hlavní filtry:**

- id
- email
- wallet address
- broker
- identity verification state
- has company relation (ano/ne)
- is acting user (ano/ne)
- has passkey (ano/ne)

**Hlavní akce:**

- open user detail

**Navigace dál:**

- user detail

#### User Detail

**Účel:**

Zobrazit detailní informace o uživateli a jeho vazbách na společnosti.

**Co zobrazuje:**

**Základní informace**

- id
- email
- wallet address
- identity verification state
- broker

**Passkeys**

- public key

**Companies**

- název company
- wallet address
- broker
- AML state
- freeze state

**Hlavní filtry:**

- (na company listu v detailu)
    - název
    - broker
    - AML state

**Hlavní akce:**

- open company detail

**Navigace dál:**

- company detail

### Assets & Issuance

#### Bond List

**Účel:**

Zobrazit všechny bondy na platformě.

**Co zobrazuje:**

- název
- issuer
- state
- počet bondů
- nominální hodnota
- maturity date

**Hlavní filtry:**

- název
- issuer
- has guarantee (ano/ne)
- state

**Hlavní akce:**

- open bond detail

**Navigace dál:**

- bond detail

#### Bond Detail

**Účel:**

Zobrazit kompletní informace o konkrétním bondu a jeho lifecycle.

**Co zobrazuje:**

**Základní informace**

- název
- popis
- issuer
- ISIN
- state
- burned
- stav garance

**Finanční parametry**

- počet bondů
- nominální hodnota
- měna
- úrok
- datum vydání
- maturity date
- frekvence plateb

**Dokumenty**

- bond documents
- marketing assets
- guarantee documents

**Transfer history**

- from
- to
- amount
- price
- total fiat value

**Hlavní filtry:**

- (na transfer history)
    - datum
    - from
    - to

**Hlavní akce:**

- open issuer detail
- open transaction detail

**Navigace dál:**

- company detail (issuer)
- transaction detail

### Payments & Settlements

#### Payment Orders List

**Účel:**

Zobrazit všechny obchodní případy (orders) na platformě.

**Co zobrazuje:**

- order ID
- bond ID
- bond name
- seller name
- amount
- typ orderu
- is settled
- is active

**Hlavní filtry:**

- order ID
- bond ID
- seller name
- typ orderu
- is settled
- is active

**Hlavní akce:**

- open order detail

**Navigace dál:**

- order detail
- bond detail

#### Payment Order Detail

**Účel:**

Zobrazit detail obchodního případu a jeho settlement stav.

**Co zobrazuje:**

**Základní informace**

- order ID
- bond ID
- bond name
- amount
- price per unit

**Obchodní kontext**

- typ orderu
- trade state
- issuer / seller / buyer

**Settlement**

- txHash
- timestamp
- type
- amount
- price per unit
- total fiat value
- currency
- status

**Hlavní filtry:**

- (není potřeba)

**Hlavní akce:**

- open transaction detail
- open bond detail

**Navigace dál:**

- transaction detail
- bond detail
- company detail

#### Transactions List

**Účel:**

Zobrazit historii všech transakcí na platformě.

**Co zobrazuje:**

- id
- timestamp
- type
- asset name
- counterparty name
- amount
- price per unit
- total fiat value
- currency
- status

**Hlavní filtry:**

- id
- timestamp (od–do)
- type
- asset name
- counterparty
- currency
- status

**Hlavní akce:**

- open transaction detail

**Navigace dál:**

- transaction detail
- bond detail
- company detail

#### Transaction Detail

**Účel:**

Zobrazit kompletní detail konkrétní transakce.

**Co zobrazuje:**

- id
- txHash
- timestamp
- type
- status
- counterparty name
- asset name
- amount
- price per unit
- total fiat value
- currency

**Hlavní filtry:**

- (není potřeba)

**Hlavní akce:**

- open bond detail
- open company detail
- open order detail

**Navigace dál:**

- bond detail
- company detail
- order detail