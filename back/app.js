import express from 'express'
import cors from 'cors'
const app=express()

app.use(cors())


let products = [
    { id: 1, title: "iPhone 15", price: 1200, brand: "Apple", stock: 6 },
    { id: 2, title: "Samsung S24", price: 1000, brand: "Samsung", stock: 9 },
    { id: 3, title: "Pixel 9", price: 950, brand: "Google", stock: 4 },
    { id: 4, title: "Xiaomi 14", price: 780, brand: "Xiaomi", stock: 12 },
]
app.get('/products',(req,res)=>{
    res.json(products)
})

//params -> :id

app.get('/product/:id',(req,res)=>{
    let id=req.params.id
    let value=products.find(val=>val.id=== +id)
    res.json(value)
})
app.delete('/product/:id',(req,res)=> {
    let id=req.params.id
    products= products.filter(val=>val.id!== +id)
    res.json(products)
})

app.listen(process.env.PORT,function (){
    console.log('server start')
})