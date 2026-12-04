"use client"

import { FaShoppingCart } from "react-icons/fa"
import { useCarrito } from "./CarritoProvider"
import { toast } from "@/components/ui/toast"



const BotonAgregar = ({producto}) => {
    //me conecto al wifi y saco lo que necesito
    const { agregar } = useCarrito()
    //const {agregar } = useContext(CarritoContext) esta es la forma larga

    const agregarCarrito = () => {
        agregar(producto)
        toast.add({
          title:"Agregado al carrito",
          description:producto.nombre,
          type:"success"
        })
    }
  return (
    <button
        className="btn-agregar flex items-center justify-center gap-2 shadow-md shadow-orange-600/30 transition duration-200 enabled:hover:scale-105 enabled:hover:shadow-lg enabled:active:scale-95 disabled:opacity-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 focus-visible:ring-offset-2"
        disabled={producto.stock===0}
        onClick={agregarCarrito}
    >
      <FaShoppingCart />
      Agregar
    </button>
  )
}

export default BotonAgregar
