import { useState, useEffect } from 'react';
import { getIncidencias, crearIncidencia, eliminarIncidencia } from '../services/incidenciaService';

export const IncidenciaList = () => {
    const [incidencias, setIncidencias] = useState([]);
    const [nuevoReporte, setNuevoReporte] = useState({ tipo: '', descripcion: '', ubicacion: '' });

    useEffect(() => {
        cargarDatos();
    }, []);

    const cargarDatos = async () => {
        const data = await getIncidencias();
        setIncidencias(data);
    };

    const manejarEnvio = async (e) => {
        e.preventDefault();
        if (!nuevoReporte.tipo || !nuevoReporte.ubicacion) return;

        await crearIncidencia(nuevoReporte);
        setNuevoReporte({ tipo: '', descripcion: '', ubicacion: '' });
        cargarDatos();
    };

    const manejarEliminar = async (id) => {
        await eliminarIncidencia(id);
        cargarDatos();
    };

    return (
        <div style={{ display: 'flex', gap: '20px', alignItems: 'flex-start' }}>

            {/* PANEL IZQUIERDO: Formulario */}
            <div style={{ background: '#333', padding: '20px', borderRadius: '8px', color: 'white', flex: 1 }}>
                <h2>Nuevo Reporte</h2>
                <form onSubmit={manejarEnvio} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <input
                        type="text"
                        placeholder="Tipo (Ej. Bache, Basura)"
                        value={nuevoReporte.tipo}
                        onChange={(e) => setNuevoReporte({ ...nuevoReporte, tipo: e.target.value })}
                        style={{ padding: '8px', borderRadius: '4px', border: 'none' }}
                    />
                    <input
                        type="text"
                        placeholder="Ubicación (Ej. Av. Estrella)"
                        value={nuevoReporte.ubicacion}
                        onChange={(e) => setNuevoReporte({ ...nuevoReporte, ubicacion: e.target.value })}
                        style={{ padding: '8px', borderRadius: '4px', border: 'none' }}
                    />
                    <textarea
                        placeholder="Descripción breve..."
                        value={nuevoReporte.descripcion}
                        onChange={(e) => setNuevoReporte({ ...nuevoReporte, descripcion: e.target.value })}
                        style={{ padding: '8px', borderRadius: '4px', border: 'none', resize: 'none' }}
                    />
                    <button type="submit" style={{ padding: '10px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                        Registrar Incidencia
                    </button>
                </form>
            </div>

            {/* PANEL DERECHO: Tabla de Datos */}
            <div style={{ background: 'white', padding: '20px', borderRadius: '8px', color: 'black', flex: 2 }}>
                <h2 style={{ color: '#333', marginTop: 0, marginBottom: '20px' }}>Historial de Reportes</h2>                <table style={{ width: '100%', textAlign: 'left', borderCollapse: 'collapse' }}>
                    <thead>
                        <tr style={{ borderBottom: '2px solid #ccc' }}>
                            <th>Tipo</th>
                            <th>Ubicación</th>
                            <th>Estado</th>
                            <th>Acción</th>
                        </tr>
                    </thead>
                    <tbody>
                        {incidencias.map((inc) => (
                            <tr key={inc.id} style={{ borderBottom: '1px solid #eee' }}>
                                <td style={{ padding: '10px 0' }}>{inc.tipo}</td>
                                <td>{inc.ubicacion}</td>
                                <td>
                                    <span style={{ background: '#ffeb3b', padding: '2px 6px', borderRadius: '4px', fontSize: '12px' }}>
                                        {inc.estado}
                                    </span>
                                </td>
                                <td>
                                    <button
                                        onClick={() => manejarEliminar(inc.id)}
                                        style={{ background: '#f44336', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer' }}>
                                        Eliminar
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
};