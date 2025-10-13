import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AppState {
  panNumber: string;
  panError: string;
  kycProgress: number;
  kycCompleted: boolean;
  panNotKycVerified: boolean;
  selectedScheme: number | null;
  activeStep: number;
  showLoginDialog: boolean;
  loginEmail: string;
  loginPassword: string;
}

const initialState: AppState = {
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
    setPanNumber: (state, action: PayloadAction<string>) => {
      state.panNumber = action.payload;
    },
    setPanError: (state, action: PayloadAction<string>) => {
      state.panError = action.payload;
    },
    setKycProgress: (state, action: PayloadAction<number>) => {
      state.kycProgress = action.payload;
    },
    setKycCompleted: (state, action: PayloadAction<boolean>) => {
      state.kycCompleted = action.payload;
    },
    setPanNotKycVerified: (state, action: PayloadAction<boolean>) => {
      state.panNotKycVerified = action.payload;
    },
    setSelectedScheme: (state, action: PayloadAction<number | null>) => {
      state.selectedScheme = action.payload;
    },
    setActiveStep: (state, action: PayloadAction<number>) => {
      state.activeStep = action.payload;
    },
    setShowLoginDialog: (state, action: PayloadAction<boolean>) => {
      state.showLoginDialog = action.payload;
    },
    setLoginEmail: (state, action: PayloadAction<string>) => {
      state.loginEmail = action.payload;
    },
    setLoginPassword: (state, action: PayloadAction<string>) => {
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
