import { useState, useRef } from 'react';
import { FiMail, FiGithub, FiFileText, FiSend, FiCheck, FiCopy } from 'react-icons/fi';
import api from '../api/api';
import './Contact.css';

const EMAIL = 'luisvgp111@gmail.com';
const CV_URL = '/CV_LUIS_DIEGO_VEGA_PARRA.pdf';

const Contact = () => {
  const [formData, setFormData] = useState({
    nombre: '',
    email: '',
    mensaje: ''
  });
  const [status, setStatus] = useState('idle');
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState({ show: false, type: '', text: '' });
  const timeoutRef = useRef(null);

  const showFeedback = (type, text) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);

    setFeedback({ show: true, type, text });
    timeoutRef.current = setTimeout(() => {
      setFeedback((prev) => ({ ...prev, show: false }));
    }, 4000);
  };

  const handleChange = (e) => {
    if (feedback.show && feedback.type === 'error') {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setFeedback((prev) => ({ ...prev, show: false }));
    }
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value
    }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    try {
      await api.post('/contacto', formData);
      setFormData({ nombre: '', email: '', mensaje: '' });
      showFeedback('success', '¡Mensaje enviado! Gracias por escribir.');
    } catch (err) {
      console.error('Error al enviar mensaje:', err);
      const errorMsg =
        err.code === 'ECONNABORTED'
          ? 'El servidor tardó demasiado en responder. Intenta de nuevo.'
          : err.response?.data?.error ||
            'Hubo un error al enviar. Intenta de nuevo o escríbeme directo al correo.';
      showFeedback('error', errorMsg);
    } finally {
      setStatus('idle');
    }
  };

  return (
    <section id="contacto" className="content-section contact-section">
      <h2>Contacto</h2>

      <div className="contact-layout">
        {/* Columna izquierda: Info y enlaces */}
        <div className="contact-info">
          <h3>¿Tienes un proyecto o vacante?</h3>
          <p>
            Estoy abierto a oportunidades como desarrollador web full stack,
            colaboraciones o proyectos freelance. Escríbeme y te responderé lo antes posible.
          </p>

          <div className="contact-email-box">
            <FiMail className="contact-icon" />
            <span>{EMAIL}</span>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="btn-copy-email"
              title="Copiar correo"
            >
              {copied ? <FiCheck /> : <FiCopy />}
            </button>
          </div>

          <div className="contact-socials">
            <a
              href="https://github.com/luisvgp111"
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FiGithub />
              <span>GitHub</span>
            </a>

            <a
              href={CV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="social-link"
            >
              <FiFileText />
              <span>Ver CV</span>
            </a>
          </div>
        </div>

        {/* Columna derecha: Formulario */}
        <form onSubmit={handleSubmit} className="contact-form">
          <div className="form-group">
            <label htmlFor="nombre">Nombre</label>
            <input
              type="text"
              id="nombre"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              placeholder="Tu nombre"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Correo electrónico</label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="tu@correo.com"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="mensaje">Mensaje</label>
            <textarea
              id="mensaje"
              name="mensaje"
              rows="4"
              value={formData.mensaje}
              onChange={handleChange}
              placeholder="Cuéntame sobre el proyecto o propuesta..."
              required
            />
          </div>

          <button
            type="submit"
            className="btn-contact-submit"
            disabled={status === 'loading'}
          >
            {status === 'loading' ? (
              'Enviando...'
            ) : (
              <>
                <FiSend />
                <span>Enviar mensaje</span>
              </>
            )}
          </button>

          <p className={`form-feedback ${feedback.type} ${feedback.show ? 'visible' : ''}`}>
            {feedback.text}
          </p>
        </form>
      </div>
    </section>
  );
};

export default Contact;