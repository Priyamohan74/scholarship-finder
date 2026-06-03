from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np


class ScholarshipRecommender:
    def __init__(self):
        self.vectorizer = TfidfVectorizer(stop_words='english', max_features=500)
        self.scholarships = []
        self.tfidf_matrix = None

    def fit(self, scholarships):
        self.scholarships = scholarships
        corpus = []
        for s in scholarships:
            tags = s.get('tags', [])
            desc = s.get('description', '')
            title = s.get('title', '')
            corpus.append(' '.join(tags) + ' ' + desc + ' ' + title)

        if corpus:
            self.tfidf_matrix = self.vectorizer.fit_transform(corpus)

    def recommend(self, user_profile, top_n=10):
        if not self.scholarships or self.tfidf_matrix is None:
            return []

        eligible = [(i, s) for i, s in enumerate(self.scholarships)
                    if self._is_eligible(s, user_profile)]

        if not eligible:
            return []

        skills = user_profile.get('skills', [])
        user_text = ' '.join(skills) if skills else 'student scholarship'

        try:
            user_vec = self.vectorizer.transform([user_text])
            eligible_indices = [i for i, _ in eligible]
            eligible_scholarships = [s for _, s in eligible]

            sim_matrix = cosine_similarity(user_vec, self.tfidf_matrix[eligible_indices])[0]
            ranked = sorted(
                zip(eligible_scholarships, sim_matrix.tolist()),
                key=lambda x: x[1],
                reverse=True
            )
            result = []
            for s, score in ranked[:top_n]:
                s_copy = dict(s)
                s_copy['match_score'] = round(score * 100, 1)
                result.append(s_copy)
            return result
        except Exception:
            return [dict(s) for _, s in eligible[:top_n]]

    def _is_eligible(self, scholarship, user):
        e = scholarship.get('eligibility', {})
        user_gpa    = float(user.get('gpa', 0) or 0)
        user_income = float(user.get('income', 0) or 0)
        user_state  = user.get('state', '')
        user_cat    = user.get('category', '')

        if user_gpa < float(e.get('min_gpa', 0) or 0):
            return False
        if user_income > float(e.get('max_income', 9999999) or 9999999):
            return False
        if e.get('states') and user_state and user_state not in e['states']:
            return False
        if e.get('categories') and user_cat and user_cat not in e['categories']:
            return False
        return True


recommender = ScholarshipRecommender()
