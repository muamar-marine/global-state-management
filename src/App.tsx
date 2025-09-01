import { BrowserRouter, Route, Routes } from 'react-router-dom';

import HomePage from './pages/home';
import { AddVendorPage } from './pages/vendor/add';
import { DetailVendorPage } from './pages/vendor/detail';
import { EditVendorPage } from './pages/vendor/edit';
import { ProtectedRoute } from './components/protected-route';
import { useAuthStore } from './stores/auth';
import { Exception401Page } from './pages/exception/401';

function App() {
  const { token, user } = useAuthStore();

  const isAuthenticated = !!token && !!user?.username;

  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="vendor">
          <Route path="add" element={<AddVendorPage />} />
          <Route path="edit" element={<EditVendorPage />} />
          <Route
            element={
              <ProtectedRoute
                isAllowed={isAuthenticated}
                fallback={<Exception401Page />}
              />
            }>
            <Route path="detail" element={<DetailVendorPage />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
