// // // const pessoa = {
// // // nome: 'Lucas',
// // // sobrenome: 'de Luccas'

// // // }

// // // const chave = 'nome';
// // // console.log(pessoa[chave])

// // // const pessoa1 = new Object();
// // // pessoa1.nome = 'Lucas';
// // // pessoa1.sobrenome = 'de Luccas';
// // // console.log(pessoa1)

// // function Produto(nome, preco){
// //     this.nome = nome;
// //     this.preco = preco;
// // }


// // Produto.prototype.Desconto = function(percentage){
// //     this.preco = this.preco - (this.preco * (percentage/100));

// // };

// // Produto.prototype.Desconto = function(percentage){
// //     this.preco = this.preco + (this.preco * (percentage/100));

// // };

// // const p1 = new Produto('colar', 200);


// // console.log(p1)


//PROTOTYPE

// function Pessoa(nome) {
    //     this.nome = nome; 
    //   }
//   Pessoa.prototype.falar = function() {
//     return `Olá, eu sou ${this.nome}`;
//   };
  
//   const p1 = new Pessoa('Ana');
//   const p2 = new Pessoa('Bruno');
  
//   console.log(p1.falar()); 
//   console.log(p2.falar()); 

//-----------------PROTOTYPE PT 2---------------------\\

// function Produto(nome, preco){
//     this.nome = nome;
//     this.preco = preco;
// };
// Produto.prototype.aumento = function(quantia){
//     this.preco += quantia;

// };
// Produto.prototype.desconto = function(quantia){
//     this.preco -= quantia;

// };

// function Camiseta(nome, preco, cor){
//     Produto.call(this, nome, preco );
//     this.cor = cor;
// };

// const camiseta = new Camiseta('Palmeiras', 200, 'Verde');
// Camiseta.prototype = Object.create(Produto.prototype);

// Camiseta.prototype.aumento = function(percentage){
//     this.preco = (this.preco + (this.preco * (percentage/100)));
// };

// function Caneca(nome, preco, cor, material){
//     Produto.call(this, nome, preco, cor);
//     this.material = material
// };
// const caneca = new Caneca('Caneca do bolsonaro', 22, 'amarela', 'Porcelana');
// Caneca.prototype = Object.create(Produto.prototype);


// console.log(caneca);
// console.log(camiseta);

    
// --------------POLIMORFISMO--------------\\


// function Conta(saldo, agencia, conta){
//     this.saldo = saldo;
//     this.conta = conta;
//     this.agencia = agencia;  
// };

// Conta.prototype.sacar = function(valor){
//  if(this.saldo < valor) {
//  this.verSaldo();
//  return;
//  }
//  this.saldo -= valor;

// };
 
// Conta.prototype.depositar = function(valor){
//     this.saldo += valor;
//     this.verSaldo()
// };
// Conta.prototype.verSaldo = function(){
//     console.log(
//         `Saldo: R$${this.saldo.toFixed(2)}`
//     );
// };

// const conta1 = new Conta(5000, 5, 1234);
// conta1.depositar(100)
// conta1.sacar(10)
// console.log(conta1)


