import { useState } from 'react';

type Props = {
  onCreate: (nombre: string) => Promise<void>;
};

export default function CreateTourForm({ onCreate }: Props) {
  const [nombre, setNombre] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');

    const cleanName = nombre.trim();

    if (cleanName.length < 3) {
      setError('El nombre debe tener al menos 3 caracteres.');
      return;
    }

    try {
      setLoading(true);
      await onCreate(cleanName);
      setNombre('');
    } catch (err) {
      const message = err instanceof Error ? err.message : 'No se pudo crear el tour';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form className="card form-card" onSubmit={handleSubmit}>
      <div>
        <p className="eyebrow">Administración</p>
        <h2>Crear nuevo tour</h2>
      </div>

      <label className="field">
        <span>Nombre del tour</span>
        <input
          type="text"
          placeholder="Escribe el nombre del tour"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
      </label>

      <button type="submit" disabled={loading}>
        {loading ? 'Creando...' : 'Crear tour'}
      </button>

      {error && <p className="error-text">{error}</p>}
    </form>
  );
}