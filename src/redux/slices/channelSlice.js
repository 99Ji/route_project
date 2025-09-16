import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

export const fetchChannelApi = createAsyncThunk("channel/fetchChannelApi", async (_, thunkAPI) => {
    try {
        const response = await axios.get("http://localhost:3001/채널");
        return response.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
});

const channelSlice = createSlice({
    name: "channel",
    initialState: { data: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchChannelApi.pending, (state) => { state.loading = true; })
            .addCase(fetchChannelApi.fulfilled, (state, action) => { state.loading = false; state.data = action.payload; })
            .addCase(fetchChannelApi.rejected, (state, action) => { state.loading = false; state.error = action.payload; });
    },
});

export default channelSlice.reducer;
