import Catalogo from "./components/Catalogo"

const URL_PRODUCTOS = "https://dummyjson.com/products?limit=190"

const Home = async () => {
  //await new Promise(r => setTimeout(r,3000)) //ojo temporal solo para poderlo ver  por que es emuy rapido
  const res = await fetch(URL_PRODUCTOS)
  const data = await res.json()

  const productos = data.products.map((producto)=>({
    id:producto.id,
    sku:producto.sku,
    nombre:producto.title,
    precio:producto.price,
    imagen:producto.thumbnail,
    categoria:producto.category,
    stock:producto.stock,
    descuento:producto.discountPercentage
  }))

  return (
    <>
     <main>
      <Catalogo arrayProductos={productos}/>

     </main>
    </>
  )
}

export default Home
