function Gallery() {
  const images = [
    {
      id: 1,
      category: "Labial rojo",
      description: "Larga duración y color vibrante",
      imageUrl: "https://images.unsplash.com/photo-1542452255191-c85a98f2c5d1?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      id: 2,
      category: "Gloss",
      description: "Para un brillo irresistible",
      imageUrl: "https://images.unsplash.com/photo-1631214524049-0ebbbe6d81aa?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFrZXVwJTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 3,
      category: "Base",
      description: "Cobertura perfecta y acabado natural",
      imageUrl: "https://images.unsplash.com/photo-1557205465-f3762edea6d3?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTB8fG1ha2V1cCUyMHByb2R1Y3RzfGVufDB8fDB8fHww",
    },
    {
      id: 4,
      category: "Rimel",
      description: "Duración todo el día",
      imageUrl: "https://images.unsplash.com/photo-1631214540553-ff044a3ff1d4?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTh8fG1ha2V1cCUyMHByb2R1Y3RzfGVufDB8fDB8fHww",
    },
    {
      id: 5,
      category: "Sombras",
      description: "Picmentación intensa y fácil aplicación",
      imageUrl: "https://images.unsplash.com/photo-1625093525885-282384697917?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8bWFrZXVwJTIwcHJvZHVjdHN8ZW58MHx8MHx8fDA%3D",
    },
    {
      id: 6,
      category: "Corrector",
      description: "Larga duración y alta cobertura",
      imageUrl: "https://images.unsplash.com/photo-1598412795976-9c195182ee01?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8bWFrZXVwJTIwcHJvZHVjdHxlbnwwfHwwfHx8MA%3D%3D",
    }
  ];

  return (
    <section className="py-4 md:py-10 bg-white">
      <div className="container mx-auto px-4 max-w-7xl">

        {/* Header -*/}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-3">
            Nuestros Productos Destacados
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Los mejores productos en maquillaje que realzan tu belleza!
          </p>
        </div>

        {/* Masonry Grid  */}
        <div className="columns-1 md:columns-2 lg:columns-3 gap-5 space-y-5">
          {images.map((image) => (
            <div
              key={image.id}
              className="break-inside-avoid mb-5"
            >
              <div className="relative overflow-hidden rounded-xl shadow-md group cursor-pointer hover:shadow-xl transition-all duration-500">

                {/* Imagen */}
                <div className="aspect-square overflow-hidden rounded-xl group">
                  <img
                    src={image.imageUrl}
                    alt={`${image.category} - ${image.description}`}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
                    loading="lazy"
                    decoding="async"
                  />
                </div>

                {/* Overlay - Más sutil */}
                <div className="absolute inset-0 bg-linear--to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex items-end justify-start p-5">
                  <div className="transform translate-y-8 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    <h3 className="text-white text-lg font-bold mb-1">
                      {image.category}
                    </h3>
                    <p className="text-gray-200 mb-3 text-xs">
                      {image.description}
                    </p>
                    <button className="bg-white text-gray-900 hover:bg-gray-100 px-4 py-1.5 rounded-full font-semibold transition-all duration-300 transform hover:scale-105 shadow-lg text-xs">
                      Ver Caso
                    </button>
                  </div>
                </div>

                {/* Badge - Más pequeño */}
                <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-sm px-2.5 py-1 rounded-full">
                  <span className="text-xs font-semibold text-gray-800">
                    {image.category}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Call to Action - Más compacto */}
        <div className="text-center mt-12">
          <div className="bg-linear-to-r from-blue-50 to-purple-50 rounded-xl px-5 py-5">
            <div className="max-w-2xl mx-auto">
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                ¿Estas list@ para comprar el mejor maquillaje, con la mejor asesoria?
              </h3>
              <p className="text-sm text-gray-600 mb-5">
                Agenda una cita personalizada y descubre cómo podemos ayudarte
              </p>
              <button className="bg-linear-to-r from-pink-400 to-purple-600 text-white px-6 py-2.5 rounded-full font-semibold hover:from-pink-700 hover:to-pink-700 transition-all duration-300 transform hover:scale-105 shadow-lg text-sm">
                Solicitar cita gratuita
              </button>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

export default Gallery;