# ==========================================
# RESUME PARSER
# resume_parser.py
# ==========================================

import fitz
import re
import spacy

# LOAD SPACY MODEL
nlp = spacy.load("en_core_web_sm")


# ==========================================
# EXTRACT TEXT FROM PDF
# ==========================================

def extract_text_from_pdf(pdf_path):

    text = ""

    try:

        doc = fitz.open(pdf_path)

        for page in doc:

            text += page.get_text()

        doc.close()

    except Exception as e:

        print("PDF Extraction Error:", e)

    return text


# ==========================================
# CLEAN TEXT
# ==========================================

def clean_text(text):

    text = re.sub(r"\s+", " ", text)

    return text.strip()


# ==========================================
# EXTRACT EMAIL
# ==========================================

def extract_email(text):

    pattern = r"[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}"

    matches = re.findall(pattern, text)

    return matches[0] if matches else "Not Found"


# ==========================================
# EXTRACT PHONE
# ==========================================

def extract_phone(text):

    pattern = r"(\+91[-\s]?)?[6-9]\d{9}"

    matches = re.findall(pattern, text)

    if matches:

        if isinstance(matches[0], tuple):

            return "".join(matches[0])

        return matches[0]

    return "Not Found"


# ==========================================
# EXTRACT NAME
# ==========================================

def extract_name(text):

    lines = text.split("\n")

    blacklist = [

        "school",
        "college",
        "university",
        "institute",
        "academy",
        "road",
        "street",
        "email",
        "phone",
        "resume",
        "curriculum vitae"

    ]

    for line in lines[:15]:

        line = line.strip()

        if len(line.split()) <= 4:

            lower_line = line.lower()

            if not any(
                word in lower_line
                for word in blacklist
            ):

                if re.match(
                    r"^[A-Z][a-zA-Z ]+$",
                    line
                ):

                    return line

    # FALLBACK SPACY NER

    doc = nlp(text[:1000])

    for ent in doc.ents:

        if ent.label_ == "PERSON":

            return ent.text

    return "Not Found"


# ==========================================
# EXTRACT EDUCATION
# ==========================================

def extract_education(text):

    education_keywords = [

        "b.tech",
        "b.e",
        "m.tech",
        "mba",
        "bca",
        "mca",
        "b.sc",
        "m.sc",
        "phd",
        "bachelor",
        "master"

    ]

    found = []

    lines = text.split("\n")

    for line in lines:

        lower = line.lower()

        for keyword in education_keywords:

            if keyword in lower:

                found.append(line.strip())

                break

    return list(set(found))


# ==========================================
# EXTRACT SKILLS
# ==========================================

def extract_skills(text):

    skill_keywords = [

        "python",
        "java",
        "c++",
        "c",
        "javascript",
        "react",
        "node.js",
        "html",
        "css",
        "sql",
        "mongodb",
        "mysql",
        "flask",
        "django",
        "machine learning",
        "deep learning",
        "tensorflow",
        "pandas",
        "numpy",
        "tailwind",
        "git",
        "github",
        "api",
        "docker"

    ]

    text = text.lower()

    found_skills = []

    for skill in skill_keywords:

        if skill.lower() in text:

            found_skills.append(skill)

    return list(set(found_skills))


# ==========================================
# EXTRACT EXPERIENCE
# ==========================================

def extract_experience(text):

    experience_keywords = [

        "intern",
        "developer",
        "engineer",
        "worked",
        "experience",
        "employment",
        "software engineer",
        "frontend",
        "backend"

    ]

    found = []

    lines = text.split("\n")

    for line in lines:

        lower = line.lower()

        for keyword in experience_keywords:

            if keyword in lower:

                found.append(line.strip())

                break

    return found[:5]


# ==========================================
# MAIN PARSER
# ==========================================

def parse_resume(pdf_path):

    raw_text = extract_text_from_pdf(
        pdf_path
    )

    cleaned_text = clean_text(
        raw_text
    )

    data = {

        "name":
            extract_name(raw_text),

        "email":
            extract_email(raw_text),

        "phone":
            extract_phone(raw_text),

        "education":
            extract_education(raw_text),

        "skills":
            extract_skills(raw_text),

        "experience":
            extract_experience(raw_text),

        "resume_text":
            cleaned_text

    }

    return data


# ==========================================
# TEST
# ==========================================

if __name__ == "__main__":

    pdf_file = "sample_resume.pdf"

    result = parse_resume(pdf_file)

    print("\n========== RESULT ==========\n")

    for key, value in result.items():

        print(f"{key}: {value}")

        print()