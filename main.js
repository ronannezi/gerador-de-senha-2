const passwordDisplay = document.getElementById('password');
const strengthText = document.getElementById('strength-text');

function generatePassword() {
  const length = parseInt(document.getElementById('length').value);
  const upper = document.getElementById('upper').checked;
  const lower = document.getElementById('lower').checked;
  const numbers = document.getElementById('numbers').checked;
  const symbols = document.getElementById('symbols').checked;

  let chars = '';
  if (lower) chars += 'abcdefghijklmnopqrstuvwxyz';
  if (upper) chars += 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  if (numbers) chars += '0123456789';
  if (symbols) chars += '!@#$%^&*()_+-=[]{}|;:,.<>?';

  if (chars === '') {
    alert('Por favor, selecione pelo menos uma opção!');
    return;
  }

  let password = '';
  for (let i = 0; i < length; i++) {
    password += chars[Math.floor(Math.random() * chars.length)];
  }

  passwordDisplay.textContent = password;
  updateStrength(password);
}

function updateLength(value) {
  document.getElementById('lengthValue').textContent = value;
}

function copyPassword() {
  const password = passwordDisplay.textContent;
  
  if (password === 'Sua senha aparecerá aqui') {
    alert('Gere uma senha primeiro!');
    return;
  }

  navigator.clipboard.writeText(password).then(() => {
    alert('✅ Senha copiada para a área de transferência!');
  });
}

function updateStrength(password) {
  const length = password.length;
  
  if (length >= 18) {
    strengthText.textContent = "Muito Forte";
    strengthText.style.color = "#00ff88";
  } else if (length >= 14) {
    strengthText.textContent = "Forte";
    strengthText.style.color = "#aaff00";
  } else if (length >= 10) {
    strengthText.textContent = "Média";
    strengthText.style.color = "#ffcc00";
  } else {
    strengthText.textContent = "Fraca";
    strengthText.style.color = "#ff4444";
  }
}

// Gerar senha automática ao carregar
window.onload = generatePassword;