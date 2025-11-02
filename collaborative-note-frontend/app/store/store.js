// store/store.js
"use client";
import { configureStore } from "@reduxjs/toolkit";
import notesReducer from "./notesSlice"; // <-- ensure file is notesSlice.js

const store = configureStore({
  reducer: {
    notes: notesReducer,
  },
});

export default store;
