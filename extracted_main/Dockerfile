# Dockerfile for DataPulse 4.0 GIE-X - Secure Core
# يستخدم أحدث صورة Python رسمية
FROM python:3.11-slim

# تعيين متغيرات البيئة
ENV PYTHONUNBUFFERED 1
# تم تغيير اسم الملف إلى app.py بعد إعادة التسمية
ENV FLASK_APP src/app.py
ENV FLASK_ENV production

# إنشاء مجلد العمل
WORKDIR /app

# نسخ ملفات المتطلبات وتثبيت التبعيات
# يجب أن يكون المسار صحيحًا بعد إعادة التسمية
COPY src/requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# نسخ باقي ملفات التطبيق
COPY src/ /app/src/
COPY assets/ /app/assets/

# تعيين نقطة الدخول لتشغيل Gunicorn
# Gunicorn هو خادم WSGI موصى به للإنتاج
CMD ["gunicorn", "--bind", "0.0.0.0:8000", "src.app:app"]
