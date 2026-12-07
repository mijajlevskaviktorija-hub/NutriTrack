import React from 'react';

function AdminPanel({ users, currentUser, deletedRecipes, onRestoreRecipe, onPermanentDelete }) {
  if (!currentUser || currentUser.role !== 'admin') {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
        <h2>⛔ Пристапот е дозволен само за Админ!</h2>
      </div>
    );
  }

  return (
    <div style={{ maxWidth: '1000px', margin: '30px auto', padding: '0 20px', fontFamily: 'sans-serif' }}>
      
      {/* Секција 1: Регистрирани корисници */}
      <div style={{ background: 'white', padding: '25px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.06)', marginBottom: '30px' }}>
        <h2 style={{ color: '#1b5e20', marginTop: 0 }}> Админ Панел — Корисници</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse', marginTop: '15px' }}>
          <thead>
            <tr style={{ background: '#e8f5e9', textAlign: 'left', color: '#1b5e20' }}>
              <th style={{ padding: '12px', borderRadius: '8px 0 0 8px' }}>ID</th>
              <th style={{ padding: '12px' }}>Име</th>
              <th style={{ padding: '12px' }}>Е-пошта</th>
              <th style={{ padding: '12px', borderRadius: '0 8px 8px 0' }}>Улога</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u, index) => (
              <tr key={u.id} style={{ borderBottom: '1px solid #f0f0f0' }}>
                <td style={{ padding: '12px' }}>{index + 1}</td>
                <td style={{ padding: '12px', fontWeight: 'bold' }}>{u.name}</td>
                <td style={{ padding: '12px', color: '#555' }}>{u.email}</td>
                <td style={{ padding: '12px' }}>
                  <span style={{
                    background: u.role === 'admin' ? '#fff3e0' : '#e8f5e9',
                    color: u.role === 'admin' ? '#e65100' : '#2e7d32',
                    padding: '4px 10px',
                    borderRadius: '12px',
                    fontSize: '12px',
                    fontWeight: 'bold'
                  }}>
                    {u.role === 'admin' ? 'Админ' : 'Корисник'}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Секција 2: Избришани рецепти (Корпа / Историја) */}
      <div style={{ background: 'white', padding: '25px', borderRadius: '20px', boxShadow: '0 4px 15px rgba(0,0,0,0.06)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '15px' }}>
          <h2 style={{ color: '#c62828', margin: 0 }}>🗑️ Избришани Рецепти ({deletedRecipes ? deletedRecipes.length : 0})</h2>
          <span style={{ fontSize: '13px', color: '#666' }}>Тука можете да ги вратите избришаните рецепти назад на страницата</span>
        </div>

        {deletedRecipes && deletedRecipes.length > 0 ? (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '15px', marginTop: '20px' }}>
            {deletedRecipes.map((recipe) => (
              <div
                key={recipe.id}
                style={{
                  border: '1px solid #ffcdd2',
                  background: '#fffafa',
                  borderRadius: '15px',
                  padding: '15px',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between'
                }}
              >
                <div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '8px' }}>
                    <span style={{ background: '#e8f5e9', color: '#2e7d32', padding: '3px 8px', borderRadius: '8px', fontSize: '11px', fontWeight: 'bold' }}>
                      {recipe.category}
                    </span>
                    <span style={{ fontSize: '11px', color: '#888' }}>
                      Избришано во {recipe.deletedAt}
                    </span>
                  </div>

                  <h3 style={{ margin: '8px 0', color: '#333', fontSize: '1.05rem' }}>{recipe.title}</h3>
                  <p style={{ fontSize: '12px', color: '#666', margin: '0 0 10px 0' }}>
                    Автор: <b>{recipe.addedBy}</b> | Калории: <b>{recipe.calories} kcal</b>
                  </p>
                </div>

                <div style={{ display: 'flex', gap: '8px', marginTop: '10px', paddingTop: '10px', borderTop: '1px solid #f5dada' }}>
                  <button
                    onClick={() => onRestoreRecipe(recipe.id)}
                    style={{
                      flex: 1,
                      background: '#2e7d32',
                      color: 'white',
                      border: 'none',
                      padding: '8px 12px',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                  >
                    ♻️ Врати рецепт
                  </button>

                  <button
                    onClick={() => {
                      if (window.confirm('Дали сте сигурни дека сакате трајно да го избришете овој рецепт?')) {
                        onPermanentDelete(recipe.id);
                      }
                    }}
                    style={{
                      background: '#ffebee',
                      color: '#c62828',
                      border: '1px solid #ef9a9a',
                      padding: '8px 10px',
                      borderRadius: '8px',
                      fontWeight: 'bold',
                      fontSize: '12px',
                      cursor: 'pointer'
                    }}
                    title="Трајно избриши"
                  >
                    ✕
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p style={{ color: '#777', fontStyle: 'italic', margin: '15px 0 0 0' }}>
            Моментално нема избришани рецепти.
          </p>
        )}
      </div>

    </div>
  );
}

export default AdminPanel;