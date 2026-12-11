import Image from "next/image"
import Link from "next/link"
import BotonAgregar from "./BotonAgregar"
import type {Producto} from "@/types/producto" //1.import nuevp trayendo la interfaz de producto que ya habiamos creado en types

interface ProductCardProps {
  producto:Producto
}

const ProductCard = ({producto}:{producto:Producto}) => { //2. la etiqueta para usar la interfaz
    const {id,sku,precio,nombre,imagen,categoria,stock,descuento} = producto

  return (
    <article className={ stock===0 ? "tarjeta agotado shadow-md" : "tarjeta shadow-md trasition duration-300 hover:traslate-y-1 hover:shadow-xl" }>
        <Link href={`/producto/${id}`} className="tarjeta-enlace">
            <Image src={imagen} width={300} height={300} alt={nombre}/>
            <h3>{nombre}</h3>
      </Link>
      <p className="precio">$ {precio}</p>
      <p className="stock">{stock} unidades</p>
      <span className="categoria">{categoria}</span>
      <BotonAgregar producto={producto}/>
    </article>
  )
}

export default ProductCard
