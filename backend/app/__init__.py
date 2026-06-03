from flask import Flask
from flask_cors import CORS
from flask_jwt_extended import JWTManager
import os
from dotenv import load_dotenv

load_dotenv()


def create_app():
    app = Flask(__name__)
    app.config['JWT_SECRET_KEY'] = os.getenv('JWT_SECRET_KEY', 'fallback-secret-key-change-in-prod')
    app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max upload

    CORS(app, origins=[
        'http://localhost:5173',
        'http://localhost:3000',
        os.getenv('FRONTEND_URL', 'https://yourapp.vercel.app')
    ], supports_credentials=True)

    JWTManager(app)

    from .routes.auth import auth_bp
    from .routes.scholarships import scholarship_bp
    from .routes.resume import resume_bp
    from .routes.recommend import recommend_bp
    from .routes.chatbot import chatbot_bp
    from .routes.applications import applications_bp

    app.register_blueprint(auth_bp,          url_prefix='/api/auth')
    app.register_blueprint(scholarship_bp,   url_prefix='/api/scholarships')
    app.register_blueprint(resume_bp,        url_prefix='/api/resume')
    app.register_blueprint(recommend_bp,     url_prefix='/api/recommend')
    app.register_blueprint(chatbot_bp,       url_prefix='/api/chatbot')
    app.register_blueprint(applications_bp,  url_prefix='/api/applications')

    @app.route('/api/health')
    def health():
        return {'status': 'ok', 'message': 'Scholarship Finder API is running'}

    return app
