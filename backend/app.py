from flask import Flask, request, jsonify

app = Flask(__name__)

@app.route('/process', methods=['POST'])
def process():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    return jsonify({"message": f"Hello {name}! Your email {email} has been successfully received by Nova Backend 🚀"})

@app.route('/')
def home():
    return "✅ Nova Flask Backend Running"

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)
