import React from 'react';

function PageLayout({ leftImage, rightImage, children }) {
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
          src={leftImage}
          alt="Здрава храна лево"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

      {/* СРЕДИШЕН ГЛАВЕН ДЕЛ (Содржината на страницата) */}
      <div style={{ flex: 1, maxWidth: '1050px', margin: '0 auto' }}>
        {children}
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
          src={rightImage}
          alt="Здрава храна десно"
          style={{ width: '100%', height: '100%', objectFit: 'cover' }}
        />
      </div>

    </div>
  );
}

export default PageLayout;