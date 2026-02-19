import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import { BrowserRouter } from "react-router-dom";
import SearchFeed from "./components/SearchFeed.jsx";
import Navbar from "./components/Navbar";
// import './index.css'
import './App.css'
import App from './App.jsx'
import { BrowserRouter, Routes, Route } from "react-router-dom";
// import App from "./components/App";
import WatchPage from "./components/WatchPage";

createRoot(document.getElementById('root')).render(
  // <StrictMode>
  //   <App />
  // </StrictMode>,
  // <BrowserRouter>
  //    <App />
  // </BrowserRouter>
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/search/:searchTerm" element={<SearchFeed/>}/>
        <Route path="/watch/:id" element={<WatchPage />} />
      </Routes>
    </BrowserRouter>
)