from db import get_connection

def insert_prediction(

    resume_id,
    predicted_role,
    confidence_score

):

    conn = get_connection()

    cursor = conn.cursor()

    query = """
    INSERT INTO predictions
    (
        resume_id,
        predicted_role,
        confidence_score
    )

    VALUES (%s, %s, %s)
    """

    values = (
        resume_id,
        predicted_role,
        confidence_score
    )

    cursor.execute(query, values)

    conn.commit()

    cursor.close()
    conn.close()

    print("Prediction Saved Successfully!")