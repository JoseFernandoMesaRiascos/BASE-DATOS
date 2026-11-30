// dotenv se puede inportar de varias maneras estas son las dos 
// import dotenv from "dotenv";
// dotenv.config();
import "dotenv/config";
import express from "express";
import router from "./routes/indexRouter.js";
import  { getAllBooks }  from "./controllers/booksController.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(router)

function middleware(req,res,next){
    console.log("hola desde el middleware");
    next();
}


app.get("/health",middleware,(req,res) => {
    res.status(200).json({
        status: "ok",
        uptime: process.uptime(),
    })
})

app.use((err,req,res,next) => {
    console.log(err)
    res.status(500).json({message: err.message});
});

app.listen(PORT,() => {
    console.log(`se ejecuta el servidor http://localhost:${PORT}`);
} );