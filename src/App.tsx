import { BrowserRouter, Route, Routes } from 'react-router-dom';

import HomePage from './pages/home';
import JotaiPage from './pages/jotai';
import RecoilPage from './pages/recoil';
import ZustandPage from './pages/zustand';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index element={<HomePage />} />
        <Route path="gsm">
          <Route path="jotai" element={<JotaiPage />} />
          <Route path="recoil" element={<RecoilPage />} />
          <Route path="zustand" element={<ZustandPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
