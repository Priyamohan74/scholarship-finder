"""
Run this once to seed scholarship data into MongoDB.
Usage: python scripts/seed_scholarships.py
"""
import sys, os
sys.path.insert(0, os.path.dirname(os.path.dirname(__file__)))

from dotenv import load_dotenv
load_dotenv()

from app.database import scholarships_col

scholarships = [
    {
        'title': 'National Merit Scholarship',
        'provider': 'NMSC Foundation',
        'amount': 48000,
        'deadline': '2025-10-31',
        'eligibility': {
            'min_gpa': 3.5, 'max_income': 800000,
            'states': [], 'categories': ['General', 'OBC'],
            'skills': ['Python', 'Machine Learning']
        },
        'description': 'Merit-based scholarship for top academic performers across India.',
        'tags': ['merit', 'national', 'engineering', 'science', 'academic']
    },
    {
        'title': 'AICTE Pragati Scholarship for Girls',
        'provider': 'AICTE',
        'amount': 50000,
        'deadline': '2025-11-30',
        'eligibility': {
            'min_gpa': 3.0, 'max_income': 800000,
            'states': [], 'categories': ['General', 'OBC', 'SC', 'ST'],
            'skills': []
        },
        'description': 'For girl students pursuing technical education in AICTE approved institutions.',
        'tags': ['girls', 'technical', 'engineering', 'aicte', 'women']
    },
    {
        'title': 'Post Matric Scholarship for SC Students',
        'provider': 'Ministry of Social Justice',
        'amount': 35000,
        'deadline': '2025-10-15',
        'eligibility': {
            'min_gpa': 2.5, 'max_income': 250000,
            'states': ['Tamil Nadu', 'Karnataka', 'Kerala', 'Andhra Pradesh'],
            'categories': ['SC'],
            'skills': []
        },
        'description': 'Government scholarship for SC students pursuing post-matric education.',
        'tags': ['sc', 'government', 'post-matric', 'need-based', 'social']
    },
    {
        'title': 'Post Matric Scholarship for ST Students',
        'provider': 'Ministry of Tribal Affairs',
        'amount': 35000,
        'deadline': '2025-10-15',
        'eligibility': {
            'min_gpa': 2.5, 'max_income': 250000,
            'states': [],
            'categories': ['ST'],
            'skills': []
        },
        'description': 'Government scholarship for ST students to support tribal education.',
        'tags': ['st', 'government', 'tribal', 'need-based']
    },
    {
        'title': 'Inspire Scholarship (SHE)',
        'provider': 'Department of Science and Technology',
        'amount': 80000,
        'deadline': '2025-09-30',
        'eligibility': {
            'min_gpa': 3.8, 'max_income': 0,
            'states': [], 'categories': [],
            'skills': ['Research', 'Science']
        },
        'description': 'Scholarship for Higher Education in science streams — top 1% of 12th standard.',
        'tags': ['science', 'research', 'dst', 'merit', 'innovation']
    },
    {
        'title': 'Google Generation Scholarship',
        'provider': 'Google India',
        'amount': 75000,
        'deadline': '2025-12-15',
        'eligibility': {
            'min_gpa': 3.3, 'max_income': 0,
            'states': [], 'categories': [],
            'skills': ['Python', 'JavaScript', 'Machine Learning', 'Data Science']
        },
        'description': 'For students demonstrating excellence in computer science and technology.',
        'tags': ['technology', 'computer science', 'coding', 'google', 'software']
    },
    {
        'title': 'Infosys Foundation Scholarship',
        'provider': 'Infosys Foundation',
        'amount': 40000,
        'deadline': '2025-11-15',
        'eligibility': {
            'min_gpa': 3.2, 'max_income': 500000,
            'states': ['Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana'],
            'categories': [],
            'skills': ['Java', 'Python', 'SQL']
        },
        'description': 'Supporting meritorious students from south India pursuing IT/CS degrees.',
        'tags': ['it', 'software', 'infosys', 'engineering', 'merit']
    },
    {
        'title': 'Tata Scholarship',
        'provider': 'Tata Trusts',
        'amount': 60000,
        'deadline': '2025-12-01',
        'eligibility': {
            'min_gpa': 3.0, 'max_income': 600000,
            'states': [], 'categories': [],
            'skills': []
        },
        'description': 'Tata Trusts scholarship for meritorious and economically disadvantaged students.',
        'tags': ['tata', 'merit', 'need-based', 'engineering', 'management']
    },
    {
        'title': 'Central Sector Scheme (CSS) Scholarship',
        'provider': 'Ministry of Education',
        'amount': 20000,
        'deadline': '2025-10-31',
        'eligibility': {
            'min_gpa': 3.5, 'max_income': 450000,
            'states': [], 'categories': [],
            'skills': []
        },
        'description': 'For college students who scored above 80% in 12th standard and family income is below 4.5 lakh.',
        'tags': ['central', 'government', 'merit', 'college', 'undergraduate']
    },
    {
        'title': 'Reliance Foundation Scholarship',
        'provider': 'Reliance Foundation',
        'amount': 200000,
        'deadline': '2025-01-31',
        'eligibility': {
            'min_gpa': 3.5, 'max_income': 0,
            'states': [], 'categories': [],
            'skills': ['Leadership', 'Communication']
        },
        'description': 'Full scholarship including mentoring for exceptional undergrad students across India.',
        'tags': ['reliance', 'full-scholarship', 'leadership', 'merit', 'corporate']
    },
    {
        'title': 'Kishore Vaigyanik Protsahan Yojana (KVPY)',
        'provider': 'Indian Institute of Science',
        'amount': 96000,
        'deadline': '2025-08-31',
        'eligibility': {
            'min_gpa': 3.6, 'max_income': 0,
            'states': [], 'categories': [],
            'skills': ['Research', 'Physics', 'Chemistry', 'Biology']
        },
        'description': 'Fellowship for students pursuing basic sciences research at undergraduate level.',
        'tags': ['research', 'science', 'fellowship', 'iisc', 'basic-science']
    },
    {
        'title': 'Tamil Nadu Chief Minister Merit Scholarship',
        'provider': 'Government of Tamil Nadu',
        'amount': 25000,
        'deadline': '2025-09-30',
        'eligibility': {
            'min_gpa': 3.2, 'max_income': 200000,
            'states': ['Tamil Nadu'], 'categories': [],
            'skills': []
        },
        'description': 'State government scholarship for meritorious students from Tamil Nadu.',
        'tags': ['tamil-nadu', 'state', 'merit', 'government', 'undergraduate']
    },
    {
        'title': 'Karnataka Rajyotsava Scholarship',
        'provider': 'Government of Karnataka',
        'amount': 20000,
        'deadline': '2025-11-01',
        'eligibility': {
            'min_gpa': 3.0, 'max_income': 250000,
            'states': ['Karnataka'], 'categories': [],
            'skills': []
        },
        'description': 'Scholarship for students from Karnataka pursuing professional courses.',
        'tags': ['karnataka', 'state', 'professional', 'government']
    },
    {
        'title': 'Vidyasaarathi Scholarship',
        'provider': 'NSDL e-Governance',
        'amount': 50000,
        'deadline': '2025-12-31',
        'eligibility': {
            'min_gpa': 3.0, 'max_income': 500000,
            'states': [], 'categories': [],
            'skills': ['Python', 'Data Science', 'Finance']
        },
        'description': 'Scholarship by NSDL for students in finance, technology and business domains.',
        'tags': ['finance', 'technology', 'nsdl', 'business', 'data']
    },
    {
        'title': 'Wipro Earthian Scholarship',
        'provider': 'Wipro',
        'amount': 30000,
        'deadline': '2025-10-15',
        'eligibility': {
            'min_gpa': 3.0, 'max_income': 0,
            'states': [], 'categories': [],
            'skills': ['Sustainability', 'Leadership', 'Communication']
        },
        'description': 'For students with innovative projects in sustainability and environment.',
        'tags': ['sustainability', 'environment', 'wipro', 'innovation', 'leadership']
    },
    {
        'title': 'HDFC Badhte Kadam Scholarship',
        'provider': 'HDFC Bank Parivartan',
        'amount': 75000,
        'deadline': '2025-11-30',
        'eligibility': {
            'min_gpa': 3.0, 'max_income': 250000,
            'states': [], 'categories': [],
            'skills': []
        },
        'description': 'Need-based scholarship supporting meritorious students from low-income families.',
        'tags': ['hdfc', 'need-based', 'merit', 'bank', 'undergraduate']
    },
    {
        'title': 'Sitaram Jindal Foundation Scholarship',
        'provider': 'Sitaram Jindal Foundation',
        'amount': 24000,
        'deadline': '2025-09-30',
        'eligibility': {
            'min_gpa': 2.8, 'max_income': 150000,
            'states': ['Karnataka', 'Andhra Pradesh', 'Telangana', 'Tamil Nadu', 'Kerala'],
            'categories': [],
            'skills': []
        },
        'description': 'For economically weaker students pursuing graduation in South India.',
        'tags': ['need-based', 'south-india', 'jindal', 'undergraduate']
    },
    {
        'title': 'Swami Vivekananda Merit-cum-Means Scholarship',
        'provider': 'Government of West Bengal',
        'amount': 60000,
        'deadline': '2025-10-20',
        'eligibility': {
            'min_gpa': 3.4, 'max_income': 250000,
            'states': ['West Bengal'], 'categories': [],
            'skills': []
        },
        'description': 'For residents of West Bengal pursuing higher education, merit and income criteria.',
        'tags': ['west-bengal', 'state', 'merit', 'need-based', 'government']
    },
    {
        'title': 'Prime Minister Research Fellowship (PMRF)',
        'provider': 'Ministry of Education',
        'amount': 840000,
        'deadline': '2025-12-31',
        'eligibility': {
            'min_gpa': 3.8, 'max_income': 0,
            'states': [], 'categories': [],
            'skills': ['Research', 'Machine Learning', 'Data Science', 'Engineering']
        },
        'description': 'Prestigious fellowship for PhD students in IITs and IISc doing cutting-edge research.',
        'tags': ['phd', 'research', 'fellowship', 'iit', 'iisc', 'innovation']
    },
    {
        'title': 'Maulana Azad National Fellowship (MANF)',
        'provider': 'UGC',
        'amount': 168000,
        'deadline': '2025-07-31',
        'eligibility': {
            'min_gpa': 3.0, 'max_income': 600000,
            'states': [], 'categories': ['Minority'],
            'skills': []
        },
        'description': 'Fellowship for minority community students pursuing M.Phil or PhD.',
        'tags': ['minority', 'phd', 'ugc', 'research', 'fellowship']
    },
    {
        'title': 'AICTE Saksham Scholarship for Differently Abled',
        'provider': 'AICTE',
        'amount': 50000,
        'deadline': '2025-11-15',
        'eligibility': {
            'min_gpa': 2.5, 'max_income': 800000,
            'states': [], 'categories': [],
            'skills': []
        },
        'description': 'Scholarship for differently-abled students in AICTE approved technical institutions.',
        'tags': ['disability', 'aicte', 'technical', 'engineering', 'inclusive']
    },
    {
        'title': 'Begum Hazrat Mahal National Scholarship',
        'provider': 'Maulana Azad Education Foundation',
        'amount': 12000,
        'deadline': '2025-09-30',
        'eligibility': {
            'min_gpa': 2.5, 'max_income': 200000,
            'states': [], 'categories': ['Minority'],
            'skills': []
        },
        'description': 'For meritorious girl students from minority communities in classes 9-12.',
        'tags': ['girls', 'minority', 'school', 'need-based']
    },
    {
        'title': 'LIC Golden Jubilee Scholarship',
        'provider': 'LIC of India',
        'amount': 20000,
        'deadline': '2025-08-31',
        'eligibility': {
            'min_gpa': 3.0, 'max_income': 100000,
            'states': [], 'categories': [],
            'skills': []
        },
        'description': 'For economically weak students who have passed 12th with 60% marks.',
        'tags': ['lic', 'need-based', 'undergraduate', 'insurance', 'merit']
    },
    {
        'title': 'Narotam Sekhsaria Scholarship',
        'provider': 'Narotam Sekhsaria Foundation',
        'amount': 500000,
        'deadline': '2025-06-30',
        'eligibility': {
            'min_gpa': 3.7, 'max_income': 0,
            'states': [], 'categories': [],
            'skills': ['Leadership', 'Research', 'Communication']
        },
        'description': 'Prestigious scholarship for postgraduate studies in India or abroad for exceptional students.',
        'tags': ['postgraduate', 'international', 'merit', 'leadership', 'prestigious']
    },
    {
        'title': 'Dr. Ambedkar Post Matric Scholarship',
        'provider': 'Ministry of Social Justice and Empowerment',
        'amount': 40000,
        'deadline': '2025-10-31',
        'eligibility': {
            'min_gpa': 2.5, 'max_income': 350000,
            'states': [], 'categories': ['OBC'],
            'skills': []
        },
        'description': 'Post-matric scholarship for OBC students to pursue higher education.',
        'tags': ['obc', 'government', 'post-matric', 'ambedkar', 'social-justice']
    }
]


def seed():
    existing = scholarships_col.count_documents({})
    if existing > 0:
        print(f"✓ Database already has {existing} scholarships. Skipping seed.")
        print("  To re-seed, delete all documents from the scholarships collection first.")
        return

    result = scholarships_col.insert_many(scholarships)
    print(f"✅ Inserted {len(result.inserted_ids)} scholarships successfully!")


if __name__ == '__main__':
    seed()
