fetch('http://localhost:8080/api/posts')
    .then(res => res.json())
    .then(posts => {
        const container = document.getElementById('posts');
        const userId = localStorage.getItem('userId');

        posts.forEach(post => {
            const div = document.createElement('div');
            div.className = 'post-item';

            div.innerHTML = `
                <h3><a href="post.html?id=${post.id}">${post.title}</a></h3>
                <p>${post.content.substring(0, 200)}...</p>
                <small>Автор: ${post.authorUsername}</small>
                ${post.authorId === userId ? `
                    <div class="post-actions">
                        <button onclick="editPost('${post.id}')">Редактировать</button>
                        <button onclick="deletePost('${post.id}')">Удалить</button>
                    </div>` : ''}
            `;
            container.appendChild(div);
        });
    });

function deletePost(id) {
    fetch(`http://localhost:8080/api/posts/${id}`, {
        method: 'DELETE'
    }).then(() => location.reload());
}

function editPost(id) {
    window.location.href = `create-post.html?id=${id}`;
}
