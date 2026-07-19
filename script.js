let livros = [
    {
        nome: "The C Programming Language",
        ano: 1978,
        autor: "Brian Kernighan e Dennis Ritchie",
        situacao: "Disponível"
    },

    {
        nome: "Introduction to Algorithms",
        ano: 1990,
        autor: "Thomas H. Cormen, Charles Leiserson, Ronald Rivest e Clifford Stein",
        situacao: "Disponível"
    },

    {
        nome: "The Art of Computer Programming",
        ano: 1968,
        autor: "Donald Knuth",
        situacao: "Emprestado"
    },

    {
        nome: "Clean Code: A Handbook of Agile Software Craftsmanship",
        ano: 2008,
        autor: "Robert C. Martin",
        situacao: "Disponível"
    },

    {
        nome: "Code Complete",
        ano: 1993,
        autor: "Steve McConnell",
        situacao: "Emprestado"
    }
];

const cadastro = (nome, ano, autor, situacao) => {
    livros.push({
        nome,
        ano,
        autor,
        situacao
    });

    return 'Livro Cadastrado';
};

const listar = () => {
    let lista = 'Lista de livros \n\n';

    for (let i = 0; i < livros.length; i++) {
        lista += `${i + 1}. ` + `Nome: ${livros[i].nome} \n` +
            `Ano: ${livros[i].ano} \n` +
            `Autor: ${livros[i].autor} \n` + `Situação: ${livros[i].situacao} \n` + '\n';
    }

    return lista;
};

const buscar = (busca) => {
    let resultado = '';
    let encontrado = false;

    for (let i = 0; i < livros.length; i++) {
        if (livros[i].nome.toLowerCase().includes(busca.toLowerCase()) || livros[i].autor.toLowerCase().includes(busca.toLowerCase()) || livros[i].situacao.toLowerCase().includes(busca.toLowerCase()) || livros[i].ano.toString().includes(busca)) {
            resultado += `${i + 1}. ` + `Nome: ${livros[i].nome} \n` +
                `Ano: ${livros[i].ano} \n` +
                `Autor: ${livros[i].autor} \n` + `Situação: ${livros[i].situacao} \n` + '\n';

            encontrado = true;
        }
    }

    if (encontrado) {
        return resultado;
    } else {
        return 'Livro não encontrado!';
    }
};

let opcao;

do {
    opcao = Number(prompt('GERENCIADOR DE BIBLIOTECA \n\n' +
        '1- Cadastro \n' +
        '2- Listar \n' +
        '3- Buscar \n' +
        '4- Sair \n\n' +
        'Escolha uma opção: '
    ));

    switch (opcao) {
        case 1:
            let nomeLivro;
            let anoLivro;
            let autorLivro;
            let situacaoLivro;

            do {
                nomeLivro = prompt('Digite o Nome do livro: ');
                if (nomeLivro === null || nomeLivro.trim() === '') {
                    alert('UM NOME VÁLIDO')
                }
            } while (nomeLivro === null || nomeLivro.trim() === '');

            do {
                anoLivro = Number(prompt('Digite o Ano de Livro: '));
                if (isNaN(anoLivro) || anoLivro <= 0) {
                    alert('UM ANO VÁLIDO')
                }
            } while (isNaN(anoLivro) || anoLivro <= 0);

            do {
                autorLivro = prompt('Digite o nome do Autor: ');
                if (autorLivro === null || autorLivro.trim() === '') {
                    alert('UM AUTOR VÁLIDO')
                }
            } while (autorLivro === null || autorLivro.trim() === '');

            do {
                situacaoLivro = prompt('O livro está (Disponível ou Emprestado): ');
                if (situacaoLivro !== null) {
                    situacaoLivro = situacaoLivro.trim().toLowerCase();

                    if (situacaoLivro === 'disponivel') {
                        situacaoLivro = 'Disponível';
                    }
                    if (situacaoLivro === 'emprestado') {
                        situacaoLivro = 'Emprestado';
                    }
                }

                if (situacaoLivro !== 'Disponível' && situacaoLivro !== 'Emprestado') {
                    alert('Digite apenas:\n' + 'Disponível ou Emprestado');
                }
            } while (situacaoLivro !== 'Disponível' && situacaoLivro !== 'Emprestado');

            console.log(cadastro(nomeLivro, anoLivro, autorLivro, situacaoLivro));
            alert('Livro Cadastrado com sucesso')
            break;

        case 2:
            console.clear();
            console.log(listar());
            break;

        case 3:
            console.clear();
            let termoBusca = prompt('Digite um termo:');
            console.log('Resultado da Busca \n\n');
            console.log(buscar(termoBusca));
            break;

        case 4:
            console.log('Sistema Encerrado');
            break;

        default:
            console.log('Opção Inválida');
            break;
    }
} while (opcao !== 4);