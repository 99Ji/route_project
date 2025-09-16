import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchRegionApi = createAsyncThunk("region/fetchRegionApi", async (_, thunkAPI) => {
    try {
        const response = await axios.get("http://localhost:3001/지역");
        return response.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
});

const regionSlice = createSlice({
    name: "region",
    initialState: { data: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchRegionApi.pending, (state) => { state.loading = true; })
            .addCase(fetchRegionApi.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
            .addCase(fetchRegionApi.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
    },
});

export default regionSlice.reducer;
