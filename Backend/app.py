from flask import Flask, jsonify, request
from flask_cors import CORS
from dotenv import load_dotenv
import os
import pymysql
from pymysql.cursors import DictCursor
from datetime import datetime, date

load_dotenv()

app = Flask(__name__)
CORS(app)


def get_db_connection():
    return pymysql.connect(
        host=os.environ.get("MYSQL_HOST", "127.0.0.1"),
        port=int(os.environ.get("MYSQL_PORT", "3306")),
        user=os.environ.get("MYSQL_USER", "trader"),
        password=os.environ.get("MYSQL_PASSWORD", "traderpassword"),
        database=os.environ.get("MYSQL_DB", "trade_desk"),
        charset="utf8mb4",
        cursorclass=DictCursor,
    )


def serialize_order(row):
    """Convert DB row to JSON-safe dict with frontend-friendly field names."""
    return {
        "id": row["id"],
        "symbol": row["symbol"],
        "side": row["side"],
        "type": row["type"],
        "price": float(row["price"]),
        "quantity": row["quantity"],
        "status": row["status"],
        "time": row["time"].strftime("%Y-%m-%d %H:%M:%S")
        if isinstance(row["time"], datetime)
        else str(row["time"]),
    }


@app.route("/api/health")
def health():
    return jsonify({"status": "ok", "message": "Flask backend is running"})


@app.route("/api/orders")
def get_orders():
    try:
        conn = get_db_connection()
        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT * FROM trade_orders ORDER BY time DESC")
                rows = cursor.fetchall()
            return jsonify([serialize_order(r) for r in rows])
        finally:
            conn.close()
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/portfolio")
def get_portfolio():
    try:
        conn = get_db_connection()
        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT * FROM portfolio_holdings ORDER BY symbol")
                rows = cursor.fetchall()

            holdings = []
            total_mv = 0.0
            total_cost = 0.0

            for r in rows:
                qty = r["quantity"]
                avg_cost = float(r["avg_cost"])
                cur_price = float(r["current_price"])
                mv = qty * cur_price
                cost = qty * avg_cost
                pnl = mv - cost
                pnl_pct = (pnl / cost * 100.0) if cost else 0.0

                holdings.append({
                    "symbol": r["symbol"],
                    "sector": r["sector"],
                    "quantity": qty,
                    "avg_cost": avg_cost,
                    "current_price": cur_price,
                    "market_value": round(mv, 2),
                    "cost_basis": round(cost, 2),
                    "pnl": round(pnl, 2),
                    "pnl_percent": round(pnl_pct, 2),
                })
                total_mv += mv
                total_cost += cost

            total_pnl = total_mv - total_cost
            summary = {
                "total_market_value": round(total_mv, 2),
                "total_cost_basis": round(total_cost, 2),
                "total_pnl": round(total_pnl, 2),
                "total_pnl_percent": round(
                    (total_pnl / total_cost * 100.0) if total_cost else 0.0, 2
                ),
                "holding_count": len(holdings),
            }
            return jsonify({"holdings": holdings, "summary": summary})
        finally:
            conn.close()
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/markets")
def get_markets():
    try:
        conn = get_db_connection()
        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT * FROM market_quotes ORDER BY symbol")
                rows = cursor.fetchall()
            return jsonify([
                {
                    "symbol": r["symbol"],
                    "name": r["name"],
                    "price": float(r["price"]),
                    "change": float(r["price_change"]),
                    "change_percent": float(r["change_percent"]),
                    "volume": r["volume"],
                }
                for r in rows
            ])
        finally:
            conn.close()
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/watchlist")
def get_watchlist():
    try:
        conn = get_db_connection()
        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT * FROM watchlist_items ORDER BY added_date DESC")
                rows = cursor.fetchall()
            return jsonify([
                {
                    "id": r["id"],
                    "symbol": r["symbol"],
                    "name": r["name"],
                    "target_price": float(r["target_price"]),
                    "notes": r["notes"],
                    "added_date": r["added_date"].strftime("%Y-%m-%d")
                    if isinstance(r["added_date"], date)
                    else str(r["added_date"]),
                }
                for r in rows
            ])
        finally:
            conn.close()
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/reports")
def get_reports():
    try:
        conn = get_db_connection()
        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT * FROM trade_orders")
                rows = cursor.fetchall()

            by_status = {}
            by_side = {"Buy": 0, "Sell": 0}
            by_symbol = {}
            filled_volume = 0
            filled_value = 0.0

            for r in rows:
                st = r["status"]
                by_status[st] = by_status.get(st, 0) + 1
                by_side[r["side"]] = by_side.get(r["side"], 0) + 1
                sym = r["symbol"]
                by_symbol[sym] = by_symbol.get(sym, 0) + 1
                if st == "Filled":
                    filled_volume += r["quantity"]
                    filled_value += r["quantity"] * float(r["price"])

            return jsonify({
                "summary": {
                    "total_orders": len(rows),
                    "by_status": by_status,
                    "by_side": by_side,
                    "by_symbol": by_symbol,
                    "filled_volume": filled_volume,
                    "filled_value": round(filled_value, 2),
                },
            })
        finally:
            conn.close()
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/settings", methods=["GET"])
def get_settings():
    try:
        conn = get_db_connection()
        try:
            with conn.cursor() as cursor:
                cursor.execute("SELECT `key`, value FROM user_settings")
                rows = cursor.fetchall()
            return jsonify({r["key"]: r["value"] for r in rows})
        finally:
            conn.close()
    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/api/settings", methods=["PUT"])
def update_settings():
    try:
        data = request.get_json()
        if not data:
            return jsonify({"error": "No data provided"}), 400
        conn = get_db_connection()
        try:
            with conn.cursor() as cursor:
                for k, v in data.items():
                    cursor.execute(
                        "INSERT INTO user_settings (`key`, value) VALUES (%s, %s) "
                        "ON DUPLICATE KEY UPDATE value = %s",
                        (k, str(v), str(v)),
                    )
            conn.commit()
            return jsonify({"status": "ok", "updated": list(data.keys())})
        finally:
            conn.close()
    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    port = int(os.environ.get("PORT", 5000))
    host = os.environ.get("HOST", "0.0.0.0")
    debug = os.environ.get("FLASK_DEBUG", "0") == "1"
    app.run(host=host, debug=debug, port=port)
