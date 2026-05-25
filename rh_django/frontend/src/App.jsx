import React, { useEffect, useState } from 'react'
import './App.css'

const API_BASE = 'http://localhost:8080/api/empleados/'

function App() {
  const [empleados, setEmpleados] = useState([])
  const [form, setForm] = useState({ nombre: '', departamento: '', sueldo: '' })
  const [editando, setEditando] = useState(null)
  const [error, setError] = useState('')
  const [exito, setExito] = useState('')
  const [cargando, setCargando] = useState(true)

  const fetchEmpleados = async () => {
    try {
      setCargando(true)
      const res = await fetch(API_BASE)
      if (!res.ok) throw new Error('Error al cargar empleados')
      const data = await res.json()
      setEmpleados(data || [])
      setError('')
    } catch (err) {
      setError('Error al cargar los empleados. Verifica que el servidor esté activo.')
      console.error(err)
    } finally {
      setCargando(false)
    }
  }

  useEffect(() => {
    fetchEmpleados()
  }, [])

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const limpiarForm = () => {
    setForm({ nombre: '', departamento: '', sueldo: '' })
    setEditando(null)
    setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setError('')
    
    if (!form.nombre.trim() || !form.departamento.trim() || !form.sueldo) {
      setError('Todos los campos son requeridos')
      return
    }

    if (parseFloat(form.sueldo) <= 0) {
      setError('El sueldo debe ser mayor a 0')
      return
    }

    try {
      const url = editando ? `${API_BASE}${editando.idEmpleado}/` : API_BASE
      const method = editando ? 'PUT' : 'POST'

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      })

      if (!res.ok) {
        const errData = await res.json()
        const mensaje = Object.entries(errData)
          .map(([key, val]) => `${key}: ${Array.isArray(val) ? val.join(', ') : val}`)
          .join('; ')
        throw new Error(mensaje || 'Error al guardar empleado')
      }

      setExito(editando ? '¡Empleado actualizado!' : '¡Empleado creado!')
      setTimeout(() => setExito(''), 3000)
      limpiarForm()
      fetchEmpleados()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleEditar = (emp) => {
    setEditando(emp)
    setForm({ nombre: emp.nombre, departamento: emp.departamento, sueldo: emp.sueldo })
    setError('')
  }

  const handleEliminar = async (id) => {
    if (!window.confirm('¿Estás seguro de que deseas eliminar este empleado?')) return

    try {
      const res = await fetch(`${API_BASE}${id}/`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Error al eliminar empleado')
      setExito('¡Empleado eliminado!')
      setTimeout(() => setExito(''), 3000)
      fetchEmpleados()
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="container">
      <div className="header">
        <h1>� Gestión de Empleados</h1>
        <p className="subtitle">Administra tu equipo de forma eficiente</p>
      </div>

      {error && <div className="alert alert-error">❌ {error}</div>}
      {exito && <div className="alert alert-success">✅ {exito}</div>}

      <div className="content">
        <div className="list-section">
          <h2>📊 Empleados Registrados</h2>
          {cargando ? (
            <div className="loading">Cargando empleados...</div>
          ) : empleados.length === 0 ? (
            <div className="empty">No hay empleados registrados aún.</div>
          ) : (
            <div className="empleados-grid">
              {empleados.map(emp => (
                <div key={emp.idEmpleado} className="empleado-card">
                  <div className="card-header">
                    <h3>{emp.nombre}</h3>
                  </div>
                  <div className="card-body">
                    <p><strong>Departamento:</strong> {emp.departamento}</p>
                    <p><strong>Sueldo:</strong> <span className="sueldo">${parseFloat(emp.sueldo).toFixed(2)}</span></p>
                  </div>
                  <div className="card-footer">
                    <button
                      className="btn btn-edit"
                      onClick={() => handleEditar(emp)}
                      title="Editar"
                    >
                      ✏️ Editar
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => handleEliminar(emp.idEmpleado)}
                      title="Eliminar"
                    >
                      🗑️ Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="form-section">
          <h2>{editando ? '✏️ Editar Empleado' : '➕ Crear Nuevo Empleado'}</h2>
          <form onSubmit={handleSubmit} className="form">
            <div className="form-group">
              <label htmlFor="nombre">👤 Nombre</label>
              <input
                id="nombre"
                name="nombre"
                placeholder="Juan Pérez"
                value={form.nombre}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="departamento">🏢 Departamento</label>
              <input
                id="departamento"
                name="departamento"
                placeholder="Ventas"
                value={form.departamento}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="sueldo">💰 Sueldo</label>
              <input
                id="sueldo"
                name="sueldo"
                placeholder="5000.00"
                value={form.sueldo}
                onChange={handleChange}
                required
                type="number"
                step="0.01"
                min="0.01"
              />
            </div>

            <div className="form-buttons">
              <button type="submit" className="btn btn-primary">
                {editando ? '💾 Actualizar' : '➕ Crear'}
              </button>
              {editando && (
                <button type="button" className="btn btn-secondary" onClick={limpiarForm}>
                  ❌ Cancelar
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default App
