export default function BlogDetailPage() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 lg:gap-12 justify-start items-start max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Main Content */}
      <div className="w-full lg:w-2/3 space-y-6">
        <div className="space-y-3">
          <h1 className="text-xl sm:text-2xl md:text-3xl font-semibold text-center sm:text-left leading-tight">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum,
            ducimus.
          </h1>
          <p className="text-gray-400 text-center sm:text-left text-xs sm:text-sm">
            19 November 2024 pukul 14.12.27
          </p>
        </div>
        <div className="aspect-video w-full bg-gray-100 rounded-2xl overflow-hidden ring-1 ring-gray-200">
          {/* Placeholder for Main Image */}
        </div>
        
        {/* Article Body Placeholder */}
        <div className="space-y-4 text-slate-700 leading-relaxed">
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <p>
            Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
      </div>

      {/* Sidebar: Recommendations */}
      <div className="w-full lg:w-1/3 space-y-4 pt-8 lg:pt-0 lg:sticky lg:top-24">
        <h2 className="font-semibold text-slate-800 border-b border-gray-100 pb-2">Rekomendasi Artikel</h2>
        <div className="space-y-3">
          {[1, 2, 3].map((i) => (
            <div key={i} className="h-24 w-full border border-gray-100 rounded-xl flex gap-3 hover:bg-gray-50 transition-colors cursor-pointer group">
              <div className="h-full w-28 sm:w-32 shrink-0 overflow-hidden rounded-l-xl">
                <img
                  src="https://images.unsplash.com/photo-1551632811-561732d1e306?q=80&w=400&auto=format&fit=crop"
                  alt=""
                  className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="flex-1 p-2 flex items-center">
                <h3 className="font-medium text-sm line-clamp-2 text-slate-700 group-hover:text-primary transition-colors">
                  Lorem ipsum dolor sit amet consectetur adipisicing elit. Harum,
                  ducimus.
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

