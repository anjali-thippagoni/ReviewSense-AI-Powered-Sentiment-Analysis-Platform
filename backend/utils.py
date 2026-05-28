import re
import string
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk import download


def ensure_nltk_data():
    downloads = ["punkt", "wordnet", "stopwords", "omw-1.4"]
    for pack in downloads:
        try:
            download(pack, quiet=True)
        except Exception:
            pass


def normalize_text(text: str) -> str:
    text = text.lower()
    text = re.sub(r"https?://\S+", "", text)
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    text = re.sub(r"\s+", " ", text).strip()
    return text


def tokenize_and_clean(text: str) -> str:
    ensure_nltk_data()
    lemmatizer = WordNetLemmatizer()
    stops = set(stopwords.words("english"))
    tokens = [lemmatizer.lemmatize(tok) for tok in text.split() if tok and tok not in stops]
    return " ".join(tokens)
