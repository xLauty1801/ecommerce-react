
import { Link } from "react-router-dom"
const Producto = ({ id, name, description, price, agregarAlCarrito }) => {
    return (
        <>
            <div key={id}>
                <h2>Producto nº {id}</h2>
                <h3>
                    <Link to={`/producto/${id}`}>{name}</Link>
                </h3>
                <p>{description}</p>
                <h5>Precio: ${price}</h5>
                <button onClick={() => agregarAlCarrito(name)}>Agregar</button>
            </div>
        </>
    )
}
export default Producto