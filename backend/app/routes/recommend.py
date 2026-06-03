from flask import Blueprint, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from bson import ObjectId
from ..database import users_col, scholarships_col
from ..ml.recommender import recommender

recommend_bp = Blueprint('recommend', __name__)


@recommend_bp.route('/', methods=['GET'])
@jwt_required()
def get_recommendations():
    user_id = get_jwt_identity()
    user = users_col.find_one({'_id': ObjectId(user_id)})
    if not user:
        return jsonify({'error': 'User not found'}), 404

    profile = user.get('profile', {})
    all_scholarships = list(scholarships_col.find({}))

    # Serialize _id fields
    for s in all_scholarships:
        s['_id'] = str(s['_id'])

    recommender.fit(all_scholarships)
    results = recommender.recommend(profile, top_n=12)
    return jsonify(results), 200
