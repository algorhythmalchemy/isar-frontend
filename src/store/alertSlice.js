import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  queue: [],
  current: null,
};

const alertSlice = createSlice({
  name: 'alert',
  initialState,
  reducers: {
    enqueueAlert(state, action) {
      const { id, message, severity = 'info' } = action.payload;

      const isDuplicate = (alert) =>
        id
          ? alert.id === id // If ID is provided, match by ID
          : alert.message === message && alert.severity === severity; // fallback to message+severity

      const duplicate =
        (state.current && isDuplicate(state.current)) || state.queue.some(isDuplicate);

      if (!duplicate) {
        state.queue.push(action.payload);
        if (!state.current) {
          state.current = state.queue.shift();
        }
      }
    },
    nextAlert(state) {
      state.current = state.queue.length > 0 ? state.queue.shift() : null;
    },
    resetAlert() {
      return initialState;
    },
  },
});

export const { enqueueAlert, nextAlert, resetAlert } = alertSlice.actions;
export default alertSlice.reducer;
