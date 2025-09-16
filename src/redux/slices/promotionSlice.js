import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchPromotionApi = createAsyncThunk("promotion/fetchPromotionApi", async (_, thunkAPI) => {
    try {
        const response = await axios.get("http://localhost:3001/프로모션");
        return response.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
});

const promotionSlice = createSlice({
    name: "promotion",
    initialState: { data: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchPromotionApi.pending, (state) => { state.loading = true; })
            .addCase(fetchPromotionApi.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
            .addCase(fetchPromotionApi.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
    },
});

export default promotionSlice.reducer;
