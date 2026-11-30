let books = [
    { id: 1, title: "1984", author: "George Orlando"},
    { id:2, title: "El Principito", author: "Antoine de Saint-Exupéry"},
];

let nextId = 3;

export const getAllBooks = (req,res,next) => {
try {
    res.status(200).json(books);
    }
    catch (error) {
        next(error);
    }   
};

export const getBookById = (req,res,next) => {
    try {
        const id = Number(req.params.id);
        if(Number.isNaN(id)) {
           return res.status(404).json({error: "id mustbe a number"});
        }
        const book = books.find((b) => b.id == id);
        if (!book)
            return res.status(404).json({error: "book not found"});
        res.status(200).json(book);
    } catch (error) {
        next(error)
    }
}

export const createBook = (req,res,next) => {
    try {
         const { title, author} = req.body;
    if (!title || typeof title != "string" || title.trim() == "") {
        return res.status(400).json({ error: "title is required and must be a non-empty string"

        })
    }
   
    if (!author || typeof title != "string" || title.trim() == "") {
        return res.status(400).json({ error: "title is required and must be a non-empty string"

        })
    }

    const newBook = {
        id: nexId++,
        title: title.trim(),
        author: author.trim(),
    };

    books.push(newBook)
    res.status(201).json(newBook)
    } catch (error) {
    next(error);
    }
};
        
    

