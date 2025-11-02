from flask import Flask, request, jsonify
import numpy as np
import torch
from transformers import Wav2Vec2ForCTC, Wav2Vec2Tokenizer

app = Flask(__name__)

# Load the Hugging Face model and tokenizer
tokenizer = Wav2Vec2Tokenizer.from_pretrained("jakeBland/wav2vec-vm-finetune")
model = Wav2Vec2ForCTC.from_pretrained("jakeBland/wav2vec-vm-finetune")

@app.route('/predict', methods=['POST'])
def predict():
    audio_file = request.files['audio']
    audio_input = audio_file.read()

    # Preprocess the audio input
    input_values = tokenizer(audio_input, return_tensors="pt").input_values

    # Perform inference
    with torch.no_grad():
        logits = model(input_values).logits

    # Get predicted ids
    predicted_ids = torch.argmax(logits, dim=-1)

    # Decode the ids to text
    transcription = tokenizer.batch_decode(predicted_ids)

    # Simple logic to determine if it's human or voicemail based on transcription
    if len(transcription) > 0:
        response_label = 'human' if 'hello' in transcription[0].lower() else 'voicemail'
        confidence = 0.95  # Placeholder for confidence score
    else:
        response_label = 'unknown'
        confidence = 0.0

    return jsonify({'label': response_label, 'confidence': confidence})

if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000)