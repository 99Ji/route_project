import React, {useEffect, useMemo, useState} from 'react';
import {fetchSalesApi} from "../redux/slices/salesSlice.js";
import {useDispatch, useSelector} from "react-redux";
import 'ag-grid-community/styles/ag-grid.css';
import 'ag-grid-community/styles/ag-theme-alpine.css';
import {AllCommunityModule,ModuleRegistry} from "ag-grid-community";
import {AgGridReact} from  "ag-grid-react";
import {Button} from "antd";
import SaleModal from "../modals/SaleModal.jsx";
ModuleRegistry.registerModules([AllCommunityModule])

const SalesPage = () => {
    const [isModalOpen, setModalOpen] = useState(false);
    const dispatch = useDispatch();
    const {loading, error, data} = useSelector(state => state.sales);
    useEffect(() => {
        dispatch(fetchSalesApi());
    }, [dispatch]);
    const rowData =useMemo(()=>data ?? [], [data])
    const columnDefs = useMemo(()=>
        [
            {headerName: "주문일", field: "날짜", flex: 1},
            {headerName: "제품번호", field: "제품코드", flex: 1},
            {headerName: "고객번호", field: "고객코드", flex: 1},
            {headerName: "프로모션 번호", field: "프로모션코드", flex: 1},
            {headerName: "채널번호", field: "채널코드", flex: 1},
            {headerName: "수량", field: "Quantity", flex: 1},
            {headerName: "단가", field: "UnitPrice", flex: 1},
            {headerName: "지역", field: "지역", flex: 1},
        ],[]
    )
    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {error.message}</div>;
    return (
        <>
            <div style={{display:"flex", justifyContent:"flex-end", paddingBottom: "10px"}}>
                <Button type="primary" onClick={()=>setModalOpen(true)}>판매등록</Button>
            </div>
            <SaleModal open={isModalOpen} onCancel={() => setModalOpen(false)} />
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
        </>
    );
};

export default SalesPage;