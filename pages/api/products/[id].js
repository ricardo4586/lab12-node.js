// /pages/api/products/[id].js

// NOTA: Esta lista de productos debe ser la misma que la del archivo products.js (usando 'let')
// para que los cambios persistan durante la ejecución del servidor de desarrollo.
let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Teclado", price: 50 },
];

export default function handler(req, res) {
  const { id } = req.query;
  const productId = parseInt(id); // Convertir el ID de string a número

  // ------------------------------------
  // MANEJO DEL MÉTODO DELETE (Paso 5)
  // ------------------------------------
  if (req.method === "DELETE") {
    // Verificar si el producto existe
    const initialLength = products.length;
    
    // Filtra la lista para crear una nueva lista sin el producto con el ID
    products = products.filter((p) => p.id !== productId);

    // Si la longitud cambió, significa que se eliminó
    if (products.length < initialLength) {
      return res.status(200).json({ message: "Producto eliminado correctamente" });
    } else {
      // Si el producto no existía
      return res.status(404).json({ message: "Producto no encontrado para eliminar" });
    }
  }

  // ------------------------------------
  // MANEJO DEL MÉTODO GET (Paso 3)
  // ------------------------------------
  if (req.method === "GET") {
    // Buscar el producto que coincida con el id
    const product = products.find((p) => p.id === productId);

    // Manejar el caso de 'Producto no encontrado'
    if (!product) {
      return res.status(404).json({ message: "Producto no encontrado" });
    }

    // Devolver el producto encontrado (estado 200)
    return res.status(200).json(product);
  }

  // ------------------------------------
  // OTROS MÉTODOS
  // ------------------------------------
  // Si el método no es GET ni DELETE, devuelve 405
  res.status(405).json({ message: "Método no permitido" });
}