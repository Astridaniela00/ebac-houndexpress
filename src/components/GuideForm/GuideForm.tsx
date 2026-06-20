import { useState } from 'react';
import type { Guia, FormData, EstadoGuia } from '../../types';
import { ahora } from '../../utils/helpers';

interface Props {
  guias: Guia[];
  onRegistrar: (guia: Guia) => void;
}

const initialForm: FormData = {
  numero: '',
  origen: '',
  destino: '',
  destinatario: '',
  fecha: '',
  estado: 'pendiente',
};

const GuideForm = ({ guias, onRegistrar }: Props) => {
  const [form, setForm] = useState<FormData>(initialForm);
  const [errores, setErrores] = useState<Partial<FormData>>({});
  const [feedback, setFeedback] = useState<{ msg: string; tipo: 'ok' | 'error' } | null>(null);

  const validar = (): boolean => {
    const nuevosErrores: Partial<FormData> = {};
    if (!form.numero) nuevosErrores.numero = 'El número de guía es obligatorio.';
    else if (guias.some(g => g.numero.toLowerCase() === form.numero.toLowerCase()))
      nuevosErrores.numero = 'Ya existe una guía con este número.';
    if (!form.origen) nuevosErrores.origen = 'El origen es obligatorio.';
    if (!form.destino) nuevosErrores.destino = 'El destino es obligatorio.';
    if (!form.destinatario) nuevosErrores.destinatario = 'El destinatario es obligatorio.';
    if (!form.fecha) nuevosErrores.fecha = 'La fecha es obligatoria.';
    setErrores(nuevosErrores);
    return Object.keys(nuevosErrores).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validar()) {
      setFeedback({ msg: 'Por favor corrige los campos marcados.', tipo: 'error' });
      return;
    }
    const nueva: Guia = {
      ...form,
      ultimaActualizacion: ahora(),
      historial: [{ estado: form.estado, fecha: ahora() }],
    };
    onRegistrar(nueva);
    setFeedback({ msg: `Guía ${nueva.numero} registrada correctamente.`, tipo: 'ok' });
    setForm(initialForm);
    setErrores({});
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <section id="registro" className="container section-spacing">
      <h2 className="title-accent">Registro de Guías</h2>
      <form className="form-container" onSubmit={handleSubmit} noValidate>
        <div className="grid-form">
          {(['numero', 'origen', 'destino', 'destinatario'] as (keyof FormData)[]).map(field => (
            <div className="input-group" key={field}>
              <label htmlFor={field}>{field.charAt(0).toUpperCase() + field.slice(1)}</label>
              <input
                type="text"
                id={field}
                name={field}
                value={form[field] as string}
                onChange={handleChange}
                className={errores[field] ? 'invalid' : ''}
                placeholder={field === 'numero' ? 'HEX-123456' : ''}
              />
              {errores[field] && <span className="error-msg">{errores[field]}</span>}
            </div>
          ))}
          <div className="input-group">
            <label htmlFor="fecha">Fecha de creación</label>
            <input
              type="date"
              id="fecha"
              name="fecha"
              value={form.fecha}
              onChange={handleChange}
              className={errores.fecha ? 'invalid' : ''}
            />
            {errores.fecha && <span className="error-msg">{errores.fecha}</span>}
          </div>
          <div className="input-group">
            <label htmlFor="estado">Estado inicial</label>
            <select id="estado" name="estado" value={form.estado} onChange={handleChange}>
              <option value="pendiente">Pendiente</option>
              <option value="transito">En tránsito</option>
              <option value="entregado">Entregado</option>
            </select>
          </div>
        </div>
        <button type="submit" className="btn-main">Registrar</button>
        {feedback && (
          <p className={`form-feedback ${feedback.tipo}`}>{feedback.msg}</p>
        )}
      </form>
    </section>
  );
};

export default GuideForm;