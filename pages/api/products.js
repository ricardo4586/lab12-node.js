// /pages/api/products.js (Actualizado con filtros)

let products = [
  { id: 1, name: "Laptop", price: 1200 },
  { id: 2, name: "Mouse", price: 25 },
  { id: 3, name: "Teclado", price: 50 },
  { id: 4, name: "Monitor", price: 300 }, // Producto agregado previamente en el POST
];

export default function handler(req, res) {
  // Manejo de la solicitud GET con filtros
  if (req.method === "GET") {
    const { minPrice, maxPrice, name } = req.query;
    let filteredProducts = products;

    // FILTRO POR NOMBRE
    if (name) {
      const nameLower = name.toLowerCase();
      filteredProducts = filteredProducts.filter(p => 
        p.name.toLowerCase().includes(nameLower)
      );
    }

    // FILTRO POR PRECIO MÍNIMO y MÁXIMO [cite: 105]
    const min = parseFloat(minPrice);
    const max = parseFloat(maxPrice);

    if (!isNaN(min)) {
      filteredProducts = filteredProducts.filter(p => p.price >= min);
    }
    
    if (!isNaN(max)) {
      filteredProducts = filteredProducts.filter(p => p.price <= max);
    }
    
    // Retornar solo los productos dentro del rango [cite: 106]
    return res.status(200).json(filteredProducts);
  }

  // ... (código para POST, que debe permanecer sin cambios)
  if (req.method === "POST") {
    const { name, price } = req.body;
    // ... (validación y creación del producto)
    if (!name || !price) {
      return res.status(400).json({ message: "Nombre y precio son requeridos" });
    }
    const newProduct = { id: products.length ? Math.max(...products.map(p => p.id)) + 1 : 1, name, price };
    products.push(newProduct);
    return res.status(201).json(newProduct);
  }

  res.status(405).json({ message: "Método no permitido" });
}