import React, { useState } from 'react';
import PageLayout from '../components/PageLayout';

function Calculator() {
  const [gender, setGender] = useState('male');
  const [age, setAge] = useState('');
  const [weight, setWeight] = useState('');
  const [height, setHeight] = useState('');
  const [activity, setActivity] = useState('1.375');
  const [result, setResult] = useState(null);

  const calculateCalories = (e) => {
    e.preventDefault();

    if (!age || !weight || !height) {
      alert('Ве молиме пополнете ги сите полиња!');
      return;
    }

    let bmr = 0;
    if (gender === 'male') {
      bmr = 88.362 + (13.397 * parseFloat(weight)) + (4.799 * parseFloat(height)) - (5.677 * parseFloat(age));
    } else {
      bmr = 447.593 + (9.247 * parseFloat(weight)) + (3.098 * parseFloat(height)) - (4.330 * parseFloat(age));
    }

    const tdee = Math.round(bmr * parseFloat(activity));

    setResult({
      maintenance: tdee,
      weightLoss: Math.round(tdee - 500),
      weightGain: Math.round(tdee + 500),
      protein: Math.round(parseFloat(weight) * 2),
      carbs: Math.round((tdee * 0.5) / 4),
      fat: Math.round((tdee * 0.25) / 9)
    });
  };

  return (
    <PageLayout
      leftImage="https://images.unsplash.com/photo-1610832958506-aa56368176cf?auto=format&fit=crop&w=400&q=80"
      rightImage="https://images.unsplash.com/photo-1498837167922-ddd27525d352?auto=format&fit=crop&w=400&q=80"
    >
      <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px', fontFamily: 'sans-serif' }}>
        <div style={{ textAlign: 'center', marginBottom: '35px' }}>
          <h1 style={{ color: '#1b5e20', fontSize: '2.2rem', marginBottom: '10px' }}>
            Калкулатор за Дневни Калории
          </h1>
          <p style={{ color: '#666', fontSize: '15px' }}>
            Пресметајте колку калории ви се потребни дневно за одржување, намалување или зголемување на телесната тежина.
          </p>
        </div>

        {/* Форма за внес */}
        <form 
          onSubmit={calculateCalories}
          style={{
            background: 'white',
            padding: '25px',
            borderRadius: '20px',
            border: '1px solid #e0e0e0',
            boxShadow: '0 4px 15px rgba(0,0,0,0.05)',
            marginBottom: '30px'
          }}
        >
          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '8px', color: '#2e7d32' }}>Пол</label>
            <div style={{ display: 'flex', gap: '20px' }}>
              <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input 
                  type="radio" 
                  name="gender" 
                  value="male" 
                  checked={gender === 'male'} 
                  onChange={() => setGender('male')} 
                />
                👨 Машки
              </label>
              <label style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '6px' }}>
                <input 
                  type="radio" 
                  name="gender" 
                  value="female" 
                  checked={gender === 'female'} 
                  onChange={() => setGender('female')} 
                />
                👩 Женски
              </label>
            </div>
          </div>

          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', color: '#333', fontSize: '14px' }}>Години</label>
            <input 
              type="number" 
              placeholder="напр. 25"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', color: '#333', fontSize: '14px' }}>Тежина (kg)</label>
            <input 
              type="number" 
              placeholder="напр. 75"
              value={weight}
              onChange={(e) => setWeight(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '18px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', color: '#333', fontSize: '14px' }}>Висина (cm)</label>
            <input 
              type="number" 
              placeholder="напр. 180"
              value={height}
              onChange={(e) => setHeight(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #ccc', boxSizing: 'border-box' }}
            />
          </div>

          <div style={{ marginBottom: '22px' }}>
            <label style={{ display: 'block', fontWeight: 'bold', marginBottom: '6px', color: '#333', fontSize: '14px' }}>Физичка Активност</label>
            <select 
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              style={{ width: '100%', padding: '10px 14px', borderRadius: '10px', border: '1px solid #ccc', background: 'white' }}
            >
              <option value="1.2">Седечки начин (без вежбање)</option>
              <option value="1.375">Умерена активност (1-3 дена во неделата)</option>
              <option value="1.55">Средна активност (3-5 дена во неделата)</option>
              <option value="1.725">Висока активност (6-7 дена во неделата)</option>
              <option value="1.9">Многу висока активност (тешки тренинзи/работа)</option>
            </select>
          </div>

          <button 
            type="submit"
            style={{
              width: '100%',
              padding: '12px',
              border: 'none',
              background: '#2e7d32',
              color: 'white',
              borderRadius: '12px',
              fontWeight: 'bold',
              fontSize: '16px',
              cursor: 'pointer'
            }}
          >
            Пресметај
          </button>
        </form>

        {/* Резултати */}
        {result && (
          <div style={{
            background: '#e8f5e9',
            padding: '25px',
            borderRadius: '20px',
            border: '1px solid #c8e6c9'
          }}>
            <h3 style={{ color: '#1b5e20', marginTop: 0, marginBottom: '20px' }}>🎯 Вашиот Дневен План:</h3>

            <div style={{ background: 'white', padding: '15px', borderRadius: '12px', marginBottom: '12px', borderLeft: '5px solid #2e7d32' }}>
              <span style={{ fontSize: '13px', color: '#666' }}>За одржување тежина:</span>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#1b5e20' }}>{result.maintenance} kcal</div>
            </div>

            <div style={{ background: 'white', padding: '15px', borderRadius: '12px', marginBottom: '12px', borderLeft: '5px solid #ef6c00' }}>
              <span style={{ fontSize: '13px', color: '#666' }}>За губење тежина (-0.5kg/недела):</span>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#e65100' }}>{result.weightLoss} kcal</div>
            </div>

            <div style={{ background: 'white', padding: '15px', borderRadius: '12px', marginBottom: '20px', borderLeft: '5px solid #0288d1' }}>
              <span style={{ fontSize: '13px', color: '#666' }}>За покачување маса (+0.5kg/недела):</span>
              <div style={{ fontSize: '20px', fontWeight: 'bold', color: '#01579b' }}>{result.weightGain} kcal</div>
            </div>

            <h4 style={{ color: '#1b5e20', marginBottom: '10px' }}>📊 Препорачани Макронутриенти:</h4>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '10px', textAlign: 'center' }}>
              <div style={{ background: 'white', padding: '10px', borderRadius: '10px' }}>
                <strong style={{ display: 'block', color: '#2e7d32' }}>{result.protein}g</strong>
                <span style={{ fontSize: '11px', color: '#666' }}>Протеин</span>
              </div>
              <div style={{ background: 'white', padding: '10px', borderRadius: '10px' }}>
                <strong style={{ display: 'block', color: '#2e7d32' }}>{result.carbs}g</strong>
                <span style={{ fontSize: '11px', color: '#666' }}>Јаглехидрати</span>
              </div>
              <div style={{ background: 'white', padding: '10px', borderRadius: '10px' }}>
                <strong style={{ display: 'block', color: '#2e7d32' }}>{result.fat}g</strong>
                <span style={{ fontSize: '11px', color: '#666' }}>Масти</span>
              </div>
            </div>
          </div>
        )}
      </div>
    </PageLayout>
  );
}

export default Calculator;