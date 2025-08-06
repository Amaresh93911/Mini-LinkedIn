// Utils
function getUser() {
  return JSON.parse(localStorage.getItem('currentUser'));
}
function saveUser(user) {
  localStorage.setItem('currentUser', JSON.stringify(user));
}
function logout() {
  localStorage.removeItem('currentUser');
  window.location.href = 'login.html';
}

// Register
document.getElementById('registerForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const user = {
    name: regName.value,
    email: regEmail.value,
    password: regPassword.value,
    bio: regBio.value
  };
  localStorage.setItem(user.email, JSON.stringify(user));
  alert('Registered successfully!');
  window.location.href = 'login.html';
});

// Login
document.getElementById('loginForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const email = loginEmail.value;
  const password = loginPassword.value;
  const user = JSON.parse(localStorage.getItem(email));
  if (user && user.password === password) {
    saveUser(user);
    window.location.href = 'index.html';
  } else {
    alert('Invalid credentials');
  }
});

// Profile
if (document.getElementById('profileInfo')) {
  const user = getUser();
  if (!user) window.location.href = 'login.html';
  profileInfo.innerHTML = `
    <p><strong>Name:</strong> ${user.name}</p>
    <p><strong>Email:</strong> ${user.email}</p>
    <p><strong>Bio:</strong> ${user.bio}</p>
  `;
}

// Post creation & Feed
document.getElementById('postForm')?.addEventListener('submit', e => {
  e.preventDefault();
  const content = postContent.value.trim();
  if (!content) return;
  const posts = JSON.parse(localStorage.getItem('posts') || '[]');
  const user = getUser();
  posts.unshift({
    author: user.name,
    content,
    time: new Date().toLocaleString()
  });
  localStorage.setItem('posts', JSON.stringify(posts));
  postContent.value = '';
  loadPosts();
});

function loadPosts() {
  const container = document.getElementById('postsContainer');
  if (!container) return;
  const posts = JSON.parse(localStorage.getItem('posts') || '[]');
  container.innerHTML = posts.map(p => `
    <div class="post">
      <p>${p.content}</p>
      <small>By ${p.author} | ${p.time}</small>
    </div>
  `).join('');
}
loadPosts();
