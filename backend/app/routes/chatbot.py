from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from bson import ObjectId
import os

chatbot_bp = Blueprint('chatbot', __name__)


def get_gemini_response(message, user_profile):
    try:
        import google.generativeai as genai
        genai.configure(api_key=os.getenv('GEMINI_API_KEY'))
        model = genai.GenerativeModel('gemini-pro')

        context = f"""You are a helpful scholarship advisor for students in India.
        Help students find scholarships, understand eligibility, and prepare applications.
        
        Current user profile:
        - GPA/CGPA: {user_profile.get('gpa', 'not specified')}
        - Annual Income: ₹{user_profile.get('income', 'not specified')}
        - State: {user_profile.get('state', 'not specified')}
        - Category: {user_profile.get('category', 'not specified')}
        - Skills: {', '.join(user_profile.get('skills', [])) or 'not specified'}
        - Degree: {user_profile.get('degree', 'not specified')}
        
        Answer the following question helpfully and concisely (2-4 sentences):
        {message}"""

        response = model.generate_content(context)
        return response.text
    except Exception as e:
        return get_fallback_response(message)


def get_fallback_response(message):
    message_lower = message.lower()
    responses = {
        'eligibility': "Scholarship eligibility typically depends on your GPA, family income, state of residence, and caste category. Update your profile to get personalized matches!",
        'deadline': "Most Indian government scholarships have deadlines between August-October. Check the NSP portal (scholarships.gov.in) for exact dates.",
        'merit': "Merit scholarships usually require a minimum GPA of 3.5 or above. The National Merit Scholarship requires top academic performance.",
        'income': "Income-based scholarships are available for families earning less than ₹2.5 lakh per year. NSP scholarships cater to economically weaker sections.",
        'apply': "To apply: 1) Upload your resume 2) Complete your profile 3) Browse recommendations 4) Click Apply on matching scholarships.",
        'document': "Common documents needed: Income certificate, Caste certificate (if applicable), Academic transcripts, Bank passbook, Aadhaar card.",
        'default': "I can help you find scholarships! Try asking about eligibility criteria, application deadlines, required documents, or specific scholarship programs. You can also upload your resume to get personalized recommendations."
    }
    for key in responses:
        if key in message_lower:
            return responses[key]
    return responses['default']


@chatbot_bp.route('/chat', methods=['POST'])
@jwt_required()
def chat():
    data = request.json
    user_msg = data.get('message', '').strip()
    if not user_msg:
        return jsonify({'error': 'Empty message'}), 400

    user_id = get_jwt_identity()
    from ..database import users_col
    user = users_col.find_one({'_id': ObjectId(user_id)})
    profile = user.get('profile', {}) if user else {}

    reply = get_gemini_response(user_msg, profile)
    return jsonify({'reply': reply}), 200
