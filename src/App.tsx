import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import CurrentWeather from './pages/CurrentWeather';
import HistoricalData from './pages/HistoricalData';

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<CurrentWeather />} />
          <Route path="/historical" element={<HistoricalData />} />
        </Routes>
      </Layout>
    </Router>
  );
}

export default App;
