// Padões

let cursos = ["Desenvolvimento fullstack", "Marketing Digital", "Desing UX/UI", "Curso FullCycle"]

//for (let index = 0; index <= cursos.length,)

console.log(cursos[0])

let alunos = ["Coxinha", "Enroladinho", "Queijo", "Presunto", "Frango"]




// decremento i--
for (let i = 4;i >= 0 ;i--) {
    console.log(alunos[i])
}


//while usado quando não sabemos a quantidade de repetições


let i= 0
while (i < produtos.length) {
    console.log(produtos[i])
    i++
}

let usuarios = [
    {
        Id: 1,
        nome: "Samuel Batista",
        email: "samuelbatistam3@gmail.com",
        senha: "1234"

    }
]


let email = prompt("Digite seu email")
let senha = prompt("Digite sua senha")

while (email !== usuarios[0].email && senha !== usuarios[0].senha) {
    alert("Email ou senha incorretos")
    email = prompt("Digite seu email")
    senha = prompt("Digite sua senha")
}

if (email !== usuarios[0].email && senha !== usuarios[0].senha){
    alert("Login efetuado com sucesso")
}

//do...while

//cuidado: mesmo a condição sendo falsa, o bloco do executa pelo menos 1x




do {
    email !== undefined && alert("Email ou senha incorretos")

    email = prompt("Digite seu email")
    email = prompt("Digite sua senha")
} while (email !== usuarios[0]. email && senha !== usuarios[0]. senha)

    alert("Login efetuado com sucesso")




