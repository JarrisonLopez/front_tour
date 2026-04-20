import type {
  Actividad,
  Alimentacion,
  Guia,
  Hospedaje,
  Tour,
  Transporte,
} from '../types/app';
import TourSection from './TourSection';

type Props = {
  tour: Tour;
  hospedajes: Hospedaje[];
  alimentaciones: Alimentacion[];
  actividades: Actividad[];
  transportes: Transporte[];
  guias: Guia[];
};

const money = new Intl.NumberFormat('es-CO', {
  style: 'currency',
  currency: 'COP',
  maximumFractionDigits: 0,
});

export default function TourCard({
  tour,
  hospedajes,
  alimentaciones,
  actividades,
  transportes,
  guias,
}: Props) {
  return (
    <article className="card tour-card">
      <div className="tour-header">
        <p className="eyebrow">Tour #{tour.id}</p>
        <h3>{tour.nombre}</h3>
      </div>

      <TourSection title="Hospedajes" emptyText="Este tour no tiene hospedajes registrados." hasItems={hospedajes.length > 0}>
        {hospedajes.map((item) => (
          <div className="mini-card" key={item.id}>
            <strong>{item.nombre}</strong>
            <p>Adulto: {money.format(item.costo_noche_adulto)}</p>
            <p>Niño: {money.format(item.costo_noche_nino)}</p>
          </div>
        ))}
      </TourSection>

      <TourSection title="Alimentación" emptyText="Este tour no tiene alimentación registrada." hasItems={alimentaciones.length > 0}>
        {alimentaciones.map((item) => (
          <div className="mini-card" key={item.id}>
            <strong>{item.nombre}</strong>
            <p>Adulto: {money.format(item.costo_alimentacion_adulto)}</p>
            <p>Niño: {money.format(item.costo_alimentacion_nino)}</p>
          </div>
        ))}
      </TourSection>

      <TourSection title="Actividades" emptyText="Este tour no tiene actividades registradas." hasItems={actividades.length > 0}>
        {actividades.map((item) => (
          <div className="mini-card" key={item.id}>
            <strong>{item.nombre}</strong>
            <p>1 persona: {money.format(item.precio_1_persona)}</p>
            <p>1 a 3 personas: {money.format(item.precio_1_a_3_personas)}</p>
            <p>4 a 9 personas: {money.format(item.precio_4_a_9_personas)}</p>
            <p>10 o más: {money.format(item.precio_10_o_mas)}</p>
          </div>
        ))}
      </TourSection>

      <TourSection title="Transporte" emptyText="Este tour no tiene transportes registrados." hasItems={transportes.length > 0}>
        {transportes.map((item) => (
          <div className="mini-card" key={item.id}>
            <strong>{item.nombre}</strong>
            <p>{money.format(item.precio_transporte)}</p>
          </div>
        ))}
      </TourSection>

      <TourSection title="Guías" emptyText="Este tour no tiene guías registradas." hasItems={guias.length > 0}>
        {guias.map((item) => (
          <div className="mini-card" key={item.id}>
            <strong>{item.tipo_guia}</strong>
            <p>Precio por día: {money.format(item.precio_dia)}</p>
          </div>
        ))}
      </TourSection>
    </article>
  );
}