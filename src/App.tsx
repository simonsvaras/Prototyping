import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { MonitoringLayout } from './layouts/MonitoringLayout';
import { PlatformOverview } from './pages/PlatformOverview';
import { CompanyList } from './pages/CompanyList';
import { CompanyDetail } from './pages/CompanyDetail';
import { UserList } from './pages/UserList';
import { UserDetail } from './pages/UserDetail';
import { BondList } from './pages/BondList';
import { BondDetail } from './pages/BondDetail';
import { OrderList } from './pages/OrderList';
import { OrderDetail } from './pages/OrderDetail';
import { TransactionList } from './pages/TransactionList';
import { TransactionDetail } from './pages/TransactionDetail';
import './App.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MonitoringLayout />}>
          <Route index element={<PlatformOverview />} />
          <Route path="companies" element={<CompanyList />} />
          <Route path="companies/:id" element={<CompanyDetail />} />
          <Route path="users" element={<UserList />} />
          <Route path="users/:id" element={<UserDetail />} />
          <Route path="bonds" element={<BondList />} />
          <Route path="bonds/:id" element={<BondDetail />} />
          <Route path="orders" element={<OrderList />} />
          <Route path="orders/:id" element={<OrderDetail />} />
          <Route path="transactions" element={<TransactionList />} />
          <Route path="transactions/:id" element={<TransactionDetail />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
