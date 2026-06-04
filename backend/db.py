import mysql.connector

def get_connection():

    connection = mysql.connector.connect(

        host="localhost",
        user="root",
        password="Pralay@2004",
        database="career_ai_platform"

    )

    return connection