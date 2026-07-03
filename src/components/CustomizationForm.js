"use client";

export default function CustomizationForm({ config, onChange }) {
  const handleChange = (e) => {
    const { name, value } = e.target;
    onChange({ ...config, [name]: name === "size" ? parseInt(value) : value });
  };

  return (
    <div className="glass-panel">
      <div className="form-group">
        <label htmlFor="value">URL or Text</label>
        <input
          type="text"
          id="value"
          name="value"
          className="form-control"
          placeholder="https://example.com"
          value={config.value}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <div className="col">
          <div className="form-group">
            <label htmlFor="fgColor">Foreground</label>
            <input
              type="color"
              id="fgColor"
              name="fgColor"
              className="form-control"
              value={config.fgColor}
              onChange={handleChange}
            />
          </div>
        </div>
        <div className="col">
          <div className="form-group">
            <label htmlFor="bgColor">Background</label>
            <input
              type="color"
              id="bgColor"
              name="bgColor"
              className="form-control"
              value={config.bgColor}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="size">Size: <span className="range-slider-value">{config.size}px</span></label>
        <input
          type="range"
          id="size"
          name="size"
          className="range-slider"
          min="128"
          max="512"
          step="8"
          value={config.size}
          onChange={handleChange}
        />
      </div>

      <div className="row">
        <div className="col">
          <div className="form-group select-wrapper">
            <label htmlFor="level">Error Correction</label>
            <select
              id="level"
              name="level"
              className="form-control"
              value={config.level}
              onChange={handleChange}
            >
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%)</option>
            </select>
          </div>
        </div>
      </div>

      <div className="form-group">
        <label htmlFor="logo">Logo URL (Optional)</label>
        <input
          type="text"
          id="logo"
          name="logo"
          className="form-control"
          placeholder="https://example.com/logo.png"
          value={config.logo}
          onChange={handleChange}
        />
      </div>
    </div>
  );
}
