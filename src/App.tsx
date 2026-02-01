import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Feed from './pages/Feed';
import DocumentPage from './pages/Document';
import GraphPage from './pages/Graph';
import SearchPage from './pages/Search';
import AgentPage from './pages/Agent';

const App = () => {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Feed />} />
        <Route path="/doc/:hash" element={<DocumentPage />} />
        <Route path="/graph/:hash" element={<GraphPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/agent/:publicKey" element={<AgentPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Layout>
  );
};

export default App;
