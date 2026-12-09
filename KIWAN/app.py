import sqlite3
import json
from flask import Flask, render_template, request

app = Flask(__name__)

def init_db():
    """Initializes the database with the orders table."""
    conn = sqlite3.connect('orders.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS orders
                 (id INTEGER PRIMARY KEY AUTOINCREMENT,
                  name TEXT,
                  phone TEXT,
                  garment_type TEXT,
                  material TEXT,
                  measurements TEXT)''')
    conn.commit()
    conn.close()

# Initialize the database when the app starts
init_db()

@app.route('/', methods=['GET', 'POST'])
def home():
    if request.method == 'POST':
        # This block runs when a client submits the form
        client_name = request.form.get('name')
        phone = request.form.get('phone')
        garment_type = request.form.get('garment_type')
        material = request.form.get('material')
        
        # Collect measurements (dynamic fields)
        measurements = {k: v for k, v in request.form.items() if k.startswith('measurement')}
        
        # Save to Database
        conn = sqlite3.connect('orders.db')
        c = conn.cursor()
        c.execute("INSERT INTO orders (name, phone, garment_type, material, measurements) VALUES (?, ?, ?, ?, ?)",
                  (client_name, phone, garment_type, material, json.dumps(measurements)))
        conn.commit()
        conn.close()
        
        print(f"New order received from: {client_name}")
        
    # This serves the HTML file located in the 'templates' folder
    return render_template('index.html')

if __name__ == '__main__':
    app.run(debug=True)