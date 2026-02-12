const postId = new URLSearchParams(window.location.search).get('id');
const userId = localStorage.getItem('userId');
const username = localStorage.getItem('username');

fetch(`http://localhost:8080/api/posts/${postId}`)
    .then(r => r.json())
    .then(p => {
        document.getElementById('post').innerHTML = `
            <h2>${p.title}</h2>
            <p>${p.content}</p>
            <small>${p.authorUsername}</small>
        `;
    });

function loadComments() {
    fetch(`http://localhost:8080/api/comments/post/${postId}`)
        .then(r => r.json())
        .then(comments => {
            const div = document.getElementById('comments');
            div.innerHTML = '';
            comments.forEach(c => {
                div.innerHTML += `
                    <div class="comment">
                        <p>${c.text}</p>
                        <small>${c.username}</small>
                        ${c.userId === userId ?
                            `<button onclick="deleteComment('${c.id}')">Удалить</button>` : ''}
                    </div>
                `;
            });
        });
}

function addComment() {
    fetch('http://localhost:8080/api/comments', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({
            postId,
            userId,
            username,
            text: commentText.value
        })
    }).then(() => {
        commentText.value = '';
        loadComments();
    });
}

function deleteComment(id) {
    fetch(`http://localhost:8080/api/comments/${id}`, {method: 'DELETE'})
        .then(loadComments);
}

loadComments();