import React, { useState } from 'react';

const Hex2Rgb = () => {
  const [hex, setHex] = useState('');
  const [rgb, setRgb] = useState(null);
  const [error, setError] = useState(false);

  // Функция для конвертации HEX в RGB
  const hexToRgb = (hexCode) => {
    // Проверка формата #RRGGBB
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hexCode);
    if (!result) return null;
    const r = parseInt(result[1], 16);
    const g = parseInt(result[2], 16);
    const b = parseInt(result[3], 16);
    return `rgb(${r}, ${g}, ${b})`;
  };

  const handleChange = (e) => {
    const value = e.target.value;
    setHex(value);

    // Ждём полных 7 символов (включая #)
    if (value.length === 7) {
      const rgbString = hexToRgb(value);
      if (rgbString) {
        setRgb(rgbString);
        setError(false);
      } else {
        setRgb(null);
        setError(true);
      }
    } else {
      // Если не полный ввод, не показываем ошибку, сбрасываем результаты
      setRgb(null);
      setError(false);
    }
  };

  // Стиль для контейнера с динамическим фоном
  const containerStyle = {
    backgroundColor: rgb ? rgb : '#ffffff',
    transition: 'background-color 0.3s',
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  };

  return (
    <div style={containerStyle}>
      <div className="converter-card">
        <h1>HEX to RGB Converter</h1>
        <input
          type="text"
          value={hex}
          onChange={handleChange}
          placeholder="#000000"
          maxLength="7"
        />
        {rgb && <div className="result">RGB: {rgb}</div>}
        {error && <div className="error">Ошибка: неверный HEX-код</div>}
      </div>
    </div>
  );
};

export default Hex2Rgb;