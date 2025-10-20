import { Routes, Route } from "react-router-dom";
import MainLayout from "../../layouts/userLayout/MainLayout";
import ProtectedRoutes from "../../Auth/ProtectedRoutes";
import useAuth from "../../Auth/useAuth";

import {
    About,
    Login,
    Home,
    Contact,
    SignUp,
    ForgetPass,
    NotFoundPage,
    PasswordReset,
    CodeVerify,
    CartPage,
    Product,
    Wishlist,
    ProductsCategory,
    CheckoutPage,
    SuccessPayPage,
    PaymentFailedPage,
} from "../../pages/userPages/index";



export default function UserRouter() {
    const { isLoggedIn } = useAuth();
    return (
        <Routes>
            <Route path="/" element={<MainLayout />}>
                <Route index element={<Home />} />
                <Route path="product" element={<Product />} />
                <Route path="products/category/:categoryId" element={<ProductsCategory />} />
                <Route path="about" element={<About />} />
                <Route path="contact" element={<Contact />} />
                <Route
                    path="CartPage"
                    element={
                        <ProtectedRoutes isLoggedIn={isLoggedIn} redirectTo={"/Login"}>
                            <CartPage />
                        </ProtectedRoutes>
                    }
                />
                <Route
                    path="Wishlist"
                    element={
                        <ProtectedRoutes isLoggedIn={isLoggedIn} redirectTo={"/Login"}>
                            <Wishlist />
                        </ProtectedRoutes>
                    }
                />
                <Route
                    path="checkout"
                    element={
                        <ProtectedRoutes isLoggedIn={isLoggedIn} redirectTo={"/Login"}>
                            <CheckoutPage />
                        </ProtectedRoutes>
                    }
                />

                <Route
                    path="login"
                    element={
                        <ProtectedRoutes isLoggedIn={!isLoggedIn} redirectTo={"/"}>
                            <Login />
                        </ProtectedRoutes>
                    }
                />
                <Route path="signup" element={<SignUp />} />
                <Route path="ForgetPass" element={<ForgetPass />} />
                <Route path="CodeVerify" element={<CodeVerify />} />
                <Route path="PasswordReset" element={<PasswordReset />} />
                <Route path="successPayPage" element={<SuccessPayPage />} />
                <Route path="paymentFailedPage" element={<PaymentFailedPage />} />
            </Route>
            <Route path="*" element={<NotFoundPage />} />
        </Routes>
    );
}