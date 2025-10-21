import { useState, useEffect, } from "react"
import Separador from "./Separador"
import "./Principal.css"
import Producto from "./Producto/Producto"
import Carrito from "./Carrito/Carrito"



const Principal = () => {
    const [productos, setProductos] = useState([])
    const [carrito, setCarrito] = useState([])


    const [cargando, setCargando] = useState(false)
    const [error, setError] = useState(null)
    // MOCKAPI - Productos
    useEffect(() => {
        fetch("https://68d9afcf90a75154f0daf07c.mockapi.io/productos")
            .then(res => res.json())
            .then(res => {setProductos(res); setCargando(true)} )
            .catch(err => setError(err))

    }, [])


    function agregarAlCarrito(nombreProducto) {
        if (carrito.length > 0) {
            const index = carrito.findIndex(product => product.nombre === nombreProducto)
            if (index !== -1) {
                // esto se va a ejecutar si se encuentra el producto
                const nuevoCarrito = [...carrito]
                nuevoCarrito[index].cantidad += 1
                setCarrito(nuevoCarrito)
            } else {
                // Esto se ejecuta si no se encuentra el producto en el carrito
                setCarrito([...carrito, { nombre: nombreProducto, cantidad: 1 }])
            }

        } else {
            setCarrito([...carrito, { nombre: nombreProducto, cantidad: 1 }])
        }

    }
    function agregarCantidad(nombre){
        const index = carrito.findIndex(product => product.nombre === nombre)
        const nuevaLista = [...carrito]
        nuevaLista[index].cantidad += 1
        setCarrito(nuevaLista)

    }
    function disminuirCantidad(name){
        const index = carrito.findIndex(product => product.nombre === name)
  if (index === -1) return // por seguridad

  const producto = carrito[index]

  if (producto.cantidad > 1) {
    const nuevaLista = [...carrito]
    nuevaLista[index].cantidad -= 1
    setCarrito(nuevaLista)
  } else {
    // si la cantidad es 1, al restar se elimina directamente
    eliminarProducto(name)
  }
    }

    function eliminarProducto(nombre_del_producto){
        const carrito_inicial = carrito.filter(producto => {
            if(!(producto.nombre == nombre_del_producto)){
                return producto
            }
        })
        setCarrito(carrito_inicial)
    }

    return (
        <>
            {
                cargando ? (
                    <main>
                {
                    productos.map(product => <Producto id={product.id} name={product.name} description={product.description} price={product.price} agregarAlCarrito={agregarAlCarrito}/>)
                }
                <Separador />
                Carrito:

                <Carrito carrito={carrito} agregarCantidad={agregarCantidad} disminuirCantidad={disminuirCantidad} eliminarProducto={eliminarProducto}/>
                
            </main>
                ) : (<h3>Cargando</h3>)
            }
            
        </>
    )
}
export default Principal