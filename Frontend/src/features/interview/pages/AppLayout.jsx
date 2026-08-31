// src/components/AppLayout.jsx
import React from "react";
import { NavLink, Outlet, useLocation } from "react-router"; 
import "../style/layout.scss";

const AppLayout = () => {
    const location = useLocation();
    
    // Check if the URL contains /interview/
    const isReportPage = location.pathname.includes("/interview/");

    return (
        <div className="app-layout">
            {/* ── Global Sidebar ── */}
            <aside className="global-sidebar">
                <div className="sidebar-brand">
                    <h2>Inter-Prep</h2>
                </div>

                <nav className="sidebar-nav">
                    
                    {/* 1. DASHBOARD */}
                    <NavLink 
                        to="/Home" 
                        className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>
                        Dashboard
                    </NavLink>

                    {/* 2. INTERVIEW REPORT */}
                    {/* Dynamically active ONLY when viewing a report */}
                    <NavLink 
                        to={isReportPage ? location.pathname : "#"}
                        onClick={(e) => {
                            if (!isReportPage) e.preventDefault(); // Prevent clicking if no report is active
                        }}
                        className={`sidebar-link ${isReportPage ? 'active' : 'disabled-link'}`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
                        Interview Report
                    </NavLink>

                    {/* 3. MY REPORTS */}
                    <NavLink 
                        to="/reports" 
                        className={({ isActive }) => `sidebar-link ${isActive ? 'active' : ''}`}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4"/><path d="M14 2v4a2 2 0 0 0 2 2h4"/><path d="M3 15h6"/><path d="M3 18h6"/><path d="M3 12h6"/></svg>
                        My Reports
                    </NavLink>

                </nav>
            </aside>

            {/* ── Main Content Area ── */}
            <main className="app-main-content">
                <Outlet />
            </main>
        </div>
    );
};

export default AppLayout;