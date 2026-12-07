import React, { useState } from 'react';
import axios from 'axios';

export default function ExternalNutrition() {
  const [query, setQuery] = useState('');
  const [products, setProducts] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [loading, setLoading] = useState(false);

  // Превод од англиски на македонски
  const translateToMacedonian = async (text) => {
    if (!text || text === 'Непознат производ') return text;
    try {
      const res = await axios.get(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|mk`
      );
      if (res.data && res.data.responseData && res.data.responseData.translatedText) {
        return res.data.responseData.translatedText;
      }
      return text;
    } catch (err) {
      return text;
    }
  };

  // Превод од македонски на англиски (за API пребарување)
  const translateToEnglish = async (text) => {
    try {
      const res = await axios.get(
        `https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=mk|en`
      );
      if (res.data && res.data.responseData && res.data.responseData.translatedText) {
        return res.data.responseData.translatedText;
      }
      return text;
    } catch (err) {
      return text;
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!query.trim()) return;

    setLoading(true);
    setSelectedProduct(null);

    // 1. Прво го преведуваме внесениот текст од македонски на англиски за API-то
    const englishQuery = await translateToEnglish(query);

    axios.get(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(englishQuery)}&search_simple=1&action=process&json=1`)
      .then(async (res) => {
        const rawProducts = (res.data.products || []).slice(0, 9);

        // 2. Ги преведуваме сите имиња на производите на македонски јазик за листата
        const translatedProducts = await Promise.all(
          rawProducts.map(async (prod) => {
            const rawName = prod.product_name || prod.product_name_en || 'Непознат производ';
            const mkName = await translateToMacedonian(rawName);
            return {
              ...prod,
              product_name_mk: mkName
            };
          })
        );

        setProducts(translatedProducts);
        if (translatedProducts.length > 0) {
          setSelectedProduct(translatedProducts[0]);
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setProducts([]);
        setLoading(false);
      });
  };

  const getNutriment = (prod, key) => {
    if (!prod || !prod.nutriments) return '0';
    return prod.nutriments[key] ?? prod.nutriments[key.replace('_100g', '')] ?? '0';
  };

  return (
    <div className="container py-3">
      <h2 className="fw-bold text-success mb-4">Пребарување на Нутритиенти</h2>

      <div className="row g-4">
        {/* ЛЕВА КОЛОНА: Табела со детали за избраниот производ */}
        <div className="col-md-5">
          <div className="card shadow-sm border-0 rounded-3 p-3">
            <h4 className="fw-bold text-success border-bottom pb-2 mb-3">
              Детали за производот
            </h4>

            {selectedProduct ? (
              <div>
                <h5 className="fw-bold mb-1 text-capitalize">
                  {selectedProduct.product_name_mk || selectedProduct.product_name || 'Непознат производ'}
                </h5>
                <p className="text-muted small mb-3">
                  <strong>Бренд:</strong> {selectedProduct.brands || 'Непознат'}
                </p>

                {selectedProduct.image_front_small_url && (
                  <div className="text-center mb-3">
                    <img 
                      src={selectedProduct.image_front_small_url} 
                      alt={selectedProduct.product_name_mk} 
                      className="img-fluid rounded"
                      style={{ maxHeight: '150px' }}
                    />
                  </div>
                )}

                <table className="table table-bordered mt-2">
                  <thead className="table-light">
                    <tr>
                      <th>Нутритиент</th>
                      <th>Вредност (на 100g)</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>🔥 Калории</td>
                      <td><strong>{getNutriment(selectedProduct, 'energy-kcal_100g')} kcal</strong></td>
                    </tr>
                    <tr>
                      <td>🥩 Протеини</td>
                      <td><strong>{getNutriment(selectedProduct, 'proteins_100g')} g</strong></td>
                    </tr>
                    <tr>
                      <td>🍞 Јаглехидрати</td>
                      <td><strong>{getNutriment(selectedProduct, 'carbohydrates_100g')} g</strong></td>
                    </tr>
                    <tr>
                      <td>🥑 Масти</td>
                      <td><strong>{getNutriment(selectedProduct, 'fat_100g')} g</strong></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            ) : (
              <p className="text-muted">
                Пребарајте и кликнете на производ од десната страна за да ги видите нутритивните вредности.
              </p>
            )}
          </div>
        </div>

        {/* ДЕСНА КОЛОНА: Пребарување и листа на производи */}
        <div className="col-md-7">
          <div className="card shadow-sm border-0 rounded-3 p-3 mb-3">
            <form onSubmit={handleSearch} className="d-flex gap-2">
              <input 
                type="text" 
                className="form-control" 
                placeholder="Пребарај (пр. палачинки, банана, млеко...)" 
                value={query} 
                onChange={(e) => setQuery(e.target.value)} 
              />
              <button type="submit" className="btn btn-success fw-bold px-4">
                Пребарај
              </button>
            </form>
          </div>

          {loading && <p className="text-muted">Се пребарува и преведува на македонски...</p>}

          <div className="d-flex flex-column gap-2" style={{ maxHeight: '500px', overflowY: 'auto' }}>
            {products.map((product, index) => {
              const calories = getNutriment(product, 'energy-kcal_100g');
              const isSelected = selectedProduct && selectedProduct._id === product._id;

              return (
                <div 
                  key={product._id || index}
                  onClick={() => setSelectedProduct(product)}
                  className={`card border-0 shadow-sm p-3 rounded-3 ${isSelected ? 'border border-success bg-light' : ''}`}
                  style={{ cursor: 'pointer' }}
                >
                  <div className="d-flex justify-content-between align-items-center">
                    <div>
                      <h6 className="fw-bold text-success m-0 text-capitalize">
                        {product.product_name_mk || 'Непознат производ'}
                      </h6>
                      <small className="text-muted">
                        Бренд: {product.brands || 'Заедница'}
                      </small>
                    </div>
                    <span className="badge bg-success-subtle text-success border border-success fw-bold rounded-pill px-3 py-2">
                      {calories} kcal / 100g
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}