import ProductCard from "./ProductCard"
import {Producto} from "@/types/producto"


const Catalogo = ({arrayProductos}:{arrayProductos:Producto[]}) => {
  return (
    <>
        <p>Mostrando {arrayProductos.length} productos</p>
        <section className="grilla">
            {
                arrayProductos.map((prod)=>(
                    <ProductCard key={prod.sku} producto={prod}/>
                ))
            }
        </section>
    </>
  )
}

export default Catalogo
