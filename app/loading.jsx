import { Skeleton } from "@/components/ui/skeleton"

const Loading = () => {
  return (
    <main>
      <Skeleton className="mb-6 h-5 w-56 bg-orange-200" />
      <section className="grilla">
        {[1,2,3,4,5,6,7,8].map( n => (
            <div key={n} className="flex flex-col gap-3 rounded-2xl bg-white p-4 shadow-md">
                <Skeleton className="aspect-square w-full bg-orange-200" />
                <Skeleton className="h-4 w-3/4 bg-orange-200" />
                <Skeleton className="h-4 w-1/3 bg-orange-200" />
                <Skeleton className="h-10 w-full bg-orange-200" />
            </div>
        ))}
      </section>
    </main>
  )
}

export default Loading
