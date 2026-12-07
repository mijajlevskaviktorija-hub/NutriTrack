import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function AddRecipe({ onAddRecipe, user }) {
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Кето');
  const [calories, setCalories] = useState('');
  const [ingredients, setIngredients] = useState('');
  const [description, setDescription] = useState('');
  const [image, setImage] = useState('🥗');
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate();

  if (!user) {
    return (
      <div style={{ textAlign: 'center', marginTop: '50px', fontFamily: 'sans-serif' }}>
        <h2>⛔ Мора да се најавите или регистрирате за да додадете рецепт!</h2>
      </div>
    );
  }

  const handleSubmit = async (e) => {
    e.preventDefault();

    const titleRegex = /^.{3,100}$/;
    if (!titleRegex.test(title.trim())) {
      alert('Името на рецептот мора да содржи од 3 до 100 карактери!');
      return;
    }
    if (!calories || Number(calories) <= 0 || Number(calories) > 10000) {
      alert('Внесете валидна бројка за калории (1 - 10000 kcal)!');
      return;
    }
    if (!ingredients.trim() || !description.trim()) {
      alert('Ве молиме пополнете ги сите задолжителни полиња!');
      return;
    }

    setLoading(true);
    try {
      await onAddRecipe({
        title: title.trim(),
        category,
        calories: Number(calories),
        ingredients: ingredients.trim(),
        description: description.trim(),
        image: image || '🥗'
      });
      alert('Рецептот е успешно зачуван во базата!');
      navigate('/recipes');
    } catch (error) {
      alert(error.response?.data?.message || 'Грешка при зачувување на рецептот!');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{
      maxWidth: '550px',
      margin: '40px auto',
      padding: '30px',
      background: 'white',
      borderRadius: '20px',
      boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
      fontFamily: 'sans-serif'
    }}>
      <h2 style={{ color: '#1b5e20', marginBottom: '20px', textAlign: 'center' }}>
        📝 Додај Нов Рецепт
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', fontSize: '14px' }}>
            Име на рецептот *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="напр. Протеински Палачинки"
            required
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ display: 'flex', gap: '15px', marginBottom: '15px' }}>
          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', fontSize: '14px' }}>
              Категорија
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', background: 'white' }}
            >
              <option value="Кето">🥑 Кето</option>
              <option value="Вегански">🌱 Вегански</option>
              <option value="Под 20 минути">⏱️ Под 20 минути</option>
              <option value="Ниско-јаглехидратни">🥗 Ниско-јаглехидратни</option>
              <option value="Висок Протеин">🏋️ Висок Протеин</option>
            </select>
          </div>

          <div style={{ flex: 1 }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', fontSize: '14px' }}>
              Калории (kcal) *
            </label>
            <input
              type="number"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              placeholder="напр. 450"
              required
              style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', fontSize: '14px' }}>
            Состав / Состојки *
          </label>
          <textarea
            rows="3"
            value={ingredients}
            onChange={(e) => setIngredients(e.target.value)}
            placeholder="напр. 2 јајца, 100g овесни снегулки, 1 лажица протеин..."
            required
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '15px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', fontSize: '14px' }}>
            Подготовка / Начин на изработка *
          </label>
          <textarea
            rows="4"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Напишете ги чекорите за подготовка..."
            required
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '5px', fontSize: '14px' }}>
            Емоџи или URL од слика
          </label>
          <input
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
            placeholder="напр. 🥗 или https://..."
            style={{ width: '100%', padding: '10px', borderRadius: '8px', border: '1px solid #ccc', boxSizing: 'border-box' }}
          />
        </div>

        <button
          type="submit"
          disabled={loading}
          style={{
            width: '100%',
            padding: '12px',
            background: '#2e7d32',
            color: 'white',
            border: 'none',
            borderRadius: '10px',
            fontWeight: 'bold',
            cursor: 'pointer',
            fontSize: '15px'
          }}
        >
          {loading ? 'Се објавува...' : 'Објави Рецепт'}
        </button>
      </form>
    </div>
  );
}

export default AddRecipe;