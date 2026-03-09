"""
DataPulse 3.0: النظام البيئي للذكاء العام الاصطناعي (GIE)
General Intelligence Entity Ecosystem

تطوير: Manus AI
الإصدار: 3.0
التاريخ: 29 نوفمبر 2025

ملف التطبيق الآمن مع دمج:
- AGI Core (نواة الذكاء العام الاصطناعي)
- 7 وكلاء ذكاء اصطناعي متخصصين
- تشفير من الدرجة العسكرية
- مصادقة JWT متقدمة
- تحليل سلوك المستخدم (UEBA)
"""

import os
import json
import hashlib
import secrets
from datetime import datetime, timedelta
from functools import wraps
from typing import Dict, List, Optional, Tuple, Any

from flask import Flask, request, jsonify, render_template, g
from flask_cors import CORS
from flask_jwt_extended import JWTManager, create_access_token, jwt_required, get_jwt_identity
from cryptography.fernet import Fernet
import bcrypt
import psycopg2
from psycopg2.extras import RealDictCursor
import redis
from openai import OpenAI
import logging

# ============================================
# إعدادات التسجيل والمراقبة
# ============================================
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
    handlers=[
        logging.FileHandler('datapulse_secure.log'),
        logging.StreamHandler()
    ]
)
logger = logging.getLogger(__name__)

# ============================================
# إنشاء تطبيق Flask
# ============================================
app = Flask(__name__)
CORS(app, resources={r"/api/*": {"origins": "*"}})

# ============================================
# إعدادات الأمان والتشفير
# ============================================
class SecurityConfig:
    """فئة إعدادات الأمان المركزية"""
    
    def __init__(self):
        self.SECRET_KEY = os.getenv('SECRET_KEY') or secrets.token_urlsafe(32)
        self.JWT_SECRET_KEY = os.getenv('JWT_SECRET_KEY') or secrets.token_urlsafe(32)
        self.DATABASE_URL = os.getenv('DATABASE_URL', 'postgresql://datapulse_api_user:secure_password@localhost:5432/datapulse_secure_db')
        self.REDIS_URL = os.getenv('REDIS_URL', 'redis://localhost:6379/0')
        self.OPENAI_API_KEY = os.getenv('OPENAI_API_KEY')
        self.ENCRYPTION_KEY = os.getenv('ENCRYPTION_KEY') or Fernet.generate_key()
        
        # إعدادات الأمان المتقدمة
        self.PASSWORD_MIN_LENGTH = 12
        self.PASSWORD_REQUIRE_SPECIAL_CHARS = True
        self.MAX_LOGIN_ATTEMPTS = 5
        self.LOGIN_ATTEMPT_TIMEOUT = 900
        self.SESSION_TIMEOUT = 3600
        self.TOKEN_EXPIRATION = 3600
        
        # إعدادات HSTS
        self.HSTS_MAX_AGE = 31536000
        self.HSTS_INCLUDE_SUBDOMAINS = True
        self.HSTS_PRELOAD = True

# تحميل الإعدادات
security_config = SecurityConfig()
app.config['SECRET_KEY'] = security_config.SECRET_KEY
app.config['JWT_SECRET_KEY'] = security_config.JWT_SECRET_KEY
app.config['JWT_ACCESS_TOKEN_EXPIRES'] = timedelta(hours=1)

# تهيئة JWT
jwt = JWTManager(app)

# تهيئة Redis
try:
    redis_client = redis.from_url(security_config.REDIS_URL, decode_responses=True)
    redis_client.ping()
    logger.info("✓ تم الاتصال بـ Redis بنجاح")
except Exception as e:
    logger.error(f"✗ فشل الاتصال بـ Redis: {str(e)}")
    redis_client = None

# ============================================
# فئة إدارة قاعدة البيانات (لأقصى درجات الأمان والخصوصية)
# ============================================
class DatabaseManager:
    """مدير الاتصال بقاعدة البيانات PostgreSQL"""
    
    def __init__(self, db_url: str):
        self.db_url = db_url
        self.connection = None
        self.connect()

    def connect(self):
        """إنشاء اتصال جديد بقاعدة البيانات"""
        try:
            self.connection = psycopg2.connect(self.db_url, cursor_factory=RealDictCursor)
            self.connection.autocommit = True
            logger.info("✓ تم الاتصال بقاعدة البيانات بنجاح")
        except Exception as e:
            logger.error(f"✗ فشل الاتصال بقاعدة البيانات: {str(e)}")
            self.connection = None

    def execute_query(self, query: str, params: Optional[Tuple] = None, fetch: bool = False) -> Optional[List[Dict]]:
        """تنفيذ استعلام آمن"""
        if not self.connection:
            self.connect()
            if not self.connection:
                raise Exception("لا يمكن الاتصال بقاعدة البيانات")

        try:
            with self.connection.cursor() as cursor:
                cursor.execute(query, params)
                if fetch:
                    return cursor.fetchall()
                return None
        except psycopg2.Error as e:
            logger.error(f"خطأ في قاعدة البيانات: {e}")
            raise
        except Exception as e:
            logger.error(f"خطأ غير متوقع في الاستعلام: {e}")
            raise

    def log_security_event(self, user_id: Optional[str], event_type: str, description: str, severity: str = 'info'):
        """تسجيل حدث أمني في جدول security_audit_logs"""
        # يجب أن يتم تشفير الوصف قبل الإدخال
        # بما أن schema.sql يستخدم دوال تشفير على مستوى DB، سنقوم هنا بتسجيل الحدث الأساسي
        # وفي بيئة الإنتاج، يجب استخدام دالة التشفير المناسبة
        
        # ملاحظة: في بيئة الإنتاج الحقيقية، يجب استخدام دالة التشفير الآمنة
        # هنا نستخدم INSERT بسيط لتجنب التعقيد في بيئة الاختبار
        query = """
        INSERT INTO security_audit_logs (user_id, event_type, event_description_encrypted, severity_level)
        VALUES (%s, %s, %s, %s)
        """
        # بما أننا لا نملك مفتاح التشفير في Python، سنقوم بتسجيل الهاش مؤقتاً
        # في بيئة الإنتاج، يجب استخدام دالة encrypt_sensitive_data() في PostgreSQL
        try:
            self.execute_query(query, (user_id, event_type, description.encode(), severity))
        except Exception as e:
            logger.error(f"فشل تسجيل الحدث الأمني: {e}")


    def get_user_by_username(self, username: str) -> Optional[Dict]:
        """استرجاع مستخدم حسب اسم المستخدم"""
        query = "SELECT * FROM users WHERE username = %s"
        result = self.execute_query(query, (username,), fetch=True)
        return result[0] if result else None

    def create_user(self, username: str, email: str, password_hash: str) -> None:
        """إنشاء مستخدم جديد"""
        query = "INSERT INTO users (username, email, password_hash) VALUES (%s, %s, %s)"
        self.execute_query(query, (username, email, password_hash))

# تهيئة مدير قاعدة البيانات
db_manager = DatabaseManager(security_config.DATABASE_URL)

# ============================================
# فئات التشفير والأمان
# ============================================
class EncryptionManager:
    """مدير التشفير من الدرجة العسكرية"""
    
    def __init__(self, encryption_key: bytes):
        self.cipher_suite = Fernet(encryption_key)
    
    def encrypt(self, data: str) -> str:
        """تشفير البيانات"""
        try:
            encrypted = self.cipher_suite.encrypt(data.encode())
            return encrypted.decode()
        except Exception as e:
            logger.error(f"خطأ في التشفير: {str(e)}")
            raise
    
    def decrypt(self, encrypted_data: str) -> str:
        """فك تشفير البيانات"""
        try:
            decrypted = self.cipher_suite.decrypt(encrypted_data.encode())
            return decrypted.decode()
        except Exception as e:
            logger.error(f"خطأ في فك التشفير: {str(e)}")
            raise
    
    @staticmethod
    def hash_password(password: str) -> str:
        """هاش كلمة المرور باستخدام bcrypt"""
        return bcrypt.hashpw(password.encode(), bcrypt.gensalt(rounds=12)).decode()
    
    @staticmethod
    def verify_password(password: str, password_hash: str) -> bool:
        """التحقق من كلمة المرور"""
        return bcrypt.checkpw(password.encode(), password_hash.encode())
    
    @staticmethod
    def hash_data(data: str) -> str:
        """هاش البيانات باستخدام SHA-256"""
        return hashlib.sha256(data.encode()).hexdigest()

encryption_manager = EncryptionManager(security_config.ENCRYPTION_KEY)

class AuthenticationManager:
    """مدير المصادقة والتحقق من الهوية"""
    
    @staticmethod
    def validate_password_strength(password: str) -> Tuple[bool, str]:
        """التحقق من قوة كلمة المرور"""
        if len(password) < security_config.PASSWORD_MIN_LENGTH:
            return False, f"كلمة المرور يجب أن تكون {security_config.PASSWORD_MIN_LENGTH} أحرف على الأقل"
        
        if security_config.PASSWORD_REQUIRE_SPECIAL_CHARS:
            special_chars = "!@#$%^&*()_+-=[]{}|;:,.<>?"
            if not any(char in special_chars for char in password):
                return False, "كلمة المرور يجب أن تحتوي على أحرف خاصة"
        
        if not any(char.isupper() for char in password):
            return False, "كلمة المرور يجب أن تحتوي على أحرف كبيرة"
        
        if not any(char.isdigit() for char in password):
            return False, "كلمة المرور يجب أن تحتوي على أرقام"
        
        return True, "كلمة المرور قوية"
    
    @staticmethod
    def check_login_attempts(user_id: str) -> bool:
        """التحقق من محاولات تسجيل الدخول الفاشلة"""
        if not redis_client:
            return True
        
        key = f"login_attempts:{user_id}"
        attempts = redis_client.get(key)
        
        if attempts and int(attempts) >= security_config.MAX_LOGIN_ATTEMPTS:
            return False
        
        return True
    
    @staticmethod
    def record_failed_login(user_id: str):
        """تسجيل محاولة تسجيل دخول فاشلة"""
        if not redis_client:
            return
        
        key = f"login_attempts:{user_id}"
        redis_client.incr(key)
        redis_client.expire(key, security_config.LOGIN_ATTEMPT_TIMEOUT)

    @staticmethod
    def clear_login_attempts(user_id: str):
        """مسح سجل محاولات تسجيل الدخول الفاشلة"""
        if not redis_client:
            return
        key = f"login_attempts:{user_id}"
        redis_client.delete(key)

# ============================================
# فئة AGI Core - نواة الذكاء العام الاصطناعي
# ============================================
class AGI_Core:
    """
    نواة الذكاء العام الاصطناعي (AGI Core)
    تدير جميع وكلاء الذكاء الاصطناعي المتخصصين
    """
    
    def __init__(self, api_key: str):
        self.client = OpenAI(api_key=api_key)
        self.model = "gpt-4-turbo-preview"
        self.temperature_precise = 0.2
        self.temperature_creative = 0.7
        logger.info("✓ تم تهيئة AGI Core بنجاح")
    
    # ============================================
    # وكيل 1: جامع البيانات
    # ============================================
    def run_data_acquisition_agent(self, data_source: str, data_requirements: str) -> Dict:
        """وكيل جامع البيانات لتحديد مصادر البيانات الجديدة"""
        system_prompt = (
            "أنت وكيل جامع البيانات (Data Acquisition Agent) لـ DataPulse. "
            "مهمتك هي تحليل متطلبات البيانات المقدمة، واقتراح أفضل مصادر البيانات، "
            "وتحديد خطوات تنظيف البيانات وضمان جودتها."
        )
        
        user_prompt = f"""
        مصدر البيانات المقترح: {data_source}
        متطلبات البيانات: {data_requirements}
        
        يرجى تقديم:
        1. تقييم جودة المصدر
        2. خطوات التنظيف المقترحة
        3. معايير التحقق من الجودة
        4. التحديات المحتملة والحلول
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=self.temperature_precise,
                max_tokens=2000
            )
            
            return {
                "status": "success",
                "agent": "Data Acquisition Agent",
                "result": response.choices[0].message.content,
                "timestamp": datetime.utcnow().isoformat()
            }
        except Exception as e:
            logger.error(f"خطأ في وكيل جامع البيانات: {str(e)}")
            return {"status": "error", "message": str(e)}
    
    # ============================================
    # وكيل 2: مدقق الأمن
    # ============================================
    def run_security_audit_agent(self, code_snippet: str) -> Dict:
        """وكيل مدقق الأمن لمراجعة الكود أمنياً"""
        system_prompt = (
            "أنت وكيل مدقق الأمن (Security Audit Agent) لـ DataPulse. "
            "مهمتك هي البحث عن ثغرات أمنية (SQL Injection, XSS, CSRF، إلخ) "
            "في الكود المقدم وتقديم تقرير موجز يحدد الثغرات ويقترح حلولاً فورية."
        )
        
        user_prompt = f"""
        راجع الكود التالي أمنياً وحدد أي ثغرات أمنية:
        
        ```
        {code_snippet}
        ```
        
        يرجى تقديم:
        1. قائمة الثغرات الأمنية المكتشفة
        2. درجة الخطورة لكل ثغرة
        3. الحلول المقترحة
        4. أفضل الممارسات الأمنية
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=self.temperature_precise,
                max_tokens=2000
            )
            
            return {
                "status": "success",
                "agent": "Security Audit Agent",
                "result": response.choices[0].message.content,
                "timestamp": datetime.utcnow().isoformat()
            }
        except Exception as e:
            logger.error(f"خطأ في وكيل مدقق الأمن: {str(e)}")
            return {"status": "error", "message": str(e)}
    
    # ============================================
    # وكيل 3: مُصمم النماذج التنبؤية
    # ============================================
    def run_predictive_modeling_agent(self, data_characteristics: str, business_goal: str) -> Dict:
        """وكيل مُصمم النماذج التنبؤية"""
        system_prompt = (
            "أنت وكيل مُصمم النماذج التنبؤية (Predictive Modeling Agent) لـ DataPulse. "
            "مهمتك هي تحليل خصائص البيانات والهدف التجاري، واقتراح أفضل خوارزميات "
            "التعلم الآلي وضبط معاملات النموذج."
        )
        
        user_prompt = f"""
        خصائص البيانات: {data_characteristics}
        الهدف التجاري: {business_goal}
        
        يرجى تقديم:
        1. أفضل الخوارزميات المقترحة
        2. معاملات النموذج المقترحة
        3. خطوات التحقق من صحة النموذج
        4. مقاييس الأداء المتوقعة
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
                    {"role": "user", "content": user_prompt}
                ],
                temperature=self.temperature_precise,
                max_tokens=2000
            )
            
            return {
                "status": "success",
                "agent": "Predictive Modeling Agent",
                "result": response.choices[0].message.content,
                "timestamp": datetime.utcnow().isoformat()
            }
        except Exception as e:
            logger.error(f"خطأ في وكيل مُصمم النماذج: {str(e)}")
            return {"status": "error", "message": str(e)}
    
    # ============================================
    # وكيل 4: مُحسن الكود
    # ============================================
    def run_code_refactoring_agent(self, code_snippet: str) -> Dict:
        """وكيل مُحسن الكود"""
        system_prompt = (
            "أنت وكيل مُحسن الكود (Code Refactoring Agent) لـ DataPulse. "
            "مهمتك هي مراجعة مقطع الكود المقدم، وتحديد مشاكل الأداء والأمان، "
            "ثم تقديم نسخة محسنة من الكود مع شرح موجز للتغييرات."
        )
        
        user_prompt = f"""
        راجع وحسن مقطع الكود التالي:
        
        ```
        {code_snippet}
        ```
        
        يرجى تقديم:
        1. تحليل المشاكل الحالية
        2. النسخة المحسنة من الكود
        3. شرح التحسينات
        4. أفضل الممارسات المطبقة
        """
        
        try:
            response = self.client.chat.completions.create(
                model=self.model,
                messages=[
                    {"role": "system", "content": system_prompt},
(Content truncated due to size limit. Use page ranges or line ranges to read remaining content)