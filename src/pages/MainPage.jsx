import React from 'react';
import { Link } from 'react-router-dom';
import './MainPage.css'; // 스타일 분리

const MainPage = () => {
    const menus = [
        { path: "/user", label: "사용자" },
        { path: "/region", label: "지역" },
        { path: "/promotion", label: "프로모션" },
        { path: "/product", label: "제품" },
        { path: "/class", label: "분류" },
        { path: "/category", label: "제품분류" },
        { path: "/date", label: "날짜" },
        { path: "/channel", label: "채널" },
        { path: "/sales", label: "판매" },
    ];

    return (
        <div className="main-container">
            <h1>Data Dashboard</h1>
            <div className="menu-grid">
                {menus.map((menu) => (
                    <Link key={menu.path} to={menu.path} className="menu-card">
                        {menu.label}
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default MainPage;
