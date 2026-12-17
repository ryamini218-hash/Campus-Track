
import React, { useState } from "react";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Dashboard from "./components/Dashboard";
import Students from "./components/Students";
import Skills from "./components/Skills";
import DSAProgress from "./components/DSAProgress";
import Placements from "./components/Placements";
import JobApplications from "./components/JobApplications";

import "./App.css";

function App() {

  const [activePage, setActivePage] = useState("Dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const renderPage = () => {

    switch (activePage) {

      case "Dashboard":
        return <Dashboard activePage={activePage} />;

      case "Students":
        return <Students />;

      case "Skills":
        return <Skills />;

      case "DSA Progress":
        return <DSAProgress />;

      case "Placements":
        return <Placements />;

      case "Job Applications":
        return <JobApplications />;

      default:
        return (
          <div className="content-card">
            <h2>{activePage}</h2>
            <p>This module will be developed next.</p>
          </div>
        );
    }
  };

  return (
    <div className="app-container">

      <Navbar
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
      />

      <div className="main-layout">

        <Sidebar
          activePage={activePage}
          setActivePage={(page) => {
            setActivePage(page);
            setIsSidebarOpen(false);
          }}
          isOpen={isSidebarOpen}
        />

        <main className="main-content">
          {renderPage()}
        </main>

      </div>

    </div>
  );
}

export default App;
