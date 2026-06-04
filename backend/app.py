# =========================================
# UPDATED AI RESUME ANALYZER BACKEND
# app.py
# =========================================

from flask import Flask, request, jsonify
from flask_cors import CORS

import os
import re
import json
import pickle
import numpy as np
import PyPDF2
import spacy

from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity

from db import get_connection
from insert_resume import insert_resume
from insert_prediction import insert_prediction
from insert_skills import insert_skills
from resume_generator import resume_generator
from resume_parser import parse_resume


# =========================================
# LOAD SPACY MODEL
# =========================================

nlp = spacy.load("en_core_web_sm")


# =========================================
# LOAD SENTENCE TRANSFORMER
# =========================================

semantic_model = SentenceTransformer(
    "all-MiniLM-L6-v2"
)


# =========================================
# FLASK APP
# =========================================

app = Flask(__name__)

CORS(app)

app.register_blueprint(resume_generator)


# =========================================
# BASE DIRECTORY
# =========================================

BASE_DIR = os.path.dirname(
    os.path.abspath(__file__)
)


# =========================================
# FILE PATHS
# =========================================

UPLOAD_FOLDER = os.path.join(
    BASE_DIR,
    "uploads"
)

SKILLS_FILE = os.path.join(
    BASE_DIR,
    "keywords",
    "skills.txt"
)

DEGREES_FILE = os.path.join(
    BASE_DIR,
    "keywords",
    "degrees.txt"
)

EXPERIENCE_FILE = os.path.join(
    BASE_DIR,
    "keywords",
    "experience_keywords.txt"
)

JOB_ROLES_FILE = os.path.join(
    BASE_DIR,
    "keywords",
    "job_roles.txt"
)

MODEL_FILE = os.path.join(
    BASE_DIR,
    "ml_model",
    "career_model.pkl"
)

VECTORIZER_FILE = os.path.join(
    BASE_DIR,
    "ml_model",
    "vectorizer.pkl"
)

LABEL_ENCODER_FILE = os.path.join(
    BASE_DIR,
    "ml_model",
    "label_encoder.pkl"
)


# =========================================
# CREATE UPLOADS FOLDER
# =========================================

os.makedirs(
    UPLOAD_FOLDER,
    exist_ok=True
)


# =========================================
# LOAD MODEL
# =========================================

with open(MODEL_FILE, "rb") as file:

    model = pickle.load(file)

with open(VECTORIZER_FILE, "rb") as file:

    vectorizer = pickle.load(file)

with open(LABEL_ENCODER_FILE, "rb") as file:

    label_encoder = pickle.load(file)


# =========================================
# LOAD KEYWORDS
# =========================================

def load_keywords(file_path):

    try:

        with open(
            file_path,
            "r",
            encoding="utf-8"
        ) as file:

            return [

                line.strip().lower()

                for line in file.readlines()

                if line.strip()

            ]

    except Exception as e:

        print("Keyword Loading Error:", e)

        return []


skills_db = load_keywords(SKILLS_FILE)

degree_keywords = load_keywords(DEGREES_FILE)

experience_keywords = load_keywords(EXPERIENCE_FILE)

job_roles_keywords = load_keywords(JOB_ROLES_FILE)


# =========================================
# CLEAN TEXT
# =========================================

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


# =========================================
# SKILL EXTRACTION
# =========================================

def extract_skills(text):

    found_skills = []

    normalized_text = text.lower()

    normalized_text = normalized_text.replace(".", " ")

    normalized_text = normalized_text.replace("-", " ")

    normalized_text = normalized_text.replace("_", " ")

    for skill in skills_db:

        normalized_skill = skill.lower()

        normalized_skill = normalized_skill.replace(".", " ")

        normalized_skill = normalized_skill.replace("-", " ")

        normalized_skill = normalized_skill.replace("_", " ")

        if normalized_skill in normalized_text:

            found_skills.append(skill)

    return list(set(found_skills))


# =========================================
# ATS SCORE FUNCTION
# =========================================

def calculate_ats_score(
    resume_text,
    job_description
):

    resume_embedding = semantic_model.encode(
        [resume_text]
    )

    jd_embedding = semantic_model.encode(
        [job_description]
    )

    similarity = cosine_similarity(

        resume_embedding,
        jd_embedding

    )[0][0]

    ats_score = round(
        similarity * 100,
        2
    )

    return ats_score


# =========================================
# MISSING SKILLS
# =========================================

def extract_missing_skills(
    resume_skills,
    job_description
):

    missing = []

    jd_lower = job_description.lower()

    for skill in skills_db:

        if skill.lower() in jd_lower:

            if skill.lower() not in [

                s.lower()

                for s in resume_skills

            ]:

                missing.append(skill)

    return list(set(missing))


# =========================================
# RESUME DATA EXTRACTION
# =========================================

def extract_resume_data(text):

    data = {

        "name": "",

        "email": "",

        "mobile_number": "",

        "skills": [],

        "degree": [],

        "experience": []

    }

    lower_text = text.lower()

    # EMAIL

    email_match = re.search(
        r'[\w\.-]+@[\w\.-]+',
        text
    )

    if email_match:

        data["email"] = email_match.group(0)

    # PHONE

    phone_matches = re.findall(
        r'(\+?\d[\d\-\s]{8,15}\d)',
        text
    )

    if phone_matches:
        data["mobile_number"] = phone_matches[0]


    # NAME

    doc = nlp(text)

    for ent in doc.ents:

        if ent.label_ == "PERSON":

            data["name"] = ent.text

            break

    # SKILLS

    data["skills"] = extract_skills(
        lower_text
    )

    # DEGREE

    found_degrees = []

    for degree in degree_keywords:

        if degree.lower() in lower_text:

            found_degrees.append(degree)

    data["degree"] = list(set(found_degrees))

    # EXPERIENCE

    found_experience = []

    for exp in experience_keywords:

        if exp.lower() in lower_text:

            found_experience.append(exp)

    data["experience"] = list(set(found_experience))

    return data


# =========================================
# HOME ROUTE
# =========================================

@app.route("/")

def home():

    return jsonify({

        "message":
            "AI Resume Analyzer Backend Running"

    })

# =========================================
# UPDATED PREDICT ROUTE
# =========================================

@app.route(
    "/predict",
    methods=["POST"]
)

def predict():

    try:

        if "resume" not in request.files:

            return jsonify({

                "success": False,

                "error":
                    "No resume uploaded"

            })

        file = request.files["resume"]

        if file.filename == "":

            return jsonify({

                "success": False,

                "error":
                    "Empty filename"

            })

        # =====================================
        # OPTIONAL JOB DESCRIPTION
        # =====================================

        job_description = request.form.get(

            "job_description",
            ""

        )

        # =====================================
        # SAVE FILE
        # =====================================

        file_path = os.path.join(

            UPLOAD_FOLDER,
            file.filename

        )

        file.save(file_path)

        # =====================================
        # PARSE RESUME
        # =====================================

        parsed_data = parse_resume(
            file_path
        )

        resume_text = parsed_data.get(
            "resume_text",
            ""
        )

        if not resume_text.strip():

            return jsonify({

                "success": False,

                "error":
                    "No text extracted from resume"

            })

        cleaned_resume = clean_text(
            resume_text
        )

        # =====================================
        # EXTRACT SKILLS
        # =====================================

        extracted_skills = extract_skills(
            cleaned_resume
        )

        # =====================================
        # DEFAULT RESPONSE VALUES
        # =====================================

        ats_score = None

        semantic_similarity = None

        missing_skills = []

        predicted_label = "Resume Analyzed"

        confidence_score = 0

        top_predictions = []

        # =====================================
        # IF JD EXISTS
        # USE REAL ML MODEL
        # =====================================

        if job_description.strip() != "":

            cleaned_jd = clean_text(
                job_description
            )

            combined_text = (

                cleaned_resume

                + " [SEP] "

                + cleaned_jd

            )

            vector = vectorizer.transform(
                [combined_text]
            )

            prediction_probs = model.predict_proba(
                vector
            )[0]

            top_index = np.argmax(
                prediction_probs
            )

            predicted_label = label_encoder.inverse_transform(

                [top_index]

            )[0]

            confidence_score = round(

                prediction_probs[top_index] * 100,

                2

            )

            # =================================
            # TOP PREDICTIONS
            # =================================

            top_indices = np.argsort(

                prediction_probs

            )[::-1]

            for idx in top_indices:

                label = label_encoder.inverse_transform(
                    [idx]
                )[0]

                score = round(

                    prediction_probs[idx] * 100,

                    2

                )

                top_predictions.append({

                    "role": label,

                    "score": score

                })

            # =================================
            # ATS SCORE
            # =================================

            ats_score = confidence_score

            semantic_similarity = confidence_score

            # =================================
            # MISSING SKILLS
            # =================================

            missing_skills = extract_missing_skills(

                extracted_skills,
                cleaned_jd

            )

        # =====================================
        # NO JD
        # LIGHTWEIGHT AI ANALYSIS
        # =====================================

        else:

            role_scores = {

                "Data Science": 0,
                "Web Development": 0,
                "DevOps & Cloud": 0,
                "Software Engineering": 0,
                "Cybersecurity": 0

            }

            skill_map = {

                "Data Science": [

                    "python",
                    "tensorflow",
                    "pytorch",
                    "machine learning",
                    "deep learning",
                    "nlp",
                    "sql"

                ],

                "Web Development": [

                    "react",
                    "javascript",
                    "node.js",
                    "html",
                    "css",
                    "django",
                    "flask"

                ],

                "DevOps & Cloud": [

                    "docker",
                    "kubernetes",
                    "aws",
                    "azure",
                    "gcp",
                    "jenkins"

                ],

                "Software Engineering": [

                    "java",
                    "c++",
                    "python",
                    "software engineering"

                ],

                "Cybersecurity": [

                    "cybersecurity",
                    "ethical hacking",
                    "penetration testing"

                ]

            }

            for role, keywords in skill_map.items():

                for keyword in keywords:

                    if keyword.lower() in cleaned_resume:

                        role_scores[role] += 1

            sorted_roles = sorted(

                role_scores.items(),

                key=lambda x: x[1],

                reverse=True

            )

            for role, score in sorted_roles:

                percentage = round(

                    (score / 7) * 100,

                    2

                )

                top_predictions.append({

                    "role": role,

                    "score": percentage

                })

            predicted_label = top_predictions[0]["role"]

            confidence_score = top_predictions[0]["score"]

        # =====================================
        # DATABASE SAVE
        # =====================================

        resume_id = insert_resume(

            1,

            cleaned_resume,

            file_path

        )

        insert_prediction(

            resume_id,

            predicted_label,

            confidence_score

        )

        insert_skills(

            resume_id,

            extracted_skills

        )

        # =====================================
        # FINAL RESPONSE
        # =====================================

        return jsonify({

            "success": True,

            "name":
                parsed_data.get("name", ""),

            "email":
                parsed_data.get("email", ""),

            "mobile_number":
                parsed_data.get(
                    "mobile_number",
                    ""
                ),

            "degree":
                parsed_data.get(
                    "degree",
                    []
                ),

            "experience":
                parsed_data.get(
                    "experience",
                    []
                ),

            "skills":
                extracted_skills,

            "predicted_role":
                predicted_label,

            "top_predictions":
                top_predictions,

            "resume_preview":
                cleaned_resume[:1000],

            "total_pages":
                1,

            "ats_score":
                ats_score,

            "semantic_similarity":
                semantic_similarity,

            "missing_skills":
                missing_skills

        })

    except Exception as e:

        print("Prediction Error:", e)

        return jsonify({

            "success": False,

            "error": str(e)

        })


# =========================================
# DASHBOARD API
# =========================================

@app.route(
    "/dashboard-data",
    methods=["GET"]
)

def dashboard_data():

    return jsonify({

        "success": True

    })


# =========================================
# RUN APP
# =========================================

if __name__ == "__main__":

    app.run(

        debug=True,

        host="0.0.0.0",

        port=5000

    )
