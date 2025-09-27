import React from "react";
import { Outlet, Link } from "react-router-dom";

const Layout = () => {
  return (
    <div>
      <nav style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
        <Link to="/chat" style={{ marginRight: 10 }}>Chat</Link>
        <Link to="/luu-tru">Lưu trữ</Link>
      </nav>
      <main>
        <Outlet /> {/* Render ChatView hoặc ArchiveView */}
      </main>
    </div>
  );
};

export default Layout;
