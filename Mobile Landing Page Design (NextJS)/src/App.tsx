import { ImageWithFallback } from "./components/figma/ImageWithFallback";
import { Button } from "./components/ui/button";
import { Card, CardContent } from "./components/ui/card";
import { Badge } from "./components/ui/badge";
import { Progress } from "./components/ui/progress";
import { Input } from "./components/ui/input";
import { Label } from "./components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "./components/ui/dialog";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "./components/ui/accordion";
import { SchemeCard } from "./components/SchemeCard";
import { Header, AxisLogo } from "./components/Header";
import { Toaster } from "./components/ui/sonner";
import { motion, AnimatePresence } from "motion/react";
import { toast } from "sonner@2.0.3";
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

export default function App() {
  const [panNumber, setPanNumber] = useState("");
  const [panError, setPanError] = useState("");
  const [kycProgress, setKycProgress] = useState(0);
  const [kycCompleted, setKycCompleted] = useState(false);
  const [panNotKycVerified, setPanNotKycVerified] =
    useState(false);
  const [selectedScheme, setSelectedScheme] = useState<
    number | null
  >(null);
  const [activeStep, setActiveStep] = useState(1);
  const [showLoginDialog, setShowLoginDialog] = useState(false);
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  const step2Ref = useRef<HTMLDivElement>(null);
  const step3Ref = useRef<HTMLDivElement>(null);
  const faqRef = useRef<HTMLDivElement>(null);

  const funds = [
    {
      name: "Axis Gold Fund",
      returns: "41%",
      returnPeriod: "1-Year Return",
      highlight: "₹1,00,000 invested in 2011 → ₹3.5 Lakhs",
      icon: Coins,
      iconColor: "text-yellow-600",
      iconBg: "bg-yellow-100",
    },
    {
      name: "Axis SmallCap Fund",
      returns: "15%",
      returnPeriod: "5-Year CAGR",
      highlight: "₹1,00,000 invested → ₹2.7 Lakhs",
      icon: TrendingUp,
      iconColor: "text-blue-600",
      iconBg: "bg-blue-100",
    },
    {
      name: "Axis NIFTY 100 Fund",
      returns: "13%",
      returnPeriod: "5-Year Return",
      highlight: "₹1,00,000 invested → ₹2.3 Lakhs",
      icon: LineChart,
      iconColor: "text-green-600",
      iconBg: "bg-green-100",
    },
  ];

  const validatePAN = (pan: string): boolean => {
    // PAN format: 5 letters, 4 digits, 1 letter (e.g., ABCDE1234F)
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    return panRegex.test(pan);
  };

  const handlePANChange = (value: string) => {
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
        // Simulate checking if PAN is KYC verified
        // For demo purposes, 70% chance PAN is not KYC verified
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

        // Allow user to proceed regardless of KYC status
        setKycCompleted(true);
        setActiveStep(2);
      }, 1000);
    }
  };

  const handleSchemeSelect = (index: number) => {
    setSelectedScheme(index);
    setActiveStep(3);
  };

  const handleSetupUPIAutopay = () => {
    setShowLoginDialog(true);
  };

  const handleLogin = () => {
    // Handle login logic here
    console.log("Login with:", loginEmail, loginPassword);
    setShowLoginDialog(false);
  };

  // Auto-scroll when step changes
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
    <div className="min-h-screen bg-gradient-to-b from-pink-50 via-white to-pink-50/30">
      <Toaster position="top-center" richColors />
      {/* Header */}
      <Header />

      {/* Hero Section */}
      <div className="px-4 sm:px-6 lg:px-8 pt-8 lg:pt-12 pb-6 lg:pb-10 max-w-md lg:max-w-4xl xl:max-w-5xl mx-auto">
        <motion.div
          className="text-center mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <motion.div
            className="inline-flex items-center gap-2 bg-pink-100 text-pink-800 px-4 py-2 rounded-full mb-4 badge-3d"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{
              delay: 0.2,
              type: "spring",
              stiffness: 200,
            }}
          >
            <Shield className="w-4 h-4" />
            <span className="text-sm">SEBI Registered</span>
          </motion.div>

          <motion.h1
            className="mb-3 text-2xl sm:text-3xl lg:text-4xl xl:text-5xl"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            Start your first SIP in 2 mins
          </motion.h1>

          <motion.p
            className="text-muted-foreground mb-4 text-base sm:text-lg lg:text-xl max-w-2xl mx-auto"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
          >
            Begin investing in mutual funds with just 3 simple
            steps
          </motion.p>

          <motion.div
            className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 lg:px-6 py-3 lg:py-4 rounded-xl card-3d"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5, type: "spring" }}
          >
            <Clock className="w-5 h-5 lg:w-6 lg:h-6" />
            <span className="text-base lg:text-lg">
              ⏱️ Takes only 2 minutes to set up your SIP
            </span>
          </motion.div>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          className="mb-8 lg:mb-12 px-4 lg:px-0 max-w-3xl mx-auto"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <div className="relative flex items-center justify-between">
            {/* Step 1 */}
            <div className="flex flex-col items-center gap-2 lg:gap-3 z-10 relative">
              <motion.div
                className={`w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center transition-all duration-300 font-semibold text-lg lg:text-xl border-4 border-white ${activeStep >= 1 ? "bg-primary text-primary-foreground shadow-xl" : "bg-gray-200 text-gray-500 shadow-md"}`}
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
                {activeStep > 1 ? (
                  <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8" />
                ) : (
                  "1"
                )}
              </motion.div>
              <span className="text-xs lg:text-sm text-center font-semibold whitespace-nowrap">
                KYC
              </span>
            </div>

            {/* Connector 1-2 */}
            <div className="absolute left-[12.5%] right-[62.5%] top-6 lg:top-8 h-1 lg:h-1.5 -z-0">
              <div className="h-full bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full"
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
            <div className="flex flex-col items-center gap-2 lg:gap-3 z-10 relative">
              <motion.div
                className={`w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center transition-all duration-300 font-semibold text-lg lg:text-xl border-4 border-white ${activeStep >= 2 ? "bg-primary text-primary-foreground shadow-xl" : "bg-gray-200 text-gray-500 shadow-md"}`}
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
                {activeStep > 2 ? (
                  <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8" />
                ) : (
                  "2"
                )}
              </motion.div>
              <span className="text-xs lg:text-sm text-center font-semibold whitespace-nowrap">
                Choose Fund
              </span>
            </div>

            {/* Connector 2-3 */}
            <div className="absolute left-[62.5%] right-[12.5%] top-6 lg:top-8 h-1 lg:h-1.5 -z-0">
              <div className="h-full bg-gray-200 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-primary to-primary/80 rounded-full"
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
            <div className="flex flex-col items-center gap-2 lg:gap-3 z-10 relative">
              <motion.div
                className={`w-12 h-12 lg:w-16 lg:h-16 rounded-full flex items-center justify-center transition-all duration-300 font-semibold text-lg lg:text-xl border-4 border-white ${activeStep >= 3 ? "bg-primary text-primary-foreground shadow-xl" : "bg-gray-200 text-gray-500 shadow-md"}`}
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
                {activeStep > 3 ? (
                  <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8" />
                ) : (
                  "3"
                )}
              </motion.div>
              <span className="text-xs lg:text-sm text-center font-semibold whitespace-nowrap">
                Start SIP
              </span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Step 1: KYC Verification */}
      <div className="px-4 sm:px-6 lg:px-8 pb-8 lg:pb-12 max-w-md lg:max-w-4xl xl:max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            delay: 0.7,
            type: "spring",
            stiffness: 100,
          }}
        >
          <Card
            className={`overflow-hidden border-2 card-3d ${kycCompleted ? (panNotKycVerified ? "border-orange-200 card-3d-active" : "border-green-200 card-3d-active") : "border-[#FFBF00]/30"}`}
          >
            <div
              className="p-6 lg:p-8 text-white relative overflow-hidden"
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
                  className="absolute inset-0 gradient-shimmer"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 1 }}
                />
              )}
              <div className="flex items-center justify-between mb-4 relative z-10">
                <div className="flex items-center gap-3 lg:gap-4">
                  <motion.div
                    className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg"
                    animate={
                      kycCompleted && !panNotKycVerified
                        ? { rotate: 360 }
                        : {}
                    }
                    transition={{ duration: 0.6 }}
                  >
                    {kycCompleted ? (
                      panNotKycVerified ? (
                        <AlertCircle className="w-6 h-6 lg:w-8 lg:h-8" />
                      ) : (
                        <CheckCircle2 className="w-6 h-6 lg:w-8 lg:h-8" />
                      )
                    ) : (
                      <FileCheck className="w-6 h-6 lg:w-8 lg:h-8" />
                    )}
                  </motion.div>
                  <div>
                    <h2 className="text-white text-xl lg:text-2xl">
                      KYC Verification
                    </h2>
                    <motion.p
                      className={`text-sm lg:text-base ${kycCompleted ? (panNotKycVerified ? "text-orange-100" : "text-green-100") : "text-white/90"}`}
                      animate={
                        kycCompleted
                          ? { scale: [1, 1.05, 1] }
                          : {}
                      }
                    >
                      {kycCompleted
                        ? panNotKycVerified
                          ? "Pending KYC"
                          : "Verified"
                        : "Not Started"}
                    </motion.p>
                  </div>
                </div>
                <motion.div
                  className="bg-white/90 text-primary px-4 py-2 rounded-xl shadow-lg backdrop-blur-sm"
                  whileHover={{ scale: 1.05 }}
                >
                  <div className="flex items-center gap-2">
                    <Clock className="w-5 h-5" />
                    <span className="font-bold text-lg">
                      10s
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>
            <CardContent className="p-6 lg:p-8">
              <AnimatePresence mode="wait">
                {!kycCompleted && (
                  <motion.div
                    className="rounded-xl p-4 lg:p-6 mb-4 lg:mb-6 card-3d"
                    style={{
                      backgroundColor: "#FFF9E6",
                      borderColor: "#FFBF00",
                      borderWidth: "1px",
                    }}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="flex gap-2">
                      <AlertCircle
                        className="w-5 h-5 flex-shrink-0 mt-0.5"
                        style={{ color: "#CC9900" }}
                      />
                      <p
                        className="text-sm"
                        style={{ color: "#8C6900" }}
                      >
                        KYC verification is optional but
                        recommended. You can complete it later
                        during checkout for a seamless
                        experience.
                      </p>
                    </div>
                  </motion.div>
                )}
                {panNotKycVerified && kycCompleted && (
                  <motion.div
                    className="rounded-xl p-4 lg:p-6 mb-4 lg:mb-6 card-3d border"
                    style={{
                      backgroundColor: "#FFF4ED",
                      borderColor: "rgb(251, 146, 60)",
                    }}
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                  >
                    <div className="flex gap-3">
                      <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5 text-orange-600" />
                      <div className="flex-1">
                        <p className="font-semibold text-sm text-orange-900 mb-1">
                          Complete KYC for Faster Processing
                        </p>
                        <p className="text-sm text-orange-800">
                          Your PAN (<strong>{panNumber}</strong>
                          ) is valid. Complete KYC verification
                          after login to enable instant
                          transactions.
                        </p>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <p className="text-muted-foreground mb-4 lg:mb-6 text-base lg:text-lg">
                {kycCompleted
                  ? panNotKycVerified
                    ? "You can proceed! Complete KYC later for faster processing."
                    : "Your KYC verification is complete!"
                  : "Enter your PAN to continue"}
              </p>

              <AnimatePresence mode="wait">
                {!kycCompleted && (
                  <motion.div
                    className="space-y-4 mb-4 lg:mb-6 max-w-md mx-auto lg:mx-0"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                  >
                    <div className="space-y-2">
                      <Label htmlFor="pan">PAN Number</Label>
                      <Input
                        id="pan"
                        placeholder="Enter PAN (e.g., ABCDE1234F)"
                        value={panNumber}
                        onChange={(e) =>
                          handlePANChange(e.target.value)
                        }
                        maxLength={10}
                        className={`uppercase input-3d ${panError && panNumber.length > 0 ? "border-red-500 focus-visible:ring-red-500" : ""}`}
                      />
                      <AnimatePresence mode="wait">
                        {panError && panNumber.length > 0 && (
                          <motion.div
                            className="flex items-start gap-2 text-sm text-red-600"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -10 }}
                          >
                            <AlertCircle className="w-4 h-4 mt-0.5 flex-shrink-0" />
                            <span>{panError}</span>
                          </motion.div>
                        )}
                        {!panError &&
                          panNumber.length === 10 && (
                            <motion.div
                              className="flex items-start gap-2 text-sm text-green-600"
                              initial={{
                                opacity: 0,
                                scale: 0.9,
                              }}
                              animate={{ opacity: 1, scale: 1 }}
                              exit={{ opacity: 0, scale: 0.9 }}
                            >
                              <CheckCircle2 className="w-4 h-4 mt-0.5 flex-shrink-0" />
                              <span>Valid PAN format</span>
                            </motion.div>
                          )}
                      </AnimatePresence>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {kycProgress > 0 && kycProgress < 100 && (
                <div className="mb-4">
                  <div className="flex justify-between text-sm mb-2">
                    <span>Verifying...</span>
                    <span>{kycProgress}%</span>
                  </div>
                  <Progress
                    value={kycProgress}
                    className="h-2"
                  />
                </div>
              )}

              <AnimatePresence mode="wait">
                {kycCompleted && (
                  <motion.div
                    className="space-y-2 mb-4"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    {[
                      "PAN Card verified",
                      "Aadhaar-based e-KYC completed",
                      "Bank account verified",
                    ].map((item, idx) => (
                      <motion.div
                        key={item}
                        className="flex items-center gap-2 text-sm"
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
                          <CheckCircle2 className="w-4 h-4 text-green-600" />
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
                    className="max-w-md mx-auto lg:mx-0"
                  >
                    <Button
                      className="w-full bg-primary hover:bg-primary/90 button-3d"
                      size="lg"
                      onClick={handleCheckKYC}
                      disabled={
                        !validatePAN(panNumber) ||
                        panNumber.length !== 10
                      }
                    >
                      Continue with PAN
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </motion.div>
                )}
              </AnimatePresence>

              <motion.p
                className="text-xs text-muted-foreground text-center mt-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
              >
                <Lock className="w-3 h-3 inline mr-1" />
                Your data is encrypted and secure
              </motion.p>
            </CardContent>
          </Card>
        </motion.div>
      </div>

      {/* Step 2: Choose a Scheme */}
      <motion.div
        ref={step2Ref}
        className={`pb-8 lg:pb-12 transition-opacity ${!kycCompleted ? "opacity-40 pointer-events-none" : ""}`}
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: kycCompleted ? 1 : 0.4, y: 0 }}
        transition={{
          delay: kycCompleted ? 0.3 : 0,
          type: "spring",
          stiffness: 100,
        }}
      >
        <div className="px-4 sm:px-6 lg:px-8 max-w-md lg:max-w-4xl xl:max-w-6xl mx-auto mb-6 lg:mb-8">
          <div className="flex items-center justify-between mb-2">
            <motion.h2
              className="text-xl lg:text-3xl"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: kycCompleted ? 0.4 : 0 }}
            >
              Funds for Beginners
            </motion.h2>
            <motion.div
              className="bg-primary text-white px-4 py-2 rounded-xl shadow-lg"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{
                delay: kycCompleted ? 0.5 : 0,
                type: "spring",
              }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                <span className="font-bold text-lg">
                  1 Click
                </span>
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
                <Badge
                  variant="outline"
                  className="mt-2 badge-3d"
                >
                  <Lock className="w-3 h-3 mr-1" />
                  Complete KYC to unlock
                </Badge>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Clean Table Layout */}
        <div className="px-4 sm:px-6 lg:px-8 max-w-md lg:max-w-4xl xl:max-w-6xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3 lg:gap-4">
            {funds.map((fund, index) => {
              const Icon = fund.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: kycCompleted ? 0.6 + index * 0.1 : 0,
                  }}
                  whileHover={
                    kycCompleted ? { scale: 1.02 } : {}
                  }
                  whileTap={kycCompleted ? { scale: 0.98 } : {}}
                  onClick={() =>
                    !kycCompleted
                      ? null
                      : handleSchemeSelect(index)
                  }
                  className={`
                    bg-white rounded-xl border-2 p-4 lg:p-6 transition-all cursor-pointer h-full
                    ${!kycCompleted ? "cursor-not-allowed" : "card-3d"}
                    ${selectedScheme === index ? "border-primary bg-primary/5 card-3d-active" : "border-gray-200"}
                  `}
                >
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 h-full">
                    {/* Icon & Title */}
                    <div className="flex items-center gap-3 flex-shrink-0 w-full lg:w-auto">
                      <motion.div
                        className={`w-12 h-12 lg:w-14 lg:h-14 rounded-full ${fund.iconBg} flex items-center justify-center shadow-md`}
                        whileHover={{ rotate: 5 }}
                        transition={{
                          type: "spring",
                          stiffness: 300,
                        }}
                      >
                        <Icon
                          className={`w-6 h-6 lg:w-7 lg:h-7 ${fund.iconColor}`}
                        />
                      </motion.div>
                      <div className="min-w-0 flex-1 lg:flex-none">
                        <h3 className="text-base lg:text-lg leading-tight">
                          {fund.name}
                        </h3>
                      </div>
                    </div>

                    {/* Returns & Growth Info */}
                    <div className="flex-1 min-w-0 w-full lg:w-auto">
                      <div className="flex items-baseline gap-2 mb-1">
                        <motion.span
                          className="text-green-600 font-semibold text-lg lg:text-xl"
                          animate={{
                            scale:
                              selectedScheme === index
                                ? [1, 1.1, 1]
                                : 1,
                          }}
                          transition={{ duration: 0.3 }}
                        >
                          {fund.returns}
                        </motion.span>
                        <span className="text-xs lg:text-sm text-muted-foreground">
                          {fund.returnPeriod}
                        </span>
                      </div>
                      <p className="text-xs lg:text-sm text-muted-foreground line-clamp-2">
                        {fund.highlight}
                      </p>
                    </div>

                    {/* CTA Button */}
                    <div className="flex-shrink-0 w-full lg:w-auto">
                      <Button
                        size="sm"
                        variant={
                          selectedScheme === index
                            ? "default"
                            : "outline"
                        }
                        className={`button-3d w-full lg:w-auto ${selectedScheme === index ? "bg-primary hover:bg-primary/90" : ""}`}
                        disabled={!kycCompleted}
                      >
                        {selectedScheme === index ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 mr-1" />
                            Selected
                          </>
                        ) : (
                          "Select"
                        )}
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </motion.div>

      {/* Step 3: Start SIP */}
      <motion.div
        ref={step3Ref}
        className={`px-4 sm:px-6 lg:px-8 pb-8 lg:pb-12 max-w-md lg:max-w-4xl xl:max-w-5xl mx-auto transition-opacity ${selectedScheme === null ? "opacity-40 pointer-events-none" : ""}`}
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
              <Badge
                variant="outline"
                className="mb-4 badge-3d"
              >
                <Lock className="w-3 h-3 mr-1" />
                Select a scheme to unlock
              </Badge>
            </motion.div>
          )}
        </AnimatePresence>
        <Card className="overflow-hidden border-2 border-green-100 card-3d">
          <div className="bg-gradient-to-br from-green-500 to-green-600 p-6 lg:p-8 text-white relative overflow-hidden">
            <motion.div
              className="absolute inset-0 gradient-shimmer"
              initial={{ opacity: 0 }}
              animate={{
                opacity: selectedScheme !== null ? 0.3 : 0,
              }}
              transition={{ duration: 1 }}
            />
            <div className="flex items-center justify-between mb-4 relative z-10">
              <div className="flex items-center gap-3 lg:gap-4">
                <motion.div
                  className="w-12 h-12 lg:w-16 lg:h-16 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center shadow-lg"
                  animate={{ rotate: [0, 5, -5, 0] }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    repeatDelay: 3,
                  }}
                >
                  <Wallet className="w-6 h-6 lg:w-8 lg:h-8" />
                </motion.div>
                <div>
                  <h2 className="text-white text-xl lg:text-2xl">
                    Start Your SIP
                  </h2>
                  <p className="text-green-100 text-sm lg:text-base">
                    Automated investing made easy
                  </p>
                </div>
              </div>
              <motion.div
                className="bg-white/90 text-green-700 px-4 py-2 rounded-xl shadow-lg backdrop-blur-sm"
                whileHover={{ scale: 1.05 }}
              >
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span className="font-bold text-lg">
                    120s
                  </span>
                </div>
              </motion.div>
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
              className="relative z-10"
            >
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1758598304167-ebf66988f924?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwcGF5bWVudCUyMHNtYXJ0cGhvbmV8ZW58MXx8fHwxNzU5NzM0ODkxfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="UPI Payment"
                className="w-full h-32 lg:h-40 object-cover rounded-xl mb-4 shadow-lg"
              />
            </motion.div>
          </div>
          <CardContent className="p-6 lg:p-8">
            <p className="text-muted-foreground mb-4">
              Set up your SIP with UPI Autopay in just a few
              taps
            </p>

            <div className="bg-muted/50 rounded-lg p-4 mb-4">
              <div className="flex items-center gap-3 mb-3">
                <div className="text-2xl">🏦</div>
                <div className="flex-1">
                  <p className="text-sm">UPI Autopay Enabled</p>
                  <p className="text-xs text-muted-foreground">
                    Hassle-free automatic payments
                  </p>
                </div>
              </div>
              <div className="flex gap-2">
                <Badge variant="outline" className="bg-white">
                  Google Pay
                </Badge>
                <Badge variant="outline" className="bg-white">
                  PhonePe
                </Badge>
                <Badge variant="outline" className="bg-white">
                  Paytm
                </Badge>
              </div>
            </div>

            <div className="space-y-3 mb-4">
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Minimum SIP amount: ₹500/month</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Auto-debit on your chosen date</span>
              </div>
              <div className="flex items-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                <span>Pause or modify anytime</span>
              </div>
            </div>

            <motion.div
              whileHover={{
                scale: selectedScheme !== null ? 1.02 : 1,
              }}
              whileTap={{
                scale: selectedScheme !== null ? 0.98 : 1,
              }}
              className="max-w-md mx-auto lg:mx-0"
            >
              <Button
                className="w-full button-3d lg:text-lg lg:py-6"
                size="lg"
                disabled={selectedScheme === null}
                onClick={handleSetupUPIAutopay}
              >
                Setup UPI Autopay
                <ArrowRight className="w-4 h-4 lg:w-5 lg:h-5 ml-2" />
              </Button>
            </motion.div>
            <motion.p
              className="text-xs text-muted-foreground text-center mt-3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
            >
              <Shield className="w-3 h-3 inline mr-1" />
              Secure payments via NPCI
            </motion.p>
          </CardContent>
        </Card>
      </motion.div>

      {/* Login Dialog */}
      <AnimatePresence>
        {showLoginDialog && (
          <Dialog
            open={showLoginDialog}
            onOpenChange={setShowLoginDialog}
          >
            <DialogContent className="max-w-sm lg:max-w-md mx-auto">
              <DialogHeader>
                <div className="flex justify-center mb-4">
                  <motion.div
                    className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center shadow-lg"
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
                      <PartyPopper className="w-8 h-8 text-green-600" />
                    </motion.div>
                  </motion.div>
                </div>
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <DialogTitle className="text-center text-2xl">
                    Congratulations!
                  </DialogTitle>
                  <DialogDescription className="text-center">
                    You are ready to purchase your first fund.
                    Login to continue.
                  </DialogDescription>
                </motion.div>
              </DialogHeader>

              <motion.div
                className="space-y-4 pt-4"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
              >
                <div className="space-y-2">
                  <Label htmlFor="email">Email or Mobile</Label>
                  <Input
                    id="email"
                    type="text"
                    placeholder="Enter email or mobile number"
                    value={loginEmail}
                    onChange={(e) =>
                      setLoginEmail(e.target.value)
                    }
                    className="input-3d"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="Enter password"
                    value={loginPassword}
                    onChange={(e) =>
                      setLoginPassword(e.target.value)
                    }
                    className="input-3d"
                  />
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    className="w-full bg-primary hover:bg-primary/90 button-3d"
                    size="lg"
                    onClick={handleLogin}
                  >
                    <LogIn className="w-4 h-4 mr-2" />
                    Login & Continue
                  </Button>
                </motion.div>

                <div className="text-center">
                  <Button
                    variant="link"
                    size="sm"
                    className="text-muted-foreground"
                  >
                    Don't have an account? Sign up
                  </Button>
                </div>

                <motion.p
                  className="text-xs text-center text-muted-foreground"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <Lock className="w-3 h-3 inline mr-1" />
                  Your credentials are secure and encrypted
                </motion.p>
              </motion.div>
            </DialogContent>
          </Dialog>
        )}
      </AnimatePresence>

      {/* Trust & Support Section */}
      <motion.div
        className="px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16 max-w-md lg:max-w-4xl xl:max-w-5xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="bg-slate-50 rounded-xl p-6 lg:p-8 xl:p-10 card-3d">
          <h3 className="text-center mb-4 lg:mb-6 text-xl lg:text-2xl">
            Trusted & Secure
          </h3>

          <div className="grid grid-cols-3 gap-4 lg:gap-8 mb-6 lg:mb-8">
            {[
              {
                icon: Shield,
                color: "blue",
                label: "SEBI Registered",
              },
              {
                icon: Lock,
                color: "green",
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
                <motion.div
                  key={item.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                >
                  <motion.div
                    className={`w-12 h-12 lg:w-16 lg:h-16 mx-auto mb-2 lg:mb-3 bg-${item.color}-100 rounded-full flex items-center justify-center shadow-md`}
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{
                      type: "spring",
                      stiffness: 300,
                    }}
                  >
                    <Icon
                      className={`w-6 h-6 lg:w-8 lg:h-8 text-${item.color}-600`}
                    />
                  </motion.div>
                  <p className="text-xs lg:text-sm font-medium">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}
          </div>

          <div className="border-t border-border pt-4 lg:pt-6 space-y-2 lg:space-y-3">
            <div className="flex items-center justify-between text-sm lg:text-base">
              <span className="text-muted-foreground">
                Need help?
              </span>
              <Button
                variant="link"
                size="sm"
                className="h-auto p-0 lg:text-base"
              >
                Contact Support
              </Button>
            </div>
            <div className="flex items-center justify-between text-sm lg:text-base">
              <span className="text-muted-foreground">
                Privacy Policy
              </span>
              <Button
                variant="link"
                size="sm"
                className="h-auto p-0 lg:text-base"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>

        <p className="text-xs lg:text-sm text-center text-muted-foreground mt-6 lg:mt-8">
          Mutual fund investments are subject to market risks.
          Read all scheme related documents carefully.
        </p>
      </motion.div>

      {/* FAQ Section */}
      <motion.div
        ref={faqRef}
        className="px-4 sm:px-6 lg:px-8 pb-12 lg:pb-16 max-w-md lg:max-w-4xl xl:max-w-6xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <h2 className="mb-6 lg:mb-8 text-center text-2xl lg:text-3xl">
          Frequently Asked Questions
        </h2>
        <Accordion
          type="single"
          collapsible
          className="w-full grid grid-cols-1 lg:grid-cols-2 gap-4"
        >
          <AccordionItem value="item-1">
            <AccordionTrigger>
              What is a mutual fund?
            </AccordionTrigger>
            <AccordionContent>
              A mutual fund is a professionally managed
              investment scheme that pools money from multiple
              investors to invest in securities like stocks,
              bonds, and other assets. It offers diversification
              and professional management for your investments.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-2">
            <AccordionTrigger>
              What is KYC and why is it required?
            </AccordionTrigger>
            <AccordionContent>
              KYC (Know Your Customer) is a mandatory
              verification process required by SEBI regulations.
              It helps verify your identity and prevent fraud.
              You only need to complete KYC once, and it's valid
              across all mutual fund investments in India.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-3">
            <AccordionTrigger>What is a SIP?</AccordionTrigger>
            <AccordionContent>
              SIP (Systematic Investment Plan) allows you to
              invest a fixed amount regularly in mutual funds.
              It's like a recurring deposit but with potential
              for higher returns. You can start with as little
              as ₹500 per month.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-4">
            <AccordionTrigger>
              How does UPI Autopay work?
            </AccordionTrigger>
            <AccordionContent>
              UPI Autopay is an automated payment system that
              automatically debits your SIP amount from your
              bank account on a scheduled date. Once set up, you
              don't need to manually make payments each month.
              It's secure, convenient, and you can pause or
              modify it anytime.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-5">
            <AccordionTrigger>
              Can I withdraw my money anytime?
            </AccordionTrigger>
            <AccordionContent>
              Yes, most mutual funds are liquid investments. You
              can redeem your units anytime, and the money
              typically reaches your bank account within 1-3
              business days. However, some funds may have an
              exit load if redeemed before a certain period.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-6">
            <AccordionTrigger>
              Is my investment safe?
            </AccordionTrigger>
            <AccordionContent>
              Mutual funds are regulated by SEBI and managed by
              professional fund managers. Your investments are
              held in a separate trust, not with the fund house.
              However, mutual funds are market-linked and
              returns are not guaranteed. Always assess your
              risk tolerance before investing.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-7">
            <AccordionTrigger>
              What documents do I need for KYC?
            </AccordionTrigger>
            <AccordionContent>
              For KYC verification, you'll need: (1) PAN card,
              (2) Aadhaar card for e-KYC, and (3) Bank account
              details. The entire process is digital and can be
              completed in just 10 seconds with our streamlined
              system.
            </AccordionContent>
          </AccordionItem>

          <AccordionItem value="item-8">
            <AccordionTrigger>
              What is the minimum investment amount?
            </AccordionTrigger>
            <AccordionContent>
              You can start investing with as little as ₹500 per
              month through SIP. For lump sum investments, the
              minimum amount varies by fund but typically starts
              from ₹1,000 to ₹5,000.
            </AccordionContent>
          </AccordionItem>
        </Accordion>
      </motion.div>

      {/* Footer */}
      <footer className="bg-primary text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center">
              <AxisLogo className="h-6 lg:h-7" />
            </div>

            {/* Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-6">
              <Button
                variant="link"
                size="sm"
                className="text-white/90 hover:text-white h-auto p-0 text-sm lg:text-base"
              >
                Terms & Conditions
              </Button>
              <span className="text-white/40 hidden sm:inline">
                •
              </span>
              <Button
                variant="link"
                size="sm"
                className="text-white/90 hover:text-white h-auto p-0 text-sm lg:text-base"
              >
                Privacy Policy
              </Button>
            </div>
          </div>

          {/* Copyright */}
          <div className="mt-6 lg:mt-8 pt-6 lg:pt-8 border-t border-white/20">
            <p className="text-center text-xs lg:text-sm text-white/70">
              © {new Date().getFullYear()} Axis Mutual Fund.
              All rights reserved.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}