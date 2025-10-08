// src/components/Navbar.tsx

// NOVO: Adicionamos useState, useRef e useEffect
import React, { useState, useRef, useEffect } from 'react'
import { Link } from 'react-router-dom'
import '../styles/Navbar.css'
import {
  FaBell,
  FaCommentDots,
  FaSearch,
  FaChevronDown, // NOVO: Ícone da seta para o dropdown
} from 'react-icons/fa'
import { useAuth } from '../hooks/useAuth'

// NOVO: Hook customizado para detectar cliques fora do menu
function useOutsideAlerter(ref, callback) {
  useEffect(() => {
    function handleClickOutside(event) {
      if (ref.current && !ref.current.contains(event.target)) {
        callback() // Executa a função para fechar o dropdown
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [ref, callback])
}

export function Navbar() {
  const { user, logout } = useAuth() // Supondo que seu hook tenha uma função logout

  // NOVO: Estado para controlar se o dropdown está aberto ou fechado
  const [isDropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null) // NOVO: Referência para o elemento do menu

  // NOVO: Usa o hook para fechar o menu ao clicar fora
  useOutsideAlerter(dropdownRef, () => setDropdownOpen(false))

  const handleLogout = () => {
    // Chame a função de logout do seu hook de autenticação
    // logout();
    console.log('Usuário deslogado!')
    setDropdownOpen(false) // Fecha o menu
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

        {/* ALTERADO: A área do perfil do usuário agora é o container do dropdown */}
        <div className="user-menu" ref={dropdownRef}>
          {/* Este div se torna o gatilho que abre o menu */}
          <div
            className="user-profile" // Mantemos sua classe para o estilo
            onClick={() => setDropdownOpen(!isDropdownOpen)}
          >
            <img
              src={userMock.avatarUrl}
              alt={userMock.name}
              className="user-avatar-small"
            />
            <span className="user-name-label">{userMock.name}</span>
            {/* NOVO: Seta que gira quando o menu está aberto */}
            <FaChevronDown
              className={`arrow-icon ${isDropdownOpen ? 'open' : ''}`}
            />
          </div>

          {/* NOVO: O menu dropdown que só aparece quando o estado é 'true' */}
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