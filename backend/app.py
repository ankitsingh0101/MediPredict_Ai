from flask import Flask, request, jsonify
from flask_cors import CORS
import pickle
import numpy as np

app = Flask(__name__)
CORS(app)

# load model + columns
model = pickle.load(open("model/model.pkl", "rb"))
columns = pickle.load(open("model/columns.pkl", "rb"))

@app.route("/predict", methods=["POST"])
def predict():
    symptoms = request.json["symptoms"]

    input_data = [1 if col in symptoms else 0 for col in columns]
    input_array = np.array(input_data).reshape(1, -1)

    probs = model.predict_proba(input_array)[0]
    classes = model.classes_

    top_indices = probs.argsort()[::-1]

    results = [
        {
            "disease": classes[i],
            "confidence": round(probs[i] * 100, 2)
        }
        for i in top_indices
    ]

    return jsonify({
        "predictions": results
    })


# 🔥 NEW ROUTE (for frontend)
@app.route("/symptoms", methods=["GET"])
def get_symptoms():
    return jsonify(columns)


if __name__ == "__main__":
    app.run(debug=True)