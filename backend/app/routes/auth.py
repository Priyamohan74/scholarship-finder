from flask import Blueprint, request, jsonify
import bcrypt
from flask_jwt_extended import (
    create_access_token, jwt_required, get_jwt_identity
)
from bson import ObjectId
from ..database import users_col

auth_bp = Blueprint('auth', __name__)


def serialize_user(user):
    return {
        'id': str(user['_id']),
        'name': user['name'],
        'email': user['email'],
        'profile': user.get('profile', {})
    }


@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    if not data or not all(k in data for k in ['email', 'password', 'name']):
        return jsonify({'error': 'Missing required fields'}), 400

    if users_col.find_one({'email': data['email'].lower()}):
        return jsonify({'error': 'Email already registered'}), 409

    hashed = bcrypt.hashpw(data['password'].encode(), bcrypt.gensalt())
    user = {
        'email': data['email'].lower(),
        'password': hashed,
        'name': data['name'],
        'profile': {
            'gpa': 0.0,
            'income': 0,
            'state': '',
            'skills': [],
            'category': '',
            'degree': '',
            'field': ''
        }
    }
    result = users_col.insert_one(user)
    user['_id'] = result.inserted_id
    token = create_access_token(identity=str(result.inserted_id))
    return jsonify({'token': token, 'user': serialize_user(user)}), 201


@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    if not data:
        return jsonify({'error': 'No data provided'}), 400

    user = users_col.find_one({'email': data.get('email', '').lower()})
    if not user or not bcrypt.checkpw(data.get('password', '').encode(), user['password']):
        return jsonify({'error': 'Invalid email or password'}), 401

    token = create_access_token(identity=str(user['_id']))
    return jsonify({'token': token, 'user': serialize_user(user)}), 200


@auth_bp.route('/profile', methods=['GET'])
@jwt_required()
def get_profile():
    user = users_col.find_one({'_id': ObjectId(get_jwt_identity())})
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify(serialize_user(user)), 200


@auth_bp.route('/profile', methods=['PUT'])
@jwt_required()
def update_profile():
    data = request.json
    users_col.update_one(
        {'_id': ObjectId(get_jwt_identity())},
        {'$set': {'profile': data}}
    )
    user = users_col.find_one({'_id': ObjectId(get_jwt_identity())})
    return jsonify(serialize_user(user)), 200
