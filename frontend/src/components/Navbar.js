import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, setUser }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const handleAddRecipeClick = () => {
    if (!user) {
      alert('Мора да се најавите или регистрирате за да додадете рецепт!');
      navigate('/login');
    } else {
      navigate('/add-recipe');
    }
  };

  return (
    <header style={{ background: '#1b5e20', borderBottom: '1px solid #144417', fontFamily: 'sans-serif' }}>
      <div style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '12px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '30px'
      }}>
        
        {/* Лого */}
        <Link to="/" style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: '8px' }}>
          <span style={{ fontSize: '22px' }}>🥗</span>
          <span style={{ fontSize: '18px', fontWeight: 'bold', color: 'white' }}>
            NutriTrack <span style={{ color: '#a5d6a7', fontWeight: 'normal' }}>& Рецепти</span>
          </span>
        </Link>

        {/* Навигација */}
        <nav style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'white', textDecoration: 'none', fontWeight: '500', fontSize: '14px' }}>
            Почетна
          </Link>
          <Link to="/recipes" style={{ color: '#dcedc8', textDecoration: 'none', fontWeight: '500', fontSize: '14px' }}>
            Рецепти
          </Link>
          <Link to="/calculator" style={{ color: '#dcedc8', textDecoration: 'none', fontWeight: '500', fontSize: '14px' }}>
            Калкулатор за Калории
          </Link>
          
          {/* Копче за Додај Рецепт (видливо за сите, но бара најава) */}
          <button 
            onClick={handleAddRecipeClick}
            style={{
              background: '#2e7d32',
              border: '1px solid #81c784',
              color: 'white',
              padding: '6px 14px',
              borderRadius: '15px',
              fontSize: '13px',
              cursor: 'pointer',
              fontWeight: 'bold'
            }}
          >
            ➕ Додај Рецепт
          </button>

          {/* САМО АДМИНОТ го гледа ова копче за Корисници */}
          {user && user.role === 'admin' && (
            <Link to="/admin" style={{ color: '#ffeb3b', textDecoration: 'none', fontWeight: 'bold', fontSize: '14px' }}>
              👑 Корисници (Админ)
            </Link>
          )}
        </nav>

        {/* Најава / Регистрација / Профил */}
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          {user ? (
            <>
              <span style={{ color: 'white', fontSize: '14px', fontWeight: 'bold' }}>
                👤 {user.name} {user.role === 'admin' ? '(Админ)' : ''}
              </span>
              <button 
                onClick={handleLogout}
                style={{
                  background: '#c62828',
                  color: 'white',
                  border: 'none',
                  padding: '6px 14px',
                  borderRadius: '15px',
                  cursor: 'pointer',
                  fontSize: '13px',
                  fontWeight: 'bold'
                }}
              >
                Одјава
              </button>
            </>
          ) : (
            <>
              <Link to="/login" style={{
                color: 'white',
                textDecoration: 'none',
                fontSize: '13px',
                fontWeight: '600',
                padding: '6px 12px'
              }}>
                Најава
              </Link>
              
              <Link to="/register" style={{
                background: '#4caf50',
                color: 'white',
                textDecoration: 'none',
                padding: '6px 14px',
                borderRadius: '18px',
                fontSize: '13px',
                fontWeight: 'bold'
              }}>
                Регистрација
              </Link>
            </>
          )}
        </div>

      </div>
    </header>
  );
}

export default Navbar;