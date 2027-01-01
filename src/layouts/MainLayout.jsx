import Navbar from "../components/Navbar";
import Sidebar from "../components/Sidebar";
import Footer from "../components/Footer";

import { Outlet } from "react-router-dom";

function MainLayout() {

  return (

    <div className="app-layout">

      {/* Sidebar */}
      <Sidebar />

      {/* Right Section */}
      <div className="main-wrapper">

        <Navbar />

        <main className="content-area">

          <Outlet />

        </main>

        <Footer />

      </div>

    </div>

  );

}

export default MainLayout;