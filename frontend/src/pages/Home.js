import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function Home({ recipes, onDeleteRecipe, user }) {
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Дали сте сигурни дека сакате да го избришете овој рецепт?')) {
      onDeleteRecipe(id);
      if (selectedRecipe && selectedRecipe.id === id) {
        setSelectedRecipe(null);
      }
    }
  };

  // Помошна функција: проверува дали е URL слика или емоџи
  const renderRecipeImage = (image, height = '150px') => {
    if (image && (image.startsWith('http://') || image.startsWith('https://'))) {
      return (
        <img
          src={image}
          alt="Јадење"
          style={{ width: '100%', height: height, objectFit: 'cover', borderRadius: '12px', display: 'block' }}
        />
      );
    }
    return (
      <div style={{ width: '100%', height: height, background: '#e8f5e9', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '50px' }}>
        {image || '🥗'}
      </div>
    );
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'flex-start',
      width: '100%',
      minHeight: '100vh',
      padding: '20px 15px',
      boxSizing: 'border-box',
      gap: '20px',
      fontFamily: 'sans-serif'
    }}>

      {/* ЛЕВА ДОЛГА ТЕСНА ВЕРТИКАЛНА СЛИКА */}
      <div style={{
        width: '170px',
        height: '820px',
        borderRadius: '24px',
        overflow: 'hidden',
        flexShrink: 0,
        position: 'sticky',
        top: '20px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
        border: '3px solid #ffffff'
      }}>
        <img
          src="https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=400&q=80"
          alt="Здрава салата"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* СРЕДИШЕН ГЛАВЕН ДЕЛ */}
      <div style={{ flex: 1, maxWidth: '1050px', margin: '0 auto' }}>
        
        {/* 1. Главен Зелен Банер */}
        <div style={{
          background: '#dcedc8',
          borderRadius: '24px',
          padding: '40px',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '40px',
          boxShadow: '0 4px 15px rgba(0,0,0,0.03)'
        }}>
          <div style={{ maxWidth: '550px' }}>
            <span style={{
              background: 'white',
              padding: '6px 14px',
              borderRadius: '20px',
              fontSize: '11px',
              fontWeight: 'bold',
              color: '#2e7d32',
              letterSpacing: '0.5px',
              textTransform: 'uppercase'
            }}>
              ВАШИОТ ПРИВАТЕН НУТРИЦИОНИСТ
            </span>

            <h1 style={{
              fontSize: '2.3rem',
              color: '#1b5e20',
              margin: '18px 0 12px 0',
              fontWeight: '800',
              lineHeight: '1.2'
            }}>
              Јадете здраво,<br />чувствувајте се одлично!
            </h1>

            <p style={{ color: '#4b6b4e', fontSize: '14px', lineHeight: '1.5', marginBottom: '25px' }}>
              Откријте стотици проверени рецепти, пресметајте ги вашите дневни калориски потреби и организирајте го вашето дневно мени.
            </p>

            <div style={{ display: 'flex', gap: '15px' }}>
              <Link 
                to="/recipes"
                style={{
                  background: '#2e7d32',
                  color: 'white',
                  border: 'none',
                  padding: '12px 22px',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  fontSize: '14px',
                  display: 'inline-block'
                }}
              >
                Пребарај Рецепти
              </Link>
              
              <Link 
                to="/calculator"
                style={{
                  background: 'white',
                  color: '#2e7d32',
                  border: '1px solid #a5d6a7',
                  padding: '12px 22px',
                  borderRadius: '20px',
                  fontWeight: 'bold',
                  textDecoration: 'none',
                  fontSize: '14px',
                  display: 'inline-block'
                }}
              >
                Калкулатор за Калории
              </Link>
            </div>
          </div>

          <div style={{
            width: '150px',
            height: '150px',
            borderRadius: '30px',
            background: '#c8e6c9',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '65px',
            boxShadow: '0 8px 16px rgba(0,0,0,0.06)'
          }}>
            🥗
          </div>
        </div>

        {/* 2. Секција со Категории */}
        <div style={{ marginBottom: '40px' }}>
          <h2 style={{ color: '#1b5e20', fontSize: '1.4rem', marginBottom: '18px' }}>Категории по Вашиот Избор</h2>
          <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
            {[
              { label: '🥑 Кето', name: 'Кето' },
              { label: '🌱 Вегански', name: 'Вегански' },
              { label: '⏱️ Под 20 минути', name: 'Под 20 минути' },
              { label: '🥗 Ниско-јаглехидратни', name: 'Ниско-јаглехидратни' },
              { label: '🏋️ Висок Протеин', name: 'Висок Протеин' }
            ].map((cat, idx) => (
              <Link
                key={idx}
                to={`/recipes?category=${encodeURIComponent(cat.name)}`}
                style={{
                  background: 'white',
                  border: '1px solid #e0e0e0',
                  padding: '8px 16px',
                  borderRadius: '20px',
                  fontWeight: '600',
                  color: '#333',
                  fontSize: '13px',
                  textDecoration: 'none',
                  display: 'inline-block'
                }}
              >
                {cat.label}
              </Link>
            ))}
          </div>
        </div>

        {/* 3. Секција со Сите Рецепти */}
        <div>
          <h2 style={{ color: '#1b5e20', fontSize: '1.4rem', marginBottom: '6px' }}>Сите Рецепти</h2>
          <p style={{ color: '#557a58', fontSize: '13px', marginBottom: '18px' }}>Кликнете на кој било рецепт за да ги видите целосните состојки и начин на подготовка.</p>
          
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '20px' }}>
            {recipes && recipes.length > 0 ? (
              recipes.map((recipe) => {
                const canDelete = user && (user.role === 'admin' || user.id === recipe.userId || user.name === recipe.addedBy);

                return (
                  <div 
                    key={recipe.id}
                    onClick={() => setSelectedRecipe(recipe)}
                    style={{ 
                      background: 'white', 
                      borderRadius: '16px', 
                      border: '1px solid #eee', 
                      padding: '15px',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      boxShadow: '0 3px 10px rgba(0,0,0,0.05)',
                      cursor: 'pointer',
                      transition: 'transform 0.15s ease'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.transform = 'translateY(-4px)'}
                    onMouseLeave={(e) => e.currentTarget.style.transform = 'translateY(0)'}
                  >
                    <div>
                      <div style={{ marginBottom: '12px' }}>
                        {renderRecipeImage(recipe.image, '150px')}
                      </div>

                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                        <span style={{ fontSize: '11px', background: '#e8f5e9', color: '#2e7d32', padding: '3px 8px', borderRadius: '8px', fontWeight: 'bold' }}>
                          {recipe.category || 'Општо'}
                        </span>
                        <span style={{ fontSize: '11px', background: '#fff3e0', color: '#e65100', padding: '3px 8px', borderRadius: '8px', fontWeight: 'bold' }}>
                          🔥 {recipe.calories} kcal
                        </span>
                      </div>

                      <h3 style={{ fontSize: '1.05rem', margin: '8px 0 6px 0', color: '#1b5e20' }}>{recipe.title}</h3>

                      {recipe.ingredients && (
                        <p style={{ fontSize: '12px', color: '#666', margin: '5px 0', lineHeight: '1.4', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                          <b>Состојки:</b> {recipe.ingredients}
                        </p>
                      )}
                    </div>

                    <div style={{ marginTop: '12px', paddingTop: '10px', borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <span style={{ fontSize: '11px', color: '#2e7d32', fontWeight: 'bold' }}>
                        👁️ Види рецепт
                      </span>

                      {canDelete && (
                        <button
                          onClick={(e) => handleDelete(e, recipe.id)}
                          style={{
                            background: '#ffebee',
                            color: '#c62828',
                            border: '1px solid #ef9a9a',
                            padding: '4px 10px',
                            borderRadius: '8px',
                            cursor: 'pointer',
                            fontWeight: 'bold',
                            fontSize: '12px'
                          }}
                        >
                          🗑️ Избриши
                        </button>
                      )}
                    </div>
                  </div>
                );
              })
            ) : (
              <p style={{ color: '#666' }}>Нема пронајдено рецепти.</p>
            )}
          </div>
        </div>
      </div>

      {/* ДЕСНА ДОЛГА ТЕСНА ВЕРТИКАЛНА СЛИКА */}
      <div style={{
        width: '170px',
        height: '820px',
        borderRadius: '24px',
        overflow: 'hidden',
        flexShrink: 0,
        position: 'sticky',
        top: '20px',
        boxShadow: '0 8px 20px rgba(0,0,0,0.12)',
        border: '3px solid #ffffff'
      }}>
        <img
          src="https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=400&q=80"
          alt="Здрав оброк"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* ПРОЗОРЕЦ (MODAL) КОГА ЌЕ СЕ ОТВОРИ РЕЦЕПТ */}
      {selectedRecipe && (
        <div
          onClick={() => setSelectedRecipe(null)}
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 1000,
            padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white',
              borderRadius: '24px',
              maxWidth: '550px',
              width: '100%',
              padding: '30px',
              boxShadow: '0 10px 30px rgba(0,0,0,0.2)',
              position: 'relative',
              maxHeight: '90vh',
              overflowY: 'auto'
            }}
          >
            <button
              onClick={() => setSelectedRecipe(null)}
              style={{
                position: 'absolute',
                top: '18px',
                right: '18px',
                background: 'rgba(255,255,255,0.9)',
                border: '1px solid #ddd',
                borderRadius: '50%',
                width: '34px',
                height: '34px',
                fontSize: '16px',
                fontWeight: 'bold',
                cursor: 'pointer',
                zIndex: 10
              }}
            >
              ✕
            </button>

            <div style={{ marginBottom: '15px' }}>
              {renderRecipeImage(selectedRecipe.image, '220px')}
            </div>

            <div style={{ display: 'flex', gap: '10px', marginBottom: '10px' }}>
              <span style={{ background: '#e8f5e9', color: '#2e7d32', padding: '5px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                {selectedRecipe.category}
              </span>
              <span style={{ background: '#fff3e0', color: '#e65100', padding: '5px 12px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                🔥 {selectedRecipe.calories} kcal
              </span>
            </div>

            <h2 style={{ color: '#1b5e20', margin: '10px 0' }}>{selectedRecipe.title}</h2>
            <p style={{ fontSize: '12px', color: '#888', marginBottom: '20px' }}>
              Објавил: <b>{selectedRecipe.addedBy || 'Систем'}</b>
            </p>

            <div style={{ background: '#f9fbf9', padding: '15px', borderRadius: '12px', marginBottom: '15px', border: '1px solid #e0ece0' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#1b5e20' }}>🥗 Потребни состојки:</h4>
              <p style={{ margin: 0, color: '#444', fontSize: '14px', lineHeight: '1.5' }}>
                {selectedRecipe.ingredients}
              </p>
            </div>

            <div style={{ marginBottom: '20px' }}>
              <h4 style={{ margin: '0 0 8px 0', color: '#1b5e20' }}>👨‍🍳 Начин на подготовка:</h4>
              <p style={{ margin: 0, color: '#444', fontSize: '14px', lineHeight: '1.6' }}>
                {selectedRecipe.description}
              </p>
            </div>

            <button
              onClick={() => setSelectedRecipe(null)}
              style={{
                width: '100%',
                padding: '12px',
                background: '#2e7d32',
                color: 'white',
                border: 'none',
                borderRadius: '12px',
                fontWeight: 'bold',
                cursor: 'pointer',
                fontSize: '14px'
              }}
            >
              Затвори
            </button>
          </div>
        </div>
      )}

    </div>
  );
}

export default Home;