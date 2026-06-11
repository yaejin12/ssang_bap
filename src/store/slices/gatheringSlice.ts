import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface GatheringState {
  createdId: string | null;
}
const initialState: GatheringState = {
  createdId: null,
};
const gatheringSlice = createSlice({
  name: "gathering",
  initialState,
  reducers: {
    setCreatedId(state, action: PayloadAction<string | null>) {
      state.createdId = action.payload;
    },
    clearCreatedId(state) {
      state.createdId = null;
    },
  },
});

export const { setCreatedId, clearCreatedId } = gatheringSlice.actions;
export default gatheringSlice.reducer;
