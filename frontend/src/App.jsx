import { lazy, Suspense } from 'react';
import { Routes, Route } from 'react-router-dom';
import NavBar from './components/NavBar';
import ProtectedRoute from './components/ProtectedRoute';
import LoginPage from './pages/LoginPage';
import BookParcelPage from './pages/BookParcelPage';
import MyParcelsPage from './pages/MyParcelsPage';

const AgentPanel = lazy(() => import('./pages/AgentPanel'));

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route
          path="/book"
          element={
            <ProtectedRoute requiredRole="customer">
              <BookParcelPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/my-parcels"
          element={
            <ProtectedRoute requiredRole="customer">
              <MyParcelsPage />
            </ProtectedRoute>
          }
        />
        <Route
          path="/agent"
          element={
            <ProtectedRoute requiredRole="agent">
              <Suspense fallback={<div className="container">Loading agent tools…</div>}>
                <AgentPanel />
              </Suspense>
            </ProtectedRoute>
          }
        />
      </Routes>
    </>
  );
}

export default App;
