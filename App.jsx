import { useState } from 'react'

function App() {
  const [nombre, setNombre] = useState('')
  const [errorNombre, setErrorNombre] = useState('')

  const [correo, setCorreo] = useState('')
  const [errorCorreo, setErrorCorreo] = useState('')

  const [password, setPassword] = useState('')
  const [errorPassword, setErrorPassword] = useState('')

  const handleNombreChange = (e) => {
    const valor = e.target.value
    setNombre(valor)
    if (valor.trim().length < 3) {
      setErrorNombre('El nombre debe tener al menos 3 letras')
    } else {
      setErrorNombre('')
    }
  }

  const handleCorreoChange = (e) => {
    const valor = e.target.value
    setCorreo(valor)
    const tieneArroba = valor.includes('@')
    const tienePunto = valor.includes('.')
    if (!tieneArroba || !tienePunto) {
      setErrorCorreo('Ingresa un correo válido (ej: nombre@correo.com)')
    } else {
      setErrorCorreo('')
    }
  }

  const handlePasswordChange = (e) => {
    const valor = e.target.value
    setPassword(valor)
    if (valor.length < 8) {
      setErrorPassword('La contraseña debe tener al menos 8 caracteres')
    } else {
      setErrorPassword('')
    }
  }

  const formularioValido =
    nombre.trim().length >= 3 &&
    correo.includes('@') &&
    correo.includes('.') &&
    password.length >= 8

  return (
    <div>
      <h1>Formulario de registro</h1>

      <label>Nombre: </label>
      <input type="text" value={nombre} onChange={handleNombreChange} />
      {errorNombre && <p style={{ color: 'red' }}>{errorNombre}</p>}

      <br />

      <label>Correo: </label>
      <input type="email" value={correo} onChange={handleCorreoChange} />
      {errorCorreo && <p style={{ color: 'red' }}>{errorCorreo}</p>}

      <br />

      <label>Contraseña: </label>
      <input type="password" value={password} onChange={handlePasswordChange} />
      {errorPassword && <p style={{ color: 'red' }}>{errorPassword}</p>}

      <br />
      <button disabled={!formularioValido}>
        Crear cuenta
      </button>
    </div>
  )
}

export default App