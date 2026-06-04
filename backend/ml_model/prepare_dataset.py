import json
import pandas as pd

# LOAD DATASET
with open(
    "annotated_resume_dataset.json",
    "r",
    encoding="utf-8"
) as f:

    data = json.load(f)

cleaned_data = []

# BAD VALUES
bad_values = [
    "",
    "nan",
    "AWS",
    "Word",
    "NAME",
    "PHONE"
]

for item in data:

    entities = item.get("entities", {})

    # EXTRACT
    skills = entities.get("SKILL", [])
    experience = entities.get("EXPERIENCE", [])
    role = entities.get("JOB_ROLE", [])

    # CLEAN ROLE
    if len(role) > 0:
        role = role[0].strip()
    else:
        continue

    if role in bad_values:
        continue

    # CLEAN SKILLS
    clean_skills = []

    for skill in skills:

        skill = str(skill).strip()

        if (
            skill not in bad_values
            and len(skill) > 2
        ):
            clean_skills.append(skill)

    # CLEAN EXPERIENCE
    clean_experience = []

    for exp in experience:

        exp = str(exp).strip()

        if (
            exp not in bad_values
            and len(exp) > 2
        ):
            clean_experience.append(exp)

    # COMBINE TEXT
    combined_text = (
        " ".join(clean_skills)
        + " "
        + " ".join(clean_experience)
    ).strip()

    # REMOVE EMPTY
    if len(combined_text) < 5:
        continue

    cleaned_data.append({

        "text": combined_text,

        "role": role
    })

# DATAFRAME
df = pd.DataFrame(cleaned_data)

# REMOVE DUPLICATES
df.drop_duplicates(inplace=True)

# SAVE
df.to_csv(
    "cleaned_resume_dataset.csv",
    index=False
)

print(df.head())

print("\nTotal Clean Rows:", len(df))