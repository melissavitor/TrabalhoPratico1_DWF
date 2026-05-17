const artistas = [
    {
        id: 1,
        nome: "Bad Bunny",
        genero: "Reggaeton / Latin",
        pais: "Porto Rico",
        streams: "18 bilhões",
        imagem: "https://i.scdn.co/image/ab6761610000e5eb81f47f44084e0a09b5f0fa13",
        descricao: "Benito Antonio Martínez Ocasio, o Bad Bunny, é um dos artistas latinos mais ouvidos do mundo. Mistura reggaeton, trap latino e experimentações sonoras únicas que transcendem fronteiras culturais.",
        seguidores: "45 milhões",
        ativo: "2016 - presente",
        albuns: [
            { id: 1, titulo: "Un Verano Sin Ti", ano: 2022, imagem: "https://i.scdn.co/image/ab67616d0000b27349d694203245f241a1bcaa72", descricao: "Álbum que dominou o verão mundial de 2022." },
            { id: 2, titulo: "El Último Tour Del Mundo", ano: 2020, imagem: "https://i.scdn.co/image/ab67616d0000b273005ee342f4eef2cc6e8436ab", descricao: "Primeiro álbum de trap em chegar ao #1 da Billboard." },
            { id: 3, titulo: "YHLQMDLG", ano: 2020, imagem: "https://i.scdn.co/image/ab67616d0000b273548f7ec52da7313de0c5e4a0", descricao: "Um dos álbuns latinos mais rápidos a alcançar 1 bilhão de streams." },
            { id: 4, titulo: "X 100pre", ano: 2018, imagem: "https://i.scdn.co/image/ab67616d0000b273519266cd05491a5b5bc22d1e", descricao: "Álbum de estreia que consolidou seu estilo único." }
        ]
    },
    {
        id: 2,
        nome: "Taylor Swift",
        genero: "Pop / Folk",
        pais: "Estados Unidos",
        streams: "22 bilhões",
        imagem: "https://image-cdn-ak.spotifycdn.com/image/ab67706c0000da8450c3581c282b1b2871248e85",
        descricao: "Taylor Swift é uma das artistas mais influentes da história da música. Com múltiplas reinvenções de estilo, conquistou gerações diferentes de fãs ao redor do mundo com letras autobiográficas poderosas.",
        seguidores: "92 milhões",
        ativo: "2004 - presente",
        albuns: [
            { id: 1, titulo: "Midnights", ano: 2022, imagem: "https://i.scdn.co/image/ab67616d0000b273bb54dde68cd23e2a268ae0f5", descricao: "Álbum que quebrou recordes do Spotify no lançamento." },
            { id: 2, titulo: "Folklore", ano: 2020, imagem: "https://i.scdn.co/image/ab67616d0000b27395f754318336a07e85ec59bc", descricao: "Virada artística aclamada pela crítica, venceu o Grammy de álbum do ano." },
            { id: 3, titulo: "1989", ano: 2014, imagem: "https://i.scdn.co/image/ab67616d0000b2739abdf14e6058bd3903686148", descricao: "Marco da transição definitiva para o pop." },
            { id: 4, titulo: "Speak Now", ano: 2010, imagem: "https://i.scdn.co/image/ab67616d0000b273e11a75a2f2ff39cec788a015", descricao: "Primeiro álbum composto inteiramente por ela." }
        ]
    },
    {
        id: 3,
        nome: "The Weeknd",
        genero: "Pop / R&B",
        pais: "Canadá",
        streams: "20 bilhões",
        imagem: "https://i.scdn.co/image/ab6761610000e5ebc1719ac9e6a75c1c25835018",
        descricao: "Abel Makkonen Tesfaye revolucionou o R&B moderno com sua voz única e produções sombrias e cinematográficas. Um dos maiores nomes da música contemporânea com uma estética visual inconfundível.",
        seguidores: "58 milhões",
        ativo: "2010 - presente",
        albuns: [
            { id: 1, titulo: "After Hours", ano: 2020, imagem: "https://i.scdn.co/image/ab67616d0000b2738863bc11d2aa12b54f5aeb36", descricao: "Contém Blinding Lights, uma das músicas mais ouvidas da história." },
            { id: 2, titulo: "Starboy", ano: 2016, imagem: "https://i.scdn.co/image/ab67616d0000b2734718e2b124f79258be7bc452", descricao: "Colaboração icônica com Daft Punk na faixa-título." },
            { id: 3, titulo: "Dawn FM", ano: 2022, imagem: "https://i.scdn.co/image/ab67616d0000b2734ab2520c2c77a1d66b9ee21d", descricao: "Conceito de rádio noturna com sonoridade dos anos 80." },
            { id: 4, titulo: "Beauty Behind the Madness", ano: 2015, imagem: "https://i.scdn.co/image/ab67616d0000b2737fcead687e99583072cc217b", descricao: "Álbum que o catapultou ao mainstream mundial." }
        ]
    },
    {
        id: 4,
        nome: "Drake",
        genero: "Hip-hop / R&B",
        pais: "Canadá",
        streams: "21 bilhões",
        imagem: "https://i.scdn.co/image/ab6775700000ee8570dd928d108eab4eba7caf3b",
        descricao: "Aubrey Drake Graham é um dos rappers mais bem-sucedidos de todos os tempos. Dominou as paradas musicais por mais de uma década com seu estilo que mistura rap introspectivo e R&B melódico.",
        seguidores: "71 milhões",
        ativo: "2006 - presente",
        albuns: [
            { id: 1, titulo: "Certified Lover Boy", ano: 2021, imagem: "https://i.scdn.co/image/ab67616d0000b273cd945b4e3de57edd28481a3f", descricao: "Estreou no #1 em mais de 30 países simultaneamente." },
            { id: 2, titulo: "Scorpion", ano: 2018, imagem: "https://i.scdn.co/image/ab67616d0000b273f907de96b9a4fbc04accc0d5", descricao: "Álbum duplo com mais de 25 faixas que dominou o streaming." },
            { id: 3, titulo: "Views", ano: 2016, imagem: "https://i.scdn.co/image/ab67616d0000b2739416ed64daf84936d89e671c", descricao: "Um dos álbuns de rap mais vendidos da década." },
            { id: 4, titulo: "Take Care", ano: 2011, imagem: "https://i.scdn.co/image/ab67616d0000b273ac0c2daf1867b0d86cca74be", descricao: "Venceu o Grammy de melhor álbum de rap." }
        ]
    },
    {
        id: 5,
        nome: "Billie Eilish",
        genero: "Pop / Alternativo",
        pais: "Estados Unidos",
        streams: "17 bilhões",
        imagem: "https://i.scdn.co/image/ab6761610000e5eb4a21b4760d2ecb7b0dcdc8da",
        descricao: "Billie Eilish se tornou famosa ainda adolescente e redefiniu o pop moderno. Suas letras introspectivas e produções minimalistas criadas com o irmão Finneas conquistaram uma geração inteira.",
        seguidores: "67 milhões",
        ativo: "2015 - presente",
        albuns: [
            { id: 1, titulo: "Hit Me Hard and Soft", ano: 2024, imagem: "https://i.scdn.co/image/ab67616d0000b27371d62ea7ea8a5be92d3c1f62", descricao: "Álbum mais maduro e coeso da carreira, aclamado unanimemente." },
            { id: 2, titulo: "Happier Than Ever", ano: 2021, imagem: "https://i.scdn.co/image/ab67616d0000b2732a038d3bf875d23e4aeaa84e", descricao: "Exploração de temas de fama, relacionamentos e autoconhecimento." },
            { id: 3, titulo: "When We All Fall Asleep...", ano: 2019, imagem: "https://i.scdn.co/image/ab67616d0000b27350a3147b4edd7701a876c6ce", descricao: "Álbum de estreia que varreu o Grammy com 5 categorias principais." },
            { id: 4, titulo: "dont smile at me", ano: 2017, imagem: "https://i.scdn.co/image/ab67616d0000b273a9f6c04ba168640b48aa5795", descricao: "EP de estreia gravado no quarto de casa com o irmão." }
        ]
    },
    {
        id: 6,
        nome: "Ed Sheeran",
        genero: "Pop / Folk",
        pais: "Reino Unido",
        streams: "19 bilhões",
        imagem: "https://i.scdn.co/image/ab6761610000e5ebd55c95ad400aed87da52daec",
        descricao: "Edward Christopher Sheeran é um dos cantores e compositores mais bem-sucedidos do mundo. Conhecido por sua habilidade com o violão e letras emotivas, mistura pop, folk e soul de forma singular.",
        seguidores: "55 milhões",
        ativo: "2004 - presente",
        albuns: [
            { id: 1, titulo: "÷ (Divide)", ano: 2017, imagem: "https://i.scdn.co/image/ab67616d00001e02ba5db46f4b838ef6027e6f96", descricao: "Contém Shape of You, uma das músicas mais tocadas da história." },
            { id: 2, titulo: "= (Equals)", ano: 2021, imagem: "https://i.scdn.co/image/ab67616d0000b273dc806722f6802a8ea9953c89", descricao: "Álbum de maturidade marcado pelo nascimento da filha." },
            { id: 3, titulo: "× (Multiply)", ano: 2014, imagem: "https://i.scdn.co/image/ab67616d0000b27313b3e37318a0c247b550bccd", descricao: "Thinking Out Loud lhe rendeu o Grammy de música do ano." },
            { id: 4, titulo: "+ (Plus)", ano: 2011, imagem: "https://i.scdn.co/image/ab67616d0000b2736567a393a964a845a89b7f70", descricao: "Álbum de estreia gravado de forma independente." }
        ]
    }
];

// CARROSSEL — Seção de destaque da home

function gerarCarrossel() {
    const container = document.getElementById("carrossel-artistas");
    if (!container) return;

    const indicators = artistas.map((artista, index) => `
        <button type="button"
                data-bs-target="#carrosselPrincipal"
                data-bs-slide-to="${index}"
                ${index === 0 ? 'class="active" aria-current="true"' : ''}
                aria-label="${artista.nome}">
        </button>
    `).join("");

    // cada slide tem foto, nome e botão de acesso
    const slides = artistas.map((artista, index) => `
        <div class="carousel-item ${index === 0 ? "active" : ""}">
            <img src="${artista.imagem}" class="d-block w-100 carrossel-img" alt="${artista.nome}">
            <div class="carousel-caption">
                <p class="carrossel-genero">${artista.genero}</p>
                <h3 class="carrossel-nome">${artista.nome}</h3>
                <a href="detalhes.html?id=${artista.id}" class="btn-sobre">Ver detalhes</a>
            </div>
        </div>
    `).join("");

    container.innerHTML = `
        <div id="carrosselPrincipal" class="carousel slide" data-bs-ride="carousel">
            <div class="carousel-indicators">${indicators}</div>
            <div class="carousel-inner rounded">${slides}</div>
            <button class="carousel-control-prev" type="button" data-bs-target="#carrosselPrincipal" data-bs-slide="prev">
                <span class="carousel-control-prev-icon"></span>
                <span class="visually-hidden">Anterior</span>
            </button>
            <button class="carousel-control-next" type="button" data-bs-target="#carrosselPrincipal" data-bs-slide="next">
                <span class="carousel-control-next-icon"></span>
                <span class="visually-hidden">Próximo</span>
            </button>
        </div>
    `;
}

// CARDS DE ARTISTAS 

function gerarCardsArtistas() {
    const container = document.getElementById("lista-artistas");
    if (!container) return;

    container.innerHTML = artistas.map(artista => `
        <div class="col">
            <article class="card-artista h-100">
                <img src="${artista.imagem}" class="card-artista-img" alt="${artista.nome}">
                <div class="card-artista-body">
                    <h3>${artista.nome}</h3>
                    <p class="genero-tag">${artista.genero}</p>
                    <p class="pais-tag">${artista.pais}</p>
                    <a href="detalhes.html?id=${artista.id}" class="btn-sobre">Ver detalhes</a>
                </div>
            </article>
        </div>
    `).join("");
}

// PÁGINA DE DETALHES

function carregarDetalhes() {
    const container = document.getElementById("area-detalhes");
    if (!container) return;

    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get("id"));

    const artista = artistas.find(a => a.id === id);

    if (!artista) {
        container.innerHTML = `<p class="text-white text-center mt-5">Artista não encontrado.</p>`;
        return;
    }

    container.innerHTML = `
        <!-- Seção 1: informações gerais -->
        <section class="secao-info-geral">
            <div class="detalhe-card">
                <img src="${artista.imagem}" alt="${artista.nome}" class="detalhe-imagem">
                <div class="detalhe-info">
                    <h2>${artista.nome}</h2>
                    <ul class="lista-atributos">
                        <li><span class="atributo-label">Gênero</span><span>${artista.genero}</span></li>
                        <li><span class="atributo-label">País</span><span>${artista.pais}</span></li>
                        <li><span class="atributo-label">Ativo</span><span>${artista.ativo}</span></li>
                        <li><span class="atributo-label">Seguidores</span><span>${artista.seguidores}</span></li>
                        <li><span class="atributo-label">Streams totais</span><span>${artista.streams}</span></li>
                    </ul>
                    <p class="detalhe-descricao">${artista.descricao}</p>
                    <a href="index.html" class="btn-sobre">← Voltar</a>
                </div>
            </div>
        </section>

        <!-- Seção 2: álbuns associados (entidade secundária) -->
        <section class="secao-albuns-associados">
            <h2 class="titulo-secao">Álbuns de ${artista.nome}</h2>
            <div class="row row-cols-2 row-cols-md-4 g-4">
                ${artista.albuns.map(album => `
                    <div class="col">
                        <article class="card-album-detalhe">
                            <img src="${album.imagem}" alt="${album.titulo}" class="album-foto">
                            <div class="album-detalhe-info">
                                <h4>${album.titulo}</h4>
                                <span class="album-ano">${album.ano}</span>
                                <p>${album.descricao}</p>
                            </div>
                        </article>
                    </div>
                `).join("")}
            </div>
        </section>
    `;
}

// inicialização

document.addEventListener("DOMContentLoaded", function () {
    gerarCarrossel();
    gerarCardsArtistas();
    carregarDetalhes();
});