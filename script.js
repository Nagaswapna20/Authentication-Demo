const authForm = document.getElementById('authForm');
const message = document.getElementById('message');
const formTitle = document.getElementById('formTitle');
const switchLink = document.getElementById('switchLink');
let isLogin = true;
// Mock DB for demo
const usersDB = [];
switchLink.addEventListener('click', () => {
  isLogin = !isLogin;
  if (isLogin) {
    formTitle.textContent = "Login";
    switchLink.textContent = "Don't have an account? Sign Up";
    authForm.querySelector('button').textContent = "Login";
  } else {
    formTitle.textContent = "Sign Up";
    switchLink.textContent = "Already have an account? Login";
    authForm.querySelector('button').textContent = "Sign Up";
  }
  message.textContent = "";
  authForm.reset();
});
authForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = document.getElementById('username').value.trim();
  const password = document.getElementById('password').value.trim();
  if (isLogin) {
    const user = usersDB.find(u => u.username === username && u.password === password);
    if (user) {
      message.style.color = 'green';
      message.textContent = `Welcome back, ${username}! ✅`;
    } else {
      message.style.color = 'red';
      message.textContent = 'Invalid username or password ❌';
    }
  } else {
    if (usersDB.find(u => u.username === username)) {
      message.style.color = 'red';
      message.textContent = 'Username already exists ❌';
    } else {
      usersDB.push({ username, password });
      message.style.color = 'green';
      message.textContent = `Account created for ${username}! ✅`;
      setTimeout(() => {
        switchLink.click(); // switch back to login
      }, 1500);
    }
  }
  authForm.reset();
});
