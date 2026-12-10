import './App.css';
import AdminPage from './components/AdminPage';
import BrowsePage from './components/BrowsePage';
import CustomerPage from './components/CustomerPage';
import HomePage from './components/HomePage';
import LoginPage from './components/LoginPage';
import PrivateRoute from './components/PrivateRoute';
import RegisterPage from './components/RegisterPage';
import UnauthorizedPage from './components/UnauthorizedPage';
import PageNotFound from './components/PageNotFound';

import {BrowserRouter as Router, Routes, Route } from "react-router-dom";


function App() {
  return (
      <Router>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route element={<PrivateRoute requiredRole="customer"/>}>
            <Route path="/shop" element={<CustomerPage />} />
          </Route>
          <Route element={<PrivateRoute requiredRole="admin"/>}>
              <Route path="/admin" element={<AdminPage />} />
          </Route>
          <Route path="/unauthorized" element={<UnauthorizedPage />} />
          <Route path="*" element={<PageNotFound />} />
        </Routes>
      </Router>
  );
}

export default App;
