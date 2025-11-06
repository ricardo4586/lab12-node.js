// /pages/api/users.js

let users = [
  { id: 1, name: "Juan Pérez", email: "juan@example.com", age: 25 },
  { id: 2, name: "Ana Gómez", email: "ana@example.com", age: 30 },
];

export default function handler(req, res) {
  // Aseguramos que los IDs son números
  const idToUpdate = parseInt(req.query.id);

  // ------------------------------------
  // 1. GET: Listar todos los usuarios
  // ------------------------------------
  if (req.method === "GET") {
    // Si se pasa un ID en la query string (users?id=1), lo busca
    if (req.query.id) {
        const user = users.find(u => u.id === idToUpdate);
        return user 
            ? res.status(200).json(user)
            : res.status(404).json({ message: "Usuario no encontrado" });
    }
    // Si no hay ID, lista todos
    return res.status(200).json(users);
  }

  // ------------------------------------
  // 2. POST: Agregar un nuevo usuario
  // ------------------------------------
  if (req.method === "POST") {
    const { name, email, age } = req.body;
    if (!name || !email || !age) {
      return res.status(400).json({ message: "Faltan campos requeridos (name, email, age)" });
    }

    const newUser = { 
      id: users.length ? Math.max(...users.map(u => u.id)) + 1 : 1, // Nuevo ID
      name, 
      email, 
      age 
    };
    users.push(newUser);
    return res.status(201).json(newUser); // 201 Created
  }

  // ------------------------------------
  // 3. PUT: Actualizar un usuario por su ID
  // ------------------------------------
  if (req.method === "PUT") {
    const userIndex = users.findIndex(u => u.id === idToUpdate);

    if (userIndex === -1) {
      return res.status(404).json({ message: "Usuario no encontrado para actualizar" });
    }

    // Permitir que el PUT solo actualice ciertos campos sin sobreescribir todo el objeto. [cite: 101]
    users[userIndex] = { 
      ...users[userIndex], // Mantiene los campos existentes
      ...req.body          // Sobreescribe solo los campos proporcionados en el body
    };

    return res.status(200).json(users[userIndex]);
  }

  // ------------------------------------
  // 4. DELETE: Eliminar un usuario por su ID
  // ------------------------------------
  if (req.method === "DELETE") {
    const initialLength = users.length;
    users = users.filter((u) => u.id !== idToUpdate);

    if (users.length < initialLength) {
      return res.status(200).json({ message: `Usuario con id ${idToUpdate} eliminado` });
    } else {
      return res.status(404).json({ message: "Usuario no encontrado para eliminar" });
    }
  }

  // ------------------------------------
  // 5. Método no permitido
  // ------------------------------------
  res.status(405).json({ message: "Método no permitido" });
}