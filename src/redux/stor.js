import { configureStore } from "@reduxjs/toolkit";
import user from "./slices/userSlice";
import region from "./slices/regionSlice";
import promotion from "./slices/promotionSlice";
import product from "./slices/productSlice";
import classReducer from "./slices/classSlice";
import category from "./slices/categorySlice";
import date from "./slices/dateSlice";
import channel from "./slices/channelSlice";
import sales from "./slices/salesSlice";

const store = configureStore({
    reducer: {
        user,
        region,
        promotion,
        product,
        class: classReducer,
        category,
        date,
        channel,
        sales,
    },
});

export default store;
