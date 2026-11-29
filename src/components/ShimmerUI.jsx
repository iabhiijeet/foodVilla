export const ShimmerUI = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 mt-10" role="status" aria-label="Loading restaurants">
      <div className="flex flex-col md:flex-row items-center justify-center py-10 gap-4">
        <div className="h-14 w-full max-w-lg bg-gray-200 rounded-full animate-pulse"></div>
        <div className="hidden md:block h-14 w-32 bg-gray-200 rounded-full animate-pulse"></div>
      </div>
      <hr className="mb-8 border-gray-100" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mb-10">
        {Array.from({ length: 8 }, (_, index) => (
          <div key={index} className="flex flex-col gap-3">
            <div className="w-full aspect-[4/3] bg-gray-200 rounded-2xl animate-pulse"></div>
            <div className="h-6 w-3/4 bg-gray-200 rounded-md animate-pulse"></div>
            <div className="h-4 w-1/2 bg-gray-100 rounded-md animate-pulse"></div>
            <div className="h-4 w-2/3 bg-gray-100 rounded-md animate-pulse"></div>
          </div>
        ))}
      </div>
      <span className="sr-only">Loading restaurants...</span>
    </div>
  );
};

export const AboutShimmer = () => {
  return (
    <div className="min-h-screen bg-white" role="status" aria-label="Loading about page">
      <div className="h-[400px] bg-gray-200 animate-pulse flex flex-col items-center justify-center space-y-4 px-4">
        <div className="h-12 w-2/3 md:w-1/2 bg-gray-300 rounded-lg"></div>
        <div className="h-12 w-1/2 md:w-1/3 bg-gray-300 rounded-lg"></div>
        <div className="h-6 w-3/4 md:w-2/3 bg-gray-300 rounded-lg"></div>
      </div>
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-8 rounded-3xl bg-gray-50 border border-gray-100 space-y-4">
              <div className="h-12 w-12 bg-gray-200 rounded-full animate-pulse mx-auto"></div>
              <div className="h-6 w-1/2 bg-gray-200 rounded animate-pulse mx-auto"></div>
              <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
              <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse mx-auto"></div>
            </div>
          ))}
        </div>
      </div>
      <div className="max-w-4xl mx-auto pb-20 px-6">
        <div className="h-64 bg-gray-50 border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center space-y-4 animate-pulse">
          <div className="h-8 w-1/2 bg-gray-200 rounded"></div>
          <div className="h-4 w-1/3 bg-gray-200 rounded"></div>
          <div className="h-12 w-48 bg-gray-200 rounded-full mt-4"></div>
        </div>
      </div>
      <span className="sr-only">Loading about page...</span>
    </div>
  );
};

export const MenuShimmer = () => {
  return (
    <div className="max-w-4xl mx-auto p-6" role="status" aria-label="Loading restaurant menu">
      <div className="flex flex-col md:flex-row gap-8 items-center border-b pb-8 mb-8 animate-pulse">
        <div className="w-full md:w-80 h-52 bg-gray-200 rounded-2xl"></div>
        <div className="flex-1 w-full space-y-4">
          <div className="h-10 w-2/3 bg-gray-200 rounded-lg"></div>
          <div className="h-4 w-1/3 bg-gray-100 rounded-lg"></div>
          <div className="flex gap-4">
            <div className="h-7 w-24 bg-gray-100 rounded-full"></div>
            <div className="h-7 w-28 bg-gray-100 rounded-full"></div>
          </div>
        </div>
      </div>
      <div className="space-y-8">
        {[1, 2].map((i) => (
          <div key={i} className="bg-gray-50 rounded-3xl p-6 space-y-6 animate-pulse">
            <div className="h-7 w-1/3 bg-gray-200 rounded-lg"></div>
            {[1, 2, 3].map((j) => (
              <div key={j} className="bg-white p-4 rounded-2xl flex justify-between items-center gap-4">
                <div className="flex-1 space-y-3">
                  <div className="h-5 w-2/3 bg-gray-200 rounded"></div>
                  <div className="h-4 w-20 bg-gray-100 rounded"></div>
                  <div className="h-3 w-5/6 bg-gray-100 rounded"></div>
                </div>
                <div className="w-32 h-24 bg-gray-100 rounded-xl"></div>
              </div>
            ))}
          </div>
        ))}
      </div>
      <span className="sr-only">Loading restaurant menu...</span>
    </div>
  );
};
