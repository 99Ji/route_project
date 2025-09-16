import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchDateApi = createAsyncThunk("date/fetchDateApi", async (_, thunkAPI) => {
    try {
        const response = await axios.get("http://localhost:3001/날짜");
        return response.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
});

const dateSlice = createSlice({
    name: "date",
    initialState: { data: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchDateApi.pending, (state) => { state.loading = true; })
            .addCase(fetchDateApi.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
            .addCase(fetchDateApi.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
    },
});

export default dateSlice.reducer;
