import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { motion, AnimatePresence } from "motion/react";
import { toast, Toaster } from "sonner@2.0.3";
import {
  CheckCircle2,
  Shield,
  TrendingUp,
  Smartphone,
  Lock,
  HeadphonesIcon,
  FileCheck,
  Wallet,
  ArrowRight,
  Clock,
  AlertCircle,
  Coins,
  BarChart3,
  LineChart,
  PartyPopper,
  LogIn,
  Sparkles,
  AlertTriangle,
} from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { Header, AxisLogo } from "./components/Header";

export default function App() {
  const [panNumber, setPanNumber] = useState("");
  const [panError, setPanError] = useState("");
  const [kycProgress, setKycProgress] = useState(0);
  const [kycCompleted, setKycCompleted] = useState(false);
  const [panNotKycVerified, setPanNotKycVerified] = useState(false);
  const [selectedScheme, setSelectedScheme] = useState(null);
  const [activeStep, setActiveStep] = useState(1);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const step2Ref = useRef(null);
  const step3Ref = useRef(null);
  const faqRef = useRef(null);
  const [openAccordion, setOpenAccordion] = useState(null);

  const funds = [
    {
      name: "Axis Gold Fund",
      returns: "41%",
      returnPeriod: "1-Year Return",
      highlight: "₹1,00,000 invested in 2011 → ₹3.5 Lakhs",
      icon: Coins,
      iconColor: "text-warning",
      iconBg: "bg-warning",
    },
    {
      name: "Axis SmallCap Fund",
      returns: "15%",
      returnPeriod: "5-Year CAGR",
      highlight: "₹1,00,000 invested → ₹2.7 Lakhs",
      icon: TrendingUp,
      iconColor: "text-primary",
      iconBg: "bg-primary",
    },
    {
      name: "Axis NIFTY 100 Fund",
      returns: "13%",
      returnPeriod: "5-Year Return",
      highlight: "₹1,00,000 invested → ₹2.3 Lakhs",
      icon: LineChart,
      iconColor: "text-success",
      iconBg: "bg-success",
    },
  ];

  const validatePAN = (pan) => {
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan);
  };

  const handlePANChange = (value) => {
    const upperValue = value.toUpperCase();
    setPanNumber(upperValue);

    if (upperValue.length === 0) {
      setPanError("");
    } else if (upperValue.length < 10) {
      setPanError("PAN must be 10 characters");
    } else if (!validatePAN(upperValue)) {
      setPanError("Invalid PAN format (e.g., ABCDE1234F)");
    } else {
      setPanError("");
    }
  };

  const handleCheckKYC = () => {
    if (validatePAN(panNumber)) {
      setKycProgress(33);
      setTimeout(() => setKycProgress(66), 500);
      setTimeout(() => {
        setKycProgress(100);
        const isKycVerified = Math.random() > 0.7;

        if (!isKycVerified) {
          setPanNotKycVerified(true);
          toast.warning("KYC Not Completed", {
            description:
              "Your PAN is valid but not KYC verified. You can continue investing, but please complete KYC verification after login.",
            duration: 6000,
            action: {
              label: "Login",
              onClick: () => setShowLoginDialog(true),
            },
          });
        } else {
          toast.success("KYC Verified", {
            description:
              "Your PAN is KYC verified. You can now proceed to choose a fund.",
            duration: 4000,
          });
        }

        setKycCompleted(true);
        setActiveStep(2);
      }, 1000);
    }
  };

  const handleSchemeSelect = (index) => {
    setSelectedScheme(index);
    setActiveStep(3);
  };

  const handleSetupUPIAutopay = () => {
    setShowLoginDialog(true);
  };

  const handleLogin = () => {
    console.log("Login with:", loginEmail, loginPassword);
    setShowLoginDialog(false);
  };

  useEffect(() => {
    if (activeStep === 2 && step2Ref.current) {
      setTimeout(() => {
        step2Ref.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 300);
    } else if (activeStep === 3 && step3Ref.current) {
      setTimeout(() => {
        step3Ref.current?.scrollIntoView({
          behavior: "smooth",
          block: "center",
        });
      }, 300);
    }
  }, [activeStep]);

  return (
    <div className="min-vh-100 bg-gradient-pink">
      <Toaster position="top-center" richColors />
      
      <Header setShowLoginDialog={setShowLoginDialog} />

      {/* Hero Section */}
      <div className="container px-3 px-md-4 pt-4 pt-lg-5 pb-3 pb-lg-4">
        <motion.div
          className="text-center mb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="d-inline-flex align-items-center gap-2 bg-light text-danger px-4 py-2 rounded-pill mb-3 badge-3d"
            style={{ backgroundColor: "#fce7f3", color: "#9f1239" }}
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 200,
            }}
          >
            <Shield className="w-4 h-4" style={{ width: "16px", height: "16px" }} />
            <span className="small">SEBI Registered</span>
          </motion.div>

          <motion.h1
            className="mb-3 display-5 fw-bold"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Start your first SIP in 2 mins
          </motion.h1>

          <motion.p
            className="text-muted-foreground mb-4 fs-5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Begin investing in mutual funds with just 3 simple steps
          </motion.p>

          <motion.div
            className="d-inline-flex align-items-center gap-2 px-4 px-lg-5 py-3 py-lg-4 rounded-3 card-3d"
            style={{ backgroundColor: "rgba(151, 20, 77, 0.1)", color: "#97144d" }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            <Clock style={{ width: "24px", height: "24px" }} />
            <span className="fs-6">⏱️ Takes only 2 minutes to set up your SIP</span>
          </motion.div>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          className="mb-4 mb-lg-5 px-3 px-lg-0"
          style={{ maxWidth: "768px", margin: "0 auto" }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="position-relative d-flex align-items-center justify-content-between">
            {/* Step 1 */}
            <div className="d-flex flex-column align-items-center gap-2 position-relative" style={{ zIndex: 10 }}>
              <motion.div
                className={`rounded-circle d-flex align-items-center justify-content-center fw-bold border border-4 border-white ${
                  activeStep >= 1 ? "bg-primary text-white shadow-lg" : "bg-secondary text-white-50 shadow"
                }`}
                style={{
                  width: "56px",
                  height: "56px",
                  fontSize: "1.25rem",
                  backgroundColor: activeStep >= 1 ? "#97144d" : "#6c757d",
                }}
                whileHover={{ scale: 1.05 }}
                animate={
                  activeStep === 1
                    ? {
                        scale: [1, 1.08, 1],
                        boxShadow: [
                          "0 10px 15px -3px rgba(151, 20, 77, 0.1)",
                          "0 20px 25px -5px rgba(151, 20, 77, 0.3)",
                          "0 10px 15px -3px rgba(151, 20, 77, 0.1)",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  repeat: activeStep === 1 ? Infinity : 0,
                  repeatDelay: 2,
                }}
              >
                {activeStep > 1 ? <CheckCircle2 style={{ width: "32px", height: "32px" }} /> : "1"}
              </motion.div>
              <span className="small fw-bold text-center">KYC</span>
            </div>

            {/* Connector 1-2 */}
            <div
              className="position-absolute"
              style={{
                left: "12.5%",
                right: "62.5%",
                top: "28px",
                height: "4px",
                zIndex: 0,
              }}
            >
              <div className="h-100 bg-secondary rounded-pill overflow-hidden" style={{ backgroundColor: "#e5e5e5" }}>
                <motion.div
                  className="h-100 rounded-pill bg-primary"
                  style={{ backgroundColor: "#97144d" }}
                  initial={{ width: "0%" }}
                  animate={{
                    width: activeStep >= 2 ? "100%" : "0%",
                  }}
                  transition={{
                    duration: 0.6,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </div>

            {/* Step 2 */}
            <div className="d-flex flex-column align-items-center gap-2 position-relative" style={{ zIndex: 10 }}>
              <motion.div
                className={`rounded-circle d-flex align-items-center justify-content-center fw-bold border border-4 border-white ${
                  activeStep >= 2 ? "bg-primary text-white shadow-lg" : "bg-secondary text-white-50 shadow"
                }`}
                style={{
                  width: "56px",
                  height: "56px",
                  fontSize: "1.25rem",
                  backgroundColor: activeStep >= 2 ? "#97144d" : "#6c757d",
                }}
                whileHover={{ scale: 1.05 }}
                animate={
                  activeStep === 2
                    ? {
                        scale: [1, 1.08, 1],
                        boxShadow: [
                          "0 10px 15px -3px rgba(151, 20, 77, 0.1)",
                          "0 20px 25px -5px rgba(151, 20, 77, 0.3)",
                          "0 10px 15px -3px rgba(151, 20, 77, 0.1)",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  repeat: activeStep === 2 ? Infinity : 0,
                  repeatDelay: 2,
                }}
              >
                {activeStep > 2 ? <CheckCircle2 style={{ width: "32px", height: "32px" }} /> : "2"}
              </motion.div>
              <span className="small fw-bold text-center">Choose Fund</span>
            </div>

            {/* Connector 2-3 */}
            <div
              className="position-absolute"
              style={{
                left: "62.5%",
                right: "12.5%",
                top: "28px",
                height: "4px",
                zIndex: 0,
              }}
            >
              <div className="h-100 bg-secondary rounded-pill overflow-hidden" style={{ backgroundColor: "#e5e5e5" }}>
                <motion.div
                  className="h-100 rounded-pill bg-primary"
                  style={{ backgroundColor: "#97144d" }}
                  initial={{ width: "0%" }}
                  animate={{
                    width: activeStep >= 3 ? "100%" : "0%",
                  }}
                  transition={{
                    duration: 0.6,
                    ease: "easeInOut",
                  }}
                />
              </div>
            </div>

            {/* Step 3 */}
            <div className="d-flex flex-column align-items-center gap-2 position-relative" style={{ zIndex: 10 }}>
              <motion.div
                className={`rounded-circle d-flex align-items-center justify-content-center fw-bold border border-4 border-white ${
                  activeStep >= 3 ? "bg-primary text-white shadow-lg" : "bg-secondary text-white-50 shadow"
                }`}
                style={{
                  width: "56px",
                  height: "56px",
                  fontSize: "1.25rem",
                  backgroundColor: activeStep >= 3 ? "#97144d" : "#6c757d",
                }}
                whileHover={{ scale: 1.05 }}
                animate={
                  activeStep === 3
                    ? {
                        scale: [1, 1.08, 1],
                        boxShadow: [
                          "0 10px 15px -3px rgba(151, 20, 77, 0.1)",
                          "0 20px 25px -5px rgba(151, 20, 77, 0.3)",
                          "0 10px 15px -3px rgba(151, 20, 77, 0.1)",
                        ],
                      }
                    : {}
                }
                transition={{
                  duration: 1,
                  repeat: activeStep === 3 ? Infinity : 0,
                  repeatDelay: 2,
                }}
              >
                {activeStep > 3 ? <CheckCircle2 style={{ width: "32px", height: "32px" }} /> : "3"}
              </motion.div>
              <span className="small fw-bold text-center">Start SIP</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Step 1: KYC Verification */}
      <div className="container px-3 px-md-4 pb-4 pb-lg-5">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.7,
            type: "spring",
            stiffness: 100,
          }}
        >
          <div
            className={`card overflow-hidden border-2 card-3d ${
              kycCompleted
                ? panNotKycVerified
                  ? "border-warning card-3d-active"
                  : "border-success card-3d-active"
                : ""
            }`}
            style={{
              borderColor: kycCompleted ? (panNotKycVerified ? "#fb923c" : "#22c55e") : "#FFBF00",
              borderWidth: "2px",
            }}
          >
            <div
              className="p-4 p-lg-5 text-white position-relative overflow-hidden"
              style={{
                background: kycCompleted
                  ? panNotKycVerified
                    ? "linear-gradient(to bottom right, rgb(249, 115, 22), rgb(234, 88, 12))"
                    : "linear-gradient(to bottom right, rgb(34, 197, 94), rgb(22, 163, 74))"
                  : "linear-gradient(to bottom right, #FFBF00, #E5AB00)",
              }}
            >
              {kycCompleted && (
                <motion.div
                  className="position-absolute top-0 start-0 end-0 bottom-0 gradient-shimmer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                />
              )}
              <div className="d-flex align-items-center justify-content-between mb-3 position-relative" style={{ zIndex: 10 }}>
                <div className="d-flex align-items-center gap-3">
                  <motion.div
                    className="rounded-circle d-flex align-items-center justify-content-center shadow-lg"
                    style={{
                      width: "64px",
                      height: "64px",
                      backgroundColor: "rgba(255, 255, 255, 0.2)",
                      backdropFilter: "blur(8px)",
                    }}
                    animate={kycCompleted && !panNotKycVerified ? { rotate: 360 } : {}}
                    transition={{ duration: 0.6 }}
                  >
                    {kycCompleted ? (
                      panNotKycVerified ? (
                        <AlertCircle style={{ width: "32px", height: "32px" }} />
                      ) : (
                        <CheckCircle2 style={{ width: "32px", height: "32px" }} />
                      )
                    ) : (
                      <FileCheck style={{ width: "32px", height: "32px" }} />
                    )}
                  </motion.div>
                  <div>
                    <h2 className="text-white h4 mb-1">KYC Verification</h2>
                    <motion.p
                      className={`mb-0 ${
                        kycCompleted
                          ? panNotKycVerified
                            ? "text-warning-emphasis"
                            : "text-success-emphasis"
                          : "text-white-50"
                      }`}
                      style={{ opacity: 0.9 }}
                      animate={kycCompleted ? { scale: [1, 1.05, 1] } : {}}
                    >
                      {kycCompleted ? (panNotKycVerified ? "Pending KYC" : "Verified") : "Not Started"}
                    </motion.p>
                  </div>
                </div>
                <motion.div
                  className="bg-white text-primary px-3 py-2 rounded-3 shadow-lg"
                  style={{ backgroundColor: "rgba(255, 255, 255, 0.9)", backdropFilter: "blur(8px)" }}
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="d-flex align-items-center gap-2">
                    <Clock style={{ width: "20px", height: "20px" }} />
                    <span className="fw-bold fs-5">10s</span>
                  </div>
                </motion.div>
              </div>
            </div>
            
            <div className="card-body p-4 p-lg-5">
              <AnimatePresence mode="wait">
                {!kycCompleted && (
                  <motion.div
                    className="alert-warning-custom mb-3"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="d-flex gap-2">
                      <AlertCircle style={{ width: "20px", height: "20px", color: "#CC9900", flexShrink: 0 }} />
                      <p className="mb-0 small">
                        KYC verification is optional but recommended. You can complete it later during checkout for a
                        seamless experience.
                      </p>
                    </div>
                  </motion.div>
                )}
                {panNotKycVerified && kycCompleted && (
                  <motion.div
                    className="alert-orange-custom mb-3"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="d-flex gap-3">
                      <AlertCircle style={{ width: "20px", height: "20px", color: "#ea580c", flexShrink: 0 }} />
                      <div className="flex-fill">
                        <p className="fw-bold small mb-1" style={{ color: "#9a3412" }}>
                          Complete KYC for Faster Processing
                        </p>
                        <p className="mb-0 small" style={{ color: "#9a3412" }}>
                          Your PAN (<strong>{panNumber}</strong>) is valid. Complete KYC verification after login to
                          enable instant transactions.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="text-muted-foreground mb-4">
                {kycCompleted
                  ? panNotKycVerified
                    ? "You can proceed! Complete KYC later for faster processing."
                    : "Your KYC verification is complete!"
                  : "Enter your PAN to continue"}
              </p>

              <AnimatePresence mode="wait">
                {!kycCompleted && (
                  <motion.div
                    className="mb-4"
                    style={{ maxWidth: "448px" }}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="mb-3">
                      <label htmlFor="pan" className="form-label">
                        PAN Number
                      </label>
                      <input
                        id="pan"
                        type="text"
                        className={`form-control input-3d text-uppercase ${
                          panError && panNumber.length > 0 ? "is-invalid" : ""
                        }`}
                        placeholder="Enter PAN (e.g., ABCDE1234F)"
                        value={panNumber}
                        onChange={(e) => handlePANChange(e.target.value)}
                        maxLength={10}
                      />
                      <AnimatePresence mode="wait">
                        {panError && panNumber.length > 0 && (
                          <motion.div
                            className="d-flex align-items-start gap-2 small text-danger mt-2"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                          >
                            <AlertCircle style={{ width: "16px", height: "16px", flexShrink: 0 }} />
                            <span>{panError}</span>
                          </motion.div>
                        )}
                        {!panError && panNumber.length === 10 && (
                          <motion.div
                            className="d-flex align-items-start gap-2 small text-success mt-2"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                          >
                            <CheckCircle2 style={{ width: "16px", height: "16px", flexShrink: 0 }} />
                            <span>Valid PAN format</span>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {kycProgress > 0 && kycProgress < 100 && (
                <div className="mb-3">
                  <div className="d-flex justify-content-between small mb-2">
                    <span>Verifying...</span>
                    <span>{kycProgress}%</span>
                  </div>
                  <div className="progress-custom">
                    <div
                      className="progress-bar-custom"
                      style={{ width: `${kycProgress}%` }}
                      role="progressbar"
                      aria-valuenow={kycProgress}
                      aria-valuemin="0"
                      aria-valuemax="100"
                    ></div>
                  </div>
                </div>
              )}

              <AnimatePresence mode="wait">
                {kycCompleted && (
                  <motion.div
                    className="mb-3"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {["PAN Card verified", "Aadhaar-based e-KYC completed", "Bank account verified"].map((item, idx) => (
                      <motion.div
                        key={item}
                        className="d-flex align-items-center gap-2 small mb-2"
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.1 }}
                      >
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{
                            delay: idx * 0.1 + 0.2,
                            type: "spring",
                          }}
                        >
                          <CheckCircle2 style={{ width: "16px", height: "16px", color: "#22c55e" }} />
                        </motion.div>
                        <span>{item}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence mode="wait">
                {!kycCompleted && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    style={{ maxWidth: "448px" }}
                  >
                    <button
                      className="btn btn-primary w-100 button-3d btn-lg"
                      onClick={handleCheckKYC}
                      disabled={!validatePAN(panNumber) || panNumber.length !== 10}
                    >
                      Continue with PAN
                      <ArrowRight style={{ width: "16px", height: "16px", marginLeft: "8px" }} />
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.p
                className="text-center small text-muted-foreground mt-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Lock style={{ width: "12px", height: "12px", display: "inline", marginRight: "4px" }} />
                Your data is encrypted and secure
              </motion.p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Step 2: Choose a Scheme */}
      <motion.div
        ref={step2Ref}
        className={`pb-4 pb-lg-5 ${!kycCompleted ? "opacity-40 pointer-events-none" : ""}`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: kycCompleted ? 1 : 0.4, y: 0 }}
        transition={{
          delay: kycCompleted ? 0.3 : 0,
          type: "spring",
          stiffness: 100,
        }}
      >
        <div className="container px-3 px-md-4 mb-3 mb-lg-4">
          <div className="d-flex align-items-center justify-content-between mb-2">
            <motion.h2
              className="h3 mb-0"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: kycCompleted ? 0.4 : 0 }}
            >
              Funds for Beginners
            </motion.h2>
            <motion.div
              className="bg-primary text-white px-3 py-2 rounded-3 shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: kycCompleted ? 0.5 : 0,
                type: "spring",
              }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="d-flex align-items-center gap-2">
                <Sparkles style={{ width: "16px", height: "16px" }} />
                <span className="fw-bold">1 Click</span>
              </div>
            </motion.div>
          </div>
          <AnimatePresence>
            {!kycCompleted && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
              >
                <span
                  className="badge text-bg-secondary badge-3d mt-2"
                  style={{ border: "1px solid #dee2e6" }}
                >
                  <Lock style={{ width: "12px", height: "12px", marginRight: "4px" }} />
                  Complete KYC to unlock
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="container px-3 px-md-4">
          <div className="row g-3">
            {funds.map((fund, index) => {
              const Icon = fund.icon;
              return (
                <div key={index} className="col-12 col-md-6 col-xl-4">
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: kycCompleted ? 0.6 + index * 0.1 : 0,
                    }}
                    whileHover={kycCompleted ? { scale: 1.02 } : {}}
                    whileTap={kycCompleted ? { scale: 0.98 } : {}}
                    onClick={() => (!kycCompleted ? null : handleSchemeSelect(index))}
                    className={`card border-2 p-3 p-lg-4 h-100 ${
                      !kycCompleted ? "cursor-not-allowed" : "card-3d"
                    } ${selectedScheme === index ? "border-primary card-3d-active" : ""}`}
                    style={{
                      borderColor: selectedScheme === index ? "#97144d" : "#dee2e6",
                      borderWidth: "2px",
                      backgroundColor: selectedScheme === index ? "rgba(151, 20, 77, 0.05)" : "white",
                      cursor: kycCompleted ? "pointer" : "not-allowed",
                    }}
                  >
                    <div className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-3 h-100">
                      <div className="d-flex align-items-center gap-3 flex-shrink-0 w-100 w-lg-auto">
                        <motion.div
                          className={`rounded-circle d-flex align-items-center justify-content-center shadow ${fund.iconBg} bg-opacity-25`}
                          style={{
                            width: "56px",
                            height: "56px",
                          }}
                          whileHover={{ rotate: 5 }}
                          transition={{
                            type: "spring",
                            stiffness: 300,
                          }}
                        >
                          <Icon className={fund.iconColor} style={{ width: "28px", height: "28px" }} />
                        </motion.div>
                        <div className="min-w-0 flex-fill flex-lg-grow-0">
                          <h3 className="h6 mb-0">{fund.name}</h3>
                        </div>
                      </div>

                      <div className="flex-fill min-w-0 w-100 w-lg-auto">
                        <div className="d-flex align-items-baseline gap-2 mb-1">
                          <motion.span
                            className="text-success fw-bold fs-5"
                            animate={{
                              scale: selectedScheme === index ? [1, 1.1, 1] : 1,
                            }}
                            transition={{ duration: 0.3 }}
                          >
                            {fund.returns}
                          </motion.span>
                          <span className="small text-muted-foreground">{fund.returnPeriod}</span>
                        </div>
                        <p className="small text-muted-foreground mb-0 text-truncate">{fund.highlight}</p>
                      </div>

                      <div className="flex-shrink-0 w-100 w-lg-auto">
                        <button
                          className={`btn btn-sm button-3d w-100 w-lg-auto ${
                            selectedScheme === index ? "btn-primary" : "btn-outline-secondary"
                          }`}
                          disabled={!kycCompleted}
                        >
                          {selectedScheme === index ? (
                            <>
                              <CheckCircle2 style={{ width: "16px", height: "16px", marginRight: "4px" }} />
                              Selected
                            </>
                          ) : (
                            "Select"
                          )}
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Step 3: Start SIP */}
      <motion.div
        ref={step3Ref}
        className={`container px-3 px-md-4 pb-4 pb-lg-5 ${
          selectedScheme === null ? "opacity-40 pointer-events-none" : ""
        }`}
        initial={{ opacity: 0, y: 30 }}
        animate={{
          opacity: selectedScheme !== null ? 1 : 0.4,
          y: 0,
        }}
        transition={{
          delay: selectedScheme !== null ? 0.3 : 0,
          type: "spring",
          stiffness: 100,
        }}
      >
        <AnimatePresence>
          {selectedScheme === null && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
            >
              <span
                className="badge text-bg-secondary badge-3d mb-3"
                style={{ border: "1px solid #dee2e6" }}
              >
                <Lock style={{ width: "12px", height: "12px", marginRight: "4px" }} />
                Select a scheme to unlock
              </span>
            </motion.div>
          )}
        </AnimatePresence>
        
        <div className="card overflow-hidden border-2 border-success card-3d" style={{ borderColor: "#22c55e", borderWidth: "2px" }}>
          <div
            className="p-4 p-lg-5 text-white position-relative overflow-hidden"
            style={{
              background: "linear-gradient(to bottom right, rgb(34, 197, 94), rgb(22, 163, 74))",
            }}
          >
            <motion.div
              className="position-absolute top-0 start-0 end-0 bottom-0 gradient-shimmer"
              initial={{ opacity: 0 }}
              animate={{
                opacity: selectedScheme !== null ? 0.3 : 0,
              }}
              transition={{ duration: 1 }}
            />
            <div className="d-flex align-items-center justify-content-between mb-3 position-relative" style={{ zIndex: 10 }}>
              <div className="d-flex align-items-center gap-3">
                <motion.div
                  className="rounded-circle d-flex align-items-center justify-content-center shadow-lg"
                  style={{
                    width: "64px",
                    height: "64px",
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    backdropFilter: "blur(8px)",
                  }}
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                >
                  <Wallet style={{ width: "32px", height: "32px" }} />
                </motion.div>
                <div>
                  <h2 className="text-white h4 mb-1">Start Your SIP</h2>
                  <p className="mb-0" style={{ color: "#d1fae5" }}>
                    Automated investing made easy
                  </p>
                </div>
              </div>
              <motion.div
                className="px-3 py-2 rounded-3 shadow-lg"
                style={{ backgroundColor: "rgba(255, 255, 255, 0.9)", color: "#15803d", backdropFilter: "blur(8px)" }}
                whileHover={{ scale: 1.05 }}
              >
                <div className="d-flex align-items-center gap-2">
                  <Clock style={{ width: "20px", height: "20px" }} />
                  <span className="fw-bold fs-5">120s</span>
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="position-relative"
              style={{ zIndex: 10 }}
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758598304167-ebf66988f924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcGF5bWVudCUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzU5NzM0ODkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="UPI Payment"
                className="w-100 rounded-3 mb-3 shadow-lg"
                style={{ height: "160px", objectFit: "cover" }}
              />
            </motion.div>
          </div>
          
          <div className="card-body p-4 p-lg-5">
            <p className="text-muted-foreground mb-3">
              Set up your SIP with UPI Autopay in just a few taps
            </p>

            <div className="bg-light rounded-3 p-3 mb-3" style={{ backgroundColor: "rgba(245, 245, 245, 0.5)" }}>
              <div className="d-flex align-items-center gap-3 mb-3">
                <div style={{ fontSize: "2rem" }}>🏦</div>
                <div className="flex-fill">
                  <p className="small mb-0">UPI Autopay Enabled</p>
                  <p className="small text-muted-foreground mb-0">Hassle-free automatic payments</p>
                </div>
              </div>
              <div className="d-flex gap-2 flex-wrap">
                <span className="badge bg-white border">Google Pay</span>
                <span className="badge bg-white border">PhonePe</span>
                <span className="badge bg-white border">Paytm</span>
              </div>
            </div>

            <div className="mb-3">
              {[
                "Minimum SIP amount: ₹500/month",
                "Auto-debit on your chosen date",
                "Pause or modify anytime",
              ].map((item, idx) => (
                <div key={idx} className="d-flex align-items-start gap-2 small mb-2">
                  <CheckCircle2
                    style={{ width: "16px", height: "16px", color: "#22c55e", flexShrink: 0, marginTop: "2px" }}
                  />
                  <span>{item}</span>
                </div>
              ))}
            </div>

            <motion.div
              whileHover={{
                scale: selectedScheme !== null ? 1.02 : 1,
              }}
              whileTap={{
                scale: selectedScheme !== null ? 0.98 : 1,
              }}
              style={{ maxWidth: "448px" }}
            >
              <button
                className="btn btn-primary w-100 button-3d btn-lg"
                disabled={selectedScheme === null}
                onClick={handleSetupUPIAutopay}
              >
                Setup UPI Autopay
                <ArrowRight style={{ width: "20px", height: "20px", marginLeft: "8px" }} />
              </button>
            </motion.div>
            
            <motion.p
              className="text-center small text-muted-foreground mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Shield style={{ width: "12px", height: "12px", display: "inline", marginRight: "4px" }} />
              Secure payments via NPCI
            </motion.p>
          </div>
        </div>
      </motion.div>

      {/* Login Modal */}
      <AnimatePresence>
        {showLoginDialog && (
          <>
            <motion.div
              className="modal-backdrop show"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.5 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowLoginDialog(false)}
              style={{
                backgroundColor: "#000",
                position: "fixed",
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                zIndex: 1050,
              }}
            />
            <div
              className="modal show d-block"
              tabIndex="-1"
              style={{ zIndex: 1055 }}
            >
              <motion.div
                className="modal-dialog modal-dialog-centered"
                initial={{ scale: 0.9, opacity: 0, y: 20 }}
                animate={{ scale: 1, opacity: 1, y: 0 }}
                exit={{ scale: 0.9, opacity: 0, y: 20 }}
                transition={{ type: "spring", duration: 0.3 }}
              >
                <div className="modal-content rounded-4 shadow-lg">
                  <div className="modal-header border-0 d-flex flex-column align-items-center pt-4">
                    <motion.div
                      className="rounded-circle d-flex align-items-center justify-content-center shadow-lg mb-3"
                      style={{
                        width: "64px",
                        height: "64px",
                        backgroundColor: "#d1fae5",
                      }}
                      initial={{ scale: 0, rotate: -180 }}
                      animate={{ scale: 1, rotate: 0 }}
                      transition={{
                        type: "spring",
                        stiffness: 200,
                      }}
                    >
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 0.5, delay: 0.5 }}
                      >
                        <PartyPopper style={{ width: "32px", height: "32px", color: "#16a34a" }} />
                      </motion.div>
                    </motion.div>
                    <h5 className="modal-title h4 text-center">Congratulations!</h5>
                    <p className="text-center text-muted-foreground">
                      You are ready to purchase your first fund. Login to continue.
                    </p>
                  </div>
                  <div className="modal-body px-4 pb-4">
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      transition={{ delay: 0.3 }}
                    >
                      <div className="mb-3">
                        <label htmlFor="email" className="form-label">
                          Email or Mobile
                        </label>
                        <input
                          id="email"
                          type="text"
                          className="form-control input-3d"
                          placeholder="Enter email or mobile number"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                        />
                      </div>

                      <div className="mb-3">
                        <label htmlFor="password" className="form-label">
                          Password
                        </label>
                        <input
                          id="password"
                          type="password"
                          className="form-control input-3d"
                          placeholder="Enter password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                        />
                      </div>

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <button className="btn btn-primary w-100 button-3d btn-lg" onClick={handleLogin}>
                          <LogIn style={{ width: "16px", height: "16px", marginRight: "8px" }} />
                          Login & Continue
                        </button>
                      </motion.div>

                      <div className="text-center mt-3">
                        <button className="btn btn-link btn-sm text-muted-foreground p-0">
                          Don't have an account? Sign up
                        </button>
                      </div>

                      <motion.p
                        className="small text-center text-muted-foreground mt-3 mb-0"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                      >
                        <Lock style={{ width: "12px", height: "12px", display: "inline", marginRight: "4px" }} />
                        Your credentials are secure and encrypted
                      </motion.p>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>

      {/* Trust & Support Section */}
      <motion.div
        className="container px-3 px-md-4 pb-5"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-light rounded-4 p-4 p-lg-5 card-3d" style={{ backgroundColor: "#f8fafc" }}>
          <h3 className="text-center mb-4 h4">Trusted & Secure</h3>

          <div className="row g-4 mb-4">
            {[
              {
                icon: Shield,
                color: "primary",
                label: "SEBI Registered",
              },
              {
                icon: Lock,
                color: "success",
                label: "256-bit SSL",
              },
              {
                icon: HeadphonesIcon,
                color: "purple",
                label: "24/7 Support",
              },
            ].map((item, idx) => {
              const Icon = item.icon;
              return (
                <div key={item.label} className="col-4">
                  <motion.div
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                  >
                    <motion.div
                      className={`rounded-circle d-flex align-items-center justify-content-center shadow mx-auto mb-2 bg-${item.color} bg-opacity-10`}
                      style={{
                        width: "64px",
                        height: "64px",
                      }}
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{
                        type: "spring",
                        stiffness: 300,
                      }}
                    >
                      <Icon
                        className={`text-${item.color}`}
                        style={{ width: "32px", height: "32px" }}
                      />
                    </motion.div>
                    <p className="small fw-medium mb-0">{item.label}</p>
                  </motion.div>
                </div>
              );
            })}
          </div>

          <div className="border-top pt-3">
            <div className="d-flex align-items-center justify-content-between mb-2">
              <span className="text-muted-foreground small">Need help?</span>
              <button className="btn btn-link btn-sm p-0 h-auto">Contact Support</button>
            </div>
            <div className="d-flex align-items-center justify-content-between">
              <span className="text-muted-foreground small">Privacy Policy</span>
              <button className="btn btn-link btn-sm p-0 h-auto">Learn More</button>
            </div>
          </div>
        </div>

        <p className="small text-center text-muted-foreground mt-4">
          Mutual fund investments are subject to market risks. Read all scheme related documents carefully.
        </p>
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        ref={faqRef}
        className="container px-3 px-md-4 pb-5"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="mb-4 text-center h3">Frequently Asked Questions</h2>
        
        <div className="row g-3">
          {[
            {
              id: "item-1",
              question: "What is a mutual fund?",
              answer:
                "A mutual fund is a professionally managed investment scheme that pools money from multiple investors to invest in securities like stocks, bonds, and other assets. It offers diversification and professional management for your investments.",
            },
            {
              id: "item-2",
              question: "What is KYC and why is it required?",
              answer:
                "KYC (Know Your Customer) is a mandatory verification process required by SEBI regulations. It helps verify your identity and prevent fraud. You only need to complete KYC once, and it's valid across all mutual fund investments in India.",
            },
            {
              id: "item-3",
              question: "What is a SIP?",
              answer:
                "SIP (Systematic Investment Plan) allows you to invest a fixed amount regularly in mutual funds. It's like a recurring deposit but with potential for higher returns. You can start with as little as ₹500 per month.",
            },
            {
              id: "item-4",
              question: "How does UPI Autopay work?",
              answer:
                "UPI Autopay is an automated payment system that automatically debits your SIP amount from your bank account on a scheduled date. Once set up, you don't need to manually make payments each month. It's secure, convenient, and you can pause or modify it anytime.",
            },
            {
              id: "item-5",
              question: "Can I withdraw my money anytime?",
              answer:
                "Yes, most mutual funds are liquid investments. You can redeem your units anytime, and the money typically reaches your bank account within 1-3 business days. However, some funds may have an exit load if redeemed before a certain period.",
            },
            {
              id: "item-6",
              question: "Is my investment safe?",
              answer:
                "Mutual funds are regulated by SEBI and managed by professional fund managers. Your investments are held in a separate trust, not with the fund house. However, mutual funds are market-linked and returns are not guaranteed. Always assess your risk tolerance before investing.",
            },
            {
              id: "item-7",
              question: "What documents do I need for KYC?",
              answer:
                "For KYC verification, you'll need: (1) PAN card, (2) Aadhaar card for e-KYC, and (3) Bank account details. The entire process is digital and can be completed in just 10 seconds with our streamlined system.",
            },
            {
              id: "item-8",
              question: "What is the minimum investment amount?",
              answer:
                "You can start investing with as little as ₹500 per month through SIP. For lump sum investments, the minimum amount varies by fund but typically starts from ₹1,000 to ₹5,000.",
            },
          ].map((item, idx) => (
            <div key={item.id} className="col-12 col-lg-6">
              <div className="card border-0 shadow-sm">
                <div className="card-header bg-transparent border-0">
                  <button
                    className="btn btn-link w-100 text-start text-decoration-none p-0 fw-bold text-dark"
                    onClick={() => setOpenAccordion(openAccordion === item.id ? null : item.id)}
                    style={{ textAlign: "left" }}
                  >
                    <div className="d-flex align-items-center justify-content-between">
                      <span>{item.question}</span>
                      <span style={{ transform: openAccordion === item.id ? "rotate(180deg)" : "rotate(0deg)", transition: "transform 0.2s" }}>
                        ▼
                      </span>
                    </div>
                  </button>
                </div>
                <AnimatePresence>
                  {openAccordion === item.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.2 }}
                      className="overflow-hidden"
                    >
                      <div className="card-body pt-0">
                        <p className="text-muted-foreground mb-0 small">{item.answer}</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Footer */}
      <footer className="bg-primary text-white">
        <div className="container px-3 px-md-4 py-4 py-lg-5">
          <div className="d-flex flex-column flex-md-row align-items-center justify-content-between gap-3">
            <div className="d-flex align-items-center">
              <AxisLogo className="h-6" />
            </div>

            <div className="d-flex flex-wrap align-items-center justify-content-center gap-3">
              <button className="btn btn-link text-white-50 p-0 h-auto small text-decoration-none">
                Terms & Conditions
              </button>
              <span className="text-white-50 d-none d-sm-inline">•</span>
              <button className="btn btn-link text-white-50 p-0 h-auto small text-decoration-none">
                Privacy Policy
              </button>
            </div>
          </div>

          <div className="mt-4 pt-4 border-top border-white border-opacity-25">
            <p className="text-center small text-white-50 mb-0">
              © {new Date().getFullYear()} Axis Mutual Fund. All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
