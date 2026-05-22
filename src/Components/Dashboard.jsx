import React from 'react';
import Header from './Header';
import '../Css/Dashboard.css';

const Dashboard = () => {
  return (
    <div className="dashboard-container">
      <Header />
      
      <main className="dashboard-content">
        <section className="form-section">
          <div className="card">
            <h2 className="section-title">Transfer Funds</h2>
            
            <form className="transfer-form">
              <div className="form-group">
                <label>From Account</label>
                <select>
                  <option>Personal Checking (...1234)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Recipient Full Name</label>
                <input type="text" placeholder="E.g., Jane Smith" />
              </div>

              <div className="form-group">
                <label>Recipient Account Number</label>
                <input type="text" placeholder="E.g., 987654321" />
              </div>

              <div className="form-group">
                <label>Amount</label>
                <div className="amount-input-wrapper">
                  <span className="currency-symbol">₦</span>
                  <input type="number" placeholder="0.00" />
                </div>
              </div>

              <div className="form-group">
                <label>Memo (Optional)</label>
                <textarea rows="3" placeholder="Rent, dinner, etc."></textarea>
              </div>

              <button type="submit" className="submit-btn">Send Transfer</button>
            </form>
          </div>
        </section>

        <section className="sidebar-section">
          <div className="card balance-card">
            <p className="card-label">Total Available Balance</p>
            <h1 className="balance-amount">₦12,450.80</h1>
            <p className="card-subtext">Across 2 accounts</p>
          </div>

          <div className="card history-card">
            <h3 className="card-subtitle">Transaction History</h3>
            <div className="history-list">
              <div className="history-item">
                <span className="history-label">Debit</span>
                <span className="history-value debit">- ₦3,200.00</span>
              </div>
              <div className="history-item">
                <span className="history-label">Credit</span>
                <span className="history-value credit">+ ₦9,250.80</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;