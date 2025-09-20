// src/injectSidebarToggle.jsx
import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";

const SIDEBAR_WIDTH = 400;

function createSidebar() {
  // Tạo sidebar
  let sidebar = document.getElementById("sidebar");
  if (!sidebar) {
    sidebar = document.createElement("div");
    sidebar.id = "sidebar";
    Object.assign(sidebar.style, {
      position: "fixed",
      top: "0px",
      right: "0",
      width: `${SIDEBAR_WIDTH}px`,
      height: "100vh",
      backgroundColor: "#fff",
      boxShadow: "-2px 0 8px rgba(0,0,0,0.15)",
      zIndex: "9999",
      overflowY: "auto",
      overflowX: "hidden",
      transition: "transform 0.3s ease",
      transform: "translateX(0)" // mở mặc định
    });
    document.body.appendChild(sidebar);

    window.sidebarRoot = ReactDOM.createRoot(sidebar);
    window.sidebarRoot.render(<App />);
  }

  // Tạo toggle button
  let toggleBtn = document.getElementById("sidebar-toggle-btn");
  if (!toggleBtn) {
    toggleBtn = document.createElement("div");
    toggleBtn.id = "sidebar-toggle-btn";
    toggleBtn.innerText = "☰";
    Object.assign(toggleBtn.style, {
      position: "fixed",
      top: "20px",
      right: `${SIDEBAR_WIDTH + 5}px`, // nằm sát cạnh sidebar khi mở
      width: "40px",
      height: "40px",
      backgroundColor: "#ffffffff",
      color: "#000000ff",
      borderRadius: "8px",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      cursor: "pointer",
      zIndex: "10000",
      fontSize: "24px",
      userSelect: "none",
      border: "1px solid #272626ff",
      transition: "right 0.3s ease" // animation mượt
    });
    document.body.appendChild(toggleBtn);

    toggleBtn.addEventListener("click", toggleSidebar);
  }

  // Tạo wrapper responsive cho nội dung
  let wrapper = document.getElementById("page-wrapper");
  if (!wrapper) {
    wrapper = document.createElement("div");
    wrapper.id = "page-wrapper";

    while (document.body.firstChild) {
      const child = document.body.firstChild;
      if (child.id !== "sidebar" && child.id !== "sidebar-toggle-btn") {
        wrapper.appendChild(child);
      } else {
        break;
      }
    }
    document.body.appendChild(wrapper);
  }

  applyContentTransform(true);
}

// Scale wrapper để responsive
function applyContentTransform(showSidebar) {
  const wrapper = document.getElementById("page-wrapper");
  if (!wrapper) return;

  wrapper.style.transition = "margin-right 0.3s ease, width 0.3s ease";

  if (showSidebar) {
    wrapper.style.marginRight = `${SIDEBAR_WIDTH}px`;
    wrapper.style.width = `calc(100% - ${SIDEBAR_WIDTH}px)`;
  } else {
    wrapper.style.marginRight = "0";
    wrapper.style.width = "100%";
  }
}

function toggleSidebar() {
  const sidebar = document.getElementById("sidebar");
  const toggleBtn = document.getElementById("sidebar-toggle-btn");
  if (!sidebar || !toggleBtn) return;

  const isHidden = sidebar.style.transform === `translateX(${SIDEBAR_WIDTH}px)`;
  if (isHidden) {
    sidebar.style.transform = "translateX(0)"; // hiện sidebar
    applyContentTransform(true);
    toggleBtn.style.right = `${SIDEBAR_WIDTH + 10}px`; // di chuyển sát sidebar
  } else {
    sidebar.style.transform = `translateX(${SIDEBAR_WIDTH}px)`; // ẩn sidebar
    applyContentTransform(false);
    toggleBtn.style.right = "0px"; // chạy về mép phải
  }
}

// Auto inject sau khi DOM sẵn sàng
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", createSidebar);
} else {
  createSidebar();
}
