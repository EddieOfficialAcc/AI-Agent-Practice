-- Portfolio holdings schema and dummy data

USE trade_desk;

DROP TABLE IF EXISTS portfolio_holdings;

CREATE TABLE portfolio_holdings (
  id            INT AUTO_INCREMENT PRIMARY KEY,
  symbol        VARCHAR(16)    NOT NULL,
  sector        VARCHAR(32)    NOT NULL,
  quantity      INT            NOT NULL,
  avg_cost      DECIMAL(12,4)  NOT NULL,
  current_price DECIMAL(12,4)  NOT NULL,
  KEY idx_symbol (symbol)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

INSERT INTO portfolio_holdings (symbol, sector, quantity, avg_cost, current_price) VALUES
  ('AAPL',  'Technology',   150, 210.0000, 234.5200),
  ('MSFT',  'Technology',    80, 380.0000, 425.1800),
  ('GOOGL', 'Communication', 200, 165.0000, 178.3400),
  ('NVDA',  'Technology',   300,  98.5000, 124.6500),
  ('AMZN',  'Consumer',     120, 185.0000, 198.0700),
  ('META',  'Communication', 40, 480.0000, 542.8900),
  ('JPM',   'Financial',     60, 170.0000, 195.2000),
  ('JNJ',   'Healthcare',    50, 155.0000, 148.3000);
