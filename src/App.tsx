import { BrowserRouter, Route, Routes } from 'react-router-dom';

import HomePage from './pages/home';
import { AddVendorPage } from './pages/vendor/add';
import { DetailVendorPage } from './pages/vendor/detail';
import { EditVendorPage } from './pages/vendor/edit';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="vendor">
          <Route path="add" element={<AddVendorPage />} />
          <Route path="edit" element={<EditVendorPage />} />
          <Route path="detail" element={<DetailVendorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
