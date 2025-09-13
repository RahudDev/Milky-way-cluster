import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { API } from '../../App';

const ITEMS_PER_PAGE = 10;

const ReferralsTable: React.FC = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'users' | 'orders'>('users');

  const [users, setUsers] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);

  const [currentPageUsers, setCurrentPageUsers] = useState(0);
  const [currentPageOrders, setCurrentPageOrders] = useState(0);

  const [loadingUsers, setLoadingUsers] = useState(true);
  const [loadingOrders, setLoadingOrders] = useState(false);

  const userData = JSON.parse(localStorage.getItem('user') || '{}');
  const userEmail = userData.email;

  // Fetch referred users on mount
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoadingUsers(true);
        if (!userEmail) return;
        const res = await fetch(`${API}/api/affiliate/referrals?email=${userEmail}`);
        if (res.ok) {
          const data = await res.json();
          setUsers(data);
        } else {
          setUsers([]);
        }
      } catch (err) {
        console.error('Fetch referred users error:', err);
      } finally {
        setLoadingUsers(false);
      }
    };
    fetchUsers();
  }, [userEmail]);

  // Fetch orders only when needed
  const fetchOrders = async () => {
    try {
      setLoadingOrders(true);
      const res = await fetch(`${API}/api/affiliate/tracking?email=${encodeURIComponent(userEmail)}`);
      const data = await res.json();
      if (data.success) {
        setOrders(data.orders);
      } else {
        setOrders([]);
      }
    } catch (err) {
      console.error('Fetch order tracking error:', err);
    } finally {
      setLoadingOrders(false);
    }
  };

  const handleTabChange = (tab: 'users' | 'orders') => {
    setActiveTab(tab);
    if (tab === 'orders' && orders.length === 0) {
      fetchOrders();
    }
  };

  const formatDate = (dateString: string) => {
    const date = new Date(dateString);
    return date.toISOString().split('T')[0];
  };

  const renderCountryWithFlag = (flagUrl: string, countryCode: string) => {
    if (flagUrl && flagUrl.startsWith('http')) {
      return (
        <div className="d-flex align-items-center justify-content-center">
          <img
            src={flagUrl}
            alt={`${countryCode} flag`}
            style={{ width: '24px', height: '16px', marginRight: '8px' }}
            onError={(e) => (e.currentTarget.style.display = 'none')}
          />
          <span>{countryCode}</span>
        </div>
      );
    }
    return `${flagUrl} ${countryCode}`;
  };

  // Pagination data
  const totalPagesUsers = Math.ceil(users.length / ITEMS_PER_PAGE);
  const paginatedUsers = users.slice(currentPageUsers * ITEMS_PER_PAGE, (currentPageUsers + 1) * ITEMS_PER_PAGE);

  const totalPagesOrders = Math.ceil(orders.length / ITEMS_PER_PAGE);
  const paginatedOrders = orders.slice(currentPageOrders * ITEMS_PER_PAGE, (currentPageOrders + 1) * ITEMS_PER_PAGE);

  return (
    <section className="py-5">
      <div className="container">

        {/* Tab Buttons */}
        <div className="d-flex justify-content-center mb-4">
          <button
            className={`btn me-2 ${activeTab === 'users' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => handleTabChange('users')}
          >
            Referred Users
          </button>
          <button
            className={`btn ${activeTab === 'orders' ? 'btn-primary' : 'btn-outline-primary'}`}
            onClick={() => handleTabChange('orders')}
          >
            Order Tracking Referral
          </button>
        </div>

        {/* USERS TAB */}
        {activeTab === 'users' && (
          <>
            <h2 className="fw-bold mb-4 text-center">Referred Users</h2>
            {loadingUsers ? (
              <div className="text-center">Loading referred users...</div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="table table-bordered table-hover text-center">
                    <thead className="table-light">
                      <tr>
                        <th className="bg-secondary">Name</th>
                        <th className="bg-secondary">Total Profited</th>
                        <th className="bg-secondary">Status</th>
                        <th className="bg-secondary">Country</th>
                        <th className="bg-secondary">Date Since Join</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedUsers.length > 0 ? (
                        paginatedUsers.map((user, index) => (
                          <tr key={index}>
                            <td>{user.name}</td>
                            <td className="text-success"><strong>${user.totalProfited}</strong></td>
                            <td>
                              <span className={`badge bg-${user.isVerified ? 'success' : 'warning'}`}>
                                {user.isVerified ? 'Verified' : 'Unverified'}
                              </span>
                            </td>
                            <td>{renderCountryWithFlag(user.flag, user.country)}</td>
                            <td>{formatDate(user.createdAt)}</td>
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan={5}>No referred users found.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {totalPagesUsers > 1 && (
                  <div className="d-flex justify-content-center align-items-center mt-3">
                    <button
                      className="btn btn-outline-primary me-2"
                      onClick={() => setCurrentPageUsers(currentPageUsers - 1)}
                      disabled={currentPageUsers === 0}
                    >← Prev</button>
                    <span className="px-3">Page {currentPageUsers + 1} of {totalPagesUsers}</span>
                    <button
                      className="btn btn-outline-primary ms-2"
                      onClick={() => setCurrentPageUsers(currentPageUsers + 1)}
                      disabled={currentPageUsers === totalPagesUsers - 1}
                    >Next →</button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        {/* ORDERS TAB */}
        {activeTab === 'orders' && (
          <>
            <h2 className="fw-bold mb-4 text-center">Order Tracking Referral</h2>
            {loadingOrders ? (
              <div className="text-center">Loading orders...</div>
            ) : (
              <>
                <div className="table-responsive">
                  <table className="table table-bordered table-hover text-center">
                    <thead className="table-light">
                      <tr>
                        <th className="bg-secondary">Name</th>
                        <th className="bg-secondary">Service</th>
                        <th className="bg-secondary">Affiliate Profit</th>
                        <th className="bg-secondary">Status</th>
                        <th className="bg-secondary">Payment Method</th>
                        <th className="bg-secondary">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {paginatedOrders.length > 0 ? (
                        paginatedOrders.map((order, idx) => (
                          <tr key={idx}>
                            <td>{order.name}</td>
                            <td>{order.productName}</td>
                            <td className="fw-bold text-success">${order.amountAffiliatePoints}</td>
                            <td>{order.status}</td>
                            <td>{order.paymentMethod}</td>
                            <td>{order.date}</td>
                          </tr>
                        ))
                      ) : (
                        <tr><td colSpan={6}>No orders found.</td></tr>
                      )}
                    </tbody>
                  </table>
                </div>
                {totalPagesOrders > 1 && (
                  <div className="d-flex justify-content-center align-items-center mt-3">
                    <button
                      className="btn btn-outline-primary me-2"
                      onClick={() => setCurrentPageOrders(currentPageOrders - 1)}
                      disabled={currentPageOrders === 0}
                    >← Prev</button>
                    <span className="px-3">Page {currentPageOrders + 1} of {totalPagesOrders}</span>
                    <button
                      className="btn btn-outline-primary ms-2"
                      onClick={() => setCurrentPageOrders(currentPageOrders + 1)}
                      disabled={currentPageOrders === totalPagesOrders - 1}
                    >Next →</button>
                  </div>
                )}
              </>
            )}
          </>
        )}

        <div className="text-center mt-4">
          <Link
            to="/affiliate-dashboard/terms"
            onClick={(e) => { e.preventDefault(); navigate('/affiliate-dashboard/terms'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="text-decoration-none me-3"
          >
            Affiliate Terms & Conditions
          </Link>
          <Link
            to="/affiliate-dashboard/privacy"
            onClick={(e) => { e.preventDefault(); navigate('/affiliate-dashboard/privacy'); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className="text-decoration-none"
          >
            Affiliate Privacy Policy
          </Link>
        </div>
      </div>
    </section>
  );
};

export default ReferralsTable;
