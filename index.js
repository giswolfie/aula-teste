// Função que calcula o saldo e determina o nível
function calcularNivel(vitorias, derrotas) {
    let saldoVitorias = vitorias - derrotas; // Operador de subtração
    let nivel = "";

    // Estrutura de decisão para determinar o nível baseado nas VITÓRIAS
    if (vitorias <= 10) {
        nivel = "Ferro";
    } else if (vitorias >= 11 && vitorias <= 20) {
        nivel = "Bronze";
    } else if (vitorias >= 21 && vitorias <= 50) {
        nivel = "Prata";
    } else if (vitorias >= 51 && vitorias <= 80) {
        nivel = "Ouro";
    } else if (vitorias >= 81 && vitorias <= 90) {
        nivel = "Diamante";
    } else if (vitorias >= 91 && vitorias <= 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    return { saldoVitorias, nivel };
}

// Laço de repetição para testar múltiplos resultados de uma vez
const partidas = [
    { vit: 45, der: 10 },
    { vit: 85, der: 20 },
    { vit: 120, der: 5 }
];

for (let i = 0; i < partidas.length; i++) {
    // Chamada da função e armazenamento do resultado em uma variável
    let resultado = calcularNivel(partidas[i].vit, partidas[i].der);

    // Saída formatada conforme solicitado
    console.log(`O Herói tem de saldo de **${resultado.saldoVitorias}** está no nível de **${resultado.nivel}**`);
}