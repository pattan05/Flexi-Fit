import React, { useState, useEffect } from 'react';

/**
 * Dynamically loads the Razorpay Checkout SDK Script
 */
const loadRazorpayScript = () => {
  return new Promise((resolve) => {
    if (window.Razorpay) {
      return resolve(true);
    }
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};

const SubscriptionCheckout = ({ currentUserId = 1, onSubscriptionSuccess }) => {
  const [loading, setLoading] = useState(false);
  const [processingPlan, setProcessingPlan] = useState(null);
  const [error, setError] = useState(null);
  const [successSubscription, setSuccessSubscription] = useState(null);

  // Load Razorpay Script on mount
  useEffect(() => {
    loadRazorpayScript();
  }, []);

  const plans = [
    {
      id: 'Basic',
      name: 'BASIC',
      priceDisplay: '₹1,499',
      priceValue: 1499,
      period: '/month',
      badge: 'STARTER',
      recommended: false,
      features: [
        '5 Sessions per month',
        'Single trainer assignment',
        'Standard workout videos library',
        'Community discussion access',
        'Email support'
      ]
    },
    {
      id: 'Pro',
      name: 'PRO',
      priceDisplay: '₹3,999',
      priceValue: 3999,
      period: '/month',
      badge: 'MOST POPULAR',
      recommended: true,
      features: [
        '15 Sessions per month',
        'Multiple trainers access',
        'Switch trainers anytime seamlessly',
        'Full premium HD video library',
        'Direct trainer in-app chat',
        'Personalized nutrition plan'
      ]
    },
    {
      id: 'Elite',
      name: 'ELITE',
      priceDisplay: '₹8,999',
      priceValue: 8999,
      period: '/month',
      badge: 'UNLIMITED VIP',
      recommended: false,
      features: [
        'Unlimited monthly sessions',
        '1-on-1 Dedicated master coach',
        'VIP priority booking privileges',
        'Dynamic macro & biometric tracking',
        '24/7 Priority coach line',
        'Custom transformation roadmap'
      ]
    }
  ];

  /**
   * Step 1: Initiate Razorpay Order Creation via Backend
   */
  const handleSubscribe = async (plan) => {
    setError(null);
    setLoading(true);
    setProcessingPlan(plan.id);

    try {
      // 1. Ensure Razorpay SDK script is loaded
      const isScriptLoaded = await loadRazorpayScript();
      if (!isScriptLoaded) {
        throw new Error('Failed to load Razorpay SDK. Please check your internet connection.');
      }

      // 2. Call Express Backend API to create Razorpay Order
      const apiBase = import.meta.env?.VITE_API_URL || 'http://localhost:5000';
      const orderResponse = await fetch(`${apiBase}/api/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planName: plan.id,
          userId: currentUserId
        })
      });

      const orderData = await orderResponse.json();

      if (!orderResponse.ok || !orderData.success) {
        throw new Error(orderData.message || 'Failed to initialize payment order.');
      }

      // 3. Configure Razorpay Modal Options
      const options = {
        key: orderData.key_id || 'rzp_test_dummyKey123',
        amount: orderData.amount,
        currency: orderData.currency || 'INR',
        name: 'FlexiFit Platform',
        description: `${plan.name} Tier Membership (30 Days)`,
        image: 'https://cdn-icons-png.flaticon.com/512/2964/2964514.png',
        handler: async function (response) {
          // Payment successful at Razorpay -> Verify on backend
          await handleVerifyPayment(response, plan.id, orderData.order_id);
        },
        modal: {
          ondismiss: function () {
            setLoading(false);
            setProcessingPlan(null);
            setError('Payment process was cancelled. You can retry whenever you are ready.');
          }
        },
        prefill: {
          name: 'FlexiFit Athlete',
          email: 'athlete@flexifit.com',
          contact: '9999999999'
        },
        theme: {
          color: '#FFCE00'
        }
      };

      if (orderData.order_id && !orderData.order_id.startsWith('order_1')) {
        options.order_id = orderData.order_id;
      }

      // 4. Open Razorpay Modal Window
      const rzpModal = new window.Razorpay(options);
      
      rzpModal.on('payment.failed', function (resp) {
        setLoading(false);
        setProcessingPlan(null);
        setError(`Payment Failed: ${resp.error.description || resp.error.reason || 'Transaction failed.'}`);
      });

      rzpModal.open();

    } catch (err) {
      setLoading(false);
      setProcessingPlan(null);
      setError(err.message || 'An unexpected error occurred during subscription checkout.');
    }
  };

  /**
   * Step 2: Call Backend API to verify HMAC SHA-256 signature and activate subscription
   */
  const handleVerifyPayment = async (razorpayResponse, planName, orderId) => {
    try {
      const apiBase = import.meta.env?.VITE_API_URL || 'http://localhost:5000';
      const verifyResponse = await fetch(`${apiBase}/api/verify-payment`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          razorpay_order_id: razorpayResponse.razorpay_order_id || orderId,
          razorpay_payment_id: razorpayResponse.razorpay_payment_id,
          razorpay_signature: razorpayResponse.razorpay_signature,
          planName: planName,
          userId: currentUserId
        })
      });

      const verifyData = await verifyResponse.json();

      if (!verifyResponse.ok || !verifyData.success) {
        throw new Error(verifyData.message || 'Payment verification failed on server.');
      }

      setLoading(false);
      setProcessingPlan(null);
      
      const subInfo = {
        planName: planName,
        paymentId: razorpayResponse.razorpay_payment_id,
        orderId: razorpayResponse.razorpay_order_id || orderId,
        status: 'ACTIVE',
        expiresAt: verifyData.subscription?.expires_at || new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      };

      setSuccessSubscription(subInfo);

      if (onSubscriptionSuccess) {
        onSubscriptionSuccess(subInfo);
      }

    } catch (err) {
      setLoading(false);
      setProcessingPlan(null);
      setError(`Verification Error: ${err.message}`);
    }
  };

  // SUCCESS CONFIRMATION VIEW
  if (successSubscription) {
    return (
      <div style={{
        backgroundColor: '#0A0A0A',
        color: '#FFFFFF',
        fontFamily: "'Inter', sans-serif",
        padding: '60px 20px',
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}>
        <div style={{
          backgroundColor: '#111111',
          border: '1px solid #FFCE00',
          borderRadius: '12px',
          padding: '40px',
          maxWidth: '550px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 0 30px rgba(255, 206, 0, 0.15)'
        }}>
          <div style={{
            fontSize: '50px',
            lineHeight: 1,
            marginBottom: '15px'
          }}>🎉</div>
          
          <h2 style={{
            fontFamily: "'Bebas Neue', 'Anton', sans-serif",
            fontSize: '42px',
            color: '#FFCE00',
            letterSpacing: '2px',
            margin: '0 0 10px 0',
            textTransform: 'uppercase'
          }}>
            PAYMENT SUCCESSFUL!
          </h2>

          <p style={{ color: '#8892B0', fontSize: '15px', marginBottom: '25px' }}>
            Your FlexiFit subscription has been activated via Razorpay Test Mode.
          </p>

          <div style={{
            backgroundColor: '#000000',
            border: '1px solid #222222',
            borderRadius: '8px',
            padding: '20px',
            textAlign: 'left',
            marginBottom: '30px'
          }}>
            <div style={{ display: 'flex', justifyBetween: 'space-between', marginBottom: '10px' }}>
              <span style={{ color: '#8892B0', fontSize: '13px' }}>Activated Plan:</span>
              <strong style={{ color: '#FFCE00', fontSize: '14px' }}>{successSubscription.planName} TIER</strong>
            </div>

            <div style={{ display: 'flex', justifyBetween: 'space-between', marginBottom: '10px' }}>
              <span style={{ color: '#8892B0', fontSize: '13px' }}>Subscription Status:</span>
              <span style={{
                color: '#00FF66',
                backgroundColor: 'rgba(0, 255, 102, 0.1)',
                padding: '2px 8px',
                borderRadius: '4px',
                fontSize: '12px',
                fontWeight: 'bold'
              }}>ACTIVE</span>
            </div>

            <div style={{ display: 'flex', justifyBetween: 'space-between', marginBottom: '10px' }}>
              <span style={{ color: '#8892B0', fontSize: '13px' }}>Payment ID:</span>
              <span style={{ color: '#FFFFFF', fontSize: '12px', fontFamily: 'monospace' }}>
                {successSubscription.paymentId}
              </span>
            </div>

            <div style={{ display: 'flex', justifyBetween: 'space-between' }}>
              <span style={{ color: '#8892B0', fontSize: '13px' }}>Expires On:</span>
              <span style={{ color: '#FFFFFF', fontSize: '12px' }}>
                {new Date(successSubscription.expiresAt).toLocaleDateString(undefined, {
                  year: 'numeric',
                  month: 'short',
                  day: 'numeric'
                })}
              </span>
            </div>
          </div>

          <button
            onClick={() => setSuccessSubscription(null)}
            style={{
              backgroundColor: '#FFCE00',
              color: '#000000',
              border: 'none',
              padding: '14px 30px',
              fontFamily: "'Bebas Neue', 'Anton', sans-serif",
              fontSize: '20px',
              letterSpacing: '1px',
              borderRadius: '6px',
              cursor: 'pointer',
              width: '100%',
              fontWeight: 'bold',
              transition: 'transform 0.2s, backgroundColor 0.2s'
            }}
          >
            CONTINUE TO ATHLETE DASHBOARD
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{
      backgroundColor: '#0A0A0A',
      color: '#FFFFFF',
      fontFamily: "'Inter', sans-serif",
      padding: '80px 20px',
      minHeight: '100vh'
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        
        {/* SECTION HEADER */}
        <div style={{ textAlign: 'center', marginBottom: '50px' }}>
          <span style={{
            color: '#FFCE00',
            fontSize: '13px',
            fontWeight: 'bold',
            letterSpacing: '3px',
            textTransform: 'uppercase',
            display: 'block',
            marginBottom: '10px'
          }}>
            SANDBOX TEST MODE • RAZORPAY INTEGRATED
          </span>

          <h2 style={{
            fontFamily: "'Bebas Neue', 'Anton', sans-serif",
            fontSize: '56px',
            color: '#FFFFFF',
            margin: '0 0 15px 0',
            letterSpacing: '2px',
            lineHeight: '1'
          }}>
            FLEXIBLE <span style={{ color: '#FFCE00' }}>SUBSCRIPTION PLANS</span>
          </h2>

          <p style={{
            color: '#8892B0',
            fontSize: '16px',
            maxWidth: '650px',
            margin: '0 auto',
            lineHeight: '1.6'
          }}>
            Choose the plan that fits your athletic goals. Switch trainers anytime under one scalable ecosystem. Test live payments with Razorpay Sandbox credentials.
          </p>
        </div>

        {/* ERROR ALERT BANNER */}
        {error && (
          <div style={{
            backgroundColor: 'rgba(255, 68, 68, 0.1)',
            border: '1px solid #FF4444',
            borderRadius: '8px',
            padding: '16px 20px',
            maxWidth: '800px',
            margin: '0 auto 40px auto',
            display: 'flex',
            alignItems: 'center',
            justifyBetween: 'space-between',
            gap: '15px'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span style={{ fontSize: '20px' }}>⚠️</span>
              <span style={{ color: '#FF6666', fontSize: '14px', lineHeight: '1.4' }}>{error}</span>
            </div>
            <button
              onClick={() => setError(null)}
              style={{
                background: 'none',
                border: 'none',
                color: '#FF6666',
                cursor: 'pointer',
                fontSize: '18px',
                fontWeight: 'bold'
              }}
            >
              ✕
            </button>
          </div>
        )}

        {/* SUBSCRIPTION PLAN CARDS GRID */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
          gap: '30px',
          alignItems: 'stretch'
        }}>
          {plans.map((plan) => {
            const isProcessing = loading && processingPlan === plan.id;

            return (
              <div
                key={plan.id}
                style={{
                  backgroundColor: plan.recommended ? '#FFCE00' : '#111111',
                  color: plan.recommended ? '#000000' : '#FFFFFF',
                  borderRadius: '12px',
                  border: plan.recommended ? '2px solid #FFCE00' : '1px solid #222222',
                  padding: '40px 30px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyBetween: 'space-between',
                  position: 'relative',
                  transform: plan.recommended ? 'scale(1.03)' : 'scale(1)',
                  boxShadow: plan.recommended ? '0 15px 40px rgba(255, 206, 0, 0.2)' : '0 10px 30px rgba(0,0,0,0.5)',
                  transition: 'transform 0.3s ease, border-color 0.3s ease'
                }}
              >
                {/* BADGE */}
                <div style={{
                  position: 'absolute',
                  top: '-14px',
                  left: '50%',
                  transform: 'translateX(-50%)',
                  backgroundColor: plan.recommended ? '#000000' : '#222222',
                  color: plan.recommended ? '#FFCE00' : '#8892B0',
                  padding: '4px 16px',
                  borderRadius: '20px',
                  fontSize: '11px',
                  fontWeight: 'bold',
                  letterSpacing: '2px',
                  border: plan.recommended ? '1px solid #FFCE00' : '1px solid #333333'
                }}>
                  {plan.badge}
                </div>

                <div>
                  {/* PLAN TITLE */}
                  <h3 style={{
                    fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                    fontSize: '36px',
                    margin: '0 0 15px 0',
                    letterSpacing: '1px',
                    color: plan.recommended ? '#000000' : '#FFCE00'
                  }}>
                    {plan.name} TIER
                  </h3>

                  {/* PRICE DISPLAY */}
                  <div style={{ marginBottom: '25px' }}>
                    <span style={{
                      fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                      fontSize: '52px',
                      lineHeight: '1',
                      fontWeight: 'bold'
                    }}>
                      {plan.priceDisplay}
                    </span>
                    <span style={{
                      color: plan.recommended ? '#333333' : '#8892B0',
                      fontSize: '14px',
                      marginLeft: '5px'
                    }}>
                      {plan.period}
                    </span>
                  </div>

                  {/* FEATURE LIST */}
                  <ul style={{
                    listStyle: 'none',
                    padding: 0,
                    margin: '0 0 35px 0',
                    textAlign: 'left'
                  }}>
                    {plan.features.map((feat, idx) => (
                      <li key={idx} style={{
                        padding: '10px 0',
                        borderBottom: plan.recommended ? '1px solid rgba(0,0,0,0.1)' : '1px solid #222222',
                        fontSize: '14px',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        color: plan.recommended ? '#111111' : '#CCCCCC'
                      }}>
                        <span style={{ color: plan.recommended ? '#000000' : '#FFCE00', fontWeight: 'bold' }}>✓</span>
                        {feat}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* ACTION BUTTON */}
                <button
                  onClick={() => handleSubscribe(plan)}
                  disabled={loading}
                  style={{
                    backgroundColor: plan.recommended ? '#000000' : '#FFCE00',
                    color: plan.recommended ? '#FFCE00' : '#000000',
                    border: 'none',
                    padding: '16px 20px',
                    fontFamily: "'Bebas Neue', 'Anton', sans-serif",
                    fontSize: '22px',
                    letterSpacing: '1px',
                    borderRadius: '6px',
                    cursor: loading ? 'not-allowed' : 'pointer',
                    opacity: loading && !isProcessing ? 0.6 : 1,
                    fontWeight: 'bold',
                    width: '100%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    transition: 'all 0.2s ease'
                  }}
                >
                  {isProcessing ? (
                    <>
                      <span style={{
                        display: 'inline-block',
                        width: '18px',
                        height: '18px',
                        border: '2px solid rgba(0,0,0,0.2)',
                        borderTopColor: plan.recommended ? '#FFCE00' : '#000000',
                        borderRadius: '50%',
                        animation: 'spin 0.8s linear infinite'
                      }} />
                      INITIALIZING...
                    </>
                  ) : (
                    'SUBSCRIBE NOW'
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {/* RAZORPAY TEST MODE FOOTER DOC */}
        <div style={{
          marginTop: '60px',
          textAlign: 'center',
          backgroundColor: '#111111',
          border: '1px solid #222222',
          borderRadius: '8px',
          padding: '20px',
          color: '#8892B0',
          fontSize: '13px'
        }}>
          🔒 <strong>Razorpay Test Sandbox Integration:</strong> Real money will NOT be charged.
          Uses test mode credentials with instant HMAC signature verification on backend server (`port 5000`).
        </div>

      </div>

      <style>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
};

export default SubscriptionCheckout;
