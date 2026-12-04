import { Skeleton } from "@/components/ui/skeleton"

const Loading = () => {
  return (
    <main>
      <Skeleton className="mb-6 h-5 w-24 bg-orange-200" />
      <div className="mt-2 grid gap-8 rounded-2xl bg-white p-6 shadow-md md:grid-cols-2">
        <Skeleton className="aspect-square w-full bg-orange-200" />
        <div className="flex flex-col gap-4">
            <Skeleton className="h-7 w-28 bg-orange-200" />
            <Skeleton className="h-9 w-3/4 bg-orange-200" />
            <Skeleton className="h-5 w-40 bg-orange-200" />
            <Skeleton className="h-20 w-full bg-orange-200" />
            <Skeleton className="h-10 w-1/2 bg-orange-200" />
            <Skeleton className="h-12 w-full bg-orange-200" />
        </div>
      </div>
    </main>
  )
}

export default Loading
