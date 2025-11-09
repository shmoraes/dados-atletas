

class Atleta {
    constructor (nome, idade, peso, altura, notas) {
        this.nome = nome;
        this.idade = idade;
        this.peso = peso;
        this.altura = altura;
        this.notas = notas
        this.categoria = "";
        this.imc = 0;
        this.mediaValida = 0;
    }
    calculaCategoria() {
        if(this.idade >= 9 && this.idade <= 11) {
            this.categoria = "Infantil";
        }else if(this.idade >= 12 && this.idade <= 13) {
            this.categoria = "Juvenil";
        }else if(this.idade >= 14 && this.idade <= 15) {
            this.categoria = "Intermediário";
        }else if(this.idade >= 16 && this.idade <= 30) {
            this.categoria = "Adulto";
        }else {
            this.categoria = "Sem Catagoria";
        }
    }
    calculaIMC() {
        this.imc = this.peso / (this.altura * this.altura);
    }
    calculaMediaValida() {
        let notasOrdenadas = this.notas.sort(function(a, b) {
            return a - b;
        });

        let notasComputadas = notasOrdenadas.slice(1, 4);

        let soma = 0;
        notasComputadas.forEach(function(nota) {
            soma = soma + nota;
        });

        this.mediaValida = soma / notasComputadas.length;
    }
    obtemNomeAtleta() {
        return this.nome
    }
    obtemIdadeAtleta() {
        return this.idade
    }
    obtemPesoAtleta() {
        return this.peso

    }
    obtemAlturaAtleta() {
        return this.altura;
    }
    obtemNotasAtleta() {
        return this.notas;
    }
    obtemCategoria() {
        return this.categoria;
    }
    obtemIMC() {
        return this.imc;
    }
    obtemMediaValida() {
        return this.mediaValida;
    }
}

// Declara o atleta
const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);

atleta.calculaCategoria();
atleta.calculaIMC();
atleta.calculaMediaValida();

console.log(`Nome: ${atleta.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`);
console.log(`Peso: ${atleta.obtemPesoAtleta()}`);
console.log(`Altura: ${atleta.obtemAlturaAtleta()}`);
console.log(`Notas: ${atleta.obtemNotasAtleta().join(",")}`);
console.log(`Categoria: ${atleta.obtemCategoria()}`);
console.log(`IMC: ${atleta.obtemIMC()}`);
console.log(`Média válida: ${atleta.obtemMediaValida()}`);
