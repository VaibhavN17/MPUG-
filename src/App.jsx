import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import LanguageLayout from './pages/LanguageLayout';

export default function App() {
  return (
    <Routes>
      <Route path="/:lang/*" element={<LanguageLayout />} />
      <Route path="/" element={<Navigate to="/mr/" replace />} />
      <Route path="*" element={<Navigate to="/mr/" replace />} />
    </Routes>
  );
}
