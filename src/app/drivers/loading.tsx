export default function Loading() {
  return (
    <div className="p-6 space-y-3 animate-pulse">

      <div className="h-8 w-1/4 bg-gray-300 rounded"></div>

      {[1,2,3,4,5].map((i) => (
        <div key={i} className="h-10 bg-gray-300 rounded"></div>
      ))}

    </div>
  );
}