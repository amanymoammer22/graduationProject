import {  Route, Routes } from "react-router-dom";
import UserRouter from "./userRouter/UserRouter";
import AdminRoutes from "./adminRouter/AdminRoutes";

export default function AppRouter() {
    return (
        <Routes>
            <Route path="/admin/*" element={<AdminRoutes />} />
            <Route path="/*" element={<UserRouter />} />
        </Routes>
    );
}
