import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';

export default function LoadingSkeletons() {
  return (
    <section className="w-full animate-pulse">
      <div className="flex justify-between items-center mb-4">
         <Skeleton className="h-8 w-48" />
         <Skeleton className="h-9 w-24" />
      </div>
      <div className="grid md:grid-cols-3 gap-6">
        {[...Array(3)].map((_, i) => (
          <Card key={i}>
            <CardHeader className="flex flex-row items-center gap-4 space-y-0 pb-2">
              <Skeleton className="h-8 w-8 rounded-full" />
              <Skeleton className="h-6 w-32" />
            </CardHeader>
            <CardContent className="space-y-3">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </CardContent>
            { i < 2 &&
              <CardFooter>
                <Skeleton className="h-10 w-full" />
              </CardFooter>
            }
          </Card>
        ))}
      </div>
    </section>
  );
}
