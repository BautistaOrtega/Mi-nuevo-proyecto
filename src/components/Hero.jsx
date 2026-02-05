export default function Hero() {
  return (
    <div style={{ background: 'red', color: 'white', padding: '50px' }}>
      <h1>SI VES ESTO, HERO FUNCIONA</h1>
      <button
        onClick={() => alert('EL BOTÓN FUNCIONA')}
        style={{ fontSize: '20px', padding: '10px' }}
      >
        BOTÓN DE PRUEBA
      </button>
    </div>
  )
}

