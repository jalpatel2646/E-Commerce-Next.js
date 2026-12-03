export default function ProductDetailLoading() {
  return (
    <div className="grid gap-10 md:grid-cols-2">
      <div className="aspect-square animate-pulse rounded-2xl bg-gray-200" />
      <div className="space-y-4">
        <div className="h-4 w-24 animate-pulse rounded bg-gray-200" />
        <div className="h-9 w-3/4 animate-pulse rounded bg-gray-200" />
        <div className="h-8 w-32 animate-pulse rounded bg-gray-200" />
        <div className="h-24 w-full animate-pulse rounded bg-gray-100" />
        <div className="h-12 w-full animate-pulse rounded-lg bg-gray-200" />
      </div>
    </div>
  );
}
