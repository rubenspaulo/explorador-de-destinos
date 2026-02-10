interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

const postagens = document.getElementById("postagens") as HTMLElement;
const listaFavoritos = document.getElementById("ul-el") as HTMLUListElement;

function pegarFavoritos(): number[] {
  const salvos = localStorage.getItem("favoritos");
  return salvos ? JSON.parse(salvos) : [];
}

function salvarFavoritos(ids: number[]) {
  localStorage.setItem("favoritos", JSON.stringify(ids));
}

function adicionarFavorito(id: number) {
  const ids = pegarFavoritos();
  if (!ids.includes(id)) {
    ids.push(id);
  }
  salvarFavoritos(ids);
}

function removerFavorito(id: number) {
  const ids = pegarFavoritos();
  const filtrado = ids.filter((x) => x !== id);
  salvarFavoritos(filtrado);
}

function sortearIds(): number[] {
  const lista: number[] = [];
  while (lista.length < 5) {
    const n = Math.floor(Math.random() * 100) + 1;
    if (!lista.includes(n)) {
      lista.push(n);
    }
  }
  return lista;
}

async function buscarPosts(ids: number[]): Promise<Post[]> {
  const params = ids.map((id) => `id=${id}`).join("&");
  const resposta = await fetch(
    `https://jsonplaceholder.typicode.com/posts?${params}`,
  );
  return resposta.json();
}

function mostrarPosts(posts: Post[]): void {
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

function mostrarFavoritos(postsFavoritos: Post[]): void {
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

async function carregarPosts() {
  try {
    postagens.innerHTML = "<article><p>⏳ Carregando...</p><article>";
    const ids = sortearIds();
    const posts = await buscarPosts(ids);
    mostrarPosts(posts);
  } catch (erro) {
    console.error(erro);
    postagens.innerHTML =
      "<p>Erro ao carregar os posts. Recarregue a página.</p>";
  }
}

async function carregarFavoritos() {
  try {
    listaFavoritos.innerHTML = "<li>⏳ Carregando...</li>";

    const ids = pegarFavoritos();
    if (ids.length === 0) {
      mostrarFavoritos([]);
      return;
    }

    const favs = await buscarPosts(ids);
    mostrarFavoritos(favs);
  } catch (erro) {
    console.error(erro);
    listaFavoritos.innerHTML = "<li>Erro ao carregar favoritos.</li>";
  }
}

carregarPosts();
carregarFavoritos();
