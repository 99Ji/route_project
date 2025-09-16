import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchClassApi = createAsyncThunk("class/fetchClassApi", async (_, thunkAPI) => {
    try {
        const response = await axios.get("http://localhost:3001/분류");
        return response.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
});

const classSlice = createSlice({
    name: "class",
    initialState: { data: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchClassApi.pending, (state) => { state.loading = true; })
            .addCase(fetchClassApi.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
            .addCase(fetchClassApi.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
    },
});

export default classSlice.reducer;
