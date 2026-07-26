import { configureStore } from "@reduxjs/toolkit";
import authReducer from "./authSlice";
import jobReducer from "./jobSlice";  
import applicationReducer from "./applicationslice";
import companyReducer from "./companySlice"

export const store = configureStore({
  reducer: {
    auth: authReducer,
    job: jobReducer,
    application: applicationReducer,
    company : companyReducer,
   
  },
});

export default store;