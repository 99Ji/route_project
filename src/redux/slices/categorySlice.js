import React from 'react';
import {createAsyncThunk, createSlice} from "@reduxjs/toolkit";
import axios from "axios";

export const fetchCategoryApi = createAsyncThunk(
    "category/fetchCategorySlice",
    async (_,thunkAPI) =>{
        try{
            const response = await axios.get("http://localhost:3001/제품분류");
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

const categorySlice = createSlice({
    name: "category",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder
            .addCase(fetchCategoryApi.pending, (state) => {
                state.loading = true;      // ✅ 불리언 값
                state.error = null;
            })
            .addCase(fetchCategoryApi.fulfilled, (state, action) => {
                state.loading = false;     // ✅ 완료
                state.data = action.payload;
            })
            .addCase(fetchCategoryApi.rejected, (state, action) => {
                state.loading = false;     // ✅ 완료
                state.error = action.payload;
            });
    },
});

export default categorySlice.reducer;
