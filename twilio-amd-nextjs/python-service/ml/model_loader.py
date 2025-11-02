from transformers import Wav2Vec2ForCTC, Wav2Vec2Tokenizer

class ModelLoader:
    def __init__(self, model_name: str):
        self.model_name = model_name
        self.model = None
        self.tokenizer = None

    def load_model(self):
        self.tokenizer = Wav2Vec2Tokenizer.from_pretrained(self.model_name)
        self.model = Wav2Vec2ForCTC.from_pretrained(self.model_name)

    def get_model(self):
        if self.model is None or self.tokenizer is None:
            self.load_model()
        return self.model, self.tokenizer

# Example usage
if __name__ == "__main__":
    model_loader = ModelLoader("jakeBland/wav2vec-vm-finetune")
    model, tokenizer = model_loader.get_model()