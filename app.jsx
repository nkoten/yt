/* >>> app.jsx <<< */
import React from 'react';
import { createRoot } from 'react-dom/client';
import { HashRouter, Routes, Route, Link } from 'react-router-dom';
// --- componentes
// --- pages ---
import Home from './pages/Home.jsx';
import About from './pages/About.jsx';
import YouTubeChannelChecklist from './pages/YouTubeChannelChecklist.jsx';

/* --- render list --- */
const renderList = [
  { Element: Home, path: '/', label: 'Home' },
  { Element: About, path: '/about', label: 'About' },
  {
    Element: YouTubeChannelChecklist,
    path: '/plano-de-lancamento:-canal-br-+-canal-eua',
    label: 'Plano de lançamento: Canal BR + Canal EUA',
  },
];

/* --- componentes internos --- */
const NavLink = ({ label, to }) => (
  <Link to={to} className="hover:text-amber-400 transition-colors">
    {label}
  </Link>
);

const SideBar = ({ children }) => {
  return (
    <>
      <nav className="p-4 bg-[var(--ogx-0)] flex flex-col items-center justify-center gap-4 border-b border-slate-700">
        {children}
      </nav>
    </>
  );
};

/* --- renderer --- */
const Renderer = ({ renderList }) => (
  <main className="flex flex-1 bg-white !p-0">
    <SideBar>
      {renderList.map((item) => (
        <NavLink key={item.path} to={item.path} label={item.label} />
      ))}
    </SideBar>
    <section className="flex flex-col flex-1 !h-[100dvh] overflow-y-scroll m-0 p-0">
      <Routes>
        {renderList.map((item) => (
          <Route key={item.path} path={item.path} element={<item.Element />} />
        ))}
      </Routes>
    </section>
  </main>
);

/**
- --- default --- */
export default function App() {
  return (
    <HashRouter>
      <Renderer renderList={renderList} />
    </HashRouter>
  );
}

createRoot(document.getElementById('app_root')).render(<App />);
