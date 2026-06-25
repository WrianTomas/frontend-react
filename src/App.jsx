import { IncidenciaList } from './components/IncidenciaList';
import './App.css';

function App() {
  return (
    <div style={{ maxWidth: '800px', margin: '0 auto', padding: '20px' }}>
      <h1 style={{ lineHeight: '1.5', textAlign: 'center', marginBottom: '30px' }}>
        Sistema de Reportes Urbanos - Santa Clara
      </h1>
      <IncidenciaList />
    </div>
  );
}

export default App;