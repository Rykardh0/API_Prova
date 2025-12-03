import mongoose from "mongoose";

const ProdutosSchema = new mongoose.Schema({
    nome: String,
    preco: Number,
});

export default mongoose.model("ProdutosModel",ProdutosSchema)