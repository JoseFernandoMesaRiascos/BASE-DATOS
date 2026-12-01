let users = [
    { id: 1, name: "Ana Garcia", email: "juanjo@example.com", age: 27},
    { id:2, name: "Carlos Ruiz", email: "carlos@example.com", age: 35},
];

let nextId = 3;

export const  getAllusers = (req,res) => {
    res.json(users);
};

export const getUserById = (req,res) => {
    const user = users.find((u) => u.id == parseInt(req.params.id));
    if (!user) return res.status(404).json({error: "Usuario no encontrado"});
    res.json(user);
};

export const createUser = (req,res) => {
    const index = users.findIndex(u => u.id == parseInt(req.params.id));
    if (index == -1) return res.status(404).json({ error: "usuario no encontrado"});
    users[index] = { ... users[index], ...req.body};
    res.json(users[index]);
};

export const deleteUser = (req, res) => {
    const index = users.findIndex((u) => u.id == parseInt(req.params.id));
    if (index == -1) return res.status(404).json({error: "usuario no encontrado"});
    users.splice(index, 1);
    res.json({messaje: "usuario eliminado"});
};