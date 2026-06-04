from db import get_connection

def insert_resume(
    user_id,
    resume_text,
    resume_path
):

    conn = get_connection()

    cursor = conn.cursor()

    query = """
    INSERT INTO resumes
    (user_id, resume_text, resume_path)

    VALUES (%s, %s, %s)
    """

    values = (
        user_id,
        resume_text,
        resume_path
    )

    cursor.execute(query, values)

    conn.commit()

    resume_id = cursor.lastrowid

    cursor.close()
    conn.close()

    return resume_id