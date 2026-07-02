import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { auth } from "../../firebase/FireBaseConfig";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
} from "firebase/auth";

const initialState = {
  user: null,
  loading: false,
  error: null,
};

// Signup
export const signup = createAsyncThunk(
  "auth/signup",
  async ({ email, password }) => {
    const userCredential =
      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

    return userCredential.user;
  }
);

// Login
export const login = createAsyncThunk(
  "auth/login",
  async ({ email, password }) => {
    const userCredential =
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

    return userCredential.user;
  }
);

// Logout
export const logout = createAsyncThunk(
  "auth/logout",
  async () => {
    await signOut(auth);
    return null;
  }
);

// export const signup = createAsyncThunk(
//   "auth/signup",
//   async ({ email, password }) => {
//     return await signupUser(email, password);
//   }
// );

// export const login = createAsyncThunk(
//   "auth/login",
//   async ({ email, password }) => {
//     return await loginUser(email, password);
//   }
// );

// export const logout = createAsyncThunk(
//   "auth/logout",
//   async () => {
//     await logoutUser();
//   }
// );

const authSlice = createSlice({
  name: "auth",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder

      // Signup
      .addCase(signup.pending, (state) => {
        state.loading = true;
      })

      .addCase(signup.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })

      .addCase(signup.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Login
      .addCase(login.pending, (state) => {
        state.loading = true;
      })

      .addCase(login.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
      })

      .addCase(login.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      })

      // Logout
      .addCase(logout.fulfilled, (state) => {
        state.user = null;
      });
  },
});

export default authSlice.reducer;