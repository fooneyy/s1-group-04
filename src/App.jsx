import { lazy } from "react";
import { BrowserRouter, Routes, Route } from "react-router";

import CartProvider from "./context/CartProvider.jsx";
import Layout from "./components/Layout.jsx";
import HomePage from "./pages/HomePage.jsx";
import VendorPage from "./pages/VendorPage.jsx";
import CartPage from "./pages/CartPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import NotFoundPage from "./pages/NotFoundPage.jsx";
import { AuthProvider } from "./context/AuthProvider.jsx";
import LoginPage from "./pages/LoginPage.jsx";
import RegisterPage from "./pages/RegisterPage.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import RoleRoute from "./components/RoleRoute.jsx";
import BecomeVendorPage from "./pages/BecomeVendorPage.jsx";
import FavoritesPage from "./pages/FavoritesPage.jsx";
import FavoritesProvider from "./context/FavoritesProvider.jsx";

// Lazy-loaded pages
const DashboardPage = lazy(() =>
    import("./pages/DashboardPage.jsx")
);

const AdminPage = lazy(() =>
    import("./pages/AdminPage.jsx")
);

const SeedPage = lazy(() =>
    import("./pages/SeedPage.jsx")
);

// Opening Hours and Sold Out feature
const OpeningHoursPage = lazy(() =>
    import("./features/opening-hours/OpeningHoursPage.jsx")
);

function App() {
    return (
        <BrowserRouter>
            <AuthProvider>
                <FavoritesProvider>
                    <CartProvider>
                        <Routes>
                            <Route element={<Layout />}>

                                {/* Public routes */}
                                <Route
                                    path="login"
                                    element={<LoginPage />}
                                />

                                <Route
                                    path="register"
                                    element={<RegisterPage />}
                                />

                                {/* Protected routes */}
                                <Route element={<ProtectedRoute />}>

                                    <Route
                                        index
                                        element={<HomePage />}
                                    />

                                    <Route
                                        path="vendor/:id"
                                        element={<VendorPage />}
                                    />

                                    <Route
                                        path="cart"
                                        element={<CartPage />}
                                    />

                                    <Route
                                        path="favorites"
                                        element={<FavoritesPage />}
                                    />

                                    <Route
                                        path="orders"
                                        element={<OrdersPage />}
                                    />

                                    <Route
                                        path="become-vendor"
                                        element={<BecomeVendorPage />}
                                    />

                                </Route>

                                {/* Vendor-only routes */}
                                <Route
                                    element={
                                        <RoleRoute roles={["vendor"]} />
                                    }
                                >

                                    <Route
                                        path="dashboard"
                                        element={<DashboardPage />}
                                    />

                                    {/* Opening Hours and Sold Out */}
                                    <Route
                                        path="manage-shop"
                                        element={<OpeningHoursPage />}
                                    />

                                </Route>

                                {/* Admin-only routes */}
                                <Route
                                    element={
                                        <RoleRoute roles={["admin"]} />
                                    }
                                >

                                    <Route
                                        path="admin"
                                        element={<AdminPage />}
                                    />

                                </Route>

                                {/* Development-only seed page */}
                                {import.meta.env.DEV && (
                                    <Route
                                        element={
                                            <RoleRoute roles={["admin"]} />
                                        }
                                    >
                                        <Route
                                            path="seed"
                                            element={<SeedPage />}
                                        />
                                    </Route>
                                )}

                                {/* Page not found */}
                                <Route
                                    path="*"
                                    element={<NotFoundPage />}
                                />

                            </Route>
                        </Routes>
                    </CartProvider>
                </FavoritesProvider>
            </AuthProvider>
        </BrowserRouter>
    );
}

export default App;