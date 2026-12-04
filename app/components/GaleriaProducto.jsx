import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"
import Image from "next/image"

const GaleriaProducto = ({imagenes,titulo}) => {
    //si el producto tiene una sola imagen, no hay que lanzar carousel sino mostrar esa unica imagen
    if(imagenes.length === 1){
        return(
        <Image
            src={imagenes[0]}
            alt={titulo}
            width={500}
            height={500}
            className="h-auto w-full self-start rounded-xl bg-orange-50"
            />
            )
    }
  return (
    <Carousel opts={{loop:true}} className="self-start">
        <CarouselContent>
            {imagenes.map((imagen,index) => (
                <CarouselItem key={index}>
                    <Image
                        src={imagen}
                        alt={`${titulo} - foto ${index+1}`}
                        width={500}
                        height={500}
                        className="h-auto w-full rounded-xl bg-orange-50"
                    />
                </CarouselItem>
            ))}
        </CarouselContent>
        <CarouselPrevious className="left-2"/>
        <CarouselNext className="right-2"/>
    </Carousel>
  )
}

export default GaleriaProducto
