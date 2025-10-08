// src/components/Navbar.tsx

import React, { useState, useRef, useEffect } from 'react'
// 1. useNavigate foi adicionado aqui
import { Link, useNavigate } from 'react-router-dom'
import '../styles/Navbar.css'
import {
  FaBell,
  FaCommentDots,
  FaSearch,
  FaChevronDown,
} from 'react-icons/fa'
import { useAuth } from '../hooks/useAuth'

// Hook customizado para detectar cliques fora do menu
function useOutsideAlerter(ref, callback) {
  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        callback()
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [ref, callback])
}

export function Navbar() {
  // 2. O hook useNavigate é inicializado aqui
  const navigate = useNavigate()
  
  const { user, logout } = useAuth()

  const [isDropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  useOutsideAlerter(dropdownRef, () => setDropdownOpen(false))

  // 3. A função handleLogout foi atualizada
  const handleLogout = () => {
    // Chame a função de logout do seu hook de autenticação.
    // Ela deve ser responsável por limpar o token do usuário.
    // logout(); 
    
    console.log('Usuário deslogado! Redirecionando para a tela de login...')
    
    // Redireciona o usuário para a página de login
    navigate('/login')
  }

  const navLinks = [
    { to: '/dashboard', label: 'Dashboard' },
    { to: '/minha-colecao', label: 'Minha Coleção' },
    { to: '/lista-desejos', label: 'Lista de Desejos' },
    { to: '/buscar', label: 'Buscar' },
  ]

  const userMock = {
    name: user?.nome || 'Maria Silva',
    avatarUrl: user?.avatarUrl || 'https://via.placeholder.com/40', // Placeholder
  }

  return (
    <nav className="navbar-container">
      <div className="navbar-logo">
        <Link to="/">TrocaHQ</Link>
      </div>

      <div className="navbar-links-main">
        {navLinks.map((link) => (
          <Link key={link.to} to={link.to} className="nav-link-item">
            {link.label}
          </Link>
        ))}
      </div>

      <div className="navbar-user-actions">
        <div className="action-icons">
          <FaBell className="action-icon" size={20} />
          <FaCommentDots className="action-icon" size={20} />
          <FaSearch className="action-icon search-icon" size={20} />
        </div>

        <div className="user-menu" ref={dropdownRef}>
          <div
            className="user-profile"
            onClick={() => setDropdownOpen(!isDropdownOpen)}
          >
            <img
              src={userMock.avatarUrl}
              alt={userMock.name}
              className="user-avatar-small"
            />
            <span className="user-name-label">{userMock.name}</span>
            <FaChevronDown
              className={`arrow-icon ${isDropdownOpen ? 'open' : ''}`}
            />
          </div>

          {isDropdownOpen && (
            <ul className="dropdown-menu">
              <li>
                <Link to="/perfil">Meu Perfil</Link>
              </li>
              <li>
                <Link to="/configuracoes">Configurações</Link>
              </li>
              <li className="separator"></li>
              <li>
                <button onClick={handleLogout} className="logout-button">
                  Sair da conta
                </button>
              </li>
            </ul>
          )}
        </div>
      </div>
    </nav>
  )
}