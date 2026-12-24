// API client для работы с аутентификацией

export const API_URL = import.meta.env.VITE_API_URL || '/api'

// Регистрация нового пользователя
export async function registerUser(userData) {
  const response = await fetch(`${API_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      password: userData.password,
      organization: userData.organization || null
    })
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.message || 'Ошибка регистрации')
  }

  return data
}

// Вход в систему
export async function loginUser(email, password, rememberMe = false) {
  const response = await fetch(`${API_URL}/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      email,
      password,
      rememberMe
    })
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.message || 'Ошибка входа')
  }

  return data
}

// Получить информацию о пользователе
export async function getUserInfo(userId, token) {
  const response = await fetch(`${API_URL}/user/${userId}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    }
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.message || 'Ошибка получения информации')
  }

  return data
}

// Выход из системы
export async function logoutUser() {
  const response = await fetch(`${API_URL}/logout`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    }
  })

  const data = await response.json()
  
  if (!response.ok) {
    throw new Error(data.message || 'Ошибка выхода')
  }

  return data
}

// Пример использования в компоненте:
/*
<script setup>
import { ref } from 'vue'
import { loginUser, registerUser } from '@/api/auth'

const email = ref('')
const password = ref('')

const handleLogin = async () => {
  try {
    const response = await loginUser(email.value, password.value, true)
    console.log('Вход успешен:', response.user)
    localStorage.setItem('user', JSON.stringify(response.user))
  } catch (error) {
    console.error('Ошибка:', error.message)
  }
}
</script>
*/
