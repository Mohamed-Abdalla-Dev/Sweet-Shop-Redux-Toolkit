import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  numOfIceCreams: 20,
};

const iceCreamSlice = createSlice({
  name: "iceCream",
  initialState,
  reducers: {
    ordered: (state) => {
      if (state.numOfIceCreams > 0) {
        state.numOfIceCreams -= 1;
      }
    },

    restocked: (state, action) => {
      state.numOfIceCreams += action.payload;
    },
  },
});

export default iceCreamSlice.reducer;
export const { ordered, restocked } = iceCreamSlice.actions;
