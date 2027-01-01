import { Routes, Route } from "react-router-dom";

import MainLayout from "../layouts/MainLayout";

import Home from "../pages/Home";
import View from "../pages/View";

import Login from "../pages/Login";
import Signup from "../pages/Signup";

function AppRoutes() {

    return (

        <Routes>

            {/* Authentication Routes */}

            <Route path="/login" element={<Login />} />

            <Route path="/signup" element={<Signup />} />

            {/* Main Application Routes */}

            <Route element={<MainLayout />}>


                <Route path="/" element={<Home />} />

                <Route path="/view" element={<View />} />

            </Route>

        </Routes>

    );

}

export default AppRoutes;