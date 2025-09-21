export default function Home() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-900 mb-8">
            Multi-Bundle Project
          </h1>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            A comprehensive application suite featuring a Skills Matrix, Product Catalog,
            YouTube to MP3 API, and PDF utilities.
          </p>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Skills Matrix
              </h2>
              <p className="text-gray-600 mb-6">
                Interactive skills assessment and comparison across different architecture roles
              </p>
              <a
                href="/skills"
                className="inline-block bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
              >
                View Skills Matrix
              </a>
            </div>

            <div className="bg-white rounded-lg shadow-md p-6">
              <h2 className="text-2xl font-semibold text-gray-900 mb-4">
                Product Catalog
              </h2>
              <p className="text-gray-600 mb-6">
                Searchable product database with filtering and categorization
              </p>
              <a
                href="/catalog"
                className="inline-block bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
              >
                Browse Catalog
              </a>
            </div>
          </div>

          <div className="mt-12">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">
              Additional Features
            </h3>
            <div className="flex flex-wrap justify-center gap-4">
              <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">YouTube to MP3 API</span>
              <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">PDF Utilities</span>
              <span className="bg-gray-200 px-3 py-1 rounded-full text-sm">Data Visualization</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
