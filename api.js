import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import ProdutosModel from "./Produtos.js";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

app.use((error, req, res, next)=> {
    res.status(error.httpStatusCode).json("Algo de errado ocorreu");
});

const conectarDB = async ()=>{
    try {
        await mongoose.connect(process.env.MONGO_URL)
        console.log("Conectado ao MongoDB")
    } catch (error) {
        console.log("Erro ao conectar ao MongoDB")
    }
}
conectarDB();

//Criar novo elemento no BD
app.post("/Produtos", async (req, res, next)=>{
    //Tentativa de conexão com o BD
    try {
        //se a conexão for valida, salva o requerimento num array
        const {nome, preco} = req.body
        
        //validação se o requerimento tem um nome e preço validos
        if(!nome || preco === undefined){
            return res.status(400).json({message: 'Nome e preço do produto são obrigatórios'})
        }
        //Validação se preço é numeral e é maior que 0 e o nome é uma string
        if (typeof preco !== "number" || preco <= 0 || typeof nome !== "string") {
            return res.status(400).json({
            mensagem: 'O preço deve ser um número positivo válido e/ou o nome uma string válida'
        })
    }
        //Criação efetiva no BD, caso passe em todas verificações
        const novoProduto = await ProdutosModel.create(req.body);
        res.status(201).json(novoProduto);

    } catch (error) {
        res.json({error: "Não foi possivel criar elemento no Banco de Dados"})
    }
})

//Ler o BD
app.get("/Produtos", async (req, res, next)=>{
    try {
        const listaProdutos = await ProdutosModel.find()
        res.json(listaProdutos)
    } catch (error) {
        res.json({error: error})
    }
    res.status(200).json();
})

//Atualizar elemento no BD
app.put("/Produtos/:id", async (req, res, next)=>{
    try {
        const atualizarProdutos = await ProdutosModel.findByIdAndUpdate(req.params.id, req.body, {new: true})
        res.json(atualizarProdutos)
    } catch (error) {
        res.status(404).json()
    }
    res.status(200).json();
})
//Deletar elemento no BD
app.delete("/Produtos/:id", async (req, res, next)=>{
    try {
        const deletarProdutos = await ProdutosModel.findByIdAndDelete(req.params.id,)
        res.json(deletarProdutos).status(204).json();
    } catch (error) {
        res.status(404).json()
    }
    
})

app.listen(PORT, ()=> console.log(`O servidor está rodando na porta ${PORT}`));