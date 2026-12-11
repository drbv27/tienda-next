//la forma de un producto en nuestra tienda (la que armamos en page)
export interface Producto {
    id: number
    sku: string
    nombre: string
    precio: number
    imagen: string
    categoria: string
    stock: number
    descuento: number
    marca?: string
}

//aqui


//lo que usamos de la API de dummyjson (no tipamos todo: solo que leamos o neecsitemos)
export interface ProductoAPI {
    id: number
    sku: string
    title: string
    price: number
    thumbnail: string
    category: string
    stock: number
    discountPercentage: number
    brand?:string
}

//la respuesta de dummyjson
export interface RespuestaProductos {
    products: ProductoAPI[]
}