"use client";
import { createSlice } from "@reduxjs/toolkit";

// load/save helpers (use localStorage)
const loadNotes = () => {
  if (typeof window !== "undefined") {
    try {
      const data = localStorage.getItem("notesApp");
      return data ? JSON.parse(data) : [];
    } catch {
      return [];
    }
  }
  return [];
};

const saveNotes = (notes) => {
  if (typeof window !== "undefined") {
    localStorage.setItem("notesApp", JSON.stringify(notes));
  }
};

const initialState = {
  notes: loadNotes(),
  activeId: null,
};

const notesSlice = createSlice({
  name: "notes",
  initialState,
  reducers: {
    addNote: (state, action) => {
      state.notes.push(action.payload);
      saveNotes(state.notes);
    },
    setActiveNote: (state, action) => {
      state.activeId = action.payload;
    },
    updateNote: (state, action) => {
      const { id, changes } = action.payload;
      const note = state.notes.find((n) => n.id === id);
      if (note) {
        Object.assign(note, changes);
        note.updatedAt = new Date().toISOString();
        saveNotes(state.notes);
      }
    },
    updateNoteVersions: (state, action) => {
      const { id, version } = action.payload;
      const note = state.notes.find((n) => n.id === id);
      if (note) {
        if (!note.versions) note.versions = [];
        note.versions.push(version);
        saveNotes(state.notes);
      }
    },
    deleteNote: (state, action) => {
      state.notes = state.notes.filter((n) => n.id !== action.payload);
      if (state.activeId === action.payload) state.activeId = null;
      saveNotes(state.notes);
    },
    loadFromStorage: (state) => {
      state.notes = loadNotes();
    },

    // ✅ new reducer for backend sync
    updateAllNotes: (state, action) => {
      state.notes = action.payload;
      saveNotes(state.notes);
    },
  },
});

export const {
  addNote,
  setActiveNote,
  updateNote,
  updateNoteVersions,
  deleteNote,
  loadFromStorage,
  updateAllNotes, // ✅ new export
} = notesSlice.actions;

export const selectNotes = (state) => state.notes.notes;
export const selectActiveId = (state) => state.notes.activeId;

export default notesSlice.reducer;
