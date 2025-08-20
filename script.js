// Slideshow functionality
const slideshow = document.querySelector(".slides");

// Pause animation on hover
slideshow.addEventListener("mouseover", () => {
  slideshow.style.animationPlayState = "paused";
});

slideshow.addEventListener("mouseout", () => {
  slideshow.style.animationPlayState = "running";
});

// Form handling
document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    const registerForm = document.getElementById('registerForm');

    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});

// Login handler
function handleLogin(e) {
    e.preventDefault();
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    const role = e.target.querySelector('.role-select').value;

    // Check if user exists
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.email === email && u.password === password && u.role === role);

    if (user) {
        // Store logged in user
        localStorage.setItem('currentUser', JSON.stringify(user));
        // Redirect to profile page
        window.location.href = 'profile.html';
    } else {
        alert('Invalid credentials or user not found!');
    }
}

// Registration handler
function handleRegister(e) {
    e.preventDefault();
    const name = e.target.querySelector('input[type="text"]').value;
    const email = e.target.querySelector('input[type="email"]').value;
    const password = e.target.querySelector('input[type="password"]').value;
    const confirmPassword = e.target.querySelectorAll('input[type="password"]')[1].value;
    const role = e.target.querySelector('.role-select').value;

    if (password !== confirmPassword) {
        alert('Passwords do not match!');
        return;
    }

    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');

    // Check if user already exists
    if (users.some(user => user.email === email)) {
        alert('User already exists with this email!');
        return;
    }

    // Add new user
    const newUser = {
        id: Date.now(),
        name,
        email,
        password,
        role,
        bio: '',
        skills: [],
        experience: []
    };

    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    alert('Registration successful! Please login.');
    
    // Switch to login tab
    showTab('login');
}

// Tab switching functionality
function showTab(tabName) {
  // Update tab buttons
  const tabs = document.querySelectorAll('.tab-btn');
  tabs.forEach(tab => {
    tab.classList.remove('active');
    if(tab.textContent.toLowerCase().includes(tabName)) {
      tab.classList.add('active');
    }
  });

  // Update form visibility
  const forms = document.querySelectorAll('.form-section');
  forms.forEach(form => {
    form.classList.remove('active');
  });
  
  const activeForm = tabName === 'login' ? document.getElementById('loginForm') : document.getElementById('registerForm');
  activeForm.classList.add('active');
}

// Form submission handling
document.getElementById('loginForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const role = this.querySelector('.role-select').value;
  console.log('Login attempt as:', role);
  // Add your login logic here
});

document.getElementById('registerForm').addEventListener('submit', function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  const role = this.querySelector('.role-select').value;
  console.log('Registration attempt as:', role);
  // Add your registration logic here
});
