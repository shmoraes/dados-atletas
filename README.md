# Projeto de Certificação 2 
# Aplicativo de Avaliação de Atletas
# Autor: Sandro Henrique Silveira de Moraes
# Turma: DEVStart BA

## Descrição do Projeto
O projeto criar uma aplicação em JavaScript, onde recebe informações de um atleta, calcular parâmetros físicos e técnicos, e exibir no console de forma organizada.  

Foi utilizada Programação Orientada a Objetos  por meio de uma classe chamada `Atleta`, que teve seus atributos e métodos inseridos de acordo como solicitado, mostrando os cáculos necessários.

## Classe `Atleta`

Atributos da classe:

- nome: nome do atleta  
- idade: idade do atleta  
- peso: peso corporal (em kg)  
- altura: altura (em metros)  
- notas: conjunto de notas recebidas  
- categoria: categoria calculada conforme a idade  
- imc: índice de massa corporal calculado  
- mediaValida: média válida calculada a partir das notas

### Métodos 

| calculaCategoria() | Define a categoria do atleta conforme sua idade |
| calculaIMC() | Calcula o Índice de Massa Corporal (IMC = peso / (altura²)) |
| calculaMediaValida() | Calcula a média das notas válidas, descartando a menor e a maior |
| obtemNomeAtleta() | Retorna o nome do atleta |
| obtemIdadeAtleta() | Retorna a idade do atleta |
| obtemPesoAtleta() | Retorna o peso do atleta |
| obtemAlturaAtleta() | Retorna a altura do atleta (método adicional útil) |
| obtemNotasAtleta() | Retorna a lista de notas do atleta |
| obtemCategoria() | Retorna a categoria do atleta |
| obtemIMC() | Retorna o IMC calculado |
| obtemMediaValida() | Retorna a média válida calculada |

## Exemplo de Entrada

// Declara o atleta
const atleta = new Atleta("Cesar Abascal", 30, 80, 1.70, [10, 9.34, 8.42, 10, 7.88]);

// Executa os cálculos
atleta.calculaCategoria();
atleta.calculaIMC();
atleta.calculaMediaValida();

// Exibe os resultados
console.log(`Nome: ${atleta.obtemNomeAtleta()}`);
console.log(`Idade: ${atleta.obtemIdadeAtleta()}`);
console.log(`Peso: ${atleta.obtemPesoAtleta()}`);
console.log(`Altura: ${atleta.obtemAlturaAtleta()}`);
console.log(`Notas: ${atleta.obtemNotasAtleta().join(",")}`);
console.log(`Categoria: ${atleta.obtemCategoria()}`);
console.log(`IMC: ${atleta.obtemIMC()}`);
console.log(`Média válida: ${atleta.obtemMediaValida()}`);

## Saída Esperada

Nome: Cesar Abascal
Idade: 30
Peso: 80
Altura: 1.7
Notas: 10,9.34,8.42,10,7.88
Categoria: Adulto
IMC: 27.68166089965398
Média válida: 9.25333333