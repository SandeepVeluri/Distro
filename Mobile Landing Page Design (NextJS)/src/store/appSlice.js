import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  panNumber: "",
  panError: "",
  kycProgress: 0,
  kycCompleted: false,
  panNotKycVerified: false,
  selectedScheme: null,
  activeStep: 1,
  showLoginDialog: false,
  loginEmail: "",
  loginPassword: ""
};

const appSlice = createSlice({
  name: "app",
  initialState,
  reducers: {
    setPanNumber: (state, action) => {
      state.panNumber = action.payload;
    },
    setPanError: (state, action) => {
      state.panError = action.payload;
    },
    setKycProgress: (state, action) => {
      state.kycProgress = action.payload;
    },
    setKycCompleted: (state, action) => {
      state.kycCompleted = action.payload;
    },
    setPanNotKycVerified: (state, action) => {
      state.panNotKycVerified = action.payload;
    },
    setSelectedScheme: (state, action) => {
      state.selectedScheme = action.payload;
    },
    setActiveStep: (state, action) => {
      state.activeStep = action.payload;
    },
    setShowLoginDialog: (state, action) => {
      state.showLoginDialog = action.payload;
    },
    setLoginEmail: (state, action) => {
      state.loginEmail = action.payload;
    },
    setLoginPassword: (state, action) => {
      state.loginPassword = action.payload;
    }
  }
});

export const {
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
} = appSlice.actions;

export default appSlice.reducer;
