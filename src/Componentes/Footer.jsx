const Footer = () => {
  return (
    <footer style={{
      background: "#222",
      color: "white",
      textAlign: "center",
      padding: "15px",
      marginTop: "40px"
    }}>
      <p>© {new Date().getFullYear()} Mi E-Commerce — Todos los derechos reservados</p>
      <p>Seguinos en <a href="#" style={{ color: "#00d4ff" }}>Instagram</a></p>
    </footer>
  )
}

export default Footer
