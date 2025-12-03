// === SIMPLE LOCAL STORAGE USER SYSTEM ===

// SIGN UP
const signupSection = document.querySelector('#signup form');
signupSection?.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = signupSection.querySelector('input[type="text"]').value;
    const email = signupSection.querySelector('input[type="email"]').value;
    const password = signupSection.querySelector('input[type="password"]').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const userExists = users.find(u => u.email === email);
    if (userExists) {
        alert('Email นี้ถูกใช้สมัครไปแล้ว');
        return;
    }

    users.push({ name, email, password });
    localStorage.setItem('users', JSON.stringify(users));

    alert('สมัครสมาชิกสำเร็จ!');
    signupSection.reset();
});

// LOGIN
const loginSection = document.querySelector('#login form');
loginSection?.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = loginSection.querySelector('input[type="email"]').value;
    const password = loginSection.querySelector('input[type="password"]').value;

    const users = JSON.parse(localStorage.getItem('users') || '[]');

    const user = users.find(u => u.email === email && u.password === password);

    if (!user) {
        alert('อีเมลหรือรหัสผ่านไม่ถูกต้อง');
        return;
    }

    localStorage.setItem('loggedInUser', JSON.stringify(user));

    alert('เข้าสู่ระบบสำเร็จ!');
    loginSection.reset();
});

// ==== DYNAMIC NAVBAR LOGIN STATE ====
const loginLink = document.querySelector('a[href="#login"]');
const signupLink = document.querySelector('a[href="#signup"]');
const navbar = document.querySelector('.navbar');

function updateNavbar() {
    const user = JSON.parse(localStorage.getItem('loggedInUser'));

    if (user) {
        loginLink.style.display = 'none';
        signupLink.style.display = 'none';

        const userLabel = document.createElement('span');
        userLabel.textContent = `Hi, ${user.name}`;
        userLabel.classList.add('user-label');

        const logoutBtn = document.createElement('button');
        logoutBtn.textContent = 'Logout';
        logoutBtn.classList.add('logout-btn');

        logoutBtn.onclick = () => {
            localStorage.removeItem('loggedInUser');
            location.reload();
        };

        navbar.appendChild(userLabel);
        navbar.appendChild(logoutBtn);
    }
}

updateNavbar();

// === SIMPLE ADD TO CART ===
let cart = JSON.parse(localStorage.getItem('cart') || '[]');

const productButtons = document.querySelectorAll('.product-card button');
productButtons.forEach((btn, index) => {
    btn.addEventListener('click', () => {
        cart.push({ productId: index + 1, qty: 1 });
        localStorage.setItem('cart', JSON.stringify(cart));
        alert('เพิ่มสินค้าลงตะกร้าสำเร็จ!');
    });
});

// === HERO BUTTON ===
const heroBtn = document.querySelector('.hero button');
heroBtn?.addEventListener('click', () => {
    document.querySelector('#products').scrollIntoView({ behavior: 'smooth' });
});
