from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from bson import ObjectId
from ..database import scholarships_col, applications_col

scholarship_bp = Blueprint('scholarships', __name__)


def serialize_scholarship(s):
    s['_id'] = str(s['_id'])
    return s


@scholarship_bp.route('/', methods=['GET'])
def get_scholarships():
    query = {}
    state     = request.args.get('state')
    category  = request.args.get('category')
    min_amt   = request.args.get('min_amount', type=int)
    max_amt   = request.args.get('max_amount', type=int)
    search    = request.args.get('search')

    if state:
        query['eligibility.states'] = {'$in': [state]}
    if category:
        query['eligibility.categories'] = {'$in': [category]}
    if min_amt:
        query['amount'] = {'$gte': min_amt}
    if max_amt:
        query.setdefault('amount', {})['$lte'] = max_amt
    if search:
        query['$or'] = [
            {'title': {'$regex': search, '$options': 'i'}},
            {'description': {'$regex': search, '$options': 'i'}},
            {'tags': {'$in': [search.lower()]}}
        ]

    scholarships = list(scholarships_col.find(query))
    return jsonify([serialize_scholarship(s) for s in scholarships]), 200


@scholarship_bp.route('/<scholarship_id>', methods=['GET'])
def get_scholarship(scholarship_id):
    try:
        s = scholarships_col.find_one({'_id': ObjectId(scholarship_id)})
        if not s:
            return jsonify({'error': 'Not found'}), 404
        return jsonify(serialize_scholarship(s)), 200
    except Exception:
        return jsonify({'error': 'Invalid ID'}), 400


@scholarship_bp.route('/apply/<scholarship_id>', methods=['POST'])
@jwt_required()
def apply(scholarship_id):
    user_id = get_jwt_identity()
    existing = applications_col.find_one({
        'user_id': user_id,
        'scholarship_id': scholarship_id
    })
    if existing:
        return jsonify({'error': 'Already applied'}), 409

    s = scholarships_col.find_one({'_id': ObjectId(scholarship_id)})
    if not s:
        return jsonify({'error': 'Scholarship not found'}), 404

    application = {
        'user_id': user_id,
        'scholarship_id': scholarship_id,
        'title': s['title'],
        'amount': s['amount'],
        'deadline': s['deadline'],
        'status': 'applied',
        'provider': s['provider']
    }
    from datetime import datetime
    application['applied_at'] = datetime.utcnow().isoformat()
    applications_col.insert_one(application)
    return jsonify({'message': 'Applied successfully'}), 201
