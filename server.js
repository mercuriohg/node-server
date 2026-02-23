// npm i express (instala o express, framework para node) / npm i -y (inicia um package.json)
//Relembre: 
// put: editar vários
// get: listar/pegar
// delete: deletar algo
// post: enviar para criar
// patch: editar UM
//nHm1d605NpPF7D1n - Senha Database
//arthur_db (bd que usaremos)
/*
Criar nossa API de Usuários
   - Criar um usuário
   - Listar todos
   - Apagar um user
   - Editar
   */
// node --watch server.js (sempre resetará o server automaticamente)
import express from 'express'
import { PrismaClient } from '@prisma/client'
const app = express() //Pega o express e passa como função, assim, temos acesso a tudo que tem no express
const prisma = new PrismaClient()
app.use(express.json())

app.get('/users', async (req, res) =>{ // Requisição e resposta
   res.status(200).send("Get funcionando")
   

   
}) 
app.post('/users' , async (req, res) => {

   await prisma.user.create({
         data: {
            email: req.body.email,
            name: req.body.name,
            age: req.body.age
         }
   })
   res.status(201).json(req.body).send("Funcionando o post")

})

app.delete('/users', (req, res) => {
   user.delete()

   res.send("Usuário deletado")
})

app.listen(5000)




