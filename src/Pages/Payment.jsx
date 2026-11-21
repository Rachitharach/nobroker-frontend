
import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import api from "../api/axios";
import "./Payment.css";

const loadRazorpayScript = () => {
    return new Promise((resolve) => {
        const existingScript = document.querySelector(
            'script[src="https://checkout.razorpay.com/v1/checkout.js"]'
        );

        if (existingScript) {
            if (window.Razorpay) {
                resolve(true);
                return;
            }

            existingScript.addEventListener(
                "load",
                () => resolve(true),
                { once: true }
            );

            existingScript.addEventListener(
                "error",
                () => resolve(false),
                { once: true }
            );

            return;
        }

        const script = document.createElement("script");

        script.src =
            "https://checkout.razorpay.com/v1/checkout.js";

        script.onload = () => resolve(true);
        script.onerror = () => resolve(false);

        document.body.appendChild(script);
    });
};

function Payment() {
    const [paymentMethod, setPaymentMethod] = useState("");
    // const [billingState, setBillingState] = useState("");
    const [showQR, setShowQR] = useState(false);
    const [showBanks, setShowBanks] = useState(false);

    const location = useLocation();
    const navigate = useNavigate();

    

       const {
        planType = "Buyer",
        planId,
        planName,
        price,
        propertyId,
        returnTo
    } = location.state || {};

    const availablePlans = [
        {
            id: "power",
            name: "Power Plan",
            price: 1899,
            contacts: 3,
            description: "Get access to 3 property owner contacts",
        },
        {
            id: "expert",
            name: "Property Expert Plan",
            price: 1999,
            contacts: 5,
            description: "Get access to 5 property owner contacts",
        },
        {
            id: "moneyback",
            name: "Property Expert MoneyBack Plan",
            price: 4999,
            contacts: 7,
            description: "Get access to 7 property owner contacts",
        },
    ];

    const commercialTenantPlans = [
        {
            id: "freedom",
            name: "Freedom",
            price: 1499,
            meetingLimit: 2,
            validityDays: 90,
            description: "Request meetings for 2 properties · 90 days validity",
        },
        {
            id: "relax",
            name: "Relax",
            price: 2999,
            meetingLimit: 3,
            validityDays: 45,
            description: "Request meetings for 3 properties · 45 days validity",
        },
        {
            id: "super-relax",
            name: "Super Relax",
            price: 7499,
            meetingLimit: 5,
            validityDays: 45,
            description: "Request meetings for 5 properties · 45 days validity",
        },
    ];

    const plansForCheckout =
        planType === "CommercialTenant"
            ? commercialTenantPlans
            : availablePlans;

    const [selectedPlan, setSelectedPlan] = useState(
        () =>
            plansForCheckout.find((plan) => plan.id === planId) ||
            plansForCheckout[0]
    );

    const [showPlanExplorer, setShowPlanExplorer] = useState(false);

    const selectedPlanId = selectedPlan.id;
    const selectedPlanName = selectedPlan.name;
    const amount = selectedPlan.price;

    // The backend must calculate the same GST when creating the Razorpay order.
    const gst = Number((amount * 0.18).toFixed(2));
    const total = Number((amount + gst).toFixed(2));

    const [isProcessing, setIsProcessing] = useState(false);

    

    const selectMethod = (method) => {
        setPaymentMethod(method);
    };


        

const handlePayment = () => {
    if (isProcessing) {
        return;
    }

    // COMMERCIAL TENANT: use Stripe Checkout
    if (planType === "CommercialTenant") {
        setIsProcessing(true);

        api.post("/api/payment/commercial-tenant/create-checkout-session", {
            planId: selectedPlanId,
        })
            .then((response) => {
                const checkoutUrl = response.data?.checkoutUrl;

                if (!checkoutUrl) {
                    throw new Error("Stripe Checkout URL was not received.");
                }

                // Redirect user to Stripe's secure payment page
                window.location.href = checkoutUrl;
            })
            .catch((error) => {
                console.error(
                    "Stripe checkout error:",
                    error.response?.data || error.message
                );

                alert(
                    error.response?.data?.message ||
                    error.message ||
                    "Unable to start Stripe payment. Please try again."
                );

                setIsProcessing(false);
            });

        return;
    }

    // BUYER / OWNER: keep existing Razorpay payment flow
    if (!paymentMethod) {
        alert("Please select a payment method.");
        return;
    }

    setIsProcessing(true);

    loadRazorpayScript()
        .then((scriptLoaded) => {
            if (!scriptLoaded || !window.Razorpay) {
                setIsProcessing(false);
                alert("Unable to load Razorpay Checkout. Please try again.");
                return;
            }

            api.post("/api/payment/create-order", {
                planType: planType,
                planId: selectedPlanId,
            })
                .then((orderResponse) => {
                    const order = orderResponse.data;

                    const options = {
                        key: order.keyId,
                        amount: order.amount,
                        currency: order.currency,
                        name: "NoBroker",
                        description: `${selectedPlanName} Subscription`,
                        order_id: order.orderId,

                        handler: function (response) {
                            const verificationData = {
                                razorpay_payment_id: response.razorpay_payment_id,
                                razorpay_order_id: response.razorpay_order_id,
                                razorpay_signature: response.razorpay_signature,
                                planType: planType,
                                planId: selectedPlanId,
                            };

                            api.post("/api/payment/verify", verificationData)
                                .then((verifyResponse) => {
                                    if (verifyResponse.data.success) {
                                        navigate(returnTo || "/properties", {
                                            state: {
                                                unlockProperty: propertyId,
                                            },
                                        });
                                    } else {
                                        alert("Payment verification failed.");
                                    }
                                })
                                .catch((error) => {
                                    console.error(
                                        "Payment verification error:",
                                        error.response?.data || error.message
                                    );

                                    alert(
                                        "Unable to verify payment. Please contact support."
                                    );
                                })
                                .finally(() => {
                                    setIsProcessing(false);
                                });
                        },

                        modal: {
                            ondismiss: function () {
                                setIsProcessing(false);
                                console.log("Razorpay Checkout was closed.");
                            },
                        },

                        theme: {
                            color: "#009587",
                        },
                    };

                    const razorpay = new window.Razorpay(options);

                    razorpay.on("payment.failed", function (response) {
                        console.error("Razorpay payment failed:", response.error);

                        alert(
                            response.error.description ||
                            "Payment failed. Please try again."
                        );

                        setIsProcessing(false);
                    });

                    razorpay.open();
                })
                .catch((error) => {
                    console.error(
                        "Unable to create payment order:",
                        error.response?.data || error.message
                    );

                    alert(
                        error.response?.data?.message ||
                        "Unable to initiate payment. Please try again."
                    );

                    setIsProcessing(false);
                });
        })
        .catch((error) => {
            console.error("Razorpay script loading error:", error);

            alert("Unable to load Razorpay Checkout. Please try again.");

            setIsProcessing(false);
        });
};


    

    return (
        <div className="payment-page">
            <header className="payment-header">
                <button
                    className="payment-back"
                    onClick={() => window.history.back()}
                >
                    &#8592;
                </button>

                <span className="payment-heading">Payments</span>

                <div className="payment-brand">
                    <span className="brand-symbol">%</span>
                    <span className="brand-name">NOBROKER</span>
                    <span className="secure-text">Secure Checkout</span>
                </div>

                {/* <select
                    className="billing-state"
                    value={billingState}
                    onChange={(e) => setBillingState(e.target.value)}
                >
                    <option value="">Billing State</option>
                    <option value="Karnataka">Karnataka</option>
                    <option value="Tamil Nadu">Tamil Nadu</option>
                    <option value="Maharashtra">Maharashtra</option>
                    <option value="Telangana">Telangana</option>
                    <option value="Delhi">Delhi</option>
                    <option value="Kerala">Kerala</option>
                    <option value="Andhra Pradesh">Andhra Pradesh</option>
                    <option value="Other">Other</option>
                </select> */}
            </header>

        <main className="payment-layout">
            <section className="payment-options">

                {planType === "CommercialTenant" ? (
                    <div className="payment-card">
                        <div className="payment-card-heading">
                            <span>Secure payment with Stripe</span>
                        </div>

                        <div style={{ padding: "22px 18px" }}>
                            <p>
                                You will be redirected to Stripe's secure checkout
                                page to complete your payment.
                            </p>

                            <p style={{ color: "#666", fontSize: "13px" }}>
                                Your card details are handled securely by Stripe.
                            </p>
                        </div>
                    </div>
                ) : (
                    <>
                        {/* KEEP YOUR EXISTING UPI SECTION HERE */}

                        {/* KEEP YOUR EXISTING CARDS SECTION HERE */}

                        {/* KEEP YOUR EXISTING NET BANKING SECTION HERE */}

                        <p className="payment-security">
                            🔒 Secure checkout · Payment details will be handled
                            by the payment gateway.
                        </p>
                    </>
                )}

            </section>


                {/* Order summary */}
                <aside className="payment-summary">
                    <div className="summary-plan">
                        <span className="summary-house">⌂</span>
                        <strong>NoBroker Plan Payment</strong>
                        <span className="summary-arrow">›</span>
                    </div>

                    <div className="summary-content">
                        <h3>Price Details</h3>

                        <div className="summary-line">
                            <span>Selected Plan</span>
                            <strong>{selectedPlanName}</strong>
                        </div>

                        <div className="summary-line">
                            <span>Plan Amount</span>
                            <strong>₹{amount.toLocaleString("en-IN")}</strong>
                        </div>

                        <div className="summary-line gst-line">
                            <span>GST (18%)</span>
                            <span>₹{gst.toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}</span>
                        </div>

                        <div className="summary-line">
                            <strong>Payable Amount</strong>
                            <strong>₹{total.toLocaleString("en-IN", {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2
                            })}</strong>
                        </div>

                        {/* <div className="billing-state">
                        <label htmlFor="billingState">Billing State</label>

                        <select
                            id="billingState"
                            value={billingState}
                            onChange={(e) => setBillingState(e.target.value)}
                        >
                            <option value="">Select your state</option>
                            <option value="Karnataka">Karnataka</option>
                            <option value="Maharashtra">Maharashtra</option>
                            <option value="Tamil Nadu">Tamil Nadu</option>
                            <option value="Telangana">Telangana</option>
                            <option value="Kerala">Kerala</option>
                            <option value="Andhra Pradesh">Andhra Pradesh</option>
                            <option value="Delhi">Delhi</option>
                            <option value="Gujarat">Gujarat</option>
                            <option value="Rajasthan">Rajasthan</option>
                            <option value="Uttar Pradesh">Uttar Pradesh</option>
                            <option value="West Bengal">West Bengal</option>
                        </select>
                        </div> */}

                        <button
                            className="choose-payment-button"
                            onClick={handlePayment}
                            disabled={isProcessing}
                        >
                            {isProcessing
                                    ? "Processing..."
                                    : planType === "CommercialTenant"
                                        ? `Continue to Stripe — ₹${total.toLocaleString("en-IN")}`
                                        : `Pay ₹${total.toLocaleString("en-IN")}`}
                                                        </button>

                        {/* <button
                            className="choose-payment-button"
                            onClick={handlePayment}
                        >
                            Choose Payment Mode
                        </button> */}

                        <p className="summary-note">
                            By continuing, you agree to the applicable terms
                            and conditions.
                        </p>

                        {/* Contact limits apply only to Buyer / Owner plans */}
                        {planType !== "CommercialTenant" && (
                        <div className="plan-limit-panel">

                            <div className="plan-limit-icon">
                                !
                            </div>

                            <h3>You've reached your contact limit!</h3>

                            <p>
                                Want to connect with more property owners?
                                Choose a plan and continue exploring properties.
                            </p>

                            <button
                                type="button"
                                className="explore-plans-button"
                                onClick={() => setShowPlanExplorer((previous) => !previous)}
                            >
                                {showPlanExplorer ? "Hide Plans" : "Explore Plans"}
                                <span>{showPlanExplorer ? "▲" : "▼"}</span>
                            </button>

                            {showPlanExplorer && (
                                <div className="plan-explorer">

                                    {availablePlans.map((plan) => (
                                        <div
                                            className={`explore-plan-card ${
                                                selectedPlan.id === plan.id ? "active" : ""
                                            }`}
                                            key={plan.id}
                                        >
                                            <div className="explore-plan-info">
                                                <strong>{plan.name}</strong>

                                                <span>{plan.description}</span>

                                                <b>
                                                    {plan.contacts} Contacts
                                                </b>
                                            </div>

                                            <div className="explore-plan-bottom">
                                                <strong>
                                                    ₹{plan.price.toLocaleString("en-IN")}
                                                </strong>

                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setSelectedPlan(plan);
                                                        setShowPlanExplorer(false);
                                                    }}
                                                >
                                                    {selectedPlan.id === plan.id
                                                        ? "Selected"
                                                        : "Choose this plan"}
                                                </button>
                                                                </div>
                                                            </div>
                                                        ))}

                                                    </div>
                                                )}

                                </div>
                        )}
                    </div>
                </aside>
            </main>
        </div>
        
    );
}

export default Payment;
