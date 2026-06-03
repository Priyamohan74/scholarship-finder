from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from ..database import applications_col

applications_bp = Blueprint('applications', __name__)


@applications_bp.route('/', methods=['GET'])
@jwt_required()
def get_applications():
    user_id = get_jwt_identity()
    apps = list(applications_col.find({'user_id': user_id}))
    for a in apps:
        a['_id'] = str(a['_id'])
    return jsonify(apps), 200


@applications_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    user_id = get_jwt_identity()
    apps = list(applications_col.find({'user_id': user_id}))
    stats = {
        'total': len(apps),
        'applied': sum(1 for a in apps if a['status'] == 'applied'),
        'total_amount': sum(a.get('amount', 0) for a in apps)
    }
    return jsonify(stats), 200
