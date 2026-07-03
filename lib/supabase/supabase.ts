import { createClient } from '@supabase/supabase-js';

// استدعاء متغيرات البيئة من ملف الـ .env
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

// تحقق أمني سريع للتأكد من أن البيانات ليست فارغة
if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error("تنبيه: متغيرات البيئة NEXT_PUBLIC_SUPABASE_URL أو NEXT_PUBLIC_SUPABASE_ANON_KEY غير موجودة في ملف .env");
}

// إنشاء وتصدير نسخة الاتصال (Client) ليتم استخدامها في كل الخدمات والصفحات
export const supabase = createClient(supabaseUrl, supabaseAnonKey);