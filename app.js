const STORAGE_KEY = 'passwords';

// Получить список паролей
function getPasswords() {
    return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

// Сохранить список паролей
function savePasswords(passwords) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(passwords));
}

// Отрисовать список
function renderPasswords() {
    const list = document.getElementById('passwordList');
    list.innerHTML = '';

    const passwords = getPasswords();

    if (passwords.length === 0) {
        list.innerHTML = '<i>Паролей пока нет</i>';
        return;
    }

    passwords.forEach((item, index) => {
        const div = document.createElement('div');
        div.innerHTML = `
            <strong>${item.url}</strong><br>
            Логин: ${item.login}<br>
            Пароль: ${item.password}<br>
            <button onclick="deletePassword(${index})">Удалить</button>
            <hr>
        `;
        list.appendChild(div);
    });
}

// Добавить пароль
function addPassword() {
    const url = document.getElementById('url').value.trim();
    const login = document.getElementById('login').value.trim();
    const password = document.getElementById('password').value.trim();

    if (!url || !login || !password) {
        alert('Заполните все поля');
        return;
    }

    const passwords = getPasswords();
    passwords.push({ url, login, password });
    savePasswords(passwords);

    document.getElementById('url').value = '';
    document.getElementById('login').value = '';
    document.getElementById('password').value = '';

    renderPasswords();
}

// Удалить пароль
function deletePassword(index) {
    const passwords = getPasswords();
    passwords.splice(index, 1);
    savePasswords(passwords);
    renderPasswords();
}

// Генератор пароля с настраиваемой длиной
function generatePassword() {
    const length = parseInt(document.getElementById('length').value) || 12;
    const chars = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()';
    let result = '';

    for (let i = 0; i < length; i++) {
        result += chars[Math.floor(Math.random() * chars.length)];
    }

    document.getElementById('password').value = result;
}

// Кнопки + / - для изменения длины
const lengthInput = document.getElementById('length');
document.getElementById('increaseLength').addEventListener('click', () => {
    let val = parseInt(lengthInput.value) || 12;
    if (val < 32) lengthInput.value = val + 1;
});
document.getElementById('decreaseLength').addEventListener('click', () => {
    let val = parseInt(lengthInput.value) || 12;
    if (val > 6) lengthInput.value = val - 1;
});

// Навесим обработчики для кнопок
document.getElementById('generateBtn').addEventListener('click', generatePassword);
document.getElementById('saveBtn').addEventListener('click', addPassword);

// Первичная отрисовка
renderPasswords();
