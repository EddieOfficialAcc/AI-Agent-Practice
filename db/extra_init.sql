-- Schema + dummy data for Markets, Watchlist, Settings
-- (Reports is computed from trade_orders, no new table needed)

USE trade_desk;

-- ── Markets: major ETFs and stocks with live-ish quotes ──
DROP TABLE IF EXISTS market_quotes;
CREATE TABLE market_quotes (
  id             INT AUTO_INCREMENT PRIMARY KEY,
  symbol         VARCHAR(16)    NOT NULL,
  name           VARCHAR(64)    NOT NULL,
  price          DECIMAL(12,4)  NOT NULL,
  price_change   DECIMAL(12,4)  NOT NULL,
  change_percent DECIMAL(8,4)   NOT NULL,
  volume         BIGINT         NOT NULL,
  KEY idx_symbol (symbol)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO market_quotes (symbol, name, price, price_change, change_percent, volume) VALUES
  ('SPY',  'S&P 500 ETF',      545.7200,   3.4100,  0.6300, 72300000),
  ('QQQ',  'Nasdaq 100 ETF',   482.1500,   5.2800,  1.1100, 38900000),
  ('DIA',  'Dow Jones ETF',    412.8600,  -1.2200, -0.3000, 12100000),
  ('AAPL', 'Apple Inc.',       234.5200,   2.1800,  0.9400, 48200000),
  ('MSFT', 'Microsoft Corp.',  425.1800,   4.6200,  1.1000, 22700000),
  ('GOOGL','Alphabet Inc.',    178.3400,   1.0500,  0.5900, 18500000),
  ('TSLA', 'Tesla Inc.',       252.7100,  -3.8600, -1.5000, 89400000),
  ('NVDA', 'NVIDIA Corp.',     124.6500,   3.1200,  2.5700, 156800000);

-- ── Watchlist: symbols the user is tracking ──
DROP TABLE IF EXISTS watchlist_items;
CREATE TABLE watchlist_items (
  id           INT AUTO_INCREMENT PRIMARY KEY,
  symbol       VARCHAR(16)    NOT NULL,
  name         VARCHAR(64)    NOT NULL,
  target_price DECIMAL(12,4)  NOT NULL,
  notes        VARCHAR(256)   DEFAULT '',
  added_date   DATE           NOT NULL,
  KEY idx_symbol (symbol)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO watchlist_items (symbol, name, target_price, notes, added_date) VALUES
  ('AMD',  'Advanced Micro Devices', 170.0000, 'Buy dip below $170',           '2026-07-20'),
  ('COIN', 'Coinbase Global',        245.0000, 'Watch crypto momentum',         '2026-07-22'),
  ('PLTR', 'Palantir Technologies',   32.5000, 'Earnings next week',            '2026-07-25'),
  ('BABA', 'Alibaba Group',           82.0000, 'Long-term China play',          '2026-07-15');

-- ── Settings: simple key-value store ──
DROP TABLE IF EXISTS user_settings;
CREATE TABLE user_settings (
  id    INT AUTO_INCREMENT PRIMARY KEY,
  `key`   VARCHAR(64)  NOT NULL UNIQUE,
  value VARCHAR(256) NOT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;

INSERT INTO user_settings (`key`, value) VALUES
  ('theme',               'light'),
  ('default_order_type',  'Market'),
  ('default_quantity',    '100'),
  ('confirm_orders',      'true'),
  ('show_advanced_charts','false'),
  ('email_alerts',        'true');
