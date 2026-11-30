import pool from "../db/config.js";


export const getAllAuthors = async(req,res,next) => {
    try {
        const result = await pool.query("SELECT * FROM authors ORDER BY name");
        res.status(200).json(result.rows);
    } catch (error) {
        next(error);
    }
};

export const getAuthorById = async (req,res,next) => {
    try {
        const result = await pool.query("SELECT  * FROM authors WHERE id = $1", [req.params.id]);

        if (result.rows.length == 0) {
            return res.status(404).json({error: "autor no encontrado"});
        }
        res.status(200).json(result.rows[0]);
    } catch (error) {
        next(error);
    }
};

export const createAuthor = async (req,res,next) => {
    try {
        const { name, email, bio } = req.body; 
        if (!name || !email) {
            return res.status(400).json({error: "nombre y email son requeridos"});
        }
        const result = await pool.query(
            "INSERT INTO authors (name, email, bio) VALUES ($1, $2, $3) RETURNING *",
            [name, email, bio || null],
        );
        res.status(200).json(result.rows[0]);
    } catch (error) {
        if (error.code == "23505") {
            return res.status(409).json({error: "el email ya esta registrado"});
        }
        next(error)
    }
};

export const updateAuthor = async (req, res, next) => {
    try {
        const { name, email, bio } = req.body;
        const result = await pool.query(
            "UPDATE authors SET name = COALESCE ($1, name), email = COALESCE ($2, email), bio = COALESCE ($3, bio) WHERE id = $4 RETURNING *",
            [name, email, bio, req.params.id],
        );
        if (result.rows.length == 0) {
            return res.status(404).json({error: "autor no encontrado"});
        }
        res.status(200).json(result.rows[0]);

    } catch (error) {
        if (error.code == "23505") {
            return res.status(409).json({error: "el email ya esta registrado"});
        }
        next(error);
    }
};