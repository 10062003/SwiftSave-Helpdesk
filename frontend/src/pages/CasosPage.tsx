import { useEffect, useState } from "react";
import { getCasos } from "../api/casosApi";
import type { Caso } from "../types/caso";

function CasosPage() {
  const [casos, setCasos] = useState<Caso[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getCasos()
      .then(setCasos)
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Cargando casos...</p>;

  return (
    <div>
      <h2>Casos</h2>

      <table>
        <thead>
          <tr>
            <th>Cliente</th>
            <th>Email</th>
            <th>Monto</th>
            <th>Estado</th>
          </tr>
        </thead>
        <tbody>
          {casos.map((caso) => (
            <tr key={caso._id}>
              <td>{caso.cliente}</td>
              <td>{caso.email}</td>
              <td>{caso.monto_inicial}</td>
              <td>{caso.estado}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default CasosPage;
