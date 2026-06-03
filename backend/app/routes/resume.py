from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
import re
import io

resume_bp = Blueprint('resume', __name__)

KNOWN_SKILLS = [
    'python', 'java', 'javascript', 'typescript', 'react', 'node.js', 'nodejs',
    'angular', 'vue', 'flask', 'django', 'fastapi', 'spring', 'express',
    'mongodb', 'postgresql', 'mysql', 'sqlite', 'redis', 'firebase',
    'machine learning', 'deep learning', 'nlp', 'computer vision', 'data science',
    'tensorflow', 'pytorch', 'keras', 'scikit-learn', 'pandas', 'numpy',
    'docker', 'kubernetes', 'aws', 'azure', 'gcp', 'ci/cd', 'git', 'github',
    'html', 'css', 'tailwind', 'bootstrap', 'sass', 'webpack', 'vite',
    'c', 'c++', 'c#', 'go', 'rust', 'kotlin', 'swift', 'php', 'ruby',
    'sql', 'nosql', 'graphql', 'rest api', 'microservices',
    'linux', 'bash', 'shell scripting', 'hadoop', 'spark', 'tableau', 'power bi',
    'excel', 'r', 'matlab', 'arduino', 'raspberry pi', 'iot',
    'communication', 'leadership', 'teamwork', 'problem solving', 'agile', 'scrum'
]


def extract_skills(text):
    text_lower = text.lower()
    found = []
    for skill in KNOWN_SKILLS:
        if skill in text_lower:
            found.append(skill.title())
    return list(set(found))


def extract_cgpa(text):
    patterns = [
        r'[Cc][Gg][Pp][Aa]\s*[:\-]?\s*(\d+\.?\d*)',
        r'[Gg][Pp][Aa]\s*[:\-]?\s*(\d+\.?\d*)',
        r'(\d+\.?\d*)\s*/\s*10',
        r'(\d+\.?\d*)\s*/\s*4',
    ]
    for pattern in patterns:
        match = re.search(pattern, text)
        if match:
            val = float(match.group(1))
            if val <= 10:
                return val
    return None


def extract_education(text):
    degrees = {
        'b.tech': 'B.Tech', 'b.e.': 'B.E.', 'b.sc': 'B.Sc',
        'bachelor': 'Bachelor', 'b.com': 'B.Com', 'bca': 'BCA',
        'm.tech': 'M.Tech', 'm.e.': 'M.E.', 'm.sc': 'M.Sc',
        'master': 'Master', 'mca': 'MCA', 'mba': 'MBA',
        'phd': 'PhD', 'ph.d': 'PhD', 'diploma': 'Diploma'
    }
    text_lower = text.lower()
    found_degrees = []
    for key, label in degrees.items():
        if key in text_lower:
            found_degrees.append(label)
    return found_degrees[:2]


def extract_name(text):
    lines = [l.strip() for l in text.split('\n') if l.strip()]
    if lines:
        first = lines[0]
        if len(first.split()) <= 4 and first.replace(' ', '').isalpha():
            return first
    return None


@resume_bp.route('/upload', methods=['POST'])
@jwt_required()
def upload_resume():
    if 'resume' not in request.files:
        return jsonify({'error': 'No file uploaded'}), 400

    file = request.files['resume']
    if not file.filename.endswith('.pdf'):
        return jsonify({'error': 'Only PDF files are supported'}), 400

    try:
        import PyPDF2
        reader = PyPDF2.PdfReader(io.BytesIO(file.read()))
        text = ''
        for page in reader.pages:
            extracted = page.extract_text()
            if extracted:
                text += extracted + '\n'

        if not text.strip():
            return jsonify({'error': 'Could not extract text from PDF'}), 400

        skills    = extract_skills(text)
        cgpa      = extract_cgpa(text)
        education = extract_education(text)
        name      = extract_name(text)

        parsed = {
            'skills': skills,
            'cgpa': cgpa,
            'education': education,
            'name': name,
            'word_count': len(text.split()),
            'raw_text': text[:3000]
        }

        from ..database import resumes_col
        resumes_col.update_one(
            {'user_id': get_jwt_identity()},
            {'$set': parsed},
            upsert=True
        )

        # Auto-update user profile skills
        if skills:
            from ..database import users_col
            from bson import ObjectId
            users_col.update_one(
                {'_id': ObjectId(get_jwt_identity())},
                {'$set': {'profile.skills': skills}}
            )
            if cgpa:
                users_col.update_one(
                    {'_id': ObjectId(get_jwt_identity())},
                    {'$set': {'profile.gpa': cgpa}}
                )

        return jsonify(parsed), 200

    except Exception as e:
        return jsonify({'error': f'Failed to parse resume: {str(e)}'}), 500


@resume_bp.route('/', methods=['GET'])
@jwt_required()
def get_resume():
    from ..database import resumes_col
    resume = resumes_col.find_one({'user_id': get_jwt_identity()})
    if not resume:
        return jsonify(None), 200
    resume['_id'] = str(resume['_id'])
    resume.pop('raw_text', None)
    return jsonify(resume), 200
