import logging
from flask import current_app
from app.extensions import db
from app.models.achievement import Achievement, Education
from app.models.admin import AdminUser
from app.models.experience import Experience
from app.models.profile import PortfolioProfile
from app.models.project import Project
from app.models.skill import Skill

logger = logging.getLogger(__name__)


def seed_database() -> None:
    """Seed initial authentic portfolio data idempotently."""
    _seed_admin()
    _seed_profile()
    _seed_skills()
    _seed_experiences()
    _seed_projects()
    _seed_achievements()
    _seed_education()
    db.session.commit()


def _seed_admin() -> None:
    username = (current_app.config.get('ADMIN_USERNAME') or 'admin').strip()
    email = (current_app.config.get('ADMIN_EMAIL') or '').strip().lower()
    password = (current_app.config.get('ADMIN_PASSWORD') or '').strip()

    if AdminUser.query.filter((AdminUser.username == username) | (AdminUser.email == email)).first():
        return

    if not password:
        logger.warning(
            'ADMIN_PASSWORD is not configured; skipping initial admin account seed.'
        )
        return

    admin = AdminUser(username=username, email=email, role='admin', is_active=True)
    admin.set_password(password)
    db.session.add(admin)
    logger.info('Seeded initial admin account: %s', username)


def _seed_profile() -> None:
    if PortfolioProfile.query.count() > 0:
        return
    profile = PortfolioProfile(
        full_name='Saikumari Pilli',
        hero_greeting="HI, I'M SAIKUMARI PILLI",
        professional_title='Software Engineer | Python Backend Developer | REST API Engineer',
        hero_headline='SOFTWARE ENGINEER | PYTHON BACKEND DEVELOPER',
        hero_subtitle=(
            'Engineering scalable backend systems, intelligent automation '
            'and innovative digital experiences.'
        ),
        availability_status='Programmer Analyst @ Cognizant • Open to Connect',
        location='Hyderabad, India',
        email='saikumaripilli10@gmail.com',
        phone='+91 8688499952',
        experience_years='1+ years',
        current_company='Cognizant',
        current_role='Programmer Analyst – Google Client Team (Software Engineer)',
        employment_period='July 2025 – Present',
        about_paragraphs=[
            (
                'I am a Software Engineer with over one year of experience at Cognizant, '
                'working with a Google client team. My primary expertise lies in Python backend '
                'development, Flask, REST APIs and production engineering.'
            ),
            (
                'I have worked on production backend systems supporting Chrome extensions, '
                'large-scale video recording workflows, web scraping applications and internal '
                'API integrations.'
            ),
            (
                'My experience includes production debugging, automation pipelines, Google Cloud '
                'Platform, backend optimization and collaboration with cross-functional teams.'
            ),
            (
                'I am also exploring AI agents, LLM extensions and prompt engineering to build '
                'intelligent software solutions.'
            ),
        ],
        focus_areas=[
            'Python Backend Development',
            'Flask and REST APIs',
            'Backend Architecture',
            'Google Cloud Platform',
            'Production Engineering',
            'Web Scraping and Automation',
            'AI Agents and LLM Extensions',
            'Prompt Engineering',
            'Full-Stack Application Development',
        ],
        stats=[
            {'value': '1+', 'label': 'Years of Professional Experience', 'accent': 'violet'},
            {'value': '2', 'label': 'Production Backend Projects', 'accent': 'cyan'},
            {'value': 'Python', 'label': 'Backend Specialist', 'accent': 'blue'},
            {'value': 'Google', 'label': 'Client Team Experience', 'accent': 'pink'},
        ],
        linkedin_url='https://www.linkedin.com/in/sai-kumari-pilli/',
        github_url='https://github.com/Saikumari9',
        resume_url='',
        profile_image_url='',
    )
    db.session.add(profile)


def _seed_skills() -> None:
    raw_skills = [
        # Programming Languages
        ('Python', 'Programming Languages', 'python'),
        ('SQL', 'Programming Languages', 'database'),
        ('Java', 'Programming Languages', 'coffee'),
        ('Object-Oriented Programming', 'Programming Languages', 'blocks'),
        # Backend and APIs
        ('Flask', 'Backend and APIs', 'server'),
        ('REST APIs', 'Backend and APIs', 'webhook'),
        ('Internal API Integration', 'Backend and APIs', 'plug'),
        ('Backend Development', 'Backend and APIs', 'cpu'),
        ('BeautifulSoup', 'Backend and APIs', 'globe'),
        ('Regex', 'Backend and APIs', 'braces'),
        # Infrastructure and Tools
        ('Borg', 'Infrastructure and Tools', 'layers'),
        ('CNS/Colossus', 'Infrastructure and Tools', 'hard-drive'),
        ('GCP', 'Infrastructure and Tools', 'cloud'),
        ('Google Cider', 'Infrastructure and Tools', 'terminal'),
        ('Google Piper', 'Infrastructure and Tools', 'git-branch'),
        ('Shell Scripting', 'Infrastructure and Tools', 'terminal'),
        ('Linux/Terminal', 'Infrastructure and Tools', 'terminal'),
        ('Chrome Extensions', 'Infrastructure and Tools', 'puzzle'),
        # Engineering Practices
        ('Production Troubleshooting', 'Engineering Practices', 'wrench'),
        ('Debugging', 'Engineering Practices', 'bug'),
        ('Testing', 'Engineering Practices', 'check-circle'),
        ('Anomaly Detection', 'Engineering Practices', 'activity'),
        ('Automation Scripting', 'Engineering Practices', 'workflow'),
        # Databases
        ('MySQL', 'Databases', 'database'),
        ('Relational Database Design', 'Databases', 'table'),
        ('SQL Query Optimization', 'Databases', 'zap'),
        # Frontend
        ('Angular', 'Frontend', 'layout'),
        ('HTML', 'Frontend', 'code'),
        ('DOM Manipulation', 'Frontend', 'file-code'),
        # AI and Machine Learning
        ('LLM Extensions', 'AI and Machine Learning', 'sparkles'),
        ('AI Agents', 'AI and Machine Learning', 'bot'),
        ('Prompt Engineering', 'AI and Machine Learning', 'message-square'),
        ('Pandas', 'AI and Machine Learning', 'bar-chart'),
        ('NumPy', 'AI and Machine Learning', 'sigma'),
        ('TensorFlow', 'AI and Machine Learning', 'brain'),
        ('Scikit-learn', 'AI and Machine Learning', 'line-chart'),
        ('Librosa', 'AI and Machine Learning', 'audio-waveform'),
    ]

    for idx, (name, category, icon_key) in enumerate(raw_skills):
        if not Skill.query.filter_by(name=name, category=category).first():
            db.session.add(
                Skill(
                    name=name,
                    category=category,
                    icon_key=icon_key,
                    display_order=idx,
                )
            )


def _seed_experiences() -> None:
    experiences = [
        Experience(
            company='Cognizant – Google Client Team',
            position='Programmer Analyst | Software Engineer',
            duration='July 2025 – Present',
            employment_type='Full-Time',
            location='Hyderabad, India',
            summary=(
                'Engineering and maintaining production Python backend services, '
                'REST APIs, automation pipelines, and internal integrations supporting '
                'a Google client team.'
            ),
            sub_projects=[
                {
                    'title': 'Project 1: Video Recording Chrome Extension',
                    'technologies': [
                        'Python',
                        'Flask',
                        'Borg',
                        'CNS/Colossus',
                        'Google Internal APIs',
                    ],
                    'responsibilities': [
                        'Developed and maintained the Python backend powering production video-recording workflows for a Chrome extension.',
                        'Managed large video storage using CNS/Colossus.',
                        'Enhanced analytics dashboards used to monitor recording activity.',
                        'Built anomaly detection and integrated internal Google APIs.',
                        'Diagnosed and resolved production issues using systematic debugging and log analysis.',
                    ],
                },
                {
                    'title': 'Project 2: Web Scraping Chrome Extension',
                    'technologies': [
                        'Python',
                        'Flask',
                        'BeautifulSoup',
                        'Regex',
                        'GCP',
                    ],
                    'responsibilities': [
                        'Took backend ownership from a previous developer.',
                        'Maintained the backend without disrupting downstream consumers.',
                        'Developed Python scraping functionality to extract business names, addresses and phone numbers.',
                        'Exposed REST APIs consumed by approximately four frontend tools.',
                        'Coordinated with frontend owners on API changes and fixes.',
                    ],
                },
            ],
            additional_responsibilities=[
                'Maintained automation pipelines using Google Cider and Piper.',
                'Executed shell scripts and Linux commands.',
                'Translated client requirements into backend solutions.',
                'Collaborated with internal and client teams.',
                'Explored LLM-based extensions, AI agents and automation opportunities.',
            ],
            technologies=[
                'Python',
                'Flask',
                'REST APIs',
                'Borg',
                'CNS/Colossus',
                'GCP',
                'BeautifulSoup',
                'Regex',
                'Google Cider',
                'Google Piper',
                'Linux',
            ],
            is_current=True,
            display_order=0,
        ),
        Experience(
            company='Cognizant',
            position='Java Full Stack Intern',
            duration='61-Day Internship',
            employment_type='Internship',
            location='India',
            summary=(
                'Completed an intensive full-stack engineering internship building an '
                'end-to-end Hospital Management Appointment System.'
            ),
            sub_projects=[
                {
                    'title': 'Hospital Management Appointment System',
                    'technologies': ['Java', 'Spring Boot', 'Angular', 'SQL'],
                    'responsibilities': [
                        'Developed a full-stack Hospital Management Appointment System.',
                        'Designed relational database schemas.',
                        'Optimized SQL queries.',
                        'Developed REST APIs for patient registration, appointments, booking, billing and staff management.',
                    ],
                }
            ],
            additional_responsibilities=[],
            technologies=['Java', 'Spring Boot', 'Angular', 'SQL', 'REST APIs'],
            is_current=False,
            display_order=1,
        ),
    ]
    for exp in experiences:
        if not Experience.query.filter_by(company=exp.company, position=exp.position).first():
            db.session.add(exp)


def _seed_projects() -> None:
    projects = [
        {
            'code': '01',
            'title': 'Audio Samples Classification',
            'slug': 'audio-samples-classification',
            'category': 'Machine Learning',
            'event_or_context': 'MachineHack Week 13 Hackathon',
            'achievement_badge': 'Rank 26',
            'short_description': (
                'Developed an ML pipeline to classify guitar and piano audio samples '
                'by chord type using MFCC features.'
            ),
            'full_description': (
                'Built for the MachineHack Week 13 Hackathon, achieving Rank 26. '
                'The project focuses on extracting spectral MFCC representations from '
                'raw guitar and piano audio recordings and systematically evaluating '
                'classical machine learning and deep learning architectures to classify chords accurately.'
            ),
            'technologies': ['Python', 'Librosa', 'TensorFlow', 'Scikit-learn'],
            'contributions': [
                'Audio feature extraction',
                'MFCC-based classification',
                'Logistic Regression',
                'Random Forest',
                'CNN/RNN model experimentation',
                'Cross-validation',
            ],
            'github_url': '',
            'live_demo_url': '',
            'visual_theme': 'audio',
            'is_featured': True,
            'display_order': 0,
        },
        {
            'code': '02',
            'title': 'Video Recording Chrome Extension Backend',
            'slug': 'video-recording-chrome-extension-backend',
            'category': 'Production Backend',
            'event_or_context': 'Cognizant – Google Client Team',
            'achievement_badge': 'Production System',
            'short_description': (
                'Production backend supporting video-recording workflows, storage '
                'management, analytics and anomaly detection.'
            ),
            'full_description': (
                'A mission-critical Python and Flask backend operating within Google '
                'infrastructure to power Chrome extension video-recording workflows. '
                'Handles large-scale video storage via CNS/Colossus, analytics dashboards '
                'for monitoring recording activity, anomaly detection, internal API '
                'integrations, and systematic production debugging.'
            ),
            'technologies': [
                'Python',
                'Flask',
                'Borg',
                'CNS/Colossus',
                'Google Internal APIs',
            ],
            'contributions': [
                'Developed and maintained the Python backend powering production video-recording workflows',
                'Managed large video storage using CNS/Colossus',
                'Enhanced analytics dashboards used to monitor recording activity',
                'Built anomaly detection and integrated internal Google APIs',
                'Diagnosed and resolved production issues via systematic debugging and log analysis',
            ],
            'github_url': '',
            'live_demo_url': '',
            'visual_theme': 'video',
            'is_featured': True,
            'display_order': 1,
        },
        {
            'code': '03',
            'title': 'Web Scraping Chrome Extension',
            'slug': 'web-scraping-chrome-extension',
            'category': 'API & Automation',
            'event_or_context': 'Cognizant – Google Client Team',
            'achievement_badge': '~4 Downstream Tools',
            'short_description': (
                'A production web-scraping backend that extracts business information '
                'and provides REST APIs for multiple frontend tools.'
            ),
            'full_description': (
                'Assumed full backend ownership from a previous developer with zero '
                'disruption to downstream consumers. Engineered Python scraping pipelines '
                'using BeautifulSoup and Regex to extract structured business names, '
                'addresses, and phone numbers, serving REST APIs consumed by approximately '
                'four frontend tools hosted on GCP.'
            ),
            'technologies': ['Python', 'Flask', 'BeautifulSoup', 'Regex', 'GCP'],
            'contributions': [
                'Took backend ownership from a previous developer without disrupting downstream consumers',
                'Developed Python scraping functionality to extract business names, addresses and phone numbers',
                'Exposed REST APIs consumed by approximately four frontend tools',
                'Coordinated closely with frontend owners on API changes and fixes',
            ],
            'github_url': '',
            'live_demo_url': '',
            'visual_theme': 'scraper',
            'is_featured': True,
            'display_order': 2,
        },
        {
            'code': '04',
            'title': 'Java Full Stack Hospital Management Appointment System',
            'slug': 'hospital-management-appointment-system',
            'category': 'Full-Stack Engineering',
            'event_or_context': 'Cognizant – 61-Day Internship',
            'achievement_badge': 'Full-Stack App',
            'short_description': (
                'End-to-end hospital appointment and management platform with Java, '
                'Spring Boot REST APIs, Angular frontend, and optimized SQL schemas.'
            ),
            'full_description': (
                'Developed during the 61-day Java Full Stack Internship at Cognizant. '
                'Designed normalized relational database schemas, optimized SQL queries, '
                'and built RESTful Spring Boot services integrated with an Angular UI to '
                'support patient registration, doctor appointment booking, billing, and staff management.'
            ),
            'technologies': ['Java', 'Spring Boot', 'Angular', 'SQL', 'REST APIs'],
            'contributions': [
                'Developed a full-stack Hospital Management Appointment System',
                'Designed normalized relational database schemas',
                'Optimized SQL queries for reliable performance',
                'Built REST APIs for patient registration, appointments, booking, billing and staff management',
            ],
            'github_url': '',
            'live_demo_url': '',
            'visual_theme': 'hospital',
            'is_featured': True,
            'display_order': 3,
        },
    ]

    for data in projects:
        if not Project.query.filter_by(slug=data['slug']).first():
            db.session.add(Project(**data))


def _seed_achievements() -> None:
    items = [
        Achievement(
            title='Promoted to Programmer Analyst',
            description=(
                'Promoted to Programmer Analyst within one year at Cognizant, '
                'on 24 July 2026, with a 5-star performance rating.'
            ),
            date_label='24 July 2026',
            badge_label='5-Star Rating',
            icon_key='trophy',
            display_order=0,
        ),
        Achievement(
            title='Accelerated Project Delivery',
            description=(
                'Delivered a major project enhancement ahead of schedule within '
                'two months of joining the project.'
            ),
            date_label='Within 2 Months',
            badge_label='Ahead of Schedule',
            icon_key='rocket',
            display_order=1,
        ),
        Achievement(
            title='Zero-Escalation Chrome Web Store Launch',
            description=(
                'Launched an internal tool on the Chrome Web Store with zero '
                'escalations or issues.'
            ),
            date_label='Production Launch',
            badge_label='Zero Escalations',
            icon_key='shield-check',
            display_order=2,
        ),
        Achievement(
            title='MachineHack Week 13 — Rank 26',
            description=(
                'Achieved Rank 26 in the MachineHack Week 13 Hackathon for the '
                'Audio Samples Classification ML pipeline using MFCC features.'
            ),
            date_label='Hackathon',
            badge_label='Rank 26',
            icon_key='star',
            display_order=3,
        ),
    ]
    for item in items:
        if not Achievement.query.filter_by(title=item.title).first():
            db.session.add(item)


def _seed_education() -> None:
    if Education.query.filter_by(
        degree='B.Tech – Computer Science',
        institution='Sri Venkateswara College of Engineering, Tirupati',
    ).first():
        return

    db.session.add(
        Education(
            degree='B.Tech – Computer Science',
            institution='Sri Venkateswara College of Engineering, Tirupati',
            score_label='CGPA: 9.3',
            duration='2021 – 2025',
            highlights=[
                'Strong foundation in Computer Science fundamentals, Object-Oriented Programming, and Database Management.',
                'Applied machine learning experimentation and hackathon participation alongside academic excellence.',
            ],
            display_order=0,
        )
    )
