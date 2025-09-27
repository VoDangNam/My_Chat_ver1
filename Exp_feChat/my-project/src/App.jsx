import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Layout from "./components/Layout";
import ChatView from "./views/ChatView";
import ArchiveView from "./views/ArchiveView";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<ChatView />} />
          <Route path="/chat" element={<ChatView />} />
          <Route path="/luu-tru" element={<ArchiveView />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
