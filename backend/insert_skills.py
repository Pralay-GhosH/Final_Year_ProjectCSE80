from db import get_connection

def insert_skills(
    resume_id,
    skills
):

    conn = get_connection()

    cursor = conn.cursor()

    query = """
    INSERT INTO skills
    (resume_id, skill_name)

    VALUES (%s, %s)
    """

    for skill in skills:

        cursor.execute(
            query,
            (resume_id, skill)
        )

    conn.commit()

    cursor.close()
    conn.close()