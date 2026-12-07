-- =====================================================
-- DataPulse: مخطط قاعدة البيانات الآمنة والمشفرة
-- المطور: مهاب عماد ابراهيم حسن
-- البريد الإلكتروني: mohab.emad3377@gmail.com
-- الهاتف: 01061525548
-- جميع الحقوق محفوظة © 2024 DataPulse
-- =====================================================

-- إنشاء قاعدة البيانات الرئيسية
CREATE DATABASE datapulse_secure_db 
WITH 
    ENCODING = 'UTF8'
    LC_COLLATE = 'en_US.UTF-8'
    LC_CTYPE = 'en_US.UTF-8'
    TEMPLATE = template0;

-- الاتصال بقاعدة البيانات
\c datapulse_secure_db;

-- تفعيل امتدادات الأمان والتشفير
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pgcrypto";
CREATE EXTENSION IF NOT EXISTS "pg_stat_statements";

-- =====================================================
-- جدول المستخدمين (Users) - مشفر بالكامل
-- =====================================================
CREATE TABLE users (
    -- المعرف الفريد المشفر
    user_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    
    -- البيانات الشخصية المشفرة
    username VARCHAR(255) UNIQUE NOT NULL,
    email_encrypted BYTEA NOT NULL, -- البريد الإلكتروني مشفر
    password_hash VARCHAR(255) NOT NULL, -- كلمة المرور مُهاشة بـ bcrypt
    
    -- بيانات التشفير الشخصية
    encryption_key_hash VARCHAR(255) NOT NULL, -- مفتاح التشفير الشخصي
    salt VARCHAR(255) NOT NULL, -- الملح للتشفير
    
    -- معلومات الحساب
    account_type VARCHAR(50) DEFAULT 'free' CHECK (account_type IN ('free', 'professional', 'enterprise')),
    subscription_status VARCHAR(50) DEFAULT 'active' CHECK (subscription_status IN ('active', 'suspended', 'cancelled')),
    
    -- بيانات الأمان
    two_factor_enabled BOOLEAN DEFAULT FALSE,
    two_factor_secret_encrypted BYTEA,
    failed_login_attempts INTEGER DEFAULT 0,
    account_locked_until TIMESTAMP,
    
    -- بيانات التتبع الآمنة
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_login TIMESTAMP,
    last_ip_hash VARCHAR(255), -- عنوان IP مُهاش للخصوصية
    
    -- فهرسة للبحث السريع
    CONSTRAINT users_username_length CHECK (LENGTH(username) >= 3),
    CONSTRAINT users_password_strength CHECK (LENGTH(password_hash) >= 60)
);

-- فهارس للأداء والأمان
CREATE INDEX idx_users_username ON users(username);
CREATE INDEX idx_users_created_at ON users(created_at);
CREATE INDEX idx_users_account_type ON users(account_type);

-- =====================================================
-- جدول جلسات المستخدمين (User Sessions) - آمن
-- =====================================================
CREATE TABLE user_sessions (
    session_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    
    -- بيانات الجلسة المشفرة
    session_token_hash VARCHAR(255) NOT NULL UNIQUE,
    refresh_token_hash VARCHAR(255),
    
    -- معلومات الجلسة
    ip_address_hash VARCHAR(255), -- عنوان IP مُهاش
    user_agent_hash VARCHAR(255), -- معلومات المتصفح مُهاشة
    device_fingerprint_hash VARCHAR(255), -- بصمة الجهاز مُهاشة
    
    -- أوقات الجلسة
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP NOT NULL,
    last_activity TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- حالة الجلسة
    is_active BOOLEAN DEFAULT TRUE,
    logout_reason VARCHAR(100),
    
    CONSTRAINT sessions_valid_expiry CHECK (expires_at > created_at)
);

-- فهارس لجلسات المستخدمين
CREATE INDEX idx_sessions_user_id ON user_sessions(user_id);
CREATE INDEX idx_sessions_token_hash ON user_sessions(session_token_hash);
CREATE INDEX idx_sessions_expires_at ON user_sessions(expires_at);

-- =====================================================
-- جدول البيانات المشفرة (Encrypted Data Storage)
-- =====================================================
CREATE TABLE encrypted_data_storage (
    data_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    
    -- البيانات المشفرة
    data_name_encrypted BYTEA NOT NULL, -- اسم البيانات مشفر
    data_content_encrypted BYTEA NOT NULL, -- محتوى البيانات مشفر
    data_type VARCHAR(100) NOT NULL, -- نوع البيانات (csv, json, xml, etc.)
    
    -- معلومات التشفير
    encryption_algorithm VARCHAR(50) DEFAULT 'AES-256-GCM',
    encryption_iv BYTEA NOT NULL, -- Initialization Vector
    encryption_tag BYTEA, -- Authentication Tag for GCM
    
    -- معلومات الملف
    original_size BIGINT NOT NULL,
    compressed_size BIGINT,
    file_hash VARCHAR(255) NOT NULL, -- هاش الملف للتحقق من التكامل
    
    -- معلومات الوصول
    access_level VARCHAR(50) DEFAULT 'private' CHECK (access_level IN ('private', 'shared', 'public')),
    download_count INTEGER DEFAULT 0,
    
    -- أوقات مهمة
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    last_accessed TIMESTAMP,
    expires_at TIMESTAMP, -- انتهاء صلاحية البيانات (اختياري)
    
    CONSTRAINT data_positive_size CHECK (original_size > 0)
);

-- فهارس لتخزين البيانات
CREATE INDEX idx_data_user_id ON encrypted_data_storage(user_id);
CREATE INDEX idx_data_type ON encrypted_data_storage(data_type);
CREATE INDEX idx_data_created_at ON encrypted_data_storage(created_at);
CREATE INDEX idx_data_access_level ON encrypted_data_storage(access_level);

-- =====================================================
-- جدول تحليلات البيانات (Data Analysis Results)
-- =====================================================
CREATE TABLE data_analysis_results (
    analysis_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    data_id UUID REFERENCES encrypted_data_storage(data_id) ON DELETE SET NULL,
    
    -- معلومات التحليل
    analysis_type VARCHAR(100) NOT NULL, -- نوع التحليل (predictive, statistical, etc.)
    analysis_name_encrypted BYTEA NOT NULL, -- اسم التحليل مشفر
    
    -- نتائج التحليل المشفرة
    results_encrypted BYTEA NOT NULL, -- النتائج مشفرة
    metadata_encrypted BYTEA, -- معلومات إضافية مشفرة
    
    -- معلومات الأداء
    processing_time_seconds DECIMAL(10,3),
    accuracy_percentage DECIMAL(5,2),
    confidence_score DECIMAL(5,4),
    
    -- معلومات الذكاء الاصطناعي
    ai_model_used VARCHAR(100),
    ai_model_version VARCHAR(50),
    
    -- حالة التحليل
    status VARCHAR(50) DEFAULT 'completed' CHECK (status IN ('pending', 'processing', 'completed', 'failed', 'cancelled')),
    error_message_encrypted BYTEA, -- رسالة الخطأ مشفرة (إن وجدت)
    
    -- أوقات التحليل
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    started_at TIMESTAMP,
    completed_at TIMESTAMP,
    
    CONSTRAINT analysis_valid_accuracy CHECK (accuracy_percentage >= 0 AND accuracy_percentage <= 100),
    CONSTRAINT analysis_valid_confidence CHECK (confidence_score >= 0 AND confidence_score <= 1)
);

-- فهارس لنتائج التحليل
CREATE INDEX idx_analysis_user_id ON data_analysis_results(user_id);
CREATE INDEX idx_analysis_data_id ON data_analysis_results(data_id);
CREATE INDEX idx_analysis_type ON data_analysis_results(analysis_type);
CREATE INDEX idx_analysis_status ON data_analysis_results(status);
CREATE INDEX idx_analysis_created_at ON data_analysis_results(created_at);

-- =====================================================
-- جدول سجلات الأمان (Security Audit Logs)
-- =====================================================
CREATE TABLE security_audit_logs (
    log_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID REFERENCES users(user_id) ON DELETE SET NULL,
    
    -- معلومات الحدث الأمني
    event_type VARCHAR(100) NOT NULL, -- نوع الحدث (login, logout, data_access, etc.)
    event_description_encrypted BYTEA NOT NULL, -- وصف الحدث مشفر
    severity_level VARCHAR(20) DEFAULT 'info' CHECK (severity_level IN ('info', 'warning', 'error', 'critical')),
    
    -- معلومات الطلب
    ip_address_hash VARCHAR(255), -- عنوان IP مُهاش
    user_agent_hash VARCHAR(255), -- معلومات المتصفح مُهاشة
    request_path VARCHAR(500),
    request_method VARCHAR(10),
    
    -- معلومات إضافية
    additional_data_encrypted BYTEA, -- بيانات إضافية مشفرة
    
    -- وقت الحدث
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- فهرسة للبحث السريع
    CONSTRAINT logs_valid_method CHECK (request_method IN ('GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS'))
);

-- فهارس لسجلات الأمان
CREATE INDEX idx_logs_user_id ON security_audit_logs(user_id);
CREATE INDEX idx_logs_event_type ON security_audit_logs(event_type);
CREATE INDEX idx_logs_severity ON security_audit_logs(severity_level);
CREATE INDEX idx_logs_created_at ON security_audit_logs(created_at);

-- =====================================================
-- جدول محادثات الذكاء الاصطناعي (AI Chat History)
-- =====================================================
CREATE TABLE ai_chat_history (
    chat_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    
    -- معلومات المحادثة
    conversation_id UUID NOT NULL, -- معرف المحادثة (لربط الرسائل)
    message_type VARCHAR(20) NOT NULL CHECK (message_type IN ('user', 'ai', 'system')),
    
    -- محتوى الرسالة المشفر
    message_content_encrypted BYTEA NOT NULL,
    message_metadata_encrypted BYTEA, -- معلومات إضافية (مرفقات، إعدادات، إلخ)
    
    -- معلومات الذكاء الاصطناعي
    ai_model_used VARCHAR(100),
    ai_response_time_ms INTEGER,
    ai_confidence_score DECIMAL(5,4),
    
    -- معلومات الأمان
    content_filtered BOOLEAN DEFAULT FALSE, -- هل تم تصفية المحتوى؟
    sensitive_data_detected BOOLEAN DEFAULT FALSE, -- هل تم اكتشاف بيانات حساسة؟
    
    -- أوقات الرسالة
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    CONSTRAINT chat_valid_confidence CHECK (ai_confidence_score IS NULL OR (ai_confidence_score >= 0 AND ai_confidence_score <= 1))
);

-- فهارس لمحادثات الذكاء الاصطناعي
CREATE INDEX idx_chat_user_id ON ai_chat_history(user_id);
CREATE INDEX idx_chat_conversation_id ON ai_chat_history(conversation_id);
CREATE INDEX idx_chat_message_type ON ai_chat_history(message_type);
CREATE INDEX idx_chat_created_at ON ai_chat_history(created_at);

-- =====================================================
-- جدول إعدادات الخصوصية (Privacy Settings)
-- =====================================================
CREATE TABLE privacy_settings (
    setting_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    
    -- إعدادات الخصوصية
    data_retention_days INTEGER DEFAULT 365, -- مدة الاحتفاظ بالبيانات
    allow_analytics BOOLEAN DEFAULT TRUE, -- السماح بالتحليلات
    allow_ai_training BOOLEAN DEFAULT FALSE, -- السماح باستخدام البيانات لتدريب الذكاء الاصطناعي
    share_anonymized_data BOOLEAN DEFAULT FALSE, -- مشاركة البيانات المجهولة
    
    -- إعدادات الأمان
    require_2fa BOOLEAN DEFAULT FALSE, -- إجبار المصادقة الثنائية
    session_timeout_minutes INTEGER DEFAULT 60, -- انتهاء صلاحية الجلسة
    ip_whitelist_enabled BOOLEAN DEFAULT FALSE, -- تفعيل القائمة البيضاء للـ IP
    
    -- إعدادات الإشعارات
    email_notifications BOOLEAN DEFAULT TRUE,
    security_alerts BOOLEAN DEFAULT TRUE,
    marketing_emails BOOLEAN DEFAULT FALSE,
    
    -- أوقات التحديث
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    
    -- قيود الصحة
    CONSTRAINT privacy_valid_retention CHECK (data_retention_days > 0 AND data_retention_days <= 3650),
    CONSTRAINT privacy_valid_timeout CHECK (session_timeout_minutes >= 5 AND session_timeout_minutes <= 1440),
    
    -- ضمان وجود إعدادات واحدة فقط لكل مستخدم
    UNIQUE(user_id)
);

-- فهرس لإعدادات الخصوصية
CREATE INDEX idx_privacy_user_id ON privacy_settings(user_id);

-- =====================================================
-- جدول القائمة البيضاء للـ IP (IP Whitelist)
-- =====================================================
CREATE TABLE ip_whitelist (
    whitelist_id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID NOT NULL REFERENCES users(user_id) ON DELETE CASCADE,
    
    -- معلومات IP
    ip_address_hash VARCHAR(255) NOT NULL, -- عنوان IP مُهاش
    ip_description_encrypted BYTEA, -- وصف IP مشفر (مثل: "مكتب العمل")
    
    -- معلومات الإضافة
    added_by_user_id UUID REFERENCES users(user_id),
    
    -- حالة IP
    is_active BOOLEAN DEFAULT TRUE,
    
    -- أوقات مهمة
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    expires_at TIMESTAMP, -- انتهاء صلاحية IP (اختياري)
    last_used TIMESTAMP,
    
    -- ضمان عدم تكرار IP لنفس المستخدم
    UNIQUE(user_id, ip_address_hash)
);

-- فهارس للقائمة البيضاء
CREATE INDEX idx_whitelist_user_id ON ip_whitelist(user_id);
CREATE INDEX idx_whitelist_ip_hash ON ip_whitelist(ip_address_hash);
CREATE INDEX idx_whitelist_active ON ip_whitelist(is_active);

-- =====================================================
-- الدوال المساعدة للتشفير والأمان
-- =====================================================

-- دالة لتشفير البيانات الحساسة
CREATE OR REPLACE FUNCTION encrypt_sensitive_data(
    plain_text TEXT,
    encryption_key TEXT
) RETURNS BYTEA AS $$
BEGIN
    -- استخدام AES-256 مع مفتاح مشتق من PBKDF2
    RETURN pgp_sym_encrypt(
        plain_text,
        encryption_key,
        'compress-algo=1, cipher-algo=aes256'
    );
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- دالة لفك تشفير البيانات الحساسة
CREATE OR REPLACE FUNCTION decrypt_sensitive_data(
    encrypted_data BYTEA,
    encryption_key TEXT
) RETURNS TEXT AS $$
BEGIN
    -- فك التشفير مع معالجة الأخطاء
    BEGIN
        RETURN pgp_sym_decrypt(encrypted_data, encryption_key);
    EXCEPTION WHEN OTHERS THEN
        -- في حالة فشل فك التشفير، إرجاع NULL
        RETURN NULL;
    END;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

-- دالة لإنشاء هاش آمن للبيانات الحساسة
CREATE OR REPLACE FUNCTION create_secure_hash(
    input_data TEXT,
    salt TEXT DEFAULT NULL
) RETURNS TEXT AS $$
DECLARE
    final_salt TEXT;
BEGIN
    -- إنشاء ملح عشوائي إذا لم يتم توفيره
    IF salt IS NULL THEN
        final_salt := encode(gen_random_bytes(32), 'hex');
    ELSE
        final_salt := salt;
    END IF;
    
    -- إنشاء هاش SHA-256 مع الملح
    RETURN encode(
        digest(input_data || final_salt, 'sha256'),
        'hex'
    );
END;
$$ LANGUAGE plpgsql;

-- دالة للتحقق من قوة كلمة المرور
CREATE OR REPLACE FUNCTION validate_password_strength(
    password TEXT
) RETURNS BOOLEAN AS $$
BEGIN
    -- التحقق من طول كلمة المرور (8 أحرف على الأقل)
    IF LENGTH(password) < 8 THEN
        RETURN FALSE;
    END IF;
    
    -- التحقق من وجود أحرف كبيرة وصغيرة وأرقام ورموز
    IF NOT (
        password ~ '[A-Z]' AND  -- حرف كبير
        password ~ '[a-z]' AND  -- حرف صغير
        password ~ '[0-9]' AND  -- رقم
        password ~ '[^A-Za-z0-9]'  -- رمز خاص
    ) THEN
        RETURN FALSE;
    END IF;
    
    RETURN TRUE;
END;
$$ LANGUAGE plpgsql;

-- =====================================================
-- المشغلات (Triggers) للأمان والتدقيق
-- =====================================================

-- دالة لتحديث وقت التعديل تلقائياً
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- تطبيق المشغل على الجداول المناسبة
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_data_storage_updated_at
    BEFORE UPDATE ON encrypted_data_storage
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_privacy_settings_updated_at
    BEFORE UPDATE ON privacy_settings
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- دالة لتسجيل الأحداث الأمنية تلقائياً
CREATE OR REPLACE FUNCTION log_security_event()
RETURNS TRIGGER AS $$
BEGIN
    -- تسجيل حدث أمني عند تعديل بيانات المستخدم
    INSERT INTO security_audit_logs (
        user_id,
        event_type,
        event_description_encrypted,
        severity_level
    ) VALUES (
        COALESCE(NEW.user_id, OLD.user_id),
        TG_OP || '_' || TG_TABLE_NAME,
        encrypt_sensitive_data(
            'User data modified: ' || TG_TABLE_NAME || ' - ' || TG_OP,
            'audit_log_key_' || EXTRACT(EPOCH FROM CURRENT_TIMESTAMP)::TEXT
        ),
(Content truncated due to size limit. Use page ranges or line ranges to read remaining content)