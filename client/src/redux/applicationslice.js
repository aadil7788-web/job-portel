import { createSlice } from "@reduxjs/toolkit";

const applicationSlice = createSlice({
  name: "application",
  initialState: {
    applicants: [],
    appliedJobs: [],
    loading: false,
  },
  reducers: {
    setApplicants: (state, action) => {
      state.applicants = action.payload;
    },
    setAppliedJobs: (state, action) => {
      state.appliedJobs = action.payload;
    },
    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setApplicants,
  setAppliedJobs,
  setLoading,
} = applicationSlice.actions;

export default applicationSlice.reducer;