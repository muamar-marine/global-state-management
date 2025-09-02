import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import { App as Antd, ConfigProvider } from 'antd';
import { StyleProvider } from '@ant-design/cssinjs';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Antd style={{ all: 'unset' }}>
      <StyleProvider hashPriority="high" layer>
        <ConfigProvider theme={{ hashed: false }}>
          <App />
        </ConfigProvider>
      </StyleProvider>
    </Antd>
  </StrictMode>
);
