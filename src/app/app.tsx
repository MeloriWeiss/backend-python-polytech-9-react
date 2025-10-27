import React from "react";
import {AppRoutes} from "./app-routes.tsx";
import {BrowserRouter} from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

export const App: React.FC = () => {
    return (
        <BrowserRouter>
            <div className="d-grid align-items-center w-100 pt-5 pb-5">
                <AppRoutes></AppRoutes>
            </div>
        </BrowserRouter>
    )
}
