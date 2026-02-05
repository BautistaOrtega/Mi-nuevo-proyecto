function Contact() {
  return (
    <section
      id="contacto"
      className="section"
      style={{ marginTop: '100vh', backgroundColor: '#f1f5f9' }}
    >
      <h2>Contacto</h2>

      <p>
        Completá el formulario y un técnico se va a comunicar con vos.
      </p>

      <form className="form">
        <input type="text" placeholder="Nombre" />
        <input type="email" placeholder="Email" />
        <textarea placeholder="Mensaje"></textarea>
        <button type="button">Enviar</button>
      </form>
    </section>
  )
}

export default Contact
