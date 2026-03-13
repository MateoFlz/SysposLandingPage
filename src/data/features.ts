export interface Feature {
  icon: string;
  title: string;
  description: string;
}

export const features: Feature[] = [
  {
    icon: "shopping-cart",
    title: "Punto de Venta",
    description:
      "Cobra rápido con un flujo de checkout intuitivo. Descuentos, múltiples métodos de pago y recibos digitales.",
  },
  {
    icon: "package",
    title: "Gestión de Inventario",
    description:
      "Controla stock, variantes y presentaciones de tus productos. Alertas de stock bajo y fechas de vencimiento.",
  },
  {
    icon: "wallet",
    title: "Flujo de Caja",
    description:
      "Sesiones de caja, transacciones manuales y arqueos. Control total de entradas y salidas de dinero.",
  },
  {
    icon: "bar-chart",
    title: "Dashboard",
    description:
      "Resumen de ventas, ganancias y métricas clave. Visualiza el rendimiento de tu negocio en tiempo real.",
  },
  {
    icon: "users",
    title: "Cuentas por Cobrar",
    description:
      "Seguimiento de pagos de clientes. Gestiona créditos y saldos pendientes de forma sencilla.",
  },
  {
    icon: "tags",
    title: "Catálogo Completo",
    description:
      "Organiza con categorías, marcas e impuestos. Configura proveedores y repartidores para tu operación.",
  },
];
