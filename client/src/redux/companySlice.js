import { createSlice } from "@reduxjs/toolkit";

const companySlice = createSlice({
  name: "company",
  initialState: {
    companies: [],
    singleCompany: null,
    loading: false,
  },
  reducers: {
    setCompanies: (state, action) => {
      state.companies = action.payload;
    },

    setSingleCompany: (state, action) => {
      state.singleCompany = action.payload;
    },

    setLoading: (state, action) => {
      state.loading = action.payload;
    },
  },
});

export const {
  setCompanies,
  setSingleCompany,
  setLoading,
} = companySlice.actions;

export default companySlice.reducer;