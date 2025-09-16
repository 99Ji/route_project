import React, {useEffect, useMemo} from 'react';
import {useDispatch, useSelector} from "react-redux";
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import {AllCommunityModule, ModuleRegistry} from "ag-grid-community";
import {AgGridReact} from "ag-grid-react";
import {fetchProductApi} from "../redux/slices/productSlice.js";
ModuleRegistry.registerModules([AllCommunityModule])


const ProductPage = () => {
    const dispatch = useDispatch();
    const {loading, error, data} = useSelector(state => state.product);
    useEffect(() => {
        dispatch(fetchProductApi());
    }, [dispatch]);
    const rowData = useMemo(() => {
        if (!data) return [];
        return Array.isArray(data) ? data : [data];  // 객체면 배열로 감싸기
    }, [data]);    const columnDefs = useMemo(()=>
        [
            {headerName: "제품번호", field: "제품코드", flex: 1},
            {headerName: "제품명", field: "제품명", flex: 1},
            {headerName: "색상", field: "색상", flex: 1},
            {headerName: "원가", field: "원가", flex: 1},
            {headerName: "단가", field: "단가", flex: 1},
            {headerName: "제품분류번호", field: "제품분류코드", flex: 1},
        ],[]
    )
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    return (
        <div className="ag-theme-alpine" style={{width:'100%', height:'70vh'}}>
            <AgGridReact
                rowData={rowData}
                columnDefs={columnDefs}
                animateRows={true}
                domLayout="autoHeight"
                pagination={true}
                rowSelection="single"
                enableBrowserTooltips={true}
            />
        </div>
    );
};

export default ProductPage;