CREATE TABLE IF NOT EXISTS animals (
  id SERIAL PRIMARY KEY,
  name VARCHAR(150) NOT NULL,
  category VARCHAR(20) NOT NULL CHECK (category IN ('gado', 'galinhas', 'ovelhas', 'peixes')),
  quantity INTEGER NOT NULL CHECK (quantity >= 0),
  age_months INTEGER CHECK (age_months >= 0),
  weight_kg NUMERIC(10, 2) CHECK (weight_kg >= 0),
  description TEXT,
  created_at TIMESTAMP NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMP NOT NULL DEFAULT NOW()
);
