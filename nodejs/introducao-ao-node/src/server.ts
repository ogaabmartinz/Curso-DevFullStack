import { createServer } from 'node:http';

const server = createServer((req, res) => {
    let nome: string = "Gabriel";
    let idade: number = 28;
    res.end(`Ola, meu nome e ${nome}! E tenho ${idade} anos.`);
});

server.listen(3000, () => {
    console.log('Servidor funcionando em http://localhost:3000');
});