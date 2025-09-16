import React, { useEffect, useMemo } from "react";
import { useDispatch, useSelector } from "react-redux";
import { AgGridReact } from "ag-grid-react";
import { AllCommunityModule, ModuleRegistry } from "ag-grid-community";
import { fetchUserApi } from "../redux/slices/userSlice.js";
import "ag-grid-community/styles/ag-grid.css";
import "ag-grid-community/styles/ag-theme-alpine.css";

ModuleRegistry.registerModules([AllCommunityModule]);

const UserPage = () => {
    const dispatch = useDispatch();
    const { loading, error, data } = useSelector((state) => state.user);

    useEffect(() => { dispatch(fetchUserApi()); }, [dispatch]);
    const rowData = useMemo(() => Array.isArray(data) ? data : [data], [data]);

    const columnDefs = useMemo(() => [
        { headerName: "ID", field: "id", flex: 1 },
        { headerName: "이름", field: "name", flex: 1 },
        { headerName: "비밀번호", field: "password", flex: 1 },
        { headerName: "나이", field: "age", flex: 1 },
        { headerName: "이메일", field: "email", flex: 1 },
        { headerName: "도시", field: "city", flex: 1 },
    ], []);

    if (loading) return <div>Loading...</div>;
    if (error) return <div>Error: {String(error)}</div>;

    return (
        <div className="ag-theme-alpine" style={{ width: "100%", height: "70vh" }}>
            <AgGridReact rowData={rowData} columnDefs={columnDefs} pagination={true} />
        </div>
    );
};

export default UserPage;
