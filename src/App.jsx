function App() {

  const enviarFormulario = (e) => {
    e.preventDefault()
    alert('Su solicitud será revisada')
  }

  return (
    <div style={{ fontFamily: 'Arial, sans-serif', padding: '40px', lineHeight: '1.6' }}>

      <header style={{ marginBottom: '40px' }}>
        <h1>Servicio Técnico Informático</h1>
        <p>Soluciones rápidas y confiables para tu computadora</p>
      </header>

      <section style={{ marginBottom: '30px' }}>
        <h2>¿Quiénes somos?</h2>
        <p>
          Somos un servicio técnico especializado en reparación y mantenimiento de computadoras,
          notebooks y equipos informáticos. Brindamos atención personalizada y soluciones efectivas
          tanto para el hogar como para pequeños negocios.
        </p>
      </section>

      <section style={{ marginBottom: '30px' }}>
        <h2>Servicios</h2>
        <ul>
          <li>Reparación de PC y notebooks</li>
          <li>Instalación de sistemas operativos</li>
          <li>Eliminación de virus y malware</li>
          <li>Optimización y limpieza de equipos</li>
          <li>Soporte técnico a domicilio</li>
        </ul>
      </section>

      <section style={{ marginBottom: '30px' }}>
        <h2>Solicitar servicio</h2>
        <p style={{ background: '#f0f0f0', padding: '15px', borderRadius: '5px' }}>
          Para solicitar un servicio, completá el formulario de abajo con tus datos y contanos
          brevemente qué necesitás.
        </p>
      </section>

      <section style={{ marginBottom: '30px' }}>
        <h2>Formulario de contacto</h2>

        <form onSubmit={enviarFormulario}>
          <div style={{ marginBottom: '15px' }}>
            <label>Número de teléfono</label><br />
            <input
              type="tel"
              required
              placeholder="Ej: 11 2345 6789"
              style={{ width: '100%', padding: '8px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>Email</label><br />
            <input
              type="email"
              required
              placeholder="Ej: correo@email.com"
              style={{ width: '100%', padding: '8px' }}
            />
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>Mensaje</label><br />
            <textarea
              required
              placeholder="Contanos qué necesitás..."
              rows="4"
              style={{ width: '100%', padding: '8px' }}
            ></textarea>
          </div>

          <button
            type="submit"
            style={{
              padding: '10px 20px',
              backgroundColor: '#2563eb',
              color: 'white',
              border: 'none',
              borderRadius: '5px',
              cursor: 'pointer'
            }}
          >
            Enviar solicitud
          </button>

          <p style={{ color: '#555', marginTop: '10px' }}>
            * Formulario demostrativo.
          </p>
        </form>
      </section>

      <section>
        <h2>Contacto directo</h2>
        <p>📞 Teléfono / WhatsApp: <strong>11 2345 6789</strong></p>
        <p>📧 Email: <strong>serviciotecnico@email.com</strong></p>
      </section>

    </div>
  )
}

export default App
