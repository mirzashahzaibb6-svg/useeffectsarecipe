import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [data, setdata] = useState(null)
  const [loadApi, setLoad] = useState(false)

  useEffect(() => {
    if (loadApi) return

    fetch("https://forkify-api.jonas.io/api/v2/recipes?search=pizza")
      .then((res) => res.json())
      .then((json) => setdata(json.data.recipes))
      .catch((err) => console.error(err))

  }, [loadApi])

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      {/* Header */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800"> Pizza Recipes</h1>
        <p className="text-gray-500">Find your favorite recipes</p>
      </div>

      {/* Button */}
      <div className="flex justify-center mb-8">
        <button
          onClick={() => setLoad(true)}
          className="bg-amber-500 hover:bg-amber-600 text-white px-6 py-2 rounded-lg shadow-md transition"
        >
          Load Recipes
        </button>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">

        {data?.map((item) => (
          <div
            key={item.id}
            className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition transform hover:-translate-y-1"
          >

            {/* Image */}
            <img
              src={item.image_url}
              alt={item.title}
              className="w-full h-48 object-cover"
            />

            {/* Content */}
            <div className="p-4">
              <h1 className="text-lg font-semibold text-gray-800 line-clamp-1">
                {item.title}
              </h1>

              <p className="text-sm text-gray-500 mt-1">
                {item.publisher}
              </p>
            </div>

          </div>
        ))}

      </div>
    </div>
  )
}

export default App