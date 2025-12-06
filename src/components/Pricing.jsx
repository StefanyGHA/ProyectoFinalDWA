function Pricing() {
  const plans = [
    {
      name: "Básico",
      price: "$29",
      period: "/mes",
      features: [
        "5 Usuarios",
        "50 GB Almacenamiento",
        "Soporte por Email",
        "Actualizaciones Mensuales"
      ],
      popular: false
    },
    {
      name: "Profesional",
      price: "$79",
      period: "/mes",
      features: [
        "20 Usuarios",
        "500 GB Almacenamiento",
        "Soporte 24/7",
        "Actualizaciones Semanales",
        "Analytics Avanzado",
        "API Access"
      ],
      popular: true
    },
    {
      name: "Empresarial",
      price: "$199",
      period: "/mes",
      features: [
        "Usuarios Ilimitados",
        "2 TB Almacenamiento",
        "Soporte Premium",
        "Actualizaciones Diarias",
        "Analytics + IA",
        "API Prioritario",
        "Manager Dedicado"
      ],
      popular: false
    }
  ];
}

export default Pricing;