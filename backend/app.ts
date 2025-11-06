import { pool } from "./db.ts"
import express from "express"
import cors from "cors"


const app = express()
app.use(express.json())
app.use(cors())
app.use((req,res,next) =>{
    res.header('Access-Control-Allow-Origin', '*')
    res.header('Access-Control-Allow-Headers', 'Origin, X-Requested-With, Content-Type, Accept')
    next()
})

app.get('/movies',async(req,res) =>{
    const query = "SELECT * FROM collection WHERE category = 'movies'"
    const result = await pool.query(query)
    res.json(result.rows)
})
app.get('/games',async(req,res) =>{
    const query = "SELECT * FROM collection WHERE category = 'games'"
    const result = await pool.query(query)
    res.json(result.rows)
})
app.get("/books",async(req,res) =>{
    const query = "SELECT * FROM collection WHERE category = 'book'"
    const result = await pool.query(query)
    res.json(result.rows)
})
app.get('/values/:id',async(req,res) =>{
    const { id } = req.params 
    console.log(id)
    const query = "DELETE FROM collection WHERE id = $1"
    await pool.query(query,[id])
    res.json("Успешно удален")
})

app.post("/data",async(req,res) =>{
    const data = req.body
    const name = data.name
    const rating = data.rating
    const category = data.category
    const image = data.image
    if(!name || !rating || !category || !image){
        return res.status(400).json({error:"Заполните все поля"})
    }
    const query = "INSERT INTO collection(name,rating,category,image) VALUES($1,$2,$3,$4)"
    await pool.query(query,[name,rating,category,image])
    res.json({success:"Данные сохранились"})
})

app.listen(3000,() =>{
    console.log("Порт успешно работает")
})