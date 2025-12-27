// Acesso direto
function pegarUltimo(lista) {
  return lista[lista.length - 1];
}

// Qual é o Big-O? O(1)
// Por quê? Pq o retorno sempre é o mesmo, independente do tamanho da entrada.

// Loop simples

function somar(lista) {
  let total = 0;
  for (let i = 0; i < lista.length; i++) {
    total += lista[i];
  }
  return total;
}

// Qual é o Big-O? O(n)
// Por quê? Pq o retorno é baseado no tamanho da entrada.

// Busca linear

function existe(lista, valor) {
  for (let item of lista) {
    if (item === valor) return true;
  }
  return false;
}

// Qual é o Big-O? O(n)
// Por quê? Pq aqui ele ainda precisa percorrer todo o array para verificar se o valor existe.

// Dois loops separados

function imprimirDuplo(lista) {
  for (let i = 0; i < lista.length; i++) {
    console.log(lista[i]);
  }

  for (let i = 0; i < lista.length; i++) {
    console.log(lista[i]);
  }
}

// Qual é o Big-O? O(n) + O(n) = O(n)
// Por quê? Pq aqui nós precisamos percorrer de forma linear duas vezes, porém, ficaria O(n) + O(n) = O(2n).
// Constantes são ignoradas no Big-O, então O(2n) = O(n).


function compararTodos(lista) {
  for (let i = 0; i < lista.length; i++) {
    for (let j = 0; j < lista.length; j++) {
      console.log(lista[i], lista[j]);
    }
  }
}


// Qual é o Big-O real? Nesse caso, O(n^2) pois nos temos um loop dentro do outro, seria um logaritmo quadrático.

function paresUnicos(lista) {
  for (let i = 0; i < lista.length; i++) {
    for (let j = i + 1; j < lista.length; j++) {
      console.log(j)
    }
  }
}

// Exercício 1
// O(1)
// Por quê? Pq o retorno é sempre o mesmo e não muda conforme a entrada.

function primeiroElemento(arr) {
  if (arr.length === 0) return null;
  return arr[0];
}


// Exercício 2
// O(n)
// Por quê? Pq o retorno é baseado no tamanho da entrada.
function dobrar(arr) {
  return arr.map(n => n * 2);
}

// Exercício 3
// O(n)
// Por quê? Pq o retorno é baseado no tamanho da entrada.
function contar(arr) {
  let count = 0;
  for (let i = 0; i < arr.length; i++) {
    count++;
  }
  return count;
}

// Exercício 4
// O(n)
// Por quê? Pq o retorno é baseado no tamanho da entrada.

function imprimir(arr) {
  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }

  console.log("fim");
}

// Exercício 5
// O(n^2)
// Por quê? Pq o retorno é baseado no tamanho da entrada, só é maior que o O(n) quando temos dois loops aninhados.

function somaDupla(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = 0; j < 5; j++) {
      console.log(arr[i], j);
    }
  }
}

// Exercício 6
// O(n^2)
// Por quê? Pq o retorno é baseado no tamanho da entrada, só é maior que o O(n) quando temos dois loops aninhados.

function imprimirPares(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i; j < arr.length; j++) {
      console.log(arr[i], arr[j]);
    }
  }
}

// Exercício 7
// Busca binária
// O(log n)
function dividirPorDois(n) {
  while (n > 1) {
    n = n / 2
  }
}


// Exercício 8
// O(n log n)
function processar(arr) {
  arr.sort((a, b) => a - b);

  for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
  }
}

// Exercício 9
// Misto
// O(n)
function misto(arr) {
  for (let i = 0; i < arr.length; i++) { // O(n)
    console.log(arr[i]);
  }

  let n = arr.length;
  while (n > 1) {
    n = Math.floor(n / 2);
  }
}

// Exercício 10
// O(n)
// Por quê? Pq o retorno é baseado no tamanho da entrada.
function regressivo(n) {
  if (n <= 0) return;
  regressivo(n - 1);
}

// Exercício 11
// O(n)
// Por quê? Pq o retorno é baseado no tamanho da entrada, e a cada chamada recursiva, o valor de n é decrementado.
function fatorial(n) {
  if (n === 1) return 1;
  return n * fatorial(n - 1);
}

// Exercício 12
// O(2ⁿ)
function explosivo(n) {
  if (n <= 1) return;
  console.log(n);
  explosivo(n - 1);
  explosivo(n - 1);
}

// console.log(explosivo(5));

// Exercício 13
// O(n log n)
function processarPedidos(pedidos) {
  const aprovados = pedidos.filter(p => p.status === "aprovado");

  const ids = aprovados.map(p => p.id);

  ids.sort((a, b) => a - b);

  return ids;
}

// merge sort
function mergeSort(arr) {
  if (arr.length <= 1) return arr;

  const meio = Math.floor(arr.length / 2);

  const esquerda = mergeSort(arr.slice(0, meio));
  const direita = mergeSort(arr.slice(meio));

  return merge(esquerda, direita);
}

// merge
// primeiroArray = [2]
// segundoArray = [1]
function merge(primeiroArray, segundoArray) {
  let resultado = [];
  let i = 0;
  let j = 0;

  while (i < primeiroArray.length && j < segundoArray.length) {
    if (primeiroArray[i] < segundoArray[j]) {
      resultado.push(primeiroArray[i]);
      i++;
    } else {
      resultado.push(segundoArray[j]);
      j++;
    }
  }

  return resultado.concat(primeiroArray.slice(i)).concat(segundoArray.slice(j));
}

console.log(mergeSort([2, 1]));