#!/usr/bin/env python3
"""Rebuild public/Poticar_Resume.pdf.

The portfolio only had the Word-exported PDF (no .docx, .tex, or other
source). This script recreates that two-page letter resume — Times-metric
serif, navy headings, the original wording and line breaks — and applies
the updates Jp asked for:

- CS50's Web Programming with Python and JavaScript is a course taken at
  Harvard University (online), replacing the previous "in progress" line.
- The functional electrical stimulation research notes Python for machine
  learning and a hand-coded C++ machine-learning capability.
- Technical skills include Python (machine learning) and C++.
- AI-assisted development lists Cursor with GitHub integration, Grok, ChatGPT, Gemini, and VS Code.
- The portfolio project notes it is built and maintained with Cursor connected to GitHub.

Spacing constants below were measured from the previous PDF's baselines
so unchanged sections keep the same positions.
"""

from pathlib import Path

from reportlab.lib.colors import HexColor, black
from reportlab.lib.enums import TA_CENTER, TA_JUSTIFY, TA_LEFT
from reportlab.lib.pagesizes import letter
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfbase.pdfmetrics import registerFontFamily
from reportlab.platypus import (
    BaseDocTemplate,
    Frame,
    PageBreak,
    PageTemplate,
    Paragraph,
    Spacer,
)

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "Poticar_Resume.pdf"
FONT_DIR = Path("/usr/share/fonts/truetype/liberation")

NAVY = HexColor("#16374E")
LEFT = 57.6
RIGHT = 57.6
TOP = 45.6
BOTTOM = 50

# Vertical rhythm measured from the previous PDF (points).
BODY = 9
BODY_LEADING = 11.88
HEADER = 11.04
HEADER_BEFORE = 6.84
HEADER_AFTER = 7.6
SKILL_AFTER = 3
BULLET_AFTER = 0.72
JOB_BEFORE = 2.16
JOB_AFTER = 3.72
NAME_AFTER = 9.02
SUMMARY_BEFORE = 6.08
PAGE2_LEAD = 15.5
EDU_GAP = 17.16
EDU_FIRST_BEFORE = 0.8


def esc(text):
    return text.replace("&", "&amp;").replace("<", "&lt;").replace(">", "&gt;")


def register_fonts():
    pdfmetrics.registerFont(TTFont("TimesNewRoman", str(FONT_DIR / "LiberationSerif-Regular.ttf")))
    pdfmetrics.registerFont(TTFont("TimesNewRoman-Bold", str(FONT_DIR / "LiberationSerif-Bold.ttf")))
    registerFontFamily(
        "TimesNewRoman",
        normal="TimesNewRoman",
        bold="TimesNewRoman-Bold",
        italic="TimesNewRoman",
        boldItalic="TimesNewRoman-Bold",
    )


def styles():
    common = dict(
        fontName="TimesNewRoman",
        textColor=black,
        embeddedHyphenation=0,
        splitLongWords=0,
    )
    name = ParagraphStyle(
        "name",
        fontName="TimesNewRoman-Bold",
        fontSize=17.04,
        leading=17.04,
        alignment=TA_CENTER,
        textColor=NAVY,
        spaceAfter=NAME_AFTER,
    )
    center = ParagraphStyle(
        "center",
        fontSize=BODY,
        leading=15,
        alignment=TA_CENTER,
        spaceBefore=0,
        spaceAfter=0,
        **common,
    )
    contact = ParagraphStyle("contact", parent=center, leading=14.88)
    header = ParagraphStyle(
        "header",
        fontName="TimesNewRoman-Bold",
        fontSize=HEADER,
        leading=HEADER,
        alignment=TA_LEFT,
        textColor=NAVY,
        spaceBefore=HEADER_BEFORE,
        spaceAfter=HEADER_AFTER,
    )
    summary = ParagraphStyle(
        "summary",
        fontSize=BODY,
        leading=BODY_LEADING,
        alignment=TA_JUSTIFY,
        spaceBefore=SUMMARY_BEFORE,
        spaceAfter=0,
        **common,
    )
    skill = ParagraphStyle(
        "skill",
        fontSize=BODY,
        leading=BODY_LEADING,
        alignment=TA_JUSTIFY,
        spaceBefore=0,
        spaceAfter=SKILL_AFTER,
        **common,
    )
    job = ParagraphStyle(
        "job",
        fontName="TimesNewRoman-Bold",
        fontSize=BODY,
        leading=BODY_LEADING,
        alignment=TA_LEFT,
        textColor=black,
        spaceBefore=0,
        spaceAfter=JOB_AFTER,
    )
    job_next = ParagraphStyle("job-next", parent=job, spaceBefore=JOB_BEFORE)
    bullet = ParagraphStyle(
        "bullet",
        fontSize=BODY,
        leading=BODY_LEADING,
        alignment=TA_JUSTIFY,
        leftIndent=18,
        bulletIndent=0,
        bulletFontName="TimesNewRoman",
        bulletFontSize=BODY,
        spaceBefore=0,
        spaceAfter=BULLET_AFTER,
        **common,
    )
    bullet_nested = ParagraphStyle(
        "bullet-nested",
        parent=bullet,
        leftIndent=36,
        bulletIndent=18,
    )
    edu_first = ParagraphStyle("edu-first", parent=bullet, spaceBefore=EDU_FIRST_BEFORE)
    blank = ParagraphStyle(
        "blank",
        fontSize=BODY,
        leading=BODY_LEADING,
        spaceBefore=0,
        spaceAfter=0,
        **common,
    )
    return {
        "name": name,
        "center": center,
        "contact": contact,
        "header": header,
        "summary": summary,
        "skill": skill,
        "job": job,
        "job_next": job_next,
        "bullet": bullet,
        "bullet_nested": bullet_nested,
        "edu_first": edu_first,
        "blank": blank,
    }


def joined(parts):
    return "<br/>".join(parts)


def skill_para(style, label, *lines):
    chunks = [f"<b>{esc(label)}</b>{esc(lines[0])}"]
    chunks.extend(esc(line) for line in lines[1:])
    return Paragraph(joined(chunks), style)


def rich(style, *lines, bullet=None):
    return Paragraph(joined(lines), style, bulletText=bullet)


def story(s):
    bullet = "\u2022"
    items = [
        Paragraph("JAHNA PATRICIA POTICAR", s["name"]),
        Paragraph("IT INFRASTRUCTURE &amp; SECURITY SUPPORT | REMOTE MSP SUPPORT", s["center"]),
        Paragraph(
            "Cebu City, Philippines  |  +63 977 372 3662  |  jahnapatricia@gmail.com",
            s["contact"],
        ),
        Paragraph("PROFESSIONAL SUMMARY", s["header"]),
        rich(
            s["summary"],
            esc(
                "IT Support Engineer with 3+ years of combined IT support and system administration experience in managed services and client"
            ),
            esc(
                "environments. Supported users across the United States, United Kingdom, Australia, and the Philippines. Experienced in Windows PC,"
            ),
            esc(
                "MacOS and laptop troubleshooting, printers and peripherals, network connectivity, Microsoft 365 and Google workspace administration."
            ),
            esc(
                "Account access, and user support. Skilled in Freshdesk ticket management and SyncroMSP remote support, with approximately 90%"
            ),
            esc(
                "SLA performance. Known for clear customer communication, systematic troubleshooting, and detailed knowledge-base documentation."
            ),
        ),
        Paragraph("TECHNICAL SKILLS", s["header"]),
        skill_para(
            s["skill"],
            "MSP Service Desk:",
            " Level 1/2 troubleshooting, ticket triage and ownership, SLA management, Freshdesk, SyncroMSP RMM, customer",
            "updates, vendor escalation, documentation.",
        ),
        skill_para(
            s["skill"],
            "Microsoft & User Onboarding:",
            " Microsoft 365, Exchange Online, Outlook, Teams, OneDrive, SharePoint, Entra ID, Active Directory,",
            "user provisioning, permissions, MFA, Conditional Access, Intune.",
        ),
        skill_para(
            s["skill"],
            "Hardware & Infrastructure:",
            " Windows 10/11, laptops/desktops, printers, peripherals, servers, Synology NAS, storage, cabling,",
            "Ubiquiti, Cisco, TP-Link switches and routers, wireless access points, CCTV.",
        ),
        skill_para(
            s["skill"],
            "Networking & Security:",
            " TCP/IP, DNS, DHCP, Wi-Fi, VPN/OpenVPN, Fortinet and Clavister firewalls, remote access troubleshooting,",
            "Huntress detection review, endpoint security fundamentals, ISP coordination.",
        ),
        skill_para(
            s["skill"],
            "Other Platforms:",
            " Google Workspace, 3CX/Yeastar VoIP, cPanel, technical knowledge bases; familiarity with Git/GitHub, Notion and",
            "ClickUp.",
        ),
        skill_para(
            s["skill"],
            "Programming:",
            " Python (machine learning), C++.",
        ),
        skill_para(
            s["skill"],
            "AI-assisted development:",
            " Cursor (GitHub integration), Grok, ChatGPT, Gemini, VS Code.",
        ),
        Paragraph("PROFESSIONAL EXPERIENCE", s["header"]),
        Paragraph(
            "<b>CloudConsole IT Services Inc.  |  IT Support Engineer  |  June 2023 – December 2025</b>",
            s["job"],
        ),
    ]
    for lines in (
        (
            "Delivered remote and onsite technical support across multiple international MSP client environments, diagnosing hardware,",
            "operating system, software, connectivity and infrastructure issues.",
        ),
        (
            "Administered Microsoft 365, Entra ID and Google Workspace; resolved access, MFA, licensing, Outlook and collaboration-tool",
            "issues.",
        ),
        (
            "Supported network deployments, routing/switching, wireless connectivity, VPN/firewall troubleshooting, server infrastructure and",
            "Synology NAS solutions.",
        ),
        (
            "Used Freshdesk for ticket tracking and SyncroMSP for remote support and monitoring; maintained approximately 90% SLA",
            "performance.",
        ),
        (
            "Supported security monitoring using Huntress and assisted with endpoint and access-related troubleshooting.",
        ),
        (
            "Coordinated with project managers, senior technical teams and vendors on infrastructure implementations and escalations;",
            "independently supported client sites in Cebu and parts of the Visayas.",
        ),
        (
            "Created knowledge base documentation for recurring Adobe access, VPN and user provisioning issues.",
        ),
    ):
        items.append(rich(s["bullet"], *(esc(line) for line in lines), bullet=bullet))

    items.append(
        Paragraph(
            "<b>Excelect Industrial and Technical Services  |  IT Administrator / Web Developer  |  May 2020 – October 2023</b>",
            s["job_next"],
        )
    )
    for lines in (
        (
            "Managed business email through cPanel; configured office systems and networks; troubleshot hardware and software issues.",
        ),
        (
            "Designed and maintained the company website and improved office network topology.",
        ),
    ):
        items.append(rich(s["bullet"], *(esc(line) for line in lines), bullet=bullet))

    items.append(
        Paragraph(
            "<b>Bellavous Salon &amp; Day Spa  |  Contract IT Administrator  |  March 2022 – June 2023</b>",
            s["job_next"],
        )
    )
    items.append(
        rich(
            s["bullet"],
            esc("Maintained and monitored multi-branch CCTV systems, troubleshooting reliability and access issues."),
            bullet=bullet,
        )
    )
    items.append(
        Paragraph(
            "<b>Bianos Pizza  |  IT Administrator (Contract)  |  August 2021 – April 2023</b>",
            s["job_next"],
        )
    )
    items.append(
        rich(
            s["bullet"],
            esc(
                "Supported computer and network configuration, CCTV deployment and maintenance, and secure home-office setups."
            ),
            bullet=bullet,
        )
    )

    items.append(PageBreak())
    items.append(Spacer(1, PAGE2_LEAD))
    items.append(Paragraph("ACADEMIC PROJECTS", s["header"]))
    items.append(
        Paragraph("<b>COVID-19 Monitoring Website  |  University of San Carlos</b>", s["job"])
    )
    for lines in (
        (
            "Used Playwright to automate browser interactions and test website functionality, including interface workflows.",
        ),
        (
            "Applied software testing practices from the Computer Engineering curriculum; also used pytest for automated testing in",
            "programming projects.",
        ),
        (
            "Used Git and GitHub for academic and personal source-code version control.",
        ),
    ):
        items.append(rich(s["bullet"], *(esc(line) for line in lines), bullet=bullet))

    items.append(Paragraph("&nbsp;", s["blank"]))
    items.append(
        Paragraph(
            "<b>System Design and Implementation of Functional Electrical Stimulation based Finger Flexion Assistive Device | University of San<br/>Carlos</b>",
            s["job_next"],
        )
    )
    fes = (
        (
            "Selected for presentation at a research conference organized by the Institute of Computer Engineers of the Philippines (ICpEP).",
        ),
        (
            'Received a Certificate of Appreciation for the research paper during the 1<super size="6" rise="3">st</super> International Research Conference on Computer',
            "Engineering and Technology Education.",
        ),
        (
            "Research paper selected for the International Journal of Computing Science Research.",
        ),
        (
            "Contributed to research involving the design and implementation of a functional electrical stimulation (FES)-based assistive",
            "device for finger flexion for monoplegia patients.",
        ),
        (
            "Demonstrated technical research, engineering design, problem-solving, and interdisciplinary collaboration skills.",
        ),
        (
            "Used Python for machine learning for the research.",
        ),
        (
            "Hand-coded the machine learning capability in C++ for the research.",
        ),
    )
    for lines in fes:
        items.append(rich(s["bullet_nested"], *lines, bullet=bullet))

    items.append(Spacer(1, EDU_GAP))
    items.append(Paragraph("PORTFOLIO", s["header"]))
    items.append(Paragraph("<b>Engineering Portfolio</b>", s["job"]))
    items.append(
        rich(
            s["bullet"],
            esc(
                "Built and maintained the portfolio with Cursor connected to GitHub (branches, pull requests, and deploys)."
            ),
            bullet=bullet,
        )
    )

    items.append(Spacer(1, EDU_GAP))
    items.append(Paragraph("EDUCATION &amp; PROFESSIONAL DEVELOPMENT", s["header"]))
    items.append(
        rich(
            s["edu_first"],
            esc("Bachelor of Science in Computer Engineering — University of San Carlos"),
            bullet=bullet,
        )
    )
    items.append(
        rich(
            s["bullet"],
            esc(
                "Cisco Networking Academy: Networking Basics; Networking Devices and Initial Configuration; Introduction to Cybersecurity;"
            ),
            esc("Cisco Certified Support Technician (in progress)."),
            bullet=bullet,
        )
    )
    items.append(
        rich(
            s["bullet"],
            esc(
                "Additional: PCEP Certified Entry-Level Python Programmer; Google Foundations of Project Management; CS50's Web Programming with Python and JavaScript — Harvard University (online)."
            ),
            bullet=bullet,
        )
    )
    return items


def stamp(canvas, doc):
    canvas.setTitle("Jahna Patricia Poticar — Resume")
    canvas.setAuthor("Jahna Patricia Poticar")


def build():
    register_fonts()
    doc = BaseDocTemplate(
        str(OUT),
        pagesize=letter,
        leftMargin=LEFT,
        rightMargin=RIGHT,
        topMargin=TOP,
        bottomMargin=BOTTOM,
        title="Jahna Patricia Poticar — Resume",
        author="Jahna Patricia Poticar",
    )
    frame = Frame(
        doc.leftMargin,
        doc.bottomMargin,
        doc.width,
        doc.height,
        id="resume",
        leftPadding=0,
        rightPadding=0,
        topPadding=0,
        bottomPadding=0,
    )
    doc.addPageTemplates([PageTemplate(id="resume", frames=[frame], onPage=stamp)])
    doc.build(story(styles()))
    return OUT


if __name__ == "__main__":
    path = build()
    print(path)
