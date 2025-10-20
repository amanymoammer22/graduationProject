import { Route, Routes } from 'react-router-dom'
import MainLayout from '../../layouts/adminLayout/MainLayout';
import Dashboard from '../../pages/adminPages/Dashboard';
import Orders from '../../pages/adminPages/Orders';
import Products from '../../pages/adminPages/Products';
import AdminRoute from './AdminRoute';
import OrderDetail from '../../pages/adminPages/OrderDetail';
import Discount from '../../pages/adminPages/Discount';
import NotificationManagement from '../../pages/adminPages/NotificationManagement ';
import ContactMessages from '../../pages/adminPages/ContactMessages';
import NotFoundPage  from '../../pages/userPages/NotFoundPage';
import Users from '../../pages/adminPages/userManagement/Users';

export default function AdminRoutes() {
    return (
        <Routes>
            <Route element={<AdminRoute />}>
                <Route path="/" element={<MainLayout />}>
                    <Route index element={<Dashboard />} />
                    <Route path="products" element={<Products />} />
                    <Route path="orders" element={<Orders />} />
                    <Route path="orders/:orderId" element={<OrderDetail />} />
                    <Route path="users" element={<Users />} />
                    <Route path="discount" element={<Discount />} />
                    <Route path="notification" element={<NotificationManagement />} />
                    <Route path="contactMessages" element={<ContactMessages />} />
                </Route>
            </Route>

            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
   
}
