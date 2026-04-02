from flask import Flask, jsonify, request
from flask_cors import CORS
import hashlib
import json
from time import time

app = Flask(__name__)
CORS(app)

class Blockchain:
    def __init__(self):
        self.chain = []
        # Create the Genesis Block with no transactions
        self.create_block(transactions=[], previous_hash="0")

    def create_block(self, transactions, previous_hash):
        block = {
            "index": len(self.chain) + 1,
            "timestamp": time(),
            "transactions": transactions,
            "previous_hash": previous_hash,
            "hash": self.hash_block(transactions, previous_hash)
        }
        self.chain.append(block)
        return block

    def hash_block(self, transactions, previous_hash):
        # Use sort_keys=True so that JSON output is consistent for hashing
        block_string = json.dumps(transactions, sort_keys=True) + previous_hash
        return hashlib.sha256(block_string.encode()).hexdigest()

    def get_latest_block(self):
        return self.chain[-1]

# Initialize the blockchain
blockchain = Blockchain()

@app.route("/", methods=["GET"])
def home():
    return jsonify({
        "status": "running",
        "message": "Expense Tracker Blockchain API",
        "endpoints": {
            "GET /chain": "Get all blocks",
            "POST /add_transaction": "Add a new expense block"
        }
    }), 200

@app.route("/chain", methods=["GET"])
def get_chain():
    return jsonify(blockchain.chain), 200

@app.route("/add_transaction", methods=["POST"])
def add_transaction():
    data = request.get_json()
    required_fields = ["UPI_ID", "Amount", "Category"]
    if not all(field in data for field in required_fields):
        return jsonify({"error": "Missing transaction fields"}), 400

    # Use the latest block’s hash as the previous hash for the new block.
    previous_hash = blockchain.get_latest_block()["hash"]
    new_block = blockchain.create_block(data, previous_hash)
    return jsonify(new_block), 201

if __name__ == "__main__":
    import os
    port = int(os.environ.get("PORT", 5000))
    print(f"Starting blockchain server on port {port}")
    app.run(host="0.0.0.0", debug=False, port=port)
