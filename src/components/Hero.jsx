import Button from './ui/Button';
import { FaRocket, FaPlay, FaCheck } from 'react-icons/fa';

function Hero() {
  const features = [
    { icon: FaCheck, text: "Efectividad" },
    { icon: FaCheck, text: "Precio accesible" },
    { icon: FaCheck, text: "Calidad" }
  ];

  return (
    <section className="bg-white min-h-[90vh] flex items-center py-4 md:py-10">
      <div className="container mx-auto px-4 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          {/* Contenido de Texto */}
          <div className="space-y-2 text-left">
            {/* Título principal - Reducido y más legible */}
            <div className="space-y-3">
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight tracking-tight">
                Cambia tus expectativas con nuevo {' '}
                <span className="bg-linear-to-r from-primary-600 to-secondary-600 bg-clip-text text-transparent">
                  Maquillaje
                </span>
              </h1>
              <p className="text-sm lg:text-base text-gray-600 leading-relaxed">
                La solución a tu busqueda de maquillaje ideal está aquí.
              </p>
            </div>

            {/* Descripción - Tipografía más pequeña */}
            <p className="text-xs text-gray-500 leading-relaxed">
              Más de diesmil personas ya han mejorado su apariencia con nuestros productos de alta calidad y asesoría personalizada.
            </p>

            {/* Lista de características - Más compacta */}
            <div className="flex flex-wrap gap-4 py-2">
              {features.map((feature, index) => {
                const IconComponent = feature.icon;
                return (
                  <div key={index} className="flex items-center gap-2">
                    <IconComponent className="w-4 h-4 text-green-500 shrink-0" />
                    <span className="text-sm text-gray-700">{feature.text}</span>
                  </div>
                );
              })}
            </div>

            {/* Botones */}
            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Button
                variant="primary"
                size="sm"
                className="flex items-center gap-2"
              >
                < img src='https://cdn-icons-png.flaticon.com/128/12001/12001328.png' className="w-4 h-4" />
                Ver categorias 
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="flex items-center gap-2"
              >
                <img src='https://cdn-icons-png.flaticon.com/128/3258/3258588.png' className="w-4 h-4" />
                Hacer cita
              </Button>
            </div>

            {/* Nota de confianza */}
            <div className="pt-1">
              <p className="text-xs text-gray-400 flex items-center gap-1">
                <span className="text-green-500">✓</span>
                Cambios y devoluciones fáciles en 30 días
              </p>
            </div>
          </div>

          {/* Imagen/Mockup*/}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-xl">
              <img
                src="https://plus.unsplash.com/premium_photo-1723647622000-b0cd9093306c?q=80&w=1140&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                alt="Dashboard de analytics moderno"
                className="w-full h-full object-cover"
                loading="eager"
              />
            </div>
            
            {/* Elementos decorativos*/}
            <div className="absolute -z-10 top-8 -right-8 w-24 h-24 bg-blue-100 rounded-full opacity-30"></div>
            <div className="absolute -z-10 bottom-8 -left-8 w-20 h-20 bg-purple-100 rounded-full opacity-30"></div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Hero;