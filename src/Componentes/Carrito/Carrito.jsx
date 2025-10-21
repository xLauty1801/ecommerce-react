const Carrito = ({ carrito, agregarCantidad, disminuirCantidad, eliminarProducto }) => {
    return (
        <>
            <section className="carrito">
                <h3>🛒 Carrito</h3>
                {
                    carrito.length > 0 ? (
                        <ul>
                            {
                                carrito.map(product => {
                                    return (
                                        <>
                                            <li>{product.nombre} x {product.cantidad}</li>
                                            <button onClick={() => agregarCantidad(product.nombre)}>+</button>
                                            <button onClick={() => disminuirCantidad(product.nombre)}>-</button>
                                            <button onClick={() => eliminarProducto(product.nombre)}>Eliminar</button>
                                        </>
                                    )
                                })
                            }

                        </ul>
                    ) : (<h5>No hay Productos</h5>)
                }


            </section>

        </>
    )
}
export default Carrito