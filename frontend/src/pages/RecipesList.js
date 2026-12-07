import React, { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import PageLayout from '../components/PageLayout';

function RecipesList({ recipes, onDeleteRecipe, onUpdateRecipe, user }) {
  const navigate = useNavigate();
  const location = useLocation();
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [editingRecipe, setEditingRecipe] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('Сите');

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const categoryFromUrl = params.get('category');
    if (categoryFromUrl) {
      setSelectedCategory(categoryFromUrl);
    } else {
      setSelectedCategory('Сите');
    }
  }, [location.search]);

  // Помошна функција за проверка дали најавениот корисник е сопственик на рецептот
  const isRecipeOwner = (recipe) => {
    if (!user) return false;
    const sameId = recipe.userId !== undefined && user.id !== undefined && Number(recipe.userId) === Number(user.id);
    const sameName =
      recipe.addedBy &&
      user.name &&
      recipe.addedBy.trim().toLowerCase() === user.name.trim().toLowerCase();
    return Boolean(sameId || sameName);
  };

  const filteredRecipes = recipes.filter((r) => {
    if (selectedCategory === 'Сите') return true;
    if (selectedCategory === 'Мои Рецепти') {
      return isRecipeOwner(r);
    }
    return r.category === selectedCategory;
  });

  const handleCategoryChange = (catName) => {
    setSelectedCategory(catName);
    if (catName === 'Сите') {
      navigate('/recipes');
    } else {
      navigate(`/recipes?category=${encodeURIComponent(catName)}`);
    }
  };

  const handleDelete = (e, id) => {
    e.stopPropagation();
    if (window.confirm('Дали сте сигурни дека сакате да го избришете овој рецепт?')) {
      onDeleteRecipe(id);
      if (selectedRecipe && selectedRecipe.id === id) {
        setSelectedRecipe(null);
      }
    }
  };

  const handleEditClick = (e, recipe) => {
    e.stopPropagation();
    setEditingRecipe({ ...recipe });
  };

  const handleSaveEdit = (e) => {
    e.preventDefault();
    if (!editingRecipe.title || !editingRecipe.ingredients || !editingRecipe.description) {
      alert('Ве молиме пополнете ги задолжителните полиња!');
      return;
    }

    const updatedData = {
      ...editingRecipe,
      calories: Number(editingRecipe.calories) || 0
    };

    if (typeof onUpdateRecipe === 'function') {
      onUpdateRecipe(updatedData);
    } else {
      alert('Грешка: onUpdateRecipe не е поврзана во App.js!');
      return;
    }

    setEditingRecipe(null);
  };

  const renderRecipeImage = (image, height = '160px') => {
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

  const categories = [
    { label: '🍽️ Сите', name: 'Сите' },
    ...(user ? [{ label: '👨‍🍳 Мои Рецепти', name: 'Мои Рецепти' }] : []),
    { label: '🥑 Кето', name: 'Кето' },
    { label: '🌱 Вегански', name: 'Вегански' },
    { label: '⏱️ Под 20 минути', name: 'Под 20 минути' },
    { label: '🥗 Ниско-јаглехидратни', name: 'Ниско-јаглехидратни' },
    { label: '🏋️ Висок Протеин', name: 'Висок Протеин' }
  ];

  const recipeCategoryOptions = [
    'Кето',
    'Вегански',
    'Под 20 минути',
    'Ниско-јаглехидратни',
    'Висок Протеин'
  ];

  return (
    <PageLayout
      leftImage="https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&w=400&q=80"
      rightImage="https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=400&q=80"
    >
      {/* Наслов и копче Додај Нов Рецепт */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', flexWrap: 'wrap', gap: '15px' }}>
        <div>
          <h1 style={{ color: '#1b5e20', margin: 0 }}>
            {selectedCategory === 'Мои Рецепти'
              ? `👨‍🍳 Мои Рецепти (${user ? user.name : ''})`
              : selectedCategory === 'Сите'
              ? '🍲 Сите Рецепти'
              : `🍲 Категорија: ${selectedCategory}`}
          </h1>
          <p style={{ color: '#666', marginTop: '5px' }}>
            Прикажани се <b>{filteredRecipes.length}</b> рецепти. Кликнете на рецепт за детали.
          </p>
        </div>

        <button
          onClick={() => {
            if (!user) {
              alert('Мора да се најавите или регистрирате за да додадете рецепт!');
              navigate('/login');
            } else {
              navigate('/add-recipe');
            }
          }}
          style={{
            background: '#2e7d32',
            color: 'white',
            border: 'none',
            padding: '10px 20px',
            borderRadius: '20px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '14px'
          }}
        >
          ➕ Додај Нов Рецепт
        </button>
      </div>

      {/* Копчиња за филтрирање по категории */}
      <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap', marginBottom: '25px' }}>
        {categories.map((cat) => {
          const isActive = selectedCategory === cat.name;
          const isMyRecipes = cat.name === 'Мои Рецепти';
          return (
            <button
              key={cat.name}
              onClick={() => handleCategoryChange(cat.name)}
              style={{
                background: isActive ? (isMyRecipes ? '#e65100' : '#2e7d32') : (isMyRecipes ? '#fff3e0' : 'white'),
                color: isActive ? 'white' : (isMyRecipes ? '#e65100' : '#333'),
                border: isActive ? `1px solid ${isMyRecipes ? '#e65100' : '#2e7d32'}` : (isMyRecipes ? '1px solid #ffb74d' : '1px solid #ccc'),
                padding: '8px 16px',
                borderRadius: '20px',
                fontWeight: 'bold',
                fontSize: '13px',
                cursor: 'pointer',
                transition: 'all 0.15s ease'
              }}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Листа со филтрирани рецепти */}
      {filteredRecipes.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '20px' }}>
          {filteredRecipes.map((recipe) => {
            const isOwner = isRecipeOwner(recipe);
            const canDelete = user && (user.role === 'admin' || isOwner);

            return (
              <div
                key={recipe.id}
                onClick={() => setSelectedRecipe(recipe)}
                style={{
                  background: 'white',
                  borderRadius: '15px',
                  padding: '18px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  display: 'flex',
                  flexDirection: 'column',
                  justifyContent: 'space-between',
                  border: '1px solid #e0e0e0',
                  cursor: 'pointer'
                }}
              >
                <div>
                  <div style={{ marginBottom: '12px' }}>
                    {renderRecipeImage(recipe.image, '160px')}
                  </div>

                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
                    <span style={{ background: '#e8f5e9', color: '#2e7d32', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                      {recipe.category}
                    </span>

                    <span style={{ background: '#fff3e0', color: '#e65100', padding: '4px 10px', borderRadius: '12px', fontSize: '12px', fontWeight: 'bold' }}>
                      🔥 {recipe.calories} kcal
                    </span>
                  </div>

                  <h3 style={{ color: '#333', margin: '10px 0 5px 0' }}>{recipe.title}</h3>

                  <div style={{ margin: '10px 0', background: '#f9f9f9', padding: '10px', borderRadius: '8px' }}>
                    <strong style={{ fontSize: '13px', color: '#1b5e20' }}>🥗 Состав / Состојки:</strong>
                    <p style={{ color: '#555', fontSize: '13px', margin: '5px 0 0 0' }}>{recipe.ingredients}</p>
                  </div>

                  <div style={{ margin: '10px 0' }}>
                    <strong style={{ fontSize: '13px', color: '#333' }}>👨‍🍳 Подготовка:</strong>
                    <p style={{ color: '#666', fontSize: '13px', margin: '5px 0 0 0', lineHeight: '1.4' }}>{recipe.description}</p>
                  </div>
                </div>

                <div style={{ marginTop: '15px', paddingTop: '10px', borderTop: '1px solid #f0f0f0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '8px', flexWrap: 'wrap' }}>
                  <span style={{ fontSize: '12px', color: '#888' }}>
                    Од: <b>{recipe.addedBy || 'Систем'}</b>
                  </span>

                  <div style={{ display: 'flex', gap: '6px' }}>
                    {isOwner && (
                      <button
                        type="button"
                        onClick={(e) => handleEditClick(e, recipe)}
                        style={{
                          background: '#e3f2fd',
                          color: '#1565c0',
                          border: '1px solid #90caf9',
                          padding: '5px 10px',
                          borderRadius: '8px',
                          cursor: 'pointer',
                          fontWeight: 'bold',
                          fontSize: '12px'
                        }}
                      >
                        ✏️ Уреди
                      </button>
                    )}

                    {canDelete && (
                      <button
                        type="button"
                        onClick={(e) => handleDelete(e, recipe.id)}
                        style={{
                          background: '#ffebee',
                          color: '#c62828',
                          border: '1px solid #ef9a9a',
                          padding: '5px 10px',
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
              </div>
            );
          })}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '40px', background: 'white', borderRadius: '15px' }}>
          <p style={{ color: '#666', fontSize: '16px' }}>
            {selectedCategory === 'Мои Рецепти'
              ? 'Сè уште немате додадено ваши рецепти.'
              : <>Нема пронајдено рецепти во категоријата <b>{selectedCategory}</b>.</>}
          </p>
          <button
            onClick={() => selectedCategory === 'Мои Рецепти' ? navigate('/add-recipe') : handleCategoryChange('Сите')}
            style={{ background: '#2e7d32', color: 'white', border: 'none', padding: '10px 20px', borderRadius: '20px', fontWeight: 'bold', cursor: 'pointer', marginTop: '10px' }}
          >
            {selectedCategory === 'Мои Рецепти' ? '➕ Додај го твојот прв рецепт' : 'Прикажи ги сите рецепти'}
          </button>
        </div>
      )}

      {/* Modal за преглед на рецепт */}
      {selectedRecipe && (
        <div
          onClick={() => setSelectedRecipe(null)}
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '20px'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              background: 'white', borderRadius: '24px', maxWidth: '550px', width: '100%',
              padding: '30px', position: 'relative', maxHeight: '90vh', overflowY: 'auto'
            }}
          >
            <div style={{ marginBottom: '15px' }}>
              {renderRecipeImage(selectedRecipe.image, '220px')}
            </div>
            <h2 style={{ color: '#1b5e20' }}>{selectedRecipe.title}</h2>
            <p><b>Категорија:</b> {selectedRecipe.category} | <b>Калории:</b> 🔥 {selectedRecipe.calories} kcal</p>
            <p><b>Состојки:</b> {selectedRecipe.ingredients}</p>
            <p><b>Подготовка:</b> {selectedRecipe.description}</p>
            <button
              onClick={() => setSelectedRecipe(null)}
              style={{ width: '100%', padding: '12px', background: '#2e7d32', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer', marginTop: '15px' }}
            >
              Затвори
            </button>
          </div>
        </div>
      )}

      {/* Modal за уредување на сопствен рецепт */}
      {editingRecipe && (
        <div
          onClick={() => setEditingRecipe(null)}
          style={{
            position: 'fixed',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'rgba(0,0,0,0.6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            zIndex: 1000, padding: '20px'
          }}
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleSaveEdit}
            style={{
              background: 'white', borderRadius: '24px', maxWidth: '550px', width: '100%',
              padding: '30px', position: 'relative', maxHeight: '90vh', overflowY: 'auto'
            }}
          >
            <h2 style={{ color: '#1565c0', marginTop: 0 }}>✏️ Уреди Рецепт</h2>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>Наслов на рецептот</label>
              <input
                type="text"
                value={editingRecipe.title}
                onChange={(e) => setEditingRecipe({ ...editingRecipe, title: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '12px' }}>
              <div>
                <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>Категорија</label>
                <select
                  value={editingRecipe.category}
                  onChange={(e) => setEditingRecipe({ ...editingRecipe, category: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #ccc', background: 'white' }}
                >
                  {recipeCategoryOptions.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              <div>
                <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>Калории (kcal)</label>
                <input
                  type="number"
                  value={editingRecipe.calories}
                  onChange={(e) => setEditingRecipe({ ...editingRecipe, calories: e.target.value })}
                  style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #ccc', boxSizing: 'border-box' }}
                />
              </div>
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>Линк до слика (URL) или емотикон</label>
              <input
                type="text"
                value={editingRecipe.image || ''}
                onChange={(e) => setEditingRecipe({ ...editingRecipe, image: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #ccc', boxSizing: 'border-box' }}
              />
            </div>

            <div style={{ marginBottom: '12px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>Состојки</label>
              <textarea
                rows="3"
                value={editingRecipe.ingredients}
                onChange={(e) => setEditingRecipe({ ...editingRecipe, ingredients: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #ccc', boxSizing: 'border-box', fontFamily: 'sans-serif' }}
              />
            </div>

            <div style={{ marginBottom: '18px' }}>
              <label style={{ display: 'block', fontWeight: 'bold', fontSize: '13px', marginBottom: '4px' }}>Начин на подготовка</label>
              <textarea
                rows="4"
                value={editingRecipe.description}
                onChange={(e) => setEditingRecipe({ ...editingRecipe, description: e.target.value })}
                style={{ width: '100%', padding: '10px', borderRadius: '10px', border: '1px solid #ccc', boxSizing: 'border-box', fontFamily: 'sans-serif' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '10px' }}>
              <button
                type="submit"
                style={{ flex: 1, padding: '12px', background: '#2e7d32', color: 'white', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                💾 Зачувај промени
              </button>
              <button
                type="button"
                onClick={() => setEditingRecipe(null)}
                style={{ flex: 1, padding: '12px', background: '#eee', color: '#333', border: 'none', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
              >
                Откажи
              </button>
            </div>
          </form>
        </div>
      )}
    </PageLayout>
  );
}

export default RecipesList;