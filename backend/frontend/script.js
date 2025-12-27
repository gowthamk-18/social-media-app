function createPost() {
  const content = document.getElementById("postContent").value;
  alert("Post Created: " + content);
}
const API_URL = "http://127.0.0.1:8000/api/posts/";

function createPost() {
  const content = document.getElementById("postContent").value;

  fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      content: content,
      user: 1  // temporary user id
    }),
  })
  .then(response => response.json())
  .then(data => {
    document.getElementById("postContent").value = "";
    loadPosts();
  });
}

function loadPosts() {
  fetch(API_URL)
    .then(response => response.json())
    .then(posts => {
      const postsDiv = document.getElementById("posts");
      postsDiv.innerHTML = "";

      posts.forEach(post => {
        postsDiv.innerHTML += `<p>${post.content}</p>`;
      });
    });
}

loadPosts();
