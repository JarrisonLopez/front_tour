import { useEffect, useState } from 'react';

const API_URL = import.meta.env.VITE_API_URL;

type Tour = {
  id: number;
  nombre: string;
};

type Hospedaje = {
  id: number;
  nombre: string;
  costo_noche_adulto: number;
  costo_noche_nino: number;
  id_tour: number;
};

type Alimentacion = {
  id: number;
  nombre: string;
  costo_alimentacion_adulto: number;
  costo_alimentacion_nino: number;
  id_tour: number;
};

type Transporte = {
  id: number;
  nombre: string;
  precio_transporte: number;
  id_tour: number;
};

type Guia = {
  id: number;
  tipo_guia: string;
  precio_dia: number;
  id_tour: number;
};

type Actividad = {
  id: number;
  nombre: string;
  precio_1_persona: number;
  precio_1_a_3_personas: number;
  precio_4_a_9_personas: number;
  precio_10_o_mas: number;
  id_tour: number;
};

type CatalogosResponse = {
  tours: Tour[];
  hospedajes: Hospedaje[];
  alimentaciones: Alimentacion[];
  actividades: Actividad[];
  transportes: Transporte[];
  guias: Guia[];
};

type HospedajeForm = {
  nombre: string;
  costo_noche_adulto: string;
  costo_noche_nino: string;
};

type AlimentacionForm = {
  nombre: string;
  costo_alimentacion_adulto: string;
  costo_alimentacion_nino: string;
};

type ActividadForm = {
  nombre: string;
  precio_1_persona: string;
  precio_1_a_3_personas: string;
  precio_4_a_9_personas: string;
  precio_10_o_mas: string;
};

type TransporteForm = {
  nombre: string;
  precio_transporte: string;
};

type GuiaForm = {
  tipo_guia: string;
  precio_dia: string;
};

type TourForm = {
  nombre: string;
  hospedajes: HospedajeForm[];
  alimentaciones: AlimentacionForm[];
  actividades: ActividadForm[];
  transportes: TransporteForm[];
  guias: GuiaForm[];
};

const initialData: CatalogosResponse = {
  tours: [],
  hospedajes: [],
  alimentaciones: [],
  actividades: [],
  transportes: [],
  guias: [],
};

const createEmptyHospedaje = (): HospedajeForm => ({
  nombre: '',
  costo_noche_adulto: '',
  costo_noche_nino: '',
});

const createEmptyAlimentacion = (): AlimentacionForm => ({
  nombre: '',
  costo_alimentacion_adulto: '',
  costo_alimentacion_nino: '',
});

const createEmptyActividad = (): ActividadForm => ({
  nombre: '',
  precio_1_persona: '',
  precio_1_a_3_personas: '',
  precio_4_a_9_personas: '',
  precio_10_o_mas: '',
});

const createEmptyTransporte = (): TransporteForm => ({
  nombre: '',
  precio_transporte: '',
});

const createEmptyGuia = (): GuiaForm => ({
  tipo_guia: 'bilingue',
  precio_dia: '',
});

const createInitialForm = (): TourForm => ({
  nombre: '',
  hospedajes: [createEmptyHospedaje()],
  alimentaciones: [createEmptyAlimentacion()],
  actividades: [createEmptyActividad()],
  transportes: [createEmptyTransporte()],
  guias: [createEmptyGuia()],
});

export default function App() {
  const [data, setData] = useState<CatalogosResponse>(initialData);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [mensaje, setMensaje] = useState('');
  const [error, setError] = useState('');
  const [form, setForm] = useState<TourForm>(createInitialForm());

  const cargarCatalogos = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch(`${API_URL}/api/catalogos`);
      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'No se pudieron cargar los catálogos');
      }

      setData(result);
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error cargando datos';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    void cargarCatalogos();
  }, []);

  const resetForm = () => {
    setForm(createInitialForm());
    setEditingId(null);
  };

  const updateArrayItem = <T,>(
    array: T[],
    index: number,
    field: keyof T,
    value: string
  ): T[] => {
    return array.map((item, i) =>
      i === index ? { ...item, [field]: value } : item
    );
  };

  const addHospedaje = () => {
    setForm((prev) => ({
      ...prev,
      hospedajes: [...prev.hospedajes, createEmptyHospedaje()],
    }));
  };

  const addAlimentacion = () => {
    setForm((prev) => ({
      ...prev,
      alimentaciones: [...prev.alimentaciones, createEmptyAlimentacion()],
    }));
  };

  const addActividad = () => {
    setForm((prev) => ({
      ...prev,
      actividades: [...prev.actividades, createEmptyActividad()],
    }));
  };

  const addTransporte = () => {
    setForm((prev) => ({
      ...prev,
      transportes: [...prev.transportes, createEmptyTransporte()],
    }));
  };

  const addGuia = () => {
    setForm((prev) => ({
      ...prev,
      guias: [...prev.guias, createEmptyGuia()],
    }));
  };

  const removeHospedaje = (index: number) => {
    setForm((prev) => ({
      ...prev,
      hospedajes:
        prev.hospedajes.length === 1
          ? [createEmptyHospedaje()]
          : prev.hospedajes.filter((_, i) => i !== index),
    }));
  };

  const removeAlimentacion = (index: number) => {
    setForm((prev) => ({
      ...prev,
      alimentaciones:
        prev.alimentaciones.length === 1
          ? [createEmptyAlimentacion()]
          : prev.alimentaciones.filter((_, i) => i !== index),
    }));
  };

  const removeActividad = (index: number) => {
    setForm((prev) => ({
      ...prev,
      actividades:
        prev.actividades.length === 1
          ? [createEmptyActividad()]
          : prev.actividades.filter((_, i) => i !== index),
    }));
  };

  const removeTransporte = (index: number) => {
    setForm((prev) => ({
      ...prev,
      transportes:
        prev.transportes.length === 1
          ? [createEmptyTransporte()]
          : prev.transportes.filter((_, i) => i !== index),
    }));
  };

  const removeGuia = (index: number) => {
    setForm((prev) => ({
      ...prev,
      guias:
        prev.guias.length === 1
          ? [createEmptyGuia()]
          : prev.guias.filter((_, i) => i !== index),
    }));
  };

  const buildRequestBody = () => ({
    nombre: form.nombre.trim(),
    hospedajes: form.hospedajes
      .filter((h) => h.nombre.trim() !== '')
      .map((h) => ({
        nombre: h.nombre.trim(),
        costo_noche_adulto: Number(h.costo_noche_adulto || 0),
        costo_noche_nino: Number(h.costo_noche_nino || 0),
      })),
    alimentaciones: form.alimentaciones
      .filter((a) => a.nombre.trim() !== '')
      .map((a) => ({
        nombre: a.nombre.trim(),
        costo_alimentacion_adulto: Number(a.costo_alimentacion_adulto || 0),
        costo_alimentacion_nino: Number(a.costo_alimentacion_nino || 0),
      })),
    actividades: form.actividades
      .filter((a) => a.nombre.trim() !== '')
      .map((a) => ({
        nombre: a.nombre.trim(),
        precio_1_persona: Number(a.precio_1_persona || 0),
        precio_1_a_3_personas: Number(a.precio_1_a_3_personas || 0),
        precio_4_a_9_personas: Number(a.precio_4_a_9_personas || 0),
        precio_10_o_mas: Number(a.precio_10_o_mas || 0),
      })),
    transportes: form.transportes
      .filter((t) => t.nombre.trim() !== '')
      .map((t) => ({
        nombre: t.nombre.trim(),
        precio_transporte: Number(t.precio_transporte || 0),
      })),
    guias: form.guias
      .filter((g) => g.precio_dia !== '')
      .map((g) => ({
        tipo_guia: g.tipo_guia,
        precio_dia: Number(g.precio_dia || 0),
      })),
  });

  const guardarTour = async (e: React.FormEvent) => {
    e.preventDefault();
    setMensaje('');
    setError('');

    if (form.nombre.trim().length < 3) {
      setError('El nombre del tour debe tener al menos 3 caracteres.');
      return;
    }

    try {
      setSaving(true);

      const body = buildRequestBody();

      const url =
        editingId === null
          ? `${API_URL}/api/tours/full`
          : `${API_URL}/api/tours/full/${editingId}`;

      const method = editingId === null ? 'POST' : 'PUT';

      const response = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'No se pudo guardar el tour');
      }

      setMensaje(
        editingId === null
          ? 'Tour completo creado correctamente.'
          : 'Tour completo actualizado correctamente.'
      );

      resetForm();
      await cargarCatalogos();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error guardando tour';
      setError(message);
    } finally {
      setSaving(false);
    }
  };

  const editarTour = (tour: Tour) => {
    const hospedajes = data.hospedajes
      .filter((h) => h.id_tour === tour.id)
      .map((h) => ({
        nombre: h.nombre,
        costo_noche_adulto: String(h.costo_noche_adulto),
        costo_noche_nino: String(h.costo_noche_nino),
      }));

    const alimentaciones = data.alimentaciones
      .filter((a) => a.id_tour === tour.id)
      .map((a) => ({
        nombre: a.nombre,
        costo_alimentacion_adulto: String(a.costo_alimentacion_adulto),
        costo_alimentacion_nino: String(a.costo_alimentacion_nino),
      }));

    const actividades = data.actividades
      .filter((a) => a.id_tour === tour.id)
      .map((a) => ({
        nombre: a.nombre,
        precio_1_persona: String(a.precio_1_persona),
        precio_1_a_3_personas: String(a.precio_1_a_3_personas),
        precio_4_a_9_personas: String(a.precio_4_a_9_personas),
        precio_10_o_mas: String(a.precio_10_o_mas),
      }));

    const transportes = data.transportes
      .filter((t) => t.id_tour === tour.id)
      .map((t) => ({
        nombre: t.nombre,
        precio_transporte: String(t.precio_transporte),
      }));

    const guias = data.guias
      .filter((g) => g.id_tour === tour.id)
      .map((g) => ({
        tipo_guia: g.tipo_guia,
        precio_dia: String(g.precio_dia),
      }));

    setEditingId(tour.id);
    setMensaje('');
    setError('');

    setForm({
      nombre: tour.nombre,
      hospedajes: hospedajes.length > 0 ? hospedajes : [createEmptyHospedaje()],
      alimentaciones:
        alimentaciones.length > 0 ? alimentaciones : [createEmptyAlimentacion()],
      actividades: actividades.length > 0 ? actividades : [createEmptyActividad()],
      transportes: transportes.length > 0 ? transportes : [createEmptyTransporte()],
      guias: guias.length > 0 ? guias : [createEmptyGuia()],
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const eliminarTour = async (id: number) => {
    const confirmar = window.confirm('¿Seguro que quieres eliminar este tour?');
    if (!confirmar) return;

    try {
      setMensaje('');
      setError('');

      const response = await fetch(`${API_URL}/api/tours/${id}`, {
        method: 'DELETE',
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || 'Error eliminando tour');
      }

      if (editingId === id) {
        resetForm();
      }

      setMensaje('Tour eliminado correctamente.');
      await cargarCatalogos();
    } catch (err) {
      const message = err instanceof Error ? err.message : 'Error eliminando tour';
      setError(message);
    }
  };

  if (loading) {
    return (
      <div className="container">
        <h2>Cargando tours...</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <header className="hero">
        <div>
          <p className="eyebrow">Panel de tours</p>
          <h1>Listado de Tours</h1>
          <p className="subtitle">
            Consulta todos los tours y crea o edita tours completos desde el frontend.
          </p>
        </div>

        <div className="counter-card">
          <span>Total tours</span>
          <strong>{data.tours.length}</strong>
        </div>
      </header>

      <section className="form-section">
        <h2>{editingId === null ? 'Crear tour completo' : 'Editar tour completo'}</h2>

        <form onSubmit={guardarTour} className="full-form">
          <div className="form-block">
            <h3>Datos del tour</h3>
            <input
              type="text"
              placeholder="Nombre del tour"
              value={form.nombre}
              onChange={(e) => setForm({ ...form, nombre: e.target.value })}
            />
          </div>

          <div className="form-block">
            <div className="block-header">
              <h3>Hospedajes</h3>
              <button type="button" className="add-btn" onClick={addHospedaje}>
                + Agregar hospedaje
              </button>
            </div>

            {form.hospedajes.map((item, index) => (
              <div key={index} className="item-card">
                <input
                  type="text"
                  placeholder="Nombre hospedaje"
                  value={item.nombre}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      hospedajes: updateArrayItem(prev.hospedajes, index, 'nombre', e.target.value),
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Costo adulto"
                  value={item.costo_noche_adulto}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      hospedajes: updateArrayItem(
                        prev.hospedajes,
                        index,
                        'costo_noche_adulto',
                        e.target.value
                      ),
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Costo niño"
                  value={item.costo_noche_nino}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      hospedajes: updateArrayItem(
                        prev.hospedajes,
                        index,
                        'costo_noche_nino',
                        e.target.value
                      ),
                    }))
                  }
                />
                <button type="button" className="remove-btn" onClick={() => removeHospedaje(index)}>
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="form-block">
            <div className="block-header">
              <h3>Alimentación</h3>
              <button type="button" className="add-btn" onClick={addAlimentacion}>
                + Agregar alimentación
              </button>
            </div>

            {form.alimentaciones.map((item, index) => (
              <div key={index} className="item-card">
                <input
                  type="text"
                  placeholder="Nombre alimentación"
                  value={item.nombre}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      alimentaciones: updateArrayItem(
                        prev.alimentaciones,
                        index,
                        'nombre',
                        e.target.value
                      ),
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Costo adulto"
                  value={item.costo_alimentacion_adulto}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      alimentaciones: updateArrayItem(
                        prev.alimentaciones,
                        index,
                        'costo_alimentacion_adulto',
                        e.target.value
                      ),
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Costo niño"
                  value={item.costo_alimentacion_nino}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      alimentaciones: updateArrayItem(
                        prev.alimentaciones,
                        index,
                        'costo_alimentacion_nino',
                        e.target.value
                      ),
                    }))
                  }
                />
                <button type="button" className="remove-btn" onClick={() => removeAlimentacion(index)}>
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="form-block">
            <div className="block-header">
              <h3>Actividades</h3>
              <button type="button" className="add-btn" onClick={addActividad}>
                + Agregar actividad
              </button>
            </div>

            {form.actividades.map((item, index) => (
              <div key={index} className="item-card">
                <input
                  type="text"
                  placeholder="Nombre actividad"
                  value={item.nombre}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      actividades: updateArrayItem(prev.actividades, index, 'nombre', e.target.value),
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Precio 1 persona"
                  value={item.precio_1_persona}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      actividades: updateArrayItem(
                        prev.actividades,
                        index,
                        'precio_1_persona',
                        e.target.value
                      ),
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Precio 1 a 3 personas"
                  value={item.precio_1_a_3_personas}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      actividades: updateArrayItem(
                        prev.actividades,
                        index,
                        'precio_1_a_3_personas',
                        e.target.value
                      ),
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Precio 4 a 9 personas"
                  value={item.precio_4_a_9_personas}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      actividades: updateArrayItem(
                        prev.actividades,
                        index,
                        'precio_4_a_9_personas',
                        e.target.value
                      ),
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Precio 10 o más"
                  value={item.precio_10_o_mas}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      actividades: updateArrayItem(
                        prev.actividades,
                        index,
                        'precio_10_o_mas',
                        e.target.value
                      ),
                    }))
                  }
                />
                <button type="button" className="remove-btn" onClick={() => removeActividad(index)}>
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="form-block">
            <div className="block-header">
              <h3>Transportes</h3>
              <button type="button" className="add-btn" onClick={addTransporte}>
                + Agregar transporte
              </button>
            </div>

            {form.transportes.map((item, index) => (
              <div key={index} className="item-card">
                <input
                  type="text"
                  placeholder="Nombre transporte"
                  value={item.nombre}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      transportes: updateArrayItem(prev.transportes, index, 'nombre', e.target.value),
                    }))
                  }
                />
                <input
                  type="number"
                  placeholder="Precio transporte"
                  value={item.precio_transporte}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      transportes: updateArrayItem(
                        prev.transportes,
                        index,
                        'precio_transporte',
                        e.target.value
                      ),
                    }))
                  }
                />
                <button type="button" className="remove-btn" onClick={() => removeTransporte(index)}>
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="form-block">
            <div className="block-header">
              <h3>Guías</h3>
              <button type="button" className="add-btn" onClick={addGuia}>
                + Agregar guía
              </button>
            </div>

            {form.guias.map((item, index) => (
              <div key={index} className="item-card">
                <select
                  value={item.tipo_guia}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      guias: updateArrayItem(prev.guias, index, 'tipo_guia', e.target.value),
                    }))
                  }
                >
                  <option value="bilingue">bilingue</option>
                  <option value="leader">leader</option>
                </select>
                <input
                  type="number"
                  placeholder="Precio por día"
                  value={item.precio_dia}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      guias: updateArrayItem(prev.guias, index, 'precio_dia', e.target.value),
                    }))
                  }
                />
                <button type="button" className="remove-btn" onClick={() => removeGuia(index)}>
                  Eliminar
                </button>
              </div>
            ))}
          </div>

          <div className="action-panel">
            <button type="submit" disabled={saving}>
              {saving
                ? editingId === null
                  ? 'Creando...'
                  : 'Guardando...'
                : editingId === null
                ? 'Crear tour completo'
                : 'Guardar cambios'}
            </button>

            {editingId !== null && (
              <button type="button" className="secondary-btn" onClick={resetForm}>
                Cancelar edición
              </button>
            )}
          </div>
        </form>

        {mensaje && <p className="success-message">{mensaje}</p>}
        {error && <p className="error-message">{error}</p>}
      </section>

      <section className="tour-list">
        {data.tours.map((tour, index) => {
          const hospedajes = data.hospedajes.filter((h) => h.id_tour === tour.id);
          const alimentaciones = data.alimentaciones.filter((a) => a.id_tour === tour.id);
          const actividades = data.actividades.filter((a) => a.id_tour === tour.id);
          const transportes = data.transportes.filter((t) => t.id_tour === tour.id);
          const guias = data.guias.filter((g) => g.id_tour === tour.id);

          return (
            <article key={tour.id} className="tour-card">
              <div className="tour-header">
                <p className="tour-id">Tour {index + 1}</p>
                <h2>{tour.nombre}</h2>

                <div className="action-row">
                  <button
                    onClick={() => editarTour(tour)}
                    className="edit-btn"
                    type="button"
                  >
                    ✏️ Editar
                  </button>

                  <button
                    onClick={() => eliminarTour(tour.id)}
                    className="delete-btn"
                    type="button"
                  >
                    🗑 Eliminar
                  </button>
                </div>
              </div>

              <div className="section-block">
                <h3>Hospedajes</h3>
                {hospedajes.length > 0 ? (
                  <ul>
                    {hospedajes.map((h) => (
                      <li key={h.id}>
                        <strong>{h.nombre}</strong> — Adulto: ${h.costo_noche_adulto} / Niño: ${h.costo_noche_nino}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No hay hospedajes registrados.</p>
                )}
              </div>

              <div className="section-block">
                <h3>Alimentación</h3>
                {alimentaciones.length > 0 ? (
                  <ul>
                    {alimentaciones.map((a) => (
                      <li key={a.id}>
                        <strong>{a.nombre}</strong> — Adulto: ${a.costo_alimentacion_adulto} / Niño: ${a.costo_alimentacion_nino}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No hay alimentación registrada.</p>
                )}
              </div>

              <div className="section-block">
                <h3>Actividades</h3>
                {actividades.length > 0 ? (
                  <ul>
                    {actividades.map((a) => (
                      <li key={a.id}>
                        <strong>{a.nombre}</strong> — 1 persona: ${a.precio_1_persona}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No hay actividades registradas.</p>
                )}
              </div>

              <div className="section-block">
                <h3>Transportes</h3>
                {transportes.length > 0 ? (
                  <ul>
                    {transportes.map((t) => (
                      <li key={t.id}>
                        <strong>{t.nombre}</strong> — ${t.precio_transporte}
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No hay transportes registrados.</p>
                )}
              </div>

              <div className="section-block">
                <h3>Guías</h3>
                {guias.length > 0 ? (
                  <ul>
                    {guias.map((g) => (
                      <li key={g.id}>
                        <strong>{g.tipo_guia}</strong> — ${g.precio_dia} por día
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p>No hay guías registradas.</p>
                )}
              </div>
            </article>
          );
        })}
      </section>
    </div>
  );
}