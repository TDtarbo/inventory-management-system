import { createRoot } from 'react-dom/client';

const App = () => {
  return (
    <main>
      <h1>Inventory Management System</h1>
      <p>Welcome to your Electron + React app.</p>
    </main>
  );
};

const container = document.getElementById('app');
if (!container) {
  throw new Error('Renderer root element "#app" was not found.');
}

const root = createRoot(container);
root.render(<App />);
