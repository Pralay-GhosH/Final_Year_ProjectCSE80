from flask import Blueprint, request, send_file
from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer
)
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib.pagesizes import letter
from reportlab.lib import colors

resume_generator = Blueprint(
    "resume_generator",
    __name__
)


@resume_generator.route(
    "/generate-resume",
    methods=["POST"]
)
def generate_resume():

    data = request.json

    # =========================================
    # FILE TYPE
    # =========================================

    resume_type = data.get(
        "type",
        "pdf"
    )

    # =========================================
    # DOCX TEMPORARY
    # =========================================

    if resume_type == "docx":

        return {
            "message":
            "DOCX support coming soon"
        }

    # =========================================
    # PDF FILE
    # =========================================

    filename = "generated_resume.pdf"

    doc = SimpleDocTemplate(

        filename,

        pagesize=letter,

        rightMargin=40,
        leftMargin=40,
        topMargin=40,
        bottomMargin=28

    )

    styles = getSampleStyleSheet()

    elements = []

    # =========================================
    # PERSONAL INFO
    # =========================================

    full_name = data.get(
        "fullName",
        ""
    )

    email = data.get(
        "email",
        ""
    )

    phone = data.get(
        "phone",
        ""
    )

    linkedin = data.get(
        "linkedin",
        ""
    )

    github = data.get(
        "github",
        ""
    )

    location = data.get(
        "location",
        ""
    )

    summary = data.get(
        "summary",
        ""
    )

    # =========================================
    # NAME STYLE
    # =========================================

    name_style = styles["Heading1"]

    name_style.textColor = colors.HexColor(
        "#111827"
    )

    elements.append(

        Paragraph(
            full_name,
            name_style
        )

    )

    # =========================================
    # CONTACT INFO
    # =========================================

    contact_info = f"""
    {email} | {phone}<br/>
    {location}<br/>
    LinkedIn: {linkedin}<br/>
    GitHub: {github}
    """

    elements.append(

        Paragraph(
            contact_info,
            styles["BodyText"]
        )

    )

    elements.append(
        Spacer(1, 18)
    )

    # =========================================
    # PROFESSIONAL SUMMARY
    # =========================================

    if summary.strip():

        elements.append(

            Paragraph(
                "<b>Professional Summary</b>",
                styles["Heading2"]
            )

        )

        elements.append(

            Paragraph(
                summary,
                styles["BodyText"]
            )

        )

        elements.append(
            Spacer(1, 14)
        )

    # =========================================
    # EXPERIENCE
    # =========================================

    experiences = data.get(
        "experience",
        []
    )

    if experiences:

        elements.append(

            Paragraph(
                "<b>Work Experience</b>",
                styles["Heading2"]
            )

        )

        for exp in experiences:

            exp_text = f"""
            <b>{exp.get('position', '')}</b><br/>

            {exp.get('company', '')}<br/>

            {exp.get('startDate', '')}
            -
            {exp.get('endDate', '')}<br/><br/>

            <b>Overview:</b><br/>
            {exp.get('overview', '')}<br/><br/>

            <b>Responsibilities:</b><br/>
            {exp.get('responsibilities', '')}<br/><br/>

            <b>Achievements:</b><br/>
            {exp.get('achievements', '')}
            """

            elements.append(

                Paragraph(
                    exp_text,
                    styles["BodyText"]
                )

            )

            elements.append(
                Spacer(1, 14)
            )

    # =========================================
    # PROJECTS
    # =========================================

    projects = data.get(
        "projects",
        []
    )

    if projects:

        elements.append(

            Paragraph(
                "<b>Projects</b>",
                styles["Heading2"]
            )

        )

        for project in projects:

            project_text = f"""
            <b>{project.get('name', '')}</b><br/><br/>

            <b>Technologies:</b><br/>
            {project.get('technologies', '')}<br/><br/>

            <b>Overview:</b><br/>
            {project.get('overview', '')}<br/><br/>

            <b>Responsibilities:</b><br/>
            {project.get('responsibilities', '')}<br/><br/>

            <b>Achievements:</b><br/>
            {project.get('achievements', '')}<br/><br/>

            <b>Project Link:</b><br/>
            {project.get('link', '')}
            """

            elements.append(

                Paragraph(
                    project_text,
                    styles["BodyText"]
                )

            )

            elements.append(
                Spacer(1, 14)
            )


    # =========================================
    # EDUCATION
    # =========================================

    education = data.get(
        "education",
        []
    )

    if education:

        elements.append(

            Paragraph(
                "<b>Education</b>",
                styles["Heading2"]
            )

        )

        for edu in education:

            edu_text = f"""
            <b>{edu.get('degree', '')}</b><br/>

            {edu.get('school', '')}<br/>

            {edu.get('field', '')}<br/>

            Graduation Date:
            {edu.get('graduationDate', '')}<br/>

            GPA:
            {edu.get('gpa', '')}<br/><br/>

            <b>Achievements:</b><br/>
            {edu.get('achievements', '')}
            """

            elements.append(

                Paragraph(
                    edu_text,
                    styles["BodyText"]
                )

            )

            elements.append(
                Spacer(1, 14)
            )


    # =========================================
    # SKILLS
    # =========================================

    skills = data.get(
        "skills",
        {}
    )

    if skills:

        elements.append(

            Paragraph(
                "<b>Skills</b>",
                styles["Heading2"]
            )

        )

        skill_text = ""

        for key, value in skills.items():

            if value.strip():

                formatted_skills = value.replace(
                    "\n",
                    ", "
                )

                skill_text += f"""
                <b>{key.title()}:</b><br/>
                {formatted_skills}<br/><br/>
                """

        elements.append(

            Paragraph(
                skill_text,
                styles["BodyText"]
            )

        )

        elements.append(
            Spacer(1, 12)
        )

    # =========================================
    # CERTIFICATES
    # =========================================

    certificates = data.get(
        "certificates",
        []
    )

    if certificates:

        elements.append(

            Paragraph(
                "<b>Certificates</b>",
                styles["Heading2"]
            )

        )

        for cert in certificates:

            cert_text = f"""
            <b>{cert.get('certificateName', '')}</b><br/>

            Issued By:
            {cert.get('organization', '')}<br/>

            Date:
            {cert.get('issueDate', '')}
            """

            elements.append(

                Paragraph(
                    cert_text,
                    styles["BodyText"]
                )

            )

            elements.append(
                Spacer(1, 12)
            )

    # =========================================
    # BUILD PDF
    # =========================================

    doc.build(elements)

    # =========================================
    # SEND FILE
    # =========================================

    return send_file(

        filename,

        as_attachment=True,

        download_name="Resume.pdf"

    )