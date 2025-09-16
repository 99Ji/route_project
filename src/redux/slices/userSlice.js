import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchUserApi = createAsyncThunk("user/fetchUserApi", async (_, thunkAPI) => {
    try {
        const response = await axios.get("http://localhost:3001/사용자");
        return response.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
});

const userSlice = createSlice({
    name: "user",
    initialState: { data: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchUserApi.pending, (state) => { state.loading = true; })
            .addCase(fetchUserApi.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
            .addCase(fetchUserApi.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
    },
});

export default userSlice.reducer;
