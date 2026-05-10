import React, { useState } from 'react';

function StyleEditor() {
  const [text, setText] = useState('Пример текста');
  const [textColor, setTextColor] = useState('#000000');
  const [fontSize, setFontSize] = useState(16);
  const [isBold, setIsBold] = useState(false);

  const handleTextChange = (e) => setText(e.target.value);
  const handleColorChange = (e) => setTextColor(e.target.value);
  const handleSizeChange = (e) => setFontSize(e.target.value);
  const handleBoldChange = (e) => setIsBold(e.target.checked);

  const previewStyles = {
    color: textColor,
    fontSize: `${fontSize}px`,
    fontWeight: isBold ? 'bold' : 'normal'
  };

  return (
    <div className="style-editor">
      <div className="controls">
        <div className="control-group">
          <label htmlFor="text-input">Текст:</label>
          <input
            type="text"
            id="text-input"
            placeholder="Введите текст..."
            value={text}
            onChange={handleTextChange}
          />
        </div>

        <div className="control-group">
          <label htmlFor="color-input">Цвет текста:</label>
          <input
            type="color"
            id="color-input"
            value={textColor}
            onChange={handleColorChange}
          />
        </div>

        <div className="control-group">
          <label htmlFor="size-input">Размер шрифта:</label>
          <input
            type="range"
            id="size-input"
            min="12"
            max="48"
            step="1"
            value={fontSize}
            onChange={handleSizeChange}
          />
          <span>{fontSize}px</span>
        </div>

        <div className="control-group">
          <label htmlFor="bold-input">Жирный шрифт:</label>
          <input
            type="checkbox"
            id="bold-input"
            checked={isBold}
            onChange={handleBoldChange}
          />
        </div>
      </div>

      <div className="preview" style={previewStyles}>
        {text}
      </div>
    </div>
  );
}

export default StyleEditor;

