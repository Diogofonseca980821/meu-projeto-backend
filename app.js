const express = require('express');// importa o express no projeto 
const app = express(); // instância do express 

//function inciarServidor(){
    // indentação é o espaço entre a margem e o inicio do codigo
    //return 5;
//{
// Arrow function (função de seta)
// const criarServidor = ()=>{
    
//}

const PORT = 8081;

// sempre a ultima linha do código!
app.listen(PORT,()=>{
    console.log(`servidor rodando em http://localhost:${PORT}`);
});
