import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from "../store";
import {
  setPanNumber,
  setPanError,
  setKycProgress,
  setKycCompleted,
  setPanNotKycVerified,
  setSelectedScheme,
  setActiveStep,
  setShowLoginDialog,
  setLoginEmail,
  setLoginPassword
} from "../store/appSlice";
import { HeaderComponent, AxisLogo } from "../components/HeaderComponent";
import { Toast } from "../components/Toast";
import { validatePAN } from "../utils/validation";

export default function Home() {
  const dispatch = useDispatch();
  const { panNumber, panError, kycProgress, kycCompleted, panNotKycVerified, selectedScheme, activeStep, showLoginDialog, loginEmail, loginPassword } = useSelector(
    (state: RootState) => state.app
  );

  const [toast, setToast] = useState<{ show: boolean; message: string; description?: string; type?: "success" | "warning" | "error" | "info"; action?: any }>({
    show: false,
    message: ""
  });

  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);

  const funds = [
    { name: "Axis Gold Fund", returns: "41%", returnPeriod: "1-Year Return", highlight: "₹1,00,000 invested in 2011 → ₹3.5 Lakhs", icon: "bi-coin", iconColor: "text-warning", iconBg: "bg-warning-subtle" },
    { name: "Axis SmallCap Fund", returns: "15%", returnPeriod: "5-Year CAGR", highlight: "₹1,00,000 invested → ₹2.7 Lakhs", icon: "bi-graph-up-arrow", iconColor: "text-primary", iconBg: "bg-primary-subtle" },
    { name: "Axis NIFTY 100 Fund", returns: "13%", returnPeriod: "5-Year Return", highlight: "₹1,00,000 invested → ₹2.3 Lakhs", icon: "bi-bar-chart-line", iconColor: "text-success", iconBg: "bg-success-subtle" }
  ];

  const handlePANChange = (value: string) => {
    const upperValue = value.toUpperCase();
    dispatch(setPanNumber(upperValue));
    if (upperValue.length === 0) {
      dispatch(setPanError(""));
    } else if (upperValue.length < 10) {
      dispatch(setPanError("PAN must be 10 characters"));
    } else if (!validatePAN(upperValue)) {
      dispatch(setPanError("Invalid PAN format (e.g., ABCDE1234F)"));
    } else {
      dispatch(setPanError(""));
    }
  };

  const handleCheckKYC = () => {
    if (validatePAN(panNumber)) {
      dispatch(setKycProgress(33));
      setTimeout(() => dispatch(setKycProgress(66)), 500);
      setTimeout(() => {
        dispatch(setKycProgress(100));
        const isKycVerified = Math.random() > 0.7;
        if (!isKycVerified) {
          dispatch(setPanNotKycVerified(true));
          setToast({
            show: true,
            message: "KYC Not Completed",
            description: "Your PAN is valid but not KYC verified. You can continue investing, but please complete KYC verification after login.",
            type: "warning",
            action: { label: "Login", onClick: () => dispatch(setShowLoginDialog(true)) }
          });
        } else {
          setToast({ show: true, message: "KYC Verified", description: "Your PAN is KYC verified. You can now proceed to choose a fund.", type: "success" });
        }
        dispatch(setKycCompleted(true));
        dispatch(setActiveStep(2));
      }, 1000);
    }
  };

  const handleSchemeSelect = (index: number) => {
    dispatch(setSelectedScheme(index));
    dispatch(setActiveStep(3));
  };

  const handleSetupUPIAutopay = () => {
    dispatch(setShowLoginDialog(true));
  };

  const handleLogin = () => {
    console.log("Login with:", loginEmail, loginPassword);
    dispatch(setShowLoginDialog(false));
  };

  useEffect(() => {
    if (activeStep === 2 && step2Ref.current) {
      setTimeout(() => {
        step2Ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    } else if (activeStep === 3 && step3Ref.current) {
      setTimeout(() => {
        step3Ref.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 300);
    }
  }, [activeStep]);

  return (
    <>
      <div className="min-vh-100 bg-gradient-custom">
        <Toast {...toast} onClose={() => setToast({ ...toast, show: false })} />
        <HeaderComponent />

        {/* Hero Section */}
        <div className="container px-3 px-lg-4 pt-4 pt-lg-5 pb-3 pb-lg-4" style={{ maxWidth: "800px" }}>
          <div className="text-center mb-4 fade-in">
            <div className="d-inline-flex align-items-center gap-2 bg-pink-100 text-pink-800 px-3 py-2 rounded-pill mb-3 badge-3d">
              <i className="bi bi-shield-check"></i>
              <span className="small">SEBI Registered</span>
            </div>
            <h1 className="mb-3 display-5 display-lg-4 fw-bold">Start your first SIP in 2 mins</h1>
            <p className="text-muted mb-4 fs-5 fs-lg-4">Begin investing in mutual funds with just 3 simple steps</p>
            <div className="d-inline-flex align-items-center gap-2 bg-primary-subtle text-primary px-4 px-lg-5 py-3 py-lg-4 rounded-4 card-3d">
              <i className="bi bi-clock-fill fs-5 fs-lg-4"></i>
              <span className="fs-6 fs-lg-5">⏱️ Takes only 2 minutes to set up your SIP</span>
            </div>
          </div>

          {/* Progress Steps */}
          <div className="mb-4 mb-lg-5 px-3 px-lg-0 progress-steps-container">
            <div className="position-relative d-flex align-items-center justify-content-between">
              {/* Step 1 */}
              <div className="d-flex flex-column align-items-center gap-2 gap-lg-3 position-relative" style={{ zIndex: 10 }}>
                <div
                  className={`step-circle ${activeStep >= 1 ? "active" : ""} ${activeStep === 1 ? "pulse" : ""}`}
                  style={{ width: "3rem", height: "3rem", fontSize: "1.25rem" }}
                >
                  {activeStep > 1 ? <i className="bi bi-check-circle-fill"></i> : "1"}
                </div>
                <span className="small fw-semibold text-nowrap">KYC</span>
              </div>

              {/* Connector 1-2 */}
              <div className="step-connector" style={{ left: "12.5%", right: "62.5%" }}>
                <div className="step-connector-bg">
                  <div className={`step-connector-fill ${activeStep >= 2 ? "active" : ""}`}></div>
                </div>
              </div>

              {/* Step 2 */}
              <div className="d-flex flex-column align-items-center gap-2 gap-lg-3 position-relative" style={{ zIndex: 10 }}>
                <div
                  className={`step-circle ${activeStep >= 2 ? "active" : ""} ${activeStep === 2 ? "pulse" : ""}`}
                  style={{ width: "3rem", height: "3rem", fontSize: "1.25rem" }}
                >
                  {activeStep > 2 ? <i className="bi bi-check-circle-fill"></i> : "2"}
                </div>
                <span className="small fw-semibold text-nowrap">Choose Fund</span>
              </div>

              {/* Connector 2-3 */}
              <div className="step-connector" style={{ left: "62.5%", right: "12.5%" }}>
                <div className="step-connector-bg">
                  <div className={`step-connector-fill ${activeStep >= 3 ? "active" : ""}`}></div>
                </div>
              </div>

              {/* Step 3 */}
              <div className="d-flex flex-column align-items-center gap-2 gap-lg-3 position-relative" style={{ zIndex: 10 }}>
                <div
                  className={`step-circle ${activeStep >= 3 ? "active" : ""} ${activeStep === 3 ? "pulse" : ""}`}
                  style={{ width: "3rem", height: "3rem", fontSize: "1.25rem" }}
                >
                  {activeStep > 3 ? <i className="bi bi-check-circle-fill"></i> : "3"}
                </div>
                <span className="small fw-semibold text-nowrap">Start SIP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Step 1: KYC Verification */}
        <div className="container px-3 px-lg-4 pb-4 pb-lg-5" style={{ maxWidth: "800px" }}>
          <div className="card border-2 card-3d overflow-hidden" style={{ borderColor: kycCompleted ? (panNotKycVerified ? "#fb923c" : "#22c55e") : "#FFBF00" }}>
            <div
              className="p-4 p-lg-5 text-white position-relative overflow-hidden"
              style={{
                background: kycCompleted
                  ? panNotKycVerified
                    ? "linear-gradient(to bottom right, rgb(249, 115, 22), rgb(234, 88, 12))"
                    : "linear-gradient(to bottom right, rgb(34, 197, 94), rgb(22, 163, 74))"
                  : "linear-gradient(to bottom right, #FFBF00, #E5AB00)"
              }}
            >
              {kycCompleted && <div className="gradient-shimmer position-absolute top-0 start-0 w-100 h-100"></div>}
              <div className="d-flex align-items-center justify-content-between mb-3 position-relative" style={{ zIndex: 1 }}>
                <div className="d-flex align-items-center gap-3 gap-lg-4">
                  <div className="bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-center shadow-lg" style={{ width: "3rem", height: "3rem" }}>
                    <i className={`bi ${kycCompleted ? (panNotKycVerified ? "bi-info-circle-fill" : "bi-check-circle-fill") : "bi-file-earmark-check"} fs-4`}></i>
                  </div>
                  <div>
                    <h2 className="text-white mb-0 fs-4 fs-lg-3">KYC Verification</h2>
                    <p className="mb-0 small">{kycCompleted ? (panNotKycVerified ? "Pending KYC" : "Verified") : "Not Started"}</p>
                  </div>
                </div>
                <div className="bg-white bg-opacity-90 text-primary px-3 py-2 rounded-3 shadow">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-clock-fill"></i>
                    <span className="fw-bold fs-5">10s</span>
                  </div>
                </div>
              </div>
            </div>
            <div className="card-body p-4 p-lg-5">
              {!kycCompleted && (
                <div className="rounded-3 p-3 p-lg-4 mb-3 mb-lg-4 card-3d" style={{ backgroundColor: "#FFF9E6", border: "1px solid #FFBF00" }}>
                  <div className="d-flex gap-2">
                    <i className="bi bi-info-circle-fill flex-shrink-0" style={{ color: "#CC9900", marginTop: "0.125rem" }}></i>
                    <p className="mb-0 small" style={{ color: "#8C6900" }}>
                      KYC verification is optional but recommended. You can complete it later during checkout for a seamless experience.
                    </p>
                  </div>
                </div>
              )}
              {panNotKycVerified && kycCompleted && (
                <div className="rounded-3 p-3 p-lg-4 mb-3 mb-lg-4 card-3d border" style={{ backgroundColor: "#FFF4ED", borderColor: "rgb(251, 146, 60)" }}>
                  <div className="d-flex gap-3">
                    <i className="bi bi-info-circle-fill flex-shrink-0 text-warning" style={{ marginTop: "0.125rem" }}></i>
                    <div className="flex-grow-1">
                      <p className="fw-semibold small text-dark mb-1">Complete KYC for Faster Processing</p>
                      <p className="mb-0 small text-dark">
                        Your PAN (<strong>{panNumber}</strong>) is valid. Complete KYC verification after login to enable instant transactions.
                      </p>
                    </div>
                  </div>
                </div>
              )}
              <p className="text-muted mb-3 mb-lg-4">{kycCompleted ? (panNotKycVerified ? "You can proceed! Complete KYC later for faster processing." : "Your KYC verification is complete!") : "Enter your PAN to continue"}</p>
              {!kycCompleted && (
                <div className="mb-3 mb-lg-4" style={{ maxWidth: "28rem" }}>
                  <label htmlFor="pan" className="form-label">
                    PAN Number
                  </label>
                  <input
                    id="pan"
                    type="text"
                    className={`form-control input-3d text-uppercase ${panError && panNumber.length > 0 ? "is-invalid" : ""}`}
                    placeholder="Enter PAN (e.g., ABCDE1234F)"
                    value={panNumber}
                    onChange={(e) => handlePANChange(e.target.value)}
                    maxLength={10}
                  />
                  {panError && panNumber.length > 0 && (
                    <div className="d-flex align-items-start gap-2 small text-danger mt-2">
                      <i className="bi bi-info-circle-fill flex-shrink-0" style={{ marginTop: "0.125rem" }}></i>
                      <span>{panError}</span>
                    </div>
                  )}
                  {!panError && panNumber.length === 10 && (
                    <div className="d-flex align-items-start gap-2 small text-success mt-2">
                      <i className="bi bi-check-circle-fill flex-shrink-0" style={{ marginTop: "0.125rem" }}></i>
                      <span>Valid PAN format</span>
                    </div>
                  )}
                </div>
              )}
              {kycProgress > 0 && kycProgress < 100 && (
                <div className="mb-3">
                  <div className="d-flex justify-content-between small mb-2">
                    <span>Verifying...</span>
                    <span>{kycProgress}%</span>
                  </div>
                  <div className="progress" style={{ height: "0.5rem" }}>
                    <div className="progress-bar" style={{ width: `${kycProgress}%` }}></div>
                  </div>
                </div>
              )}
              {kycCompleted && (
                <div className="mb-3">
                  {["PAN Card verified", "Aadhaar-based e-KYC completed", "Bank account verified"].map((item) => (
                    <div key={item} className="d-flex align-items-center gap-2 small mb-2">
                      <i className="bi bi-check-circle-fill text-success"></i>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              )}
              {!kycCompleted && (
                <div style={{ maxWidth: "28rem" }}>
                  <button className="btn btn-primary w-100 button-3d" disabled={!validatePAN(panNumber) || panNumber.length !== 10} onClick={handleCheckKYC}>
                    Continue with PAN
                    <i className="bi bi-arrow-right ms-2"></i>
                  </button>
                </div>
              )}
              <p className="text-muted text-center small mt-3 mb-0">
                <i className="bi bi-lock-fill me-1" style={{ fontSize: "0.75rem" }}></i>
                Your data is encrypted and secure
              </p>
            </div>
          </div>
        </div>

        {/* Step 2: Choose a Scheme */}
        <div ref={step2Ref} className={`pb-4 pb-lg-5 ${!kycCompleted ? "opacity-40 pe-none" : ""}`}>
          <div className="container px-3 px-lg-4 mb-3 mb-lg-4" style={{ maxWidth: "1200px" }}>
            <div className="d-flex align-items-center justify-content-between mb-2">
              <h2 className="mb-0 fs-4 fs-lg-2">Funds for Beginners</h2>
              <div className="bg-primary text-white px-3 py-2 rounded-3 shadow">
                <div className="d-flex align-items-center gap-2">
                  <i className="bi bi-sparkles"></i>
                  <span className="fw-bold fs-5">1 Click</span>
                </div>
              </div>
            </div>
            {!kycCompleted && (
              <span className="badge bg-light border text-dark badge-3d">
                <i className="bi bi-lock-fill me-1" style={{ fontSize: "0.75rem" }}></i>
                Complete KYC to unlock
              </span>
            )}
          </div>
          <div className="container px-3 px-lg-4" style={{ maxWidth: "1200px" }}>
            <div className="row g-3 g-lg-4">
              {funds.map((fund, index) => (
                <div key={index} className="col-12 col-md-6 col-xl-4">
                  <div
                    className={`card h-100 border-2 p-3 p-lg-4 ${!kycCompleted ? "cursor-not-allowed" : "card-3d cursor-pointer"} ${selectedScheme === index ? "border-primary bg-primary-subtle" : ""}`}
                    onClick={() => (kycCompleted ? handleSchemeSelect(index) : null)}
                  >
                    <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-3 h-100">
                      <div className="d-flex align-items-center gap-3 flex-shrink-0 w-100 w-lg-auto">
                        <div className={`rounded-circle ${fund.iconBg} d-flex align-items-center justify-content-center shadow`} style={{ width: "3rem", height: "3rem" }}>
                          <i className={`${fund.icon} ${fund.iconColor} fs-4`}></i>
                        </div>
                        <div className="min-w-0 flex-grow-1 flex-lg-grow-0">
                          <h3 className="mb-0 fs-6 fs-lg-5">{fund.name}</h3>
                        </div>
                      </div>
                      <div className="flex-grow-1 min-w-0 w-100 w-lg-auto">
                        <div className="d-flex align-items-baseline gap-2 mb-1">
                          <span className="text-success fw-semibold fs-5 fs-lg-4">{fund.returns}</span>
                          <span className="small text-muted">{fund.returnPeriod}</span>
                        </div>
                        <p className="mb-0 small text-muted text-truncate">{fund.highlight}</p>
                      </div>
                      <div className="flex-shrink-0 w-100 w-lg-auto">
                        <button className={`btn btn-sm ${selectedScheme === index ? "btn-primary" : "btn-outline-secondary"} button-3d w-100 w-lg-auto`} disabled={!kycCompleted}>
                          {selectedScheme === index ? (
                            <>
                              <i className="bi bi-check-circle-fill me-1"></i>
                              Selected
                            </>
                          ) : (
                            "Select"
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Step 3: Start SIP */}
        <div ref={step3Ref} className={`container px-3 px-lg-4 pb-4 pb-lg-5 ${selectedScheme === null ? "opacity-40 pe-none" : ""}`} style={{ maxWidth: "800px" }}>
          {selectedScheme === null && (
            <span className="badge bg-light border text-dark badge-3d mb-3">
              <i className="bi bi-lock-fill me-1" style={{ fontSize: "0.75rem" }}></i>
              Select a scheme to unlock
            </span>
          )}
          <div className="card border-2 border-success-subtle card-3d overflow-hidden">
            <div className="bg-gradient-green p-4 p-lg-5 text-white position-relative overflow-hidden">
              {selectedScheme !== null && <div className="gradient-shimmer position-absolute top-0 start-0 w-100 h-100" style={{ opacity: 0.3 }}></div>}
              <div className="d-flex align-items-center justify-content-between mb-3 position-relative" style={{ zIndex: 1 }}>
                <div className="d-flex align-items-center gap-3 gap-lg-4">
                  <div className="bg-white bg-opacity-20 rounded-circle d-flex align-items-center justify-content-center shadow-lg" style={{ width: "3rem", height: "3rem" }}>
                    <i className="bi bi-wallet2 fs-4"></i>
                  </div>
                  <div>
                    <h2 className="text-white mb-0 fs-4 fs-lg-3">Start Your SIP</h2>
                    <p className="mb-0 small">Automated investing made easy</p>
                  </div>
                </div>
                <div className="bg-white bg-opacity-90 text-success px-3 py-2 rounded-3 shadow">
                  <div className="d-flex align-items-center gap-2">
                    <i className="bi bi-clock-fill"></i>
                    <span className="fw-bold fs-5">120s</span>
                  </div>
                </div>
              </div>
              <img
                src="https://images.unsplash.com/photo-1758598304167-ebf66988f924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcGF5bWVudCUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzU5NzM0ODkxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="UPI Payment"
                className="w-100 rounded-3 shadow-lg position-relative"
                style={{ height: "8rem", objectFit: "cover", zIndex: 1 }}
              />
            </div>
            <div className="card-body p-4 p-lg-5">
              <p className="text-muted mb-3">Set up your SIP with UPI Autopay in just a few taps</p>
              <div className="bg-light rounded-3 p-3 mb-3">
                <div className="d-flex align-items-center gap-3 mb-3">
                  <div className="fs-2">🏦</div>
                  <div className="flex-grow-1">
                    <p className="mb-0 small">UPI Autopay Enabled</p>
                    <p className="mb-0 small text-muted">Hassle-free automatic payments</p>
                  </div>
                </div>
                <div className="d-flex gap-2 flex-wrap">
                  <span className="badge bg-white border">Google Pay</span>
                  <span className="badge bg-white border">PhonePe</span>
                  <span className="badge bg-white border">Paytm</span>
                </div>
              </div>
              <div className="mb-3">
                {["Minimum SIP amount: ₹500/month", "Auto-debit on your chosen date", "Pause or modify anytime"].map((item) => (
                  <div key={item} className="d-flex align-items-start gap-2 small mb-2">
                    <i className="bi bi-check-circle-fill text-success flex-shrink-0" style={{ marginTop: "0.125rem" }}></i>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              <div style={{ maxWidth: "28rem" }}>
                <button className="btn btn-primary w-100 button-3d fs-6 py-2 py-lg-3" disabled={selectedScheme === null} onClick={handleSetupUPIAutopay}>
                  Setup UPI Autopay
                  <i className="bi bi-arrow-right ms-2"></i>
                </button>
              </div>
              <p className="text-muted text-center small mt-3 mb-0">
                <i className="bi bi-shield-check me-1" style={{ fontSize: "0.75rem" }}></i>
                Secure payments via NPCI
              </p>
            </div>
          </div>
        </div>

        {/* Login Dialog */}
        {showLoginDialog && (
          <>
            <div className="modal-backdrop fade show"></div>
            <div className="modal fade show d-block" tabIndex={-1}>
              <div className="modal-dialog modal-dialog-centered">
                <div className="modal-content">
                  <div className="modal-header border-0 pb-0">
                    <button type="button" className="btn-close" onClick={() => dispatch(setShowLoginDialog(false))}></button>
                  </div>
                  <div className="modal-body text-center">
                    <div className="d-flex justify-content-center mb-4">
                      <div className="rounded-circle bg-success-subtle d-flex align-items-center justify-content-center shadow-lg" style={{ width: "4rem", height: "4rem" }}>
                        <i className="bi bi-balloon-fill text-success fs-2"></i>
                      </div>
                    </div>
                    <h5 className="modal-title fs-3 mb-2">Congratulations!</h5>
                    <p className="text-muted mb-4">You are ready to purchase your first fund. Login to continue.</p>
                    <div className="mb-3">
                      <label htmlFor="email" className="form-label text-start w-100">
                        Email or Mobile
                      </label>
                      <input
                        id="email"
                        type="text"
                        className="form-control input-3d"
                        placeholder="Enter email or mobile number"
                        value={loginEmail}
                        onChange={(e) => dispatch(setLoginEmail(e.target.value))}
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="password" className="form-label text-start w-100">
                        Password
                      </label>
                      <input
                        id="password"
                        type="password"
                        className="form-control input-3d"
                        placeholder="Enter password"
                        value={loginPassword}
                        onChange={(e) => dispatch(setLoginPassword(e.target.value))}
                      />
                    </div>
                    <button className="btn btn-primary w-100 button-3d mb-3" onClick={handleLogin}>
                      <i className="bi bi-box-arrow-in-right me-2"></i>
                      Login & Continue
                    </button>
                    <button className="btn btn-link text-muted small">Don't have an account? Sign up</button>
                    <p className="text-muted small mt-3 mb-0">
                      <i className="bi bi-lock-fill me-1" style={{ fontSize: "0.75rem" }}></i>
                      Your credentials are secure and encrypted
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {/* Trust & Support Section */}
        <div className="container px-3 px-lg-4 pb-5 pb-lg-6" style={{ maxWidth: "800px" }}>
          <div className="bg-light rounded-3 p-4 p-lg-5 card-3d">
            <h3 className="text-center mb-4 mb-lg-5 fs-4 fs-lg-3">Trusted & Secure</h3>
            <div className="row g-4 g-lg-5 mb-4 mb-lg-5">
              {[
                { icon: "bi-shield-check", color: "primary", label: "SEBI Registered" },
                { icon: "bi-lock-fill", color: "success", label: "256-bit SSL" },
                { icon: "bi-headset", color: "purple", label: "24/7 Support" }
              ].map((item) => (
                <div key={item.label} className="col-4 text-center">
                  <div className={`mx-auto mb-2 mb-lg-3 bg-${item.color}-subtle rounded-circle d-flex align-items-center justify-content-center shadow`} style={{ width: "3rem", height: "3rem" }}>
                    <i className={`${item.icon} text-${item.color} fs-4`}></i>
                  </div>
                  <p className="mb-0 small fw-medium">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="border-top pt-4 pt-lg-5">
              <div className="d-flex align-items-center justify-content-between mb-2 mb-lg-3">
                <span className="text-muted small">Need help?</span>
                <button className="btn btn-link p-0 small">Contact Support</button>
              </div>
              <div className="d-flex align-items-center justify-content-between">
                <span className="text-muted small">Privacy Policy</span>
                <button className="btn btn-link p-0 small">Learn More</button>
              </div>
            </div>
          </div>
          <p className="text-muted text-center small mt-4 mt-lg-5 mb-0">Mutual fund investments are subject to market risks. Read all scheme related documents carefully.</p>
        </div>

        {/* FAQ Section */}
        <div className="container px-3 px-lg-4 pb-5 pb-lg-6" style={{ maxWidth: "1200px" }}>
          <h2 className="mb-4 mb-lg-5 text-center fs-3 fs-lg-2">Frequently Asked Questions</h2>
          <div className="row g-4">
            {[
              { q: "What is a mutual fund?", a: "A mutual fund is a professionally managed investment scheme that pools money from multiple investors to invest in securities like stocks, bonds, and other assets. It offers diversification and professional management for your investments." },
              { q: "What is KYC and why is it required?", a: "KYC (Know Your Customer) is a mandatory verification process required by SEBI regulations. It helps verify your identity and prevent fraud. You only need to complete KYC once, and it's valid across all mutual fund investments in India." },
              { q: "What is a SIP?", a: "SIP (Systematic Investment Plan) allows you to invest a fixed amount regularly in mutual funds. It's like a recurring deposit but with potential for higher returns. You can start with as little as ₹500 per month." },
              { q: "How does UPI Autopay work?", a: "UPI Autopay is an automated payment system that automatically debits your SIP amount from your bank account on a scheduled date. Once set up, you don't need to manually make payments each month. It's secure, convenient, and you can pause or modify it anytime." },
              { q: "Can I withdraw my money anytime?", a: "Yes, most mutual funds are liquid investments. You can redeem your units anytime, and the money typically reaches your bank account within 1-3 business days. However, some funds may have an exit load if redeemed before a certain period." },
              { q: "Is my investment safe?", a: "Mutual funds are regulated by SEBI and managed by professional fund managers. Your investments are held in a separate trust, not with the fund house. However, mutual funds are market-linked and returns are not guaranteed. Always assess your risk tolerance before investing." },
              { q: "What documents do I need for KYC?", a: "For KYC verification, you'll need: (1) PAN card, (2) Aadhaar card for e-KYC, and (3) Bank account details. The entire process is digital and can be completed in just 10 seconds with our streamlined system." },
              { q: "What is the minimum investment amount?", a: "You can start investing with as little as ₹500 per month through SIP. For lump sum investments, the minimum amount varies by fund but typically starts from ₹1,000 to ₹5,000." }
            ].map((faq, idx) => (
              <div key={idx} className="col-12 col-lg-6">
                <div className="accordion" id={`faq-${idx}`}>
                  <div className="accordion-item border rounded-3">
                    <h2 className="accordion-header">
                      <button className="accordion-button collapsed fw-semibold" type="button" data-bs-toggle="collapse" data-bs-target={`#collapse-${idx}`}>
                        {faq.q}
                      </button>
                    </h2>
                    <div id={`collapse-${idx}`} className="accordion-collapse collapse" data-bs-parent={`#faq-${idx}`}>
                      <div className="accordion-body">{faq.a}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <footer className="header-primary text-white">
          <div className="container-fluid px-3 px-lg-4 py-4 py-lg-5">
            <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-4">
              <div className="d-flex align-items-center">
                <AxisLogo className="h-6" />
              </div>
              <div className="d-flex flex-wrap align-items-center justify-content-center gap-3 gap-lg-4">
                <button className="btn btn-link text-white text-decoration-none p-0 small">Terms & Conditions</button>
                <span className="text-white-50 d-none d-sm-inline">•</span>
                <button className="btn btn-link text-white text-decoration-none p-0 small">Privacy Policy</button>
              </div>
            </div>
            <div className="mt-4 mt-lg-5 pt-4 pt-lg-5 border-top border-white border-opacity-20">
              <p className="text-center small text-white-50 mb-0">© {new Date().getFullYear()} Axis Mutual Fund. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
