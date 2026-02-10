"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
const postagens = document.getElementById("postagens");
const listaFavoritos = document.getElementById("ul-el");
function pegarFavoritos() {
    const salvos = localStorage.getItem("favoritos");
    return salvos ? JSON.parse(salvos) : [];
}
function salvarFavoritos(ids) {
    localStorage.setItem("favoritos", JSON.stringify(ids));
}
function adicionarFavorito(id) {
    const ids = pegarFavoritos();
    if (!ids.includes(id)) {
        ids.push(id);
    }
    salvarFavoritos(ids);
}
function removerFavorito(id) {
    const ids = pegarFavoritos();
    const filtrado = ids.filter((x) => x !== id);
    salvarFavoritos(filtrado);
}
function sortearIds() {
    const lista = [];
    while (lista.length < 5) {
        const n = Math.floor(Math.random() * 100) + 1;
        if (!lista.includes(n)) {
            lista.push(n);
        }
    }
    return lista;
}
function buscarPosts(ids) {
    return __awaiter(this, void 0, void 0, function* () {
        const params = ids.map((id) => `id=${id}`).join("&");
        const resposta = yield fetch(`https://jsonplaceholder.typicode.com/posts?${params}`);
        return resposta.json();
    });
}
function mostrarPosts(posts) {
    postagens.innerHTML = "";
    posts.forEach((post) => {
        const artigo = document.createElement("article");
        const estrela = document.createElement("span");
        estrela.textContent = "⭐";
        estrela.className = "estrela";
        estrela.addEventListener("click", () => {
            adicionarFavorito(post.id);
            carregarFavoritos();
        });
        const titulo = document.createElement("h3");
        titulo.appendChild(estrela);
        titulo.appendChild(document.createTextNode(post.title));
        const texto = document.createElement("p");
        texto.textContent = post.body;
        artigo.appendChild(titulo);
        artigo.appendChild(texto);
        postagens.appendChild(artigo);
    });
}
function mostrarFavoritos(postsFavoritos) {
    listaFavoritos.innerHTML = "";
    if (!postsFavoritos || postsFavoritos.length === 0) {
        const li = document.createElement("li");
        li.textContent = "Nenhum favorito ainda.";
        listaFavoritos.appendChild(li);
        return;
    }
    postsFavoritos.forEach((fav) => {
        const li = document.createElement("li");
        const btn = document.createElement("button");
        btn.textContent = "❌";
        btn.addEventListener("click", () => {
            removerFavorito(fav.id);
            carregarFavoritos();
        });
        const titulo = document.createElement("span");
        titulo.textContent = fav.title;
        li.appendChild(btn);
        li.appendChild(document.createTextNode(" "));
        li.appendChild(titulo);
        listaFavoritos.appendChild(li);
    });
}
function carregarPosts() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            postagens.innerHTML = "<article><p>⏳ Carregando...</p><article>";
            const ids = sortearIds();
            const posts = yield buscarPosts(ids);
            mostrarPosts(posts);
        }
        catch (erro) {
            console.error(erro);
            postagens.innerHTML =
                "<p>Erro ao carregar os posts. Recarregue a página.</p>";
        }
    });
}
function carregarFavoritos() {
    return __awaiter(this, void 0, void 0, function* () {
        try {
            listaFavoritos.innerHTML = "<li>⏳ Carregando...</li>";
            const ids = pegarFavoritos();
            if (ids.length === 0) {
                mostrarFavoritos([]);
                return;
            }
            const favs = yield buscarPosts(ids);
            mostrarFavoritos(favs);
        }
        catch (erro) {
            console.error(erro);
            listaFavoritos.innerHTML = "<li>Erro ao carregar favoritos.</li>";
        }
    });
}
carregarPosts();
carregarFavoritos();
//# sourceMappingURL=script.js.map