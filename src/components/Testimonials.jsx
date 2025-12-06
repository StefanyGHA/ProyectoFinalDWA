function Testimonials() {
  const testimonials = [
    {
      name: "Dafne Blanco",
      role: "CEO de la revista VOGUE",
      text: "La marca de Seraphina ha revolucionado el mundo del maquillaje. Sus productos no solo son innovadores, sino que también respetan el medio ambiente.",
      avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTZ8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
      rating: 5
    },
    {
      name: "Elías Gómez",
      role: "Director de Marketing digital",
      text: "La mejor inversión que hemos hecho. Los mejores productos y un servicio al cliente inigualable.",
      avatar: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTV8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
      rating: 5
    },
    {
      name: "Luisa Fernández",
      role: "Gerente de Glamour",
      text: "Exelente calidad y resultados visibles. Mis clientes están encantados con los productos de Seraphina.",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTl8fHBlcnNvbnxlbnwwfHwwfHx8MA%3D%3D",
      rating: 4
    }
  ];

  const StarRating = ({ rating }) => {
    return (
      <div className="flex gap-0.5">
        {[...Array(5)].map((_, i) => (
          <span 
            key={i}
            className={`text-base ${
              i < rating ? 'text-yellow-400' : 'text-gray-300'
            }`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  return (
    <section className="py-16 md:py-20 bg-linear-to-br from-purple-50 to-blue-50">
      <div className="container mx-auto px-4 max-w-7xl">
        
        {/* Header - Más compacto */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-purple-600 mb-3">
            Lo que dicen nuestros clientes
          </h2>
          <p className="text-base text-gray-600 max-w-2xl mx-auto">
            Opniones de quienes han experimentado la diferencia al usar Seraphina.
          </p>
        </div>
        
        {/* Grid de Testimonios - Más compacto */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="group relative"
            >
              {/* Card Principal - Más compacta */}
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-all duration-500 group-hover:-translate-y-1 h-full flex flex-col">
                
                {/* Comillas */}
                <div className="text-5xl text-blue-100 leading-none mb-3">
                  "
                </div>
                
                {/* Rating */}
                <div className="mb-3">
                  <StarRating rating={testimonial.rating} />
                </div>
                
                {/* Texto - Más compacto */}
                <p className="text-gray-700 mb-5 leading-relaxed text-sm grow">
                  {testimonial.text}
                </p>
                
                {/* Información del Autor */}
                <div className="flex items-center gap-3 border-t border-gray-100 pt-4 mt-auto">
                  <div className="relative">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover border-2 border-white shadow-md"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  </div>
                  
                  <div className="flex-1">
                    <p className="font-bold text-gray-900 text-sm">
                      {testimonial.name}
                    </p>
                    <p className="text-gray-500 text-xs">
                      {testimonial.role}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Testimonials;