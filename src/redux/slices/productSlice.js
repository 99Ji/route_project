import React from 'react';
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

export const fetchProductApi = createAsyncThunk(
    "products/fetchProductSlice",
    async (_,thunkAPI) =>{
        try{
            const response = await axios.get("http://localhost:3001/제품");
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data || err.message);
        }
    }
);

const initialState =  {
    data: [],
    loading: false,
    error: null,
}

const productSlice = createSlice({
    name: "product",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchProductApi.pending, (state) => {
                state.loading = true;      // ✅ 불리언 값
                state.error = null;
            })
            .addCase(fetchProductApi.fulfilled, (state, action) => {
                state.loading = false;     // ✅ 완료
                state.data = action.payload;
            })
            .addCase(fetchProductApi.rejected, (state, action) => {
                state.loading = false;     // ✅ 완료
                state.error = action.payload;
            });
    },
});

export default productSlice.reducer;
