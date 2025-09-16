import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";
import {fetchPromotionApi} from "../redux/slices/promotionSlice.js";

ModuleRegistry.registerModules([AllCommunityModule]);

const PromotionPage = () => {
    const dispatch = useDispatch();
    const { loading, error, data } = useSelector((state) => state.promotion);

    useEffect(() => {
        dispatch(fetchPromotionApi());
    }, [dispatch]);

    const rowData = useMemo(() => (Array.isArray(data) ? data : [data]), [data]);
    const columnDefs = useMemo(() => [
        { headerName: "프로모션번호", field: "프로모션코드", flex: 1 },
        { headerName: "프로모션", field: "프로모션", flex: 1 },
        { headerName: "할인율", field: "할인율", flex: 1 },
    ], []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {String(error)}</div>;

    return (
        <div className="ag-theme-alpine" style={{ width: "100%", height: "70vh" }}>
            <AgGridReact
                rowData={rowData}
                columnDefs={columnDefs}
                animateRows={true}
                pagination={true}
                rowSelection="single"
                enableBrowserTooltips={true}
                getRowId={(params) => params.data.id}
            />
        </div>
    );
};

export default PromotionPage;
