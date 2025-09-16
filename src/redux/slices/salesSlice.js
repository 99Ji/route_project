import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";

//GET
export const fetchSalesApi = createAsyncThunk(
    "sales/fetchSalesApi",
    async (_, thunkAPI) => {
        try {
            const response = await axios.get("http://localhost:3001/판매"); // ✅ URL 수정
            return response.data;
        } catch (err) {
            return thunkAPI.rejectWithValue(err.response?.data || err.message);
        }
    }
);

//POST
export const createSale = createAsyncThunk("sales/createSale", async (saleData, thunkAPI) => {
    try {
        const response = await axios.post("http://localhost:3001/판매", saleData);
        return response.data;
    } catch (err) {
        return thunkAPI.rejectWithValue(err.response?.data || err.message);
    }
});

// const initialState = {
//     data: [],
//     loading: false,
//     error: null,
// };

const salesSlice = createSlice({
    name: "sales",
    initialState:{ data: [], loading: false, error: null },
    reducers: {},
    extraReducers: (builder) => {
        builder
            // GET
            .addCase(fetchSalesApi.pending, (state) => {
                state.loading = true;      // ✅ 불리언 값
                state.error = null;
            })
            .addCase(fetchSalesApi.fulfilled, (state, action) => {
                state.loading = false;     // ✅ 완료
                state.data = action.payload;
            })
            .addCase(fetchSalesApi.rejected, (state, action) => {
                state.loading = false;     // ✅ 완료
                state.error = action.payload;
            })
            // POST
            .addCase(createSale.fulfilled, (state, action) => {
            state.data.push(action.payload); // 등록된 데이터 바로 리스트에 반영
        });
    },
});

export default salesSlice.reducer;
