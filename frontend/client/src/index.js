import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import reportWebVitals from './reportWebVitals';
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Login from './Login';
import AuthProvider from './AuthProvider';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <AuthProvider>
    <BrowserRouter>
      <Routes>
        <Route path={"/"} element={<App />} />
        <Route path={"/:currentChat"} element={<App />} />
        <Route path={"/Login"} element={<Login />} />
      </Routes>
    </BrowserRouter>
  </AuthProvider>

);

reportWebVitals();
