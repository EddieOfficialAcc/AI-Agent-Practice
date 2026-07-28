-- Trade Desk database schema and dummy data
-- This script runs automatically on first container start (mounted in /docker-entrypoint-initdb.d/)

CREATE DATABASE IF NOT EXISTS trade_desk
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;

USE trade_desk;

-- Drop existing table for clean re-init (idempotent on first run)
DROP TABLE IF EXISTS trade_orders;

CREATE TABLE trade_orders (
  id        VARCHAR(32)    NOT NULL,
  symbol    VARCHAR(16)    NOT NULL,
  side      ENUM('Buy','Sell') NOT NULL,
  type      ENUM('Market','Limit') NOT NULL,
  price     DECIMAL(12,4)  NOT NULL,
  quantity  INT            NOT NULL,
  status    ENUM('Filled','Pending','Partial','Cancelled','Rejected') NOT NULL,
  time      DATETIME       NOT NULL,
  PRIMARY KEY (id),
  KEY idx_symbol (symbol),
  KEY idx_status (status),
  KEY idx_time (time)
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Dummy data — matches the mock orders shown in the frontend
INSERT INTO trade_orders (id, symbol, side, type, price, quantity, status, time) VALUES
  ('TX20260727-0001', 'AAPL',  'Buy',  'Market', 234.5200, 100, 'Filled',    '2026-07-27 09:31:22'),
  ('TX20260727-0002', 'MSFT',  'Sell', 'Limit',  425.1800,  50, 'Pending',   '2026-07-27 09:45:08'),
  ('TX20260727-0003', 'GOOGL', 'Buy',  'Limit',  178.3400, 200, 'Filled',    '2026-07-27 10:02:55'),
  ('TX20260727-0004', 'TSLA',  'Sell', 'Market', 252.7100,  75, 'Cancelled', '2026-07-27 10:18:40'),
  ('TX20260727-0005', 'NVDA',  'Buy',  'Limit',  124.6500, 300, 'Partial',   '2026-07-27 10:33:12'),
  ('TX20260727-0006', 'AMZN',  'Sell', 'Limit',  198.0700, 120, 'Filled',    '2026-07-27 11:05:47'),
  ('TX20260727-0007', 'META',  'Buy',  'Market', 542.8900,  40, 'Rejected',  '2026-07-27 11:22:33'),
  ('TX20260727-0008', 'NFLX',  'Buy',  'Limit',  685.4000,  25, 'Pending',   '2026-07-27 13:48:19');
