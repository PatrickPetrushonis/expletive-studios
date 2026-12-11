import Layout from './components/Layout';
import Contact from './pages/Contact';
import Home from './pages/Home';
import NotFound from './pages/NotFound';

// "/index.html" and "/contact/index.html" are the same pages as "/" and "/contact".
const routeOf = (pathname: string) =>
  pathname.replace(/\/index\.html$/, '/').replace(/(.)\/$/, '$1');

const pageFor = (route: string) => {
  if (route === '/') return <Home />;
  if (route === '/contact') return <Contact />;

  return <NotFound />;
};

const App = () => <Layout>{pageFor(routeOf(window.location.pathname))}</Layout>;

export default App;
