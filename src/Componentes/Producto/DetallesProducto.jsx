import { useEffect, useState } from "react"
import { useParams } from "react-router-dom"

const DetalleProducto = () => {
  const { id } = useParams()
  const [producto, setProducto] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    setCargando(true)
    setError(null)

    fetch(`https://68d9afcf90a75154f0daf07c.mockapi.io/productos/${id}`)
      .then(res => {
        if (!res.ok) throw new Error("Error al obtener el producto")
        return res.json()
      })
      .then(data => {
        setProducto(data)
        setCargando(false)
      })
      .catch(err => {
        setError(err.message)
        setCargando(false)
      })
  }, [id])

  if (cargando) return <h3>Cargando producto...</h3>
  if (error) return <h3 style={{ color: "red" }}>Error: {error}</h3>

  return (
    <div style={{ padding: "1rem" }}>
      <h2>Detalle del producto</h2>
      <h3>{producto.name}</h3>
      <p>{producto.description}</p>
      <h5>Precio: ${producto.price}</h5>
    </div>
  )
}

export default DetalleProducto
