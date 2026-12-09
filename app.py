from flask import Flask, request, jsonify, render_template

app = Flask(__name__)

@app.route("/")
def home():
    return render_template("index.html")


@app.route("/profile", methods=["POST"])
def create_profile():

    data = request.get_json(silent=True)

    if not data:
        return jsonify({"error": "Invalid JSON data"}), 400

    name = data.get("name", "").strip()
    bio = data.get("bio", "").strip()
    image = data.get("image", "").strip()

    if not name or not bio or not image:
        return jsonify({"error": "All fields are required"}), 400

    if len(bio) > 200:
        return jsonify({"error": "Bio must not exceed 200 characters"}), 400

    if not image.startswith("https://"):
        return jsonify({"error": "Image URL must start with https://"}), 400

    return jsonify({
        "name": name,
        "bio": bio,
        "image": image
    }), 200


if __name__ == "__main__":
    app.run(debug=True)