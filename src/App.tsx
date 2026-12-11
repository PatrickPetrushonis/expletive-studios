import { BrowserRouter as Router, Navigate, Routes, Route } from 'react-router-dom';

import { Layout } from './components/Layout';
import Contact from './pages/Contact';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={
          <Layout pagename="Home">
            <Home />
          </Layout>
        } />

        <Route path="/contact" element={
          <Layout pagename="Contact">
            <Contact />
          </Layout>
        } />

        {/* GitHub Pages also serves these pages at /index.html and /contact/index.html. */}
        <Route path="/index.html" element={<Navigate to="/" replace />} />
        <Route path="/contact/index.html" element={<Navigate to="/contact" replace />} />

        {/* 404 page */}
        <Route path="*" element={
          <Layout pagename="Page Not Found">
            <NotFound />
          </Layout>
        } />
      </Routes>
    </Router>
  );
}

export default App;
