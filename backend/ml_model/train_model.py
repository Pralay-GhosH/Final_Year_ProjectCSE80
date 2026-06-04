
# ==========================================
# ADVANCED ATS ML TRAINING SYSTEM
# MULTI MODEL COMPARISON VERSION
# ==========================================

import re
import pickle
import pandas as pd
import numpy as np

import matplotlib.pyplot as plt
import seaborn as sns

from datasets import load_dataset

from sklearn.model_selection import train_test_split

from sklearn.feature_extraction.text import TfidfVectorizer

from sklearn.preprocessing import LabelEncoder

from sklearn.metrics import (
    accuracy_score,
    precision_score,
    recall_score,
    f1_score,
    classification_report,
    confusion_matrix
)

# ==========================================
# ML MODELS
# ==========================================

from sklearn.linear_model import LogisticRegression

from sklearn.naive_bayes import MultinomialNB

from sklearn.svm import SVC

from sklearn.ensemble import RandomForestClassifier

from sklearn.neural_network import MLPClassifier

from xgboost import XGBClassifier


# ==========================================
# LOAD DATASET
# ==========================================

print("\nLoading Hugging Face Dataset...\n")

dataset = load_dataset(
    "cnamuangtoun/resume-job-description-fit"
)

df = pd.DataFrame(
    dataset["train"]
)

print(f"Dataset Size: {len(df)}")


# ==========================================
# TEXT CLEANING
# ==========================================

def clean_text(text):

    if not isinstance(text, str):

        return ""

    text = text.lower()

    text = re.sub(
        r"[^a-zA-Z0-9+#.\s]",
        " ",
        text
    )

    text = re.sub(
        r"\s+",
        " ",
        text
    )

    return text.strip()


# ==========================================
# DATA CLEANING
# ==========================================

df = df.dropna(
    subset=[
        "resume_text",
        "job_description_text",
        "label"
    ]
)

df["resume_text"] = df[
    "resume_text"
].apply(clean_text)

df["job_description_text"] = df[
    "job_description_text"
].apply(clean_text)

df["combined_text"] = (

    df["resume_text"]

    + " [SEP] "

    + df["job_description_text"]

)

print("\nCleaning Complete")


# ==========================================
# LABEL ENCODING
# ==========================================

label_encoder = LabelEncoder()

y = label_encoder.fit_transform(
    df["label"]
)

print("\nClasses:")
print(label_encoder.classes_)


# ==========================================
# TF-IDF
# ==========================================

vectorizer = TfidfVectorizer(

    max_features=12000,

    stop_words="english",

    ngram_range=(1, 2),

    min_df=2,

    max_df=0.95,

    sublinear_tf=True

)

X = vectorizer.fit_transform(
    df["combined_text"]
)

print(
    f"\nFeature Shape: {X.shape}"
)


# ==========================================
# TRAIN TEST SPLIT
# ==========================================

X_train, X_test, y_train, y_test = train_test_split(

    X,
    y,

    test_size=0.2,

    random_state=42,

    stratify=y

)

print("\nTrain Test Split Done")

# ==========================================
# DEFINE MODELS
# ==========================================

models = {

    "Logistic Regression":

        LogisticRegression(
            max_iter=1000,
            random_state=42
        ),

    "Naive Bayes":

        MultinomialNB(),

    "SVM":

        SVC(
            probability=True,
            random_state=42
        ),

    "Random Forest":

        RandomForestClassifier(
            n_estimators=200,
            random_state=42,
            n_jobs=-1
        ),

    "Neural Network":

        MLPClassifier(
            hidden_layer_sizes=(100,),
            max_iter=500,
            random_state=42
        ),

    "XGBoost":

        XGBClassifier(

            n_estimators=300,

            max_depth=8,

            learning_rate=0.1,

            subsample=0.9,

            colsample_bytree=0.9,

            objective="multi:softprob",

            eval_metric="mlogloss",

            random_state=42

        )
}


# ==========================================
# TRAIN ALL MODELS
# ==========================================

results = []

xgb_model = None
xgb_predictions = None

print("\nStarting Model Training...\n")

for model_name, model in models.items():

    print(f"\nTraining {model_name}...")

    model.fit(
        X_train,
        y_train
    )

    y_pred = model.predict(
        X_test
    )

    accuracy = accuracy_score(
        y_test,
        y_pred
    )

    precision = precision_score(

        y_test,
        y_pred,

        average="weighted",

        zero_division=0

    )

    recall = recall_score(

        y_test,
        y_pred,

        average="weighted",

        zero_division=0

    )

    f1 = f1_score(

        y_test,
        y_pred,

        average="weighted",

        zero_division=0

    )

    print(
        f"Accuracy : {accuracy:.4f}"
    )

    print(
        f"Precision: {precision:.4f}"
    )

    print(
        f"Recall   : {recall:.4f}"
    )

    print(
        f"F1 Score : {f1:.4f}"
    )

    results.append({

        "Model": model_name,

        "Accuracy": accuracy,

        "Precision": precision,

        "Recall": recall,

        "F1": f1

    })

    if model_name == "XGBoost":

        xgb_model = model

        xgb_predictions = y_pred


# ==========================================
# RESULTS DATAFRAME
# ==========================================

results_df = pd.DataFrame(
    results
)

print("\n==============================")
print("MODEL COMPARISON RESULTS")
print("==============================\n")

print(results_df)

results_df.to_csv(

    "model_results.csv",

    index=False

)

print(
    "\nResults saved to model_results.csv"
)

# ==========================================
# GENERATE GRAPHS
# ==========================================

print("\nGenerating Graphs...\n")

# Accuracy Graph

plt.figure(figsize=(10, 6))

plt.bar(
    results_df["Model"],
    results_df["Accuracy"]
)

plt.title("Accuracy Comparison")
plt.xlabel("Models")
plt.ylabel("Accuracy")

plt.xticks(rotation=20)

plt.tight_layout()

plt.savefig(
    "accuracy_comparison.png"
)

plt.close()


# Precision Graph

plt.figure(figsize=(10, 6))

plt.bar(
    results_df["Model"],
    results_df["Precision"]
)

plt.title("Precision Comparison")
plt.xlabel("Models")
plt.ylabel("Precision")

plt.xticks(rotation=20)

plt.tight_layout()

plt.savefig(
    "precision_comparison.png"
)

plt.close()


# Recall Graph

plt.figure(figsize=(10, 6))

plt.bar(
    results_df["Model"],
    results_df["Recall"]
)

plt.title("Recall Comparison")
plt.xlabel("Models")
plt.ylabel("Recall")

plt.xticks(rotation=20)

plt.tight_layout()

plt.savefig(
    "recall_comparison.png"
)

plt.close()


# F1 Graph

plt.figure(figsize=(10, 6))

plt.bar(
    results_df["Model"],
    results_df["F1"]
)

plt.title("F1 Score Comparison")
plt.xlabel("Models")
plt.ylabel("F1 Score")

plt.xticks(rotation=20)

plt.tight_layout()

plt.savefig(
    "f1_comparison.png"
)

plt.close()


# ==========================================
# COMBINED GRAPH
# ==========================================

results_df.plot(

    x="Model",

    y=[
        "Accuracy",
        "Precision",
        "Recall",
        "F1"
    ],

    kind="bar",

    figsize=(12, 6)

)

plt.title(
    "Model Performance Comparison"
)

plt.xlabel(
    "Models"
)

plt.ylabel(
    "Score"
)

plt.xticks(rotation=20)

plt.tight_layout()

plt.savefig(
    "model_comparison.png"
)

plt.close()


# ==========================================
# XGBOOST CONFUSION MATRIX
# ==========================================

cm = confusion_matrix(
    y_test,
    xgb_predictions
)

plt.figure(figsize=(8, 6))

sns.heatmap(

    cm,

    annot=True,

    fmt="d",

    cmap="Blues"

)

plt.title(
    "XGBoost Confusion Matrix"
)

plt.xlabel(
    "Predicted"
)

plt.ylabel(
    "Actual"
)

plt.tight_layout()

plt.savefig(
    "confusion_matrix_xgboost.png"
)

plt.close()

print(
    "Confusion Matrix Saved"
)


# ==========================================
# SAVE XGBOOST MODEL
# ==========================================

pickle.dump(

    xgb_model,

    open(
        "career_model.pkl",
        "wb"
    )

)

pickle.dump(

    vectorizer,

    open(
        "vectorizer.pkl",
        "wb"
    )

)

pickle.dump(

    label_encoder,

    open(
        "label_encoder.pkl",
        "wb"
    )

)

print(
    "\nXGBoost Model Saved"
)


# ==========================================
# SAMPLE PREDICTION
# ==========================================

sample_resume = """

Python Machine Learning
TensorFlow SQL
Deep Learning NLP

"""

sample_jd = """

Looking for a Machine Learning Engineer
with Python, NLP, TensorFlow and SQL.

"""

sample_text = clean_text(

    sample_resume

    + " [SEP] "

    + sample_jd

)

sample_vector = vectorizer.transform(
    [sample_text]
)

prediction_probs = xgb_model.predict_proba(
    sample_vector
)[0]

top_index = np.argmax(
    prediction_probs
)

prediction = label_encoder.inverse_transform(
    [top_index]
)[0]

confidence = prediction_probs[
    top_index
] * 100

print("\n====================")
print("SAMPLE PREDICTION")
print("====================")

print(
    f"Prediction : {prediction}"
)

print(
    f"Confidence : {confidence:.2f}%"
)

print("\nTraining Complete")

print("\nGenerated Files:")

print("model_results.csv")

print("accuracy_comparison.png")

print("precision_comparison.png")

print("recall_comparison.png")

print("f1_comparison.png")

print("model_comparison.png")

print("confusion_matrix_xgboost.png")

print("career_model.pkl")

print("vectorizer.pkl")

print("label_encoder.pkl")