import React from 'react';
import Navbar from './Navbar';
import { Outlet } from 'react-router-dom';
import './Layout.scss';

const Layout = () => {
    return (
        <div className="layout">
            <Navbar />
            <main className="layout__content">
                <Outlet />
            </main>
        </div>
    );
};

export default Layout;
