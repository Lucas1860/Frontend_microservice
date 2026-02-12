const params = new URLSearchParams(window.location.search);
const postId = params.get('id');

if (postId) {
    fetch(`http://localhost:8080/api/posts/${postId}`)
        .then(r => r.json())
        .then(post => {
            document.getElementById('title').value = post.title;
            document.getElementById('content').value = post.content;
        });
}

function savePost() {
    const userId = localStorage.getItem('userId');
    const username = localStorage.getItem('username');

    const post = {
        title: title.value,
        content: content.value,
        authorId: userId,
        authorUsername: username
    };

    fetch(`http://localhost:8080/api/posts${postId ? '/' + postId : ''}`, {
        method: postId ? 'PUT' : 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(post)
    }).then(() => window.location.href = 'index.html');
}