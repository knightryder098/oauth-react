import { configureStore, createSlice, PayloadAction } from "@reduxjs/toolkit";

// sample auth body
export interface AuthState {
  isAuthenticated: boolean; // boolean to store authenticated status
  tokenId: string; // store used token id if authenticated or null if not
}

const initialAuthState: AuthState = {
  isAuthenticated: false,
  tokenId: "",
};

const authSlice = createSlice({
  name: "Auth",
  initialState: initialAuthState,
  reducers: {
    login(state, action: PayloadAction<{ tokenId: string }>): void {
      if (
        !action.payload.tokenId ||
        typeof action.payload.tokenId !== "string"
      ) {
        throw new Error("Token id must be a non empty string");
      }
      state.isAuthenticated = true;
      state.tokenId = action.payload.tokenId;
    },

    logout(state): void {
      state.isAuthenticated = false;
      state.tokenId = "";
    },

    updateToken(state, action: PayloadAction<{ tokenId: string }>): void {
      if (
        !action.payload.tokenId ||
        typeof action.payload.tokenId !== "string"
      ) {
        throw new Error("Token id must be a non empty string");
      }
      state.tokenId = action.payload.tokenId;
    },
  },
});

export const { login, logout, updateToken } = authSlice.actions;

export const store = configureStore({
  reducer: {
    auth: authSlice.reducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
