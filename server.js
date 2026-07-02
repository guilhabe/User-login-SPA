import express from "express"
import cors from "cors"
const app = express()
app.use(express.json())
app.use(cors())

import { PrismaClient } from "./generated/prisma/client.js"
const prisma = new PrismaClient()

app.get('/usuarios', async(req,res)=>{
    const usuario = await prisma.user.findMany()
    res.status(200).json(usuario)
})

app.post('/usuarios', async(req,res)=>{
    const user = await prisma.user.create({
        data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
        }
    })
    res.status(201).json(user)
})

app.put('/usuarios/:id', async(req,res)=>{
    await prisma.user.update({
        where: {
            id: req.params.id
        },
        data:{
            email: req.body.email
        }
    })
    res.status(200).json("usuario atualizado com sucesso")
})

app.delete('/usuarios/:id', async(req,res)=>{
    await prisma.user.delete({
        where: {
            id: req.params.id
        }
    })
    res.status(200).json("usuario deletado com sucesso")
})

app.listen(3000)

/*
guilhabe
nFTBnHTTNxW5rtgP
*/