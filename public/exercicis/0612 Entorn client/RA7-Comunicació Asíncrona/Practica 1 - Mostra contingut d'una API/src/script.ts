interface APIPost {
    userId: number;
    id: number;
    title: string;
    body: string;
}

async function cargarPostsDesdeAPI() {
    const feedContainer = document.getElementById('feed');
    if (!feedContainer) return;

    feedContainer.innerHTML = '<p>Cargando posts...</p>';

    try {

        const parametrosURL = new URLSearchParams(window.location.search);

        const usuarioId = parametrosURL.get('userId') || parametrosURL.get('UserId');
     
        let urlAPI = 'https://jsonplaceholder.typicode.com/posts';

        if (usuarioId) {
            urlAPI = `https://jsonplaceholder.typicode.com/posts?userId=${usuarioId}`;
            console.log(`Buscando solo los posts del usuario: ${usuarioId}`);
        } else {
            console.log("Cargando todos los posts en orden normal...");
        }

        const respuesta = await fetch(urlAPI);

        if (!respuesta.ok) {
            throw new Error(`Error en la petición: ${respuesta.status}`);
        }

        const posts: APIPost[] = await respuesta.json();

        feedContainer.innerHTML = '';
       
        posts.forEach(post => {
            const postElement = document.createElement('div');
            postElement.className = 'post';
            const semillaAvatar = post.userId.toString();

            postElement.innerHTML = `
                <div class="avatar-container">
                    <img src="https://api.dicebear.com/7.x/adventurer/svg?seed=${semillaAvatar}" alt="Avatar Usuario ${post.userId}" class="avatar">
                </div>
                <div class="content-container">
                    <h3 class="author-name">Usuario ID: ${post.userId}</h3>
                    <p class="post-text">
                        <strong>#${post.id} - ${post.title}</strong><br><br>
                        ${post.body}
                    </p>
                    <div class="actions">
                        <svg viewBox="0 0 24 24"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"></path></svg>
                        <span class="comment-count">0</span>
                    </div>
                </div>
            `;
            feedContainer.appendChild(postElement);
        });

        if (posts.length === 0) {
            feedContainer.innerHTML = '<p>No se encontraron posts para este usuario.</p>';
        }

    } catch (error) {
        console.error("Fallo contactando con la API:", error);
        feedContainer.innerHTML = '<p>Error al cargar los datos. Revisa la consola.</p>';
    }
}

document.addEventListener('DOMContentLoaded', cargarPostsDesdeAPI);