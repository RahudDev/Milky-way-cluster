import React, { useState, useEffect, useRef } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import { API } from '../App';
import { useNavigate } from 'react-router-dom';
import Tooltip from 'bootstrap/js/dist/tooltip';

interface Service {
  id: string;
  name: string;
  price: string;
  image: string;
  description: string;
}

interface DiscountInfo {
  _id: string;
  discountPercent: number;
  discountEnd?: string;
}

interface ServiceListPageProps {
  title: string;
  services: Service[];
  collectionName: string;
  showBookCall?: boolean; // New optional prop
}

const ServiceListPage: React.FC<ServiceListPageProps> = ({ 
  title, 
  services, 
  collectionName, 
  showBookCall = false // Default to false for other services
}) => {
  const [quantities, setQuantities] = useState<{ [key: string]: number }>({});
  const [warning, setWarning] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [discounts, setDiscounts] = useState<{ [key: string]: DiscountInfo }>({});
  const [timeLeft, setTimeLeft] = useState<{ [key: string]: { days: number; hours: number; minutes: number; seconds: number } }>({});
  const navigate = useNavigate();
  const tooltipRefs = useRef<{ [key: string]: typeof Tooltip }>({});
    const [isAffiliate, setIsAffiliate] = useState<boolean>(false);
      const [referralLink, setReferralLink] = useState<string>('');
        const [copySuccess, setCopySuccess] = useState<string>('');




      useEffect(() => {
    const userData = JSON.parse(localStorage.getItem('user') || '{}');
    const affiliate = userData.affiliate;
    const referral = userData.referralLink;
    
    if (affiliate === true && referral) {
      setIsAffiliate(true);
      setReferralLink(referral);
    }
  }, []);


  useEffect(() => {
    const fetchDiscounts = async () => {
      try {
        const res = await fetch(`${API}/api/auth/discounts/${collectionName}`);
        const data = await res.json();
        if (data.success && Array.isArray(data.products)) {
          const mappedDiscounts: { [key: string]: DiscountInfo } = {};
          data.products.forEach((prod: DiscountInfo) => {
            // Only add to discounts if discountPercent > 0 and has discountEnd
            if (prod.discountPercent > 0 && prod.discountEnd) {
              mappedDiscounts[prod._id] = prod;
            }
          });
          setDiscounts(mappedDiscounts);
        }
      } catch (err) {
        console.error('Error fetching discounts:', err);
      }
    };
    fetchDiscounts();
  }, [collectionName]);

  // Countdown timer effect
  useEffect(() => {
    const timer = setInterval(() => {
      const newTimeLeft: { [key: string]: { days: number; hours: number; minutes: number; seconds: number } } = {};
      
      Object.entries(discounts).forEach(([productId, discount]) => {
        // Only calculate countdown if discount exists and has discountEnd
        if (discount.discountEnd) {
          const now = new Date().getTime();
          const endTime = new Date(discount.discountEnd).getTime();
          const difference = endTime - now;

          if (difference > 0) {
            newTimeLeft[productId] = {
              days: Math.floor(difference / (1000 * 60 * 60 * 24)),
              hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
              minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
              seconds: Math.floor((difference % (1000 * 60)) / 1000)
            };
          }
        }
      });
      
      setTimeLeft(newTimeLeft);
    }, 1000);

    return () => clearInterval(timer);
  }, [discounts]);

  useEffect(() => {
    const initTooltips = () => {
      Object.values(tooltipRefs.current).forEach(tooltip => tooltip.dispose());
      tooltipRefs.current = {};
      const tooltipElements = document.querySelectorAll('[data-bs-toggle="tooltip"]');
      tooltipElements.forEach((element) => {
        const tooltipInstance = new Tooltip(element, {
          trigger: 'hover focus',
          placement: 'left',
          container: 'body'
        });
        const id = element.getAttribute('data-service-id');
        if (id) tooltipRefs.current[id] = tooltipInstance;
      });
    };
    const timer = setTimeout(initTooltips, 200);
    return () => {
      clearTimeout(timer);
      Object.values(tooltipRefs.current).forEach(tooltip => tooltip.dispose());
    };
  }, [services]);

  const handleQuantityChange = (id: string, increment: boolean) => {
    setQuantities(prev => {
      const current = prev[id] ?? 0;
      const newQuantity = Math.max(0, Math.min(100, current + (increment ? 1 : -1)));
      return { ...prev, [id]: newQuantity };
    });
    setWarning('');
  };

  const handleInputChange = (id: string, value: string) => {
    if (value === '') {
      setQuantities(prev => ({ ...prev, [id]: 0 }));
      setWarning('');
      return;
    }
    const parsed = parseInt(value, 10);
    if (!isNaN(parsed) && parsed >= 0 && parsed <= 100) {
      setQuantities(prev => ({ ...prev, [id]: parsed }));
      setWarning(parsed === 0 ? 'Quantity must be between 1 and 100' : '');
    } else {
      setWarning('Quantity must be between 1 and 100');
    }
  };

  const calculateDiscountedPrice = (originalPrice: string, discountPercent: number) => {
    // Match the first numeric value in the string
    const match = originalPrice.match(/[\d,.]+/);
    if (!match) return originalPrice;

    // Convert to number safely
    const numPrice = parseFloat(match[0].replace(/,/g, ''));
    const discountedPrice = numPrice * (1 - discountPercent / 100);

    // Replace only the first numeric occurrence with two-decimal value
    return originalPrice.replace(match[0], discountedPrice.toFixed(2));
  };


  // Book Call handler
  const handleBookCall = () => {
    window.open('https://www.milkywaycluster.com/booking', '_blank');
    
  };

const handleRedirectCheckout = (service: Service) => {
  const quantity = quantities[service.id];
  if (!quantity || quantity < 1 || quantity > 100) {
    setWarning("Quantity must be between 1 and 100");
    return;
  }

  // Show loading
  setLoading(true);

  // Give the loading animation a moment before redirect
  setTimeout(() => {
    window.location.href = `/checkout?product=${service.id}&qty=${quantity}`;
  }, 800); // adjust delay if needed
};





    const handleCopyReferralLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopySuccess('Copied!');
      setTimeout(() => setCopySuccess(''), 2000);
    } catch (err) {
      console.error('Failed to copy referral link:', err);
      setCopySuccess('Failed to copy');
      setTimeout(() => setCopySuccess(''), 2000);
    }
  };

  const FlameIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" className="flame-icon">
      <path d="M12 2c1.74 3.7 3.33 6.2 5 8.2c1.67 2 2.5 3.8 2.5 5.8c0 4.18-3.58 6-7.5 6s-7.5-1.82-7.5-6c0-2 .83-3.8 2.5-5.8C8.67 8.2 10.26 5.7 12 2m0 10c-.83 1.33-1.33 2.17-1.5 2.5c-.17.33-.5 1.17-.5 2.5c0 1.1.9 2 2 2s2-.9 2-2c0-1.33-.33-2.17-.5-2.5c-.17-.33-.67-1.17-1.5-2.5z"/>
    </svg>
  );

  const PhoneIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M6.62 10.79c1.44 2.83 3.76 5.15 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
    </svg>
  );

    const CopyIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
    </svg>
  );

  const DollarIcon = () => (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
      <path d="M11.8 10.9c-2.27-.59-3-1.2-3-2.15 0-1.09 1.01-1.85 2.7-1.85 1.78 0 2.44.85 2.5 2.1h2.21c-.07-1.72-1.12-3.3-3.21-3.81V3h-3v2.16c-1.94.42-3.5 1.68-3.5 3.61 0 2.31 1.91 3.46 4.7 4.13 2.5.6 3 1.48 3 2.41 0 .69-.49 1.79-2.7 1.79-2.06 0-2.87-.92-2.98-2.1h-2.2c.12 2.19 1.76 3.42 3.68 3.83V21h3v-2.15c1.95-.37 3.5-1.5 3.5-3.55 0-2.84-2.43-3.81-4.7-4.4z"/>
    </svg>
  );

  return (
    <div className="container py-5">
      <div className="text-end mb-4">
        <button className="btn btn-outline-primary rounded-pill" onClick={() => navigate('/my-orders')}>
          View My Orders
        </button>
      </div>
      <h2 className="text-center mb-5 fw-bold">{title}</h2>
      <div className="row justify-content-center">
        {services.map((service) => {
          const discount = discounts[service.id];
          const hasDiscount = discount && timeLeft[service.id];
          const isDiscountCard = hasDiscount;

          return (
            <div className="col-md-6 col-lg-3 mb-4" key={service.id}>
              <div className="position-relative">
                {/* Discount Badge */}
                {isDiscountCard && (
                  <div className="discount-badge">
                    <FlameIcon />
                    <span className="fw-bold">{discount.discountPercent}% OFF</span>
                  </div>
                )}

                {/* Info Tooltip */}
                <span
                  className="position-absolute top-0 end-0 m-2 fs-5 text-primary tooltip-icon"
                  data-bs-toggle="tooltip"
                  data-bs-placement="left"
                  data-service-id={service.id}
                  title={service.description}
                  style={{
                    cursor: 'pointer',
                    zIndex: 10,
                    backgroundColor: 'rgba(129, 123, 123, 0.9)',
                    borderRadius: '50%',
                    width: '24px',
                    height: '24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    fontWeight: 'bold'
                  }}
                >
                  ?
                </span>

                <div className={`card shadow-sm h-100 border-0 hover-shadow transition rounded-4 ${isDiscountCard ? 'discount-card' : ''}`}>
                  {/* Hot Deal Banner */}
                  {isDiscountCard && (
                    <div className="hot-deal-banner">
                      <FlameIcon />
                      <span className="ms-1 fw-bold">HOT DEAL!</span>
                    </div>
                  )}

                  <img
                    src={service.image}
                    alt={service.name}
                    className="card-img-top-services p-4"
                    style={{ height: '150px', objectFit: 'contain'}}
                  />
                  
                  <div className="card-body text-center">
                    <h5 className="card-title fw-semibold">{service.name}</h5>
                    
                    {/* Price Section */}
                    <div className="price-section mb-3">
                      {isDiscountCard ? (
                        <div>
                          <p className="original-price text-muted text-decoration-line-through mb-1">
                            {service.price}
                          </p>
                          <p className="discounted-price fw-bold text-success mb-0 fs-5">
                            {calculateDiscountedPrice(service.price, discount.discountPercent)}
                          </p>
                          <small className="savings-text text-danger fw-bold">
                            Save {discount.discountPercent}%!
                          </small>
                        </div>
                      ) : (
                        <p className="card-text text-muted mb-2">{service.price}</p>
                      )}
                    </div>

                    {/* Countdown Timer */}
                    {isDiscountCard && (
                      <div className="countdown-timer mb-3">
                        <div className="timer-label mb-2">
                          <FlameIcon />
                          <span className="ms-1 fw-bold text-danger">Limited Time!</span>
                        </div>
                        <div className="timer-display d-flex justify-content-center gap-1">
                          <div className="time-unit">
                            <div className="time-number">{timeLeft[service.id]?.days || 0}</div>
                            <div className="time-label">Days</div>
                          </div>
                          <div className="time-separator">:</div>
                          <div className="time-unit">
                            <div className="time-number">{timeLeft[service.id]?.hours || 0}</div>
                            <div className="time-label">Hours</div>
                          </div>
                          <div className="time-separator">:</div>
                          <div className="time-unit">
                            <div className="time-number">{timeLeft[service.id]?.minutes || 0}</div>
                            <div className="time-label">Min</div>
                          </div>
                          <div className="time-separator">:</div>
                          <div className="time-unit">
                            <div className="time-number">{timeLeft[service.id]?.seconds || 0}</div>
                            <div className="time-label">Sec</div>
                          </div>
                        </div>
                      </div>
                    )}

                    <div className="mb-3 d-flex align-items-center justify-content-center">
                      <label htmlFor={`qty-${service.id}`} className="me-2 mb-0 fw-medium">Qty:</label>
                      <button
                        className="btn btn-outline-secondary me-2"
                        onClick={() => handleQuantityChange(service.id, false)}
                        disabled={loading}
                      >
                        -
                      </button>
                      <input
                        id={`qty-${service.id}`}
                        type="text"
                        value={quantities[service.id]?.toString() ?? '0'}
                        onChange={(e) => handleInputChange(service.id, e.target.value.replace(/^0+(?=\d)/, ''))}
                        className="form-control text-center me-2"
                        style={{ width: '80px' }}
                        disabled={loading}
                      />
                      <button
                        className="btn btn-outline-secondary"
                        onClick={() => handleQuantityChange(service.id, true)}
                        disabled={loading}
                      >
                        +
                      </button>
                    </div>

                    {warning && (
                      <div className="alert alert-warning text-center py-2 mb-3">{warning}</div>
                    )}

                    {/* Buttons Container */}
                    <div className="d-flex flex-column gap-2">
                      <button
                        className={`btn rounded-pill px-4 fw-bold ${isDiscountCard ? 'btn-danger pulse-animation' : 'btn-outline-success'}`}
                        onClick={() => handleRedirectCheckout(service)}
                        disabled={loading}
                      >
                        {loading ? (
                          <>
                             Processing <span className="dot-wave-card"><span></span><span></span><span></span></span>
                          </>
                        ) : (
                          <>
                            {isDiscountCard && <FlameIcon />}
                            <span className={isDiscountCard ? 'ms-1' : ''}>
                              {isDiscountCard ? 'Grab Deal Now!' : 'Checkout Now'}
                            </span>
                          </>
                        )}
                      </button>
                      
                      {/* Book Call Button - Only show for web services */}
                      {showBookCall && (
                        <button
                          className="btn btn-outline-primary rounded-pill px-4 fw-bold book-call-btn"
                          onClick={handleBookCall}
                          disabled={loading}
                        >
                          <PhoneIcon />
                          <span className="ms-1">Book Call</span>
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

       {/* Referral Link Section - Only show for affiliates */}
      {isAffiliate && referralLink && (
        <div className="row justify-content-center mt-5">
          <div className="col-md-8 col-lg-6">
            <div className="card referral-card shadow-lg border-0 rounded-4">
              <div className="card-header referral-header text-center">
                <DollarIcon />
                <span className="ms-2 fw-bold">Affiliate Program</span>
              </div>
              <div className="card-body text-center p-4">
                <h5 className="fw-bold mb-3 text-success">
                  Grab your Referral Link, start earning now!🤑
                </h5>
                <div className="referral-link-container mb-3">
                  <div className="input-group">
                    <input
                      type="text"
                      className="form-control referral-input"
                      value={referralLink}
                      readOnly
                    />
                    <button
                      className="btn btn-success copy-btn"
                      onClick={handleCopyReferralLink}
                      disabled={!!copySuccess}
                    >
                      {copySuccess ? (
                        <span className="text-white fw-bold">{copySuccess}</span>
                      ) : (
                        <>
                          <CopyIcon />
                          <span className="ms-1">Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
                <small className="text-muted">
                  Share this link and earn commission on every sale!
                </small>
              </div>
            </div>
          </div>
        </div>
      )}


      <style>{`
        .hover-shadow:hover {
          transform: scale(1.03);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.15);
        }
        .transition {
          transition: all 0.3s ease-in-out;
        }
        .tooltip-icon:hover {
          background-color: rgba(13, 110, 253, 0.1) !important;
        }

        /* Book Call Button Styles */
        .book-call-btn {
          transition: all 0.3s ease;
          border: 2px solid #0d6efd;
          background: transparent;
          color: #0d6efd;
        }

        .book-call-btn:hover {
          background: #0d6efd;
          color: white;
          transform: translateY(-1px);
          box-shadow: 0 4px 12px rgba(13, 110, 253, 0.3);
        }

        .book-call-btn:active {
          transform: translateY(0);
        }

        /* Discount Card Styles */
        .discount-card {
          background: linear-gradient(135deg, #fff5f5 0%, #ffffff 100%);
          border: 2px solid #ff6b6b !important;
          position: relative;
          overflow: hidden;
        }

        .discount-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: linear-gradient(90deg, #ff6b6b, #ffa500, #ff6b6b);
          background-size: 200% 100%;
          animation: shimmer 2s linear infinite;
        }

        @keyframes shimmer {
          0% { background-position: -200% 0; }
          100% { background-position: 200% 0; }
        }

        /* Discount Badge */
        .discount-badge {
          position: absolute;
          top: 15px;
          left: -10px;
          background: linear-gradient(135deg, #ff4757, #ff6b6b);
          color: white;
          padding: 8px 15px;
          border-radius: 0 15px 15px 0;
          font-size: 12px;
          font-weight: bold;
          z-index: 15;
          box-shadow: 0 2px 8px rgba(255, 71, 87, 0.3);
          display: flex;
          align-items: center;
          gap: 4px;
          animation: bounce 2s ease-in-out infinite;
        }

        @keyframes bounce {
          0%, 20%, 50%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-3px); }
          60% { transform: translateY(-2px); }
        }

        /* Hot Deal Banner */
        .hot-deal-banner {
          background: linear-gradient(90deg, #ff4757, #ffa500);
          color: white;
          text-align: center;
          padding: 8px;
          font-size: 14px;
          display: flex;
          align-items: center;
          justify-content: center;
          animation: glow 1.5s ease-in-out infinite alternate;
        }

        @keyframes glow {
          from { box-shadow: 0 0 5px rgba(255, 71, 87, 0.5); }
          to { box-shadow: 0 0 20px rgba(255, 71, 87, 0.8); }
        }

        /* Price Styles */
        .original-price {
          font-size: 14px !important;
          position: relative;
        }

        .discounted-price {
          color: #28a745 !important;
          text-shadow: 0 1px 2px rgba(40, 167, 69, 0.2);
        }

        .savings-text {
          font-size: 12px;
          background: linear-gradient(135deg, #ff4757, #ff6b6b);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }

        /* Countdown Timer */
        .countdown-timer {
          background: linear-gradient(135deg, #fff5f5, #ffe8e8);
          border: 2px solid #ff6b6b;
          border-radius: 12px;
          padding: 12px;
          position: relative;
        }

        .timer-label {
          color: #ff4757;
          font-size: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .timer-display {
          font-weight: bold;
        }

        .time-unit {
          background: #ff4757;
          color: white;
          border-radius: 8px;
          padding: 6px 4px;
          min-width: 35px;
          text-align: center;
        }

        .time-number {
          font-size: 16px;
          font-weight: bold;
          line-height: 1;
        }

        .time-label {
          font-size: 10px;
          opacity: 0.9;
          line-height: 1;
        }

        .time-separator {
          color: #ff4757;
          font-weight: bold;
          font-size: 18px;
          align-self: center;
          animation: blink 1s infinite;
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0.3; }
        }

        /* Flame Icon */
        .flame-icon {
          color: #ff4757;
          filter: drop-shadow(0 0 2px rgba(255, 71, 87, 0.5));
          animation: flicker 1.5s ease-in-out infinite alternate;
        }

        @keyframes flicker {
          0% { opacity: 1; transform: rotate(-2deg) scale(1); }
          50% { opacity: 0.8; transform: rotate(1deg) scale(1.05); }
          100% { opacity: 1; transform: rotate(-1deg) scale(1); }
        }

        /* Pulse Button Animation */
        .pulse-animation {
          animation: pulse 2s ease-in-out infinite;
          background: linear-gradient(135deg, #ff4757, #ff6b6b) !important;
          border: none !important;
          box-shadow: 0 4px 15px rgba(255, 71, 87, 0.4);
        }

        @keyframes pulse {
          0% { box-shadow: 0 4px 15px rgba(255, 71, 87, 0.4); }
          50% { box-shadow: 0 4px 25px rgba(255, 71, 87, 0.6); }
          100% { box-shadow: 0 4px 15px rgba(255, 71, 87, 0.4); }
        }

        .pulse-animation:hover {
          transform: translateY(-2px);
          box-shadow: 0 6px 25px rgba(255, 71, 87, 0.6) !important;
        }

        .dot-wave-card {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
}

.dot-wave-card span {
  width: 6px;
  height: 6px;
  background-color: #28a745;
  border-radius: 50%;
  animation: dotWave 1.2s infinite ease-in-out;
}

.dot-wave-card span:nth-child(1) {
  animation-delay: 0s;
}
.dot-wave-card span:nth-child(2) {
  animation-delay: 0.2s;
}
.dot-wave-card span:nth-child(3) {
  animation-delay: 0.4s;
}

@keyframes dotWave {
  0%, 60%, 100% {
    transform: translateY(0);
    opacity: 0.6;
  }
  30% {
    transform: translateY(-6px);
    opacity: 1;
  }
}

        
      `}</style>
    </div>
  );
};

export default ServiceListPage;