from flask import Flask, render_template, request, jsonify
from logic import generate_poster

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/generate", methods=["POST"])
def generate():
    data = request.json

    topic = data.get("topic")
    audience = data.get("audience")
    tone = data.get("tone")

    result = generate_poster(topic, tone, audience)

    return jsonify(result)

if __name__ == "__main__":
    app.run(debug=True)
