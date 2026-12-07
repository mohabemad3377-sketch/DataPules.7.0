#!/bin/bash

# ==============================================================================
# سكريبت لأتمتة إضافة بيانات المؤلف إلى جميع ملفات المشروع
# ==============================================================================

# 1. تعريف بيانات المؤلف
AUTHOR_NAME="Mohab Emad Ibrhaim Hassan"
CONTACT_WHATSAPP="01061525548"
CONTACT_EMAIL="mohab.emad3377@gmail.com"
PROJECT_TITLE="DataPulse 7.0 Sentient Nexus Global Edition"

# 2. تعريف رأس التوثيق الموحد (باستخدام تعليق Bash/Python/Markdown)
# سيتم استخدام هذا الرأس ككتلة نصية في بداية الملفات.
HEADER_CONTENT="# ==============================================================================\n# Author: ${AUTHOR_NAME}\n# Contact: ${CONTACT_WHATSAPP} (WhatsApp)\n# Email: ${CONTACT_EMAIL}\n# Project: ${PROJECT_TITLE}\n# Last Updated: $(date +%Y-%m-%d)\n# ==============================================================================\n\n"

# 3. قائمة بأنواع الملفات المستهدفة (يمكن تعديلها حسب الحاجة)
# تشمل ملفات الكود (Python, JS, TS, CSS) وملفات التوثيق (MD, YML, SQL)
FILE_EXTENSIONS=("py" "js" "ts" "tsx" "css" "html" "md" "yml" "yaml" "sql" "txt")

# 4. دالة لإضافة الرأس إلى الملف
add_header_to_file() {
    local file="$1"
    local temp_file=$(mktemp)

    # التحقق مما إذا كان الملف موجودًا وغير فارغ
    if [ -s "$file" ]; then
        # التحقق مما إذا كان الرأس موجودًا بالفعل لتجنب التكرار
        if ! grep -q "Author: ${AUTHOR_NAME}" "$file"; then
            # إضافة الرأس إلى ملف مؤقت
            echo -e "$HEADER_CONTENT" > "$temp_file"
            cat "$file" >> "$temp_file"
            # استبدال الملف الأصلي بالملف المؤقت
            mv "$temp_file" "$file"
            echo "تم تحديث الملف: $file"
        else
            echo "تم تخطي الملف (الرأس موجود بالفعل): $file"
        fi
    else
        echo "تم تخطي الملف (فارغ أو غير موجود): $file"
    fi
}

# 5. البحث عن الملفات وتطبيق الدالة
echo "بدء عملية إضافة بيانات المؤلف إلى ملفات المشروع..."
echo "----------------------------------------------------"

# البحث في المجلد الحالي والمجلدات الفرعية
for ext in "${FILE_EXTENSIONS[@]}"; do
    find . -type f -name "*.${ext}" -print0 | while IFS= read -r -d $'\0' file; do
        # استثناء الملفات الموجودة في مجلدات التبعيات أو الإعدادات
        if [[ "$file" != *".git"* ]] && \
           [[ "$file" != *"node_modules"* ]] && \
           [[ "$file" != *"dist"* ]] && \
           [[ "$file" != *"pnpm-lock.yaml"* ]] && \
           [[ "$file" != *"package-lock.json"* ]]; then
            add_header_to_file "$file"
        fi
    done
done

echo "----------------------------------------------------"
echo "اكتملت عملية إضافة بيانات المؤلف."
echo "ملاحظة: قد تحتاج ملفات HTML/CSS إلى تعديل يدوي لرمز التعليق المناسب (<!-- --> أو /* */)."
