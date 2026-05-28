from pathlib import Path
from . import nlp


def main():
    base_path = Path(__file__).resolve().parent.parent
    dataset_path = base_path / "datasets" / "sample_reviews.csv"
    if not dataset_path.exists():
        dataset_path = base_path.parent / "datasets" / "sample_reviews.csv"

    model, vectorizer, accuracy = nlp.train_model(str(dataset_path))
    print(f"Saved model to {nlp.settings.MODEL_FILE}")
    print(f"Saved vectorizer to {nlp.settings.VECTORIZER_FILE}")
    print(f"Model accuracy: {accuracy:.3f}")


if __name__ == "__main__":
    main()
