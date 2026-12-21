import type { MySql2Database } from "drizzle-orm/mysql2";
import {
  professionCategories as professionCategoriesTable,
  professionCategoryJobs,
  professionCategoryPhases,
  activities2026 as activities2026Table,
} from "../db/schema";


const professionCategories = [
  { id: "dental", label: "مهن طب الأسنان", required: 55, note: "قرار 103107 بتاريخ 26/01/2025 - المرحلة الثانية 55% من 27/01/2026 - المنشآت ذات 3 موظفين فأكثر", examples: "طبيب أسنان عام، طبيب تقويم أسنان، طبيب علاج لبي، طبيب أسنان أطفال", minWage: "9,000 ريال", jobs: [
    { name: "طبيب أسنان عام", minWage: 9000 },
    { name: "طبيب تقويم أسنان", minWage: 9000 },
    { name: "طبيب علاج لبي (عصب)", minWage: 9000 },
    { name: "طبيب أسنان أطفال", minWage: 9000 },
    { name: "طبيب أسنان تجميلي", minWage: 9000 },
    { name: "طبيب أسنان جراح", minWage: 9000 },
    { name: "أخصائي أسنان", minWage: 9000 },
  ] },
  { id: "pharmacy", label: "مهن الصيدلة", required: 65, note: "قرار 103111 بتاريخ 26/01/2025 - المنشآت ذات 5 موظفين فأكثر", examples: "صيدلي، أخصائي علوم صيدلانية، مدير صيدلة", minWage: "7,000 ريال", jobs: [
    { name: "صيدلي سريري", minWage: 7000 },
    { name: "صيدلي مجتمعي", minWage: 7000 },
    { name: "صيدلي مستشفى", minWage: 7000 },
    { name: "أخصائي علوم صيدلانية", minWage: 7000 },
    { name: "مدير صيدلية", minWage: 7000 },
  ] },
  { id: "radiology", label: "مهن الأشعة", required: 65, note: "قرار 51273 بتاريخ 12/04/2025 - مرحلتان: 65% من 12/10/2025 ثم 12/04/2026", examples: "فني أشعة، أخصائي تقنية إشعاعية، فني تصوير إشعاعي", minWage: "7,000 ريال", jobs: [
    { name: "فني أشعة تشخيصية", minWage: 7000 },
    { name: "أخصائي تقنية إشعاعية", minWage: 7000 },
    { name: "فني تصوير إشعاعي", minWage: 7000 },
    { name: "أخصائي رنين مغناطيسي", minWage: 7000 },
    { name: "فني أشعة طبية", minWage: 7000 },
  ] },
  { id: "medical-labs", label: "مهن المختبرات الطبية", required: 70, note: "قرار 51267 بتاريخ 12/04/2025 - مرحلتان: 70% من 17/10/2025 ثم 17/04/2026", examples: "فني مختبر طبي، أخصائي مختبرات طبية، أخصائي تحاليل طبية", minWage: "5,000 ريال", jobs: [
    { name: "فني مختبر طبي", minWage: 5000 },
    { name: "أخصائي مختبرات طبية", minWage: 5000 },
    { name: "أخصائي تحاليل سريرية", minWage: 5000 },
    { name: "أخصائي بنك دم", minWage: 5000 },
    { name: "فني تحاليل سريرية", minWage: 5000 },
  ] },
  { id: "clinical-nutrition", label: "مهن التغذية العلاجية", required: 80, note: "قرار 51277 بتاريخ 12/04/2025 - مرحلتان: 80% من 12/10/2025 ثم 14/04/2026", examples: "أخصائي تغذية، أخصائي تغذية سريرية، فني تغذية", minWage: "5,000 ريال", jobs: [
    { name: "أخصائي تغذية", minWage: 5000 },
    { name: "أخصائي تغذية سريرية", minWage: 5000 },
    { name: "فني تغذية", minWage: 5000 },
    { name: "مدير قسم تغذية", minWage: 5000 },
    { name: "أخصائي تغذية رياضية", minWage: 5000 },
  ] },
  { id: "optics", label: "قطاع البصريات", required: 50, note: "قرار 208837 بتاريخ 22/06/2022 - المنشآت ذات 4 موظفين فأكثر", examples: "فني بصريات طبية، فني نظارات", minWage: "5,500 ريال", jobs: [
    { name: "فني بصريات طبية", minWage: 5500 },
    { name: "فني نظارات", minWage: 5500 },
    { name: "أخصائي قياس نظر", minWage: 5500 },
    { name: "مدير محل بصريات", minWage: 5500 },
  ] },
  { id: "engineering", label: "المهن الهندسية", required: 30, note: "قرار 93483 بتاريخ 31/12/2025 - المنشآت ذات 5 موظفين فأكثر", examples: "مهندس مدني، مهندس معماري، مهندس كهربائي، مهندس ميكانيكي", minWage: "8,000 ريال", jobs: [
    { name: "مهندس معماري", minWage: 8000 },
    { name: "مهندس مدني", minWage: 8000 },
    { name: "مهندس كهربائي", minWage: 8000 },
    { name: "مهندس ميكانيكي", minWage: 8000 },
    { name: "مهندس صناعي", minWage: 8000 },
    { name: "مهندس إلكترونيات", minWage: 8000 },
    { name: "مهندس توليد طاقة", minWage: 8000 },
    { name: "مهندس بحري", minWage: 8000 },
    { name: "مهندس صحي", minWage: 8000 },
    { name: "مهندس مركبات", minWage: 8000 },
    { name: "مهندس كيميائي", minWage: 8000 },
    { name: "مهندس جيوتقني", minWage: 8000 },
  ] },
  { id: "technical-engineering", label: "المهن الفنية الهندسية", required: 30, note: "قرار 103105 بتاريخ 26/01/2025 - فترة سماح 6 أشهر تنتهي 27/07/2025", examples: "فني مدني، فني كهربائي، رسام هندسي، مساح، مشرف إنشاء", minWage: "5,000 ريال", jobs: [
    { name: "فني مدني", minWage: 5000 },
    { name: "فني كهربائي", minWage: 5000 },
    { name: "رسام هندسي", minWage: 5000 },
    { name: "مساح", minWage: 5000 },
    { name: "مشرف إنشاء", minWage: 5000 },
    { name: "فني ميكانيكي", minWage: 5000 },
    { name: "فني تكييف وتبريد", minWage: 5000 },
    { name: "فني سباكة", minWage: 5000 },
  ] },
  { id: "ict", label: "مهن الاتصالات وتقنية المعلومات", required: 25, note: "قرار 28889 بتاريخ 06/08/2019 - المنشآت ذات 5 موظفين فأكثر", examples: "مهندس حاسب آلي، مهندس اتصالات، مبرمج، فني شبكات", minWage: "5,000 ريال", jobs: [
    { name: "مهندس حاسب آلي", minWage: 5000 },
    { name: "مهندس اتصالات", minWage: 5000 },
    { name: "مبرمج", minWage: 5000 },
    { name: "فني شبكات", minWage: 5000 },
    { name: "أخصائي أمن معلومات", minWage: 5000 },
    { name: "مطور تطبيقات", minWage: 5000 },
    { name: "محلل أنظمة", minWage: 5000 },
  ] },
  { id: "project-management", label: "مهن إدارة المشاريع", required: 40, note: "قرار 141749 بتاريخ 02/04/2023 - مرحلتان: 35% (2023) ثم 40% (2024) - المنشآت ذات 3 موظفين فأكثر", examples: "مدير مشاريع، أخصائي إدارة مشاريع، مدير مكتب إدارة المشاريع", minWage: "6,000 ريال", jobs: [
    { name: "مدير مشاريع", minWage: 6000 },
    { name: "أخصائي إدارة مشاريع", minWage: 6000 },
    { name: "مدير مكتب إدارة المشاريع (PMO)", minWage: 6000 },
    { name: "منسق مشاريع", minWage: 6000 },
    { name: "مخطط مشاريع", minWage: 6000 },
  ] },
  { id: "marketing", label: "مهن التسويق", required: 60, note: "قرار 101319 بتاريخ 19/01/2026 - المنشآت ذات 3 موظفين فأكثر", examples: "مدير تسويق، مصمم جرافيك، أخصائي علاقات عامة، مصور فوتوغرافي", minWage: "5,500 ريال", jobs: [
    { name: "مدير تسويق", minWage: 5500 },
    { name: "مصمم جرافيك", minWage: 5500 },
    { name: "أخصائي علاقات عامة", minWage: 5500 },
    { name: "مصور فوتوغرافي", minWage: 5500 },
    { name: "مدير تسويق رقمي", minWage: 5500 },
    { name: "منتج محتوى رقمي", minWage: 5500 },
    { name: "أخصائي تسويق إلكتروني", minWage: 5500 },
    { name: "مدير علامة تجارية", minWage: 5500 },
    { name: "محلل بيانات تسويق", minWage: 5500 },
  ] },
  { id: "sales", label: "مهن المبيعات", required: 60, note: "قرار 101278 بتاريخ 19/01/2026 - المنشآت ذات 3 موظفين فأكثر", examples: "مدير مبيعات، مندوب مبيعات، أخصائي مبيعات، وسيط سلع", minWage: "5,500 ريال", jobs: [
    { name: "مدير مبيعات", minWage: 5500 },
    { name: "مندوب مبيعات", minWage: 5500 },
    { name: "أخصائي مبيعات", minWage: 5500 },
    { name: "وسيط سلع", minWage: 5500 },
    { name: "مشرف مبيعات", minWage: 5500 },
    { name: "مدير حسابات عملاء", minWage: 5500 },
    { name: "أخصائي تطوير أعمال", minWage: 5500 },
    { name: "مدير مبيعات إقليمي", minWage: 5500 },
  ] },
  { id: "wholesale-retail", label: "البيع بالجملة والتجزئة", required: 70, note: "قرار 16655 بتاريخ 11/08/2024 - المنشآت ذات 4 موظفين فأكثر", examples: "بائع ملابس، بائع أجهزة إلكترونية، بائع سيارات، بائع أغذية", minWage: "4,000 ريال", jobs: [
    { name: "بائع ملابس", minWage: 4000 },
    { name: "بائع أجهزة إلكترونية", minWage: 4000 },
    { name: "بائع سيارات", minWage: 4000 },
    { name: "بائع أغذية", minWage: 4000 },
    { name: "بائع مواد بناء", minWage: 4000 },
    { name: "بائع أدوات منزلية", minWage: 4000 },
    { name: "بائع مستحضرات طبية", minWage: 4000 },
    { name: "بائع عطور ومستحضرات", minWage: 4000 },
    { name: "بائع مجوهرات", minWage: 4000 },
  ] },
  { id: "accounting", label: "المهن المحاسبية (5 فأكثر)", required: 40, note: "قرار 103108 بتاريخ 26/01/2025 - تدريجي: 40% (2025) ← 50% (2026) ← 60% (2027) ← 70% (2028)", examples: "محاسب، مدير مالي، مراجع حسابات، أخصائي ضرائب، محلل مالي", minWage: "5,500 ريال", jobs: [
    { name: "محاسب", minWage: 5500 },
    { name: "مدير مالي", minWage: 5500 },
    { name: "مراجع حسابات", minWage: 5500 },
    { name: "أخصائي ضرائب", minWage: 5500 },
    { name: "محلل مالي", minWage: 5500 },
    { name: "محاسب قانوني", minWage: 5500 },
    { name: "أخصائي ميزانية", minWage: 5500 },
  ], phases: [
    { date: "2025-10-27", rate: 40, label: "مرحلة 1: أكتوبر 2025" },
    { date: "2026-10-27", rate: 50, label: "مرحلة 2: أكتوبر 2026" },
    { date: "2027-10-27", rate: 60, label: "مرحلة 3: أكتوبر 2027" },
    { date: "2028-10-27", rate: 70, label: "مرحلة 4: أكتوبر 2028" },
  ] },
  { id: "accounting_small", label: "المهن المحاسبية (3-4 موظفين)", required: 30, note: "قرار 103108 - المرحلة الخامسة تُطبَّق اعتباراً من 27/10/2029", examples: "محاسب، مراجع حسابات، مدير مالي", minWage: "5,500 ريال", jobs: [
    { name: "محاسب", minWage: 5500 },
    { name: "مراجع حسابات", minWage: 5500 },
    { name: "مدير مالي", minWage: 5500 },
  ] },
  { id: "procurement", label: "مهن المشتريات والمستودعات", required: 70, note: "قرار 77050 بتاريخ 30/11/2025 - المنشآت ذات 3 موظفين فأكثر", examples: "أخصائي مشتريات، مدير مشتريات، أمين مستودع، أخصائي مناقصات", minWage: "4,000 ريال", jobs: [
    { name: "أخصائي مشتريات", minWage: 4000 },
    { name: "مدير مشتريات", minWage: 4000 },
    { name: "أمين مستودع", minWage: 4000 },
    { name: "أخصائي مناقصات", minWage: 4000 },
    { name: "مشرف مستودعات", minWage: 4000 },
    { name: "مدير سلسلة إمدادات", minWage: 4000 },
    { name: "مخطط مشتريات", minWage: 4000 },
  ] },
  { id: "legal", label: "المهن القانونية", required: 70, note: "قرار 212607 بتاريخ 04/07/2021 - مرحلتان: 50% (2021) ثم 70% (2022)", examples: "مستشار قانوني، أخصائي عقود، كاتب شؤون قانونية", minWage: "5,500 ريال", jobs: [
    { name: "مستشار قانوني", minWage: 5500 },
    { name: "أخصائي عقود", minWage: 5500 },
    { name: "كاتب شؤون قانونية", minWage: 5500 },
    { name: "محلل قانوني", minWage: 5500 },
  ] },
  { id: "admin", label: "المهن الإدارية المساندة", required: 100, note: "قرار 5 أبريل 2026 - يشمل 69 مهنة - المنشآت ذات 3 موظفين فأكثر", examples: "سكرتير، مساعد إداري، مدخل بيانات، منسق مكتبي", minWage: "5,000 ريال", jobs: [
    { name: "سكرتير", minWage: 5000 },
    { name: "مساعد إداري", minWage: 5000 },
    { name: "مدخل بيانات", minWage: 5000 },
    { name: "منسق مكتبي", minWage: 5000 },
    { name: "مساعد مدير تنفيذي", minWage: 5000 },
    { name: "منسق موارد بشرية", minWage: 5000 },
    { name: "مشرف إداري", minWage: 5000 },
  ] },
  // ═══ مهن خدمة العملاء ═══
  { id: "customer-service", label: "مهن خدمة العملاء (حضوري)", required: 100, note: "قرار 208892 بتاريخ 22/06/2022 - المنشآت ذات موظف فأكثر", examples: "كاتب استعلامات، كاتب مركز اتصالات، مراقب حركة", minWage: "4,000 ريال", jobs: [
    { name: "كاتب استعلامات", minWage: 4000 },
    { name: "كاتب مركز اتصالات", minWage: 4000 },
    { name: "مراقب حركة", minWage: 4000 },
    { name: "موظف استقبال وسنترال", minWage: 4000 },
    { name: "أخصائي خدمة عملاء", minWage: 4000 },
  ] },
  { id: "remote-customer-service", label: "مهن خدمة العملاء عن بُعد", required: 100, note: "قرار 112203 بتاريخ 30/05/2021 - جميع المصنفة رمز 42", examples: "موظف مركز اتصال، دعم فني عن بعد، خدمة عملاء إلكترونية", minWage: "4,000 ريال", jobs: [
    { name: "موظف مركز اتصال (عن بعد)", minWage: 4000 },
    { name: "دعم فني عن بعد", minWage: 4000 },
    { name: "خدمة عملاء إلكترونية", minWage: 4000 },
    { name: "مشرف مركز اتصالات", minWage: 4000 },
  ] },
  // ═══ قطاعات التجزئة والضيافة ═══
  { id: "restaurants", label: "المطاعم والمقاهي", required: 30, note: "قرار 160045 بتاريخ 07/04/2021 - يستهدف المنافذ الأمامية", examples: "كاشير، مضيف مطعم، مدير مطعم، مشرف قسم", minWage: "4,000 ريال", jobs: [
    { name: "كاشير", minWage: 4000 },
    { name: "مضيف مطعم", minWage: 4000 },
    { name: "مدير مطعم", minWage: 4000 },
    { name: "مشرف قسم", minWage: 4000 },
    { name: "مسؤول طلبات", minWage: 4000 },
  ] },
  { id: "malls", label: "المجمعات التجارية (المولات)", required: 100, note: "قرار 159986 بتاريخ 28/01/2022 - جميع المهن الإدارية والإشرافية", examples: "مدير مول، مشرف، محاسب، موظف خدمة عملاء", minWage: "4,000 ريال", jobs: [
    { name: "مدير مول", minWage: 4000 },
    { name: "مشرف", minWage: 4000 },
    { name: "محاسب", minWage: 4000 },
    { name: "موظف خدمة عملاء", minWage: 4000 },
    { name: "مدير تسويق مول", minWage: 4000 },
  ] },
  { id: "supermarkets", label: "التموينات والأسواق المركزية", required: 100, note: "قرار 160008 بتاريخ 07/04/2021 - مرحلتان تدريجيتان", examples: "كاشير، مشرف صناديق، خدمة عملاء، مدير فرع", minWage: "4,000 ريال", jobs: [
    { name: "كاشير", minWage: 4000 },
    { name: "مشرف صناديق", minWage: 4000 },
    { name: "موظف خدمة عملاء", minWage: 4000 },
    { name: "مدير فرع", minWage: 4000 },
    { name: "مشرف أقسام", minWage: 4000 },
  ] },
  { id: "tourism", label: "القطاع السياحي والفندقي", required: 100, note: "قرار 137440 بتاريخ 22/01/2025 - 100% للمهن الاستقبالية والإرشادية", examples: "موظف استقبال فندق، مرشد سياحي، وكيل سياحي، مضيف مطعم", minWage: "5,500 ريال", jobs: [
    { name: "موظف استقبال فندق", minWage: 5500 },
    { name: "مرشد سياحي", minWage: 5500 },
    { name: "وكيل سياحي", minWage: 5500 },
    { name: "مضيف مطعم فندقي", minWage: 5500 },
    { name: "موظف حجوزات", minWage: 5500 },
  ] },
  { id: "entertainment", label: "مدن الملاهي والمراكز الترفيهية", required: 70, note: "قرار 165575 بتاريخ 01/04/2022 - 70% للمراكز المستقلة، 100% داخل المولات", examples: "بائع تذاكر، مشغل ألعاب، مدير مركز ترفيهي", minWage: "4,000 ريال", jobs: [
    { name: "بائع تذاكر", minWage: 4000 },
    { name: "مشغل ألعاب", minWage: 4000 },
    { name: "مدير مركز ترفيهي", minWage: 4000 },
    { name: "مشرف ترفيه", minWage: 4000 },
  ] },
  { id: "cinema", label: "السينما", required: 100, note: "قرار 212560 بتاريخ 04/07/2021 - جميع دور العرض السينمائية", examples: "بائع تذاكر، مشغل جهاز عرض، فني عروض سينمائية", minWage: "4,000 ريال", jobs: [
    { name: "بائع تذاكر", minWage: 4000 },
    { name: "مشغل جهاز عرض", minWage: 4000 },
    { name: "فني عروض سينمائية", minWage: 4000 },
    { name: "مدير دار عرض", minWage: 4000 },
  ] },
  // ═══ قطاعات متخصصة ═══
  { id: "sports-centers", label: "مهن المراكز الرياضية", required: 15, note: "قرار 72002 بتاريخ 18/11/2025 - المنشآت ذات 4 موظفين فأكثر", examples: "مدرب رياضي، مدرب لياقة بدنية، مشرف رياضي", minWage: "4,000 ريال", jobs: [
    { name: "مدرب رياضي", minWage: 4000 },
    { name: "مدرب لياقة بدنية", minWage: 4000 },
    { name: "مشرف رياضي", minWage: 4000 },
    { name: "مدرب شخصي", minWage: 4000 },
    { name: "أخصائي لياقة بدنية", minWage: 4000 },
  ] },
  { id: "real-estate", label: "قطاع العقار", required: 70, note: "قرار 212535 بتاريخ 04/07/2021 - فترة سماح 90 يوماً", examples: "وسيط عقاري، مسوق عقاري، كاتب تسجيل عقارات", minWage: "4,000 ريال", jobs: [
    { name: "وسيط عقاري", minWage: 4000 },
    { name: "مسوق عقاري", minWage: 4000 },
    { name: "كاتب تسجيل عقارات", minWage: 4000 },
    { name: "مدير مكتب عقاري", minWage: 4000 },
    { name: "أخصائي تقييم عقاري", minWage: 4000 },
  ] },
  { id: "customs-clearance", label: "مهن التخليص الجمركي", required: 70, note: "قرار 212497 بتاريخ 04/07/2021 - مرحلة واحدة", examples: "كاتب تخليص جمركي، مبند جمركي، مسؤول علاقات حكومية", minWage: "5,000 ريال", jobs: [
    { name: "كاتب تخليص جمركي", minWage: 5000 },
    { name: "مبند جمركي", minWage: 5000 },
    { name: "مسؤول علاقات حكومية", minWage: 5000 },
    { name: "مدير تخليص جمركي", minWage: 5000 },
  ] },
  { id: "freight", label: "خدمات الشحن ووسطاء الشحن", required: 70, note: "الدليل الإجرائي 2024 - المنشآت ذات 3 موظفين فأكثر", examples: "وسيط شحن، مدير عمليات شحن، أخصائي لوجستيات", minWage: "5,000 ريال", jobs: [
    { name: "وسيط شحن", minWage: 5000 },
    { name: "مدير عمليات شحن", minWage: 5000 },
    { name: "أخصائي لوجستيات", minWage: 5000 },
    { name: "مدير مستودع", minWage: 5000 },
    { name: "مخطط لوجستي", minWage: 5000 },
  ] },
  { id: "wellness-centers", label: "مراكز الاسترخاء والعناية الشخصية", required: 100, note: "قرار 68098 بتاريخ 11/11/2025 - المهن الإدارية والأمامية", examples: "موظف استقبال، مدير نادي صحي، أمين صندوق، مندوب مبيعات", minWage: "4,000 ريال", jobs: [
    { name: "موظف استقبال", minWage: 4000 },
    { name: "مدير نادي صحي", minWage: 4000 },
    { name: "أمين صندوق", minWage: 4000 },
    { name: "مندوب مبيعات", minWage: 4000 },
  ] },
  { id: "housing-supervisor", label: "مهنة مشرف سكن", required: 100, note: "قرار 62298 بتاريخ 31/10/2025 - فترة سماح 3 أشهر تنتهي 01/02/2026", examples: "مشرف سكن عمال", minWage: "5,000 ريال", jobs: [
    { name: "مشرف سكن عمال", minWage: 5000 },
  ] },
  { id: "beauty-tailoring", label: "منافذ التزيين والخياطة النسائية", required: 100, note: "الدليل الإجرائي 2021 - قصر العمل على السعوديات 100%", examples: "حلاقة نسائية، خبيرة تجميل، خياطة نسائية، مصممة أزياء", minWage: "4,000 ريال", jobs: [
    { name: "حلاقة نسائية", minWage: 4000 },
    { name: "خبيرة تجميل", minWage: 4000 },
    { name: "خياطة نسائية", minWage: 4000 },
    { name: "مصممة أزياء", minWage: 4000 },
    { name: "فنية مانيكير وباديكير", minWage: 4000 },
  ] },
  { id: "private-education", label: "قطاع التعليم العام الأهلي", required: 75, note: "الدليل الإجرائي 2023 - المنشآت التعليمية الأهلية", examples: "معلم ابتدائي، معلم متوسط، مدير مدرسة، مرشد طلابي", minWage: "5,000 ريال", jobs: [
    { name: "معلم ابتدائي", minWage: 5000 },
    { name: "معلم متوسط", minWage: 5000 },
    { name: "معلم ثانوي", minWage: 5000 },
    { name: "مدير مدرسة", minWage: 5000 },
    { name: "مرشد طلابي", minWage: 5000 },
    { name: "وكيل مدرسة", minWage: 5000 },
  ] },
  { id: "general", label: "عام (نطاقات المطور)", required: null, note: "يُحسب وفق حجم المنشأة ونشاطها في نطاقات المطور 2026", examples: "جميع المهن الأخرى غير المشمولة بقرار توطين محدد", minWage: null },
];


const ACTIVITIES_2026 = [
  // النشاط 1: الإنتاج الزراعي والحيواني
  { name: "الإنتاج الزراعي والحيواني", m: { low: 0.19, mid: 0.58, high: 0.58, plat: 0.58 }, th: { low: 4.38, mid: 5.13, high: 9.38, plat: 14.38 } },
  // النشاط 2: أنشطة الهيدروكربونات
  { name: "أنشطة الهيدروكربونات", m: { low: 4.98, mid: 6.00, high: 6.00, plat: 6.00 }, th: { low: 5.62, mid: 20.00, high: 22.00, plat: 24.00 } },
  // النشاط 3: تعدين المعادن الفلزية
  { name: "تعدين المعادن الفلزية", m: { low: 1.68, mid: 1.87, high: 2.08, plat: 6.00 }, th: { low: 16.00, mid: 19.00, high: 28.00, plat: 23.00 } },
  // النشاط 4: تعدين المعادن غير الفلزية والصناعية
  { name: "تعدين المعادن غير الفلزية والصناعية", m: { low: 1.68, mid: 1.87, high: 2.08, plat: 6.00 }, th: { low: 18.00, mid: 19.00, high: 21.00, plat: 25.00 } },
  // النشاط 5: تعدين مواد البناء
  { name: "تعدين مواد البناء", m: { low: 0.00, mid: 0.00, high: 0.00, plat: 6.00 }, th: { low: 7.00, mid: 10.00, high: 13.00, plat: 23.00 } },
  // النشاط 6: الطاقة والمياه وخدماتها
  { name: "الطاقة والمياه وخدماتها", m: { low: 1.35, mid: 2.60, high: 3.00, plat: 3.00 }, th: { low: 8.36, mid: 9.32, high: 17.18, plat: 32.93 } },
  // النشاط 7: البيع بالجملة والتجزئة العامة
  { name: "البيع بالجملة والتجزئة العامة", m: { low: 2.47, mid: 2.47, high: 2.67, plat: 2.84 }, th: { low: 23.25, mid: 27.72, high: 30.41, plat: 38.91 } },
  // النشاط 8: الصناعات
  { name: "الصناعات", m: { low: 1.68, mid: 1.87, high: 2.08, plat: 2.08 }, th: { low: 15.08, mid: 21.87, high: 23.97, plat: 29.87 } },
  // النشاط 9: مقاولات التشييد والبناء
  { name: "مقاولات التشييد والبناء", m: { low: -0.37, mid: -0.37, high: 0.00, plat: 0.00 }, th: { low: 14.17, mid: 16.17, high: 17.50, plat: 22.50 } },
  // النشاط 10: التشغيل والصيانة
  { name: "التشغيل والصيانة", m: { low: 0.14, mid: 0.14, high: 0.48, plat: 0.76 }, th: { low: 17.12, mid: 21.12, high: 24.96, plat: 29.09 } },
  // النشاط 11: مقاولات النظافة والمغاسل
  { name: "مقاولات النظافة والمغاسل", m: { low: -0.37, mid: -0.37, high: 0.00, plat: 0.00 }, th: { low: 12.17, mid: 14.17, high: 17.00, plat: 22.00 } },
  // النشاط 12: البيع بالتجزئة للعطور والساعات
  { name: "البيع بالتجزئة للعطور والساعات", m: { low: 2.47, mid: 2.47, high: 2.67, plat: 2.84 }, th: { low: 23.25, mid: 27.72, high: 30.41, plat: 38.91 } },
  // النشاط 13: البيع بالتجزئة للأزياء والكماليات والسلع المتنوعة
  { name: "البيع بالتجزئة للأزياء والكماليات", m: { low: 2.47, mid: 2.47, high: 2.67, plat: 2.84 }, th: { low: 24.25, mid: 28.72, high: 32.91, plat: 40.91 } },
  // النشاط 14: السلع النسائية وبيع الهواتف المحمولة وصيانتها
  { name: "السلع النسائية وبيع الهواتف المحمولة", m: { low: 0.00, mid: 0.00, high: 0.00, plat: 0.27 }, th: { low: 82.00, mid: 85.00, high: 89.00, plat: 93.42 } },
  // النشاط 15: حلول الاتصالات
  { name: "حلول الاتصالات", m: { low: 2.19, mid: 2.52, high: 2.91, plat: 3.22 }, th: { low: 27.76, mid: 36.76, high: 42.02, plat: 48.15 } },
  // النشاط 16: أنشطة البريد
  { name: "أنشطة البريد", m: { low: 0.81, mid: 0.81, high: 1.01, plat: 1.01 }, th: { low: 17.10, mid: 22.10, high: 32.50, plat: 42.50 } },
  // النشاط 17: البنية التحتية لتقنية المعلومات
  { name: "البنية التحتية لتقنية المعلومات", m: { low: 3.61, mid: 3.61, high: 3.61, plat: 3.61 }, th: { low: 17.77, mid: 24.64, high: 40.00, plat: 50.00 } },
  // النشاط 18: البنية التحتية للاتصالات
  { name: "البنية التحتية للاتصالات", m: { low: 0.00, mid: 0.00, high: 0.00, plat: 0.00 }, th: { low: 17.00, mid: 21.00, high: 23.50, plat: 28.50 } },
  // النشاط 19: التشغيل والصيانة للاتصالات
  { name: "التشغيل والصيانة للاتصالات", m: { low: 0.00, mid: 0.39, high: 0.39, plat: 0.39 }, th: { low: 17.00, mid: 20.98, high: 23.83, plat: 29.00 } },
  // النشاط 20: النقل البري والتخزين
  { name: "النقل البري والتخزين", m: { low: 1.15, mid: 1.15, high: 1.50, plat: 1.71 }, th: { low: 12.09, mid: 16.20, high: 17.82, plat: 27.74 } },
  // النشاط 21: النقل البحري والجوي
  { name: "النقل البحري والجوي", m: { low: 1.45, mid: 1.45, high: 1.86, plat: 2.67 }, th: { low: 26.57, mid: 39.98, high: 48.38, plat: 56.29 } },
  // النشاط 17: مطاعم مع الخدمة
  { name: "مطاعم مع الخدمة", m: { low: 1.58, mid: 1.67, high: 1.67, plat: 1.67 }, th: { low: 13.47, mid: 16.98, high: 20.26, plat: 26.71 } },
  // النشاط 18: مطاعم خدمة سريعة ومحلات الآيسكريم
  { name: "مطاعم خدمة سريعة ومحلات الآيسكريم", m: { low: 1.58, mid: 1.67, high: 1.67, plat: 1.67 }, th: { low: 15.08, mid: 20.04, high: 23.27, plat: 29.26 } },
  // النشاط 19: المقاهي ومحلات المشروبات
  { name: "المقاهي ومحلات المشروبات", m: { low: 1.58, mid: 1.67, high: 1.67, plat: 1.67 }, th: { low: 16.98, mid: 20.49, high: 31.42, plat: 35.52 } },
  // النشاط 20: التموين والإعاشة
  { name: "التموين والإعاشة", m: { low: 1.58, mid: 1.67, high: 1.67, plat: 1.67 }, th: { low: 14.46, mid: 17.97, high: 21.25, plat: 27.93 } },
  // النشاط 22: حلول تقنية المعلومات
  { name: "حلول تقنية المعلومات", m: { low: 2.19, mid: 2.34, high: 2.91, plat: 3.22 }, th: { low: 26.76, mid: 32.54, high: 40.02, plat: 48.15 } },
  // النشاط 23: التشغيل والصيانة لتقنية المعلومات
  { name: "التشغيل والصيانة لتقنية المعلومات", m: { low: 4.85, mid: 4.85, high: 4.85, plat: 4.85 }, th: { low: 15.96, mid: 24.42, high: 27.42, plat: 33.36 } },
  // النشاط 24: التعليم العالي
  { name: "التعليم العالي", m: { low: 1.03, mid: 1.03, high: 2.19, plat: 2.19 }, th: { low: 33.78, mid: 42.62, high: 43.62, plat: 54.82 } },
  // النشاط 25: التعليم العالي للتخصصات الصحية
  { name: "التعليم العالي للتخصصات الصحية", m: { low: 1.83, mid: 2.38, high: 3.50, plat: 3.50 }, th: { low: 14.82, mid: 26.90, high: 32.74, plat: 56.52 } },
  // النشاط 26: مدارس البنات ورياض الأطفال والحضانات
  { name: "مدارس البنات ورياض الأطفال والحضانات", m: { low: 1.46, mid: 1.92, high: 4.40, plat: 5.00 }, th: { low: 14.07, mid: 20.36, high: 24.63, plat: 26.13 } },
  // النشاط 27: مدارس البنين ومجمعات البنين والبنات
  { name: "مدارس البنين ومجمعات البنين والبنات", m: { low: 1.31, mid: 1.31, high: 1.31, plat: 1.31 }, th: { low: 29.30, mid: 39.15, high: 50.27, plat: 61.00 } },
  // النشاط 28: مدارس البنات فقط ورياض الأطفال
  { name: "مدارس البنات فقط ورياض الأطفال", m: { low: 0.00, mid: 0.00, high: 0.00, plat: 0.00 }, th: { low: 51.00, mid: 66.00, high: 89.56, plat: 95.00 } },
  // النشاط 29: المدارس الأجنبية
  { name: "المدارس الأجنبية", m: { low: 2.30, mid: 2.30, high: 2.30, plat: 2.30 }, th: { low: 4.95, mid: 14.19, high: 19.99, plat: 28.77 } },
  // النشاط 30: خدمات الأعمال
  { name: "خدمات الأعمال", m: { low: 1.03, mid: 1.03, high: 2.19, plat: 2.19 }, th: { low: 33.78, mid: 42.62, high: 43.62, plat: 54.82 } },
  // النشاط 31: الخدمات الاجتماعية
  { name: "الخدمات الاجتماعية", m: { low: 1.83, mid: 2.38, high: 3.50, plat: 3.50 }, th: { low: 14.82, mid: 26.90, high: 32.74, plat: 56.52 } },
  // النشاط 32: الخدمات الشخصية
  { name: "الخدمات الشخصية", m: { low: 1.46, mid: 1.92, high: 4.40, plat: 5.00 }, th: { low: 14.07, mid: 20.36, high: 24.63, plat: 26.13 } },
  // النشاط 33: المختبرات والخدمات الصحية
  { name: "المختبرات والخدمات الصحية", m: { low: 0.35, mid: 0.35, high: 0.35, plat: 0.35 }, th: { low: 25.74, mid: 30.74, high: 34.24, plat: 34.74 } },
  // النشاط 34: الإيواء والترفيه والسياحة
  { name: "الإيواء والترفيه والسياحة", m: { low: 2.42, mid: 2.42, high: 2.59, plat: 2.59 }, th: { low: 24.60, mid: 31.02, high: 36.40, plat: 42.52 } },
  // النشاط 35: المؤسسات المالية
  { name: "المؤسسات المالية", m: { low: 2.60, mid: 2.60, high: 2.60, plat: 2.60 }, th: { low: 50.00, mid: 57.00, high: 62.00, plat: 65.00 } },
  // النشاط 36: السلع الأساسية والمحروقات
  { name: "السلع الأساسية والمحروقات", m: { low: 0.17, mid: 0.56, high: 0.56, plat: 1.19 }, th: { low: 9.86, mid: 12.22, high: 22.59, plat: 26.09 } },
  // النشاط 37: حراسات أمينة ومكاتب التوظيف الأهلية
  { name: "حراسات أمينة ومكاتب التوظيف الأهلية", m: { low: 0.34, mid: 0.34, high: 0.34, plat: 0.34 }, th: { low: 74.50, mid: 77.50, high: 80.50, plat: 84.50 } },
  // النشاط 38: الكيانات المجمعة
  { name: "الكيانات المجمعة", m: { low: 2.23, mid: 2.23, high: 2.23, plat: 2.23 }, th: { low: 10.99, mid: 22.40, high: 33.81, plat: 44.00 } },
];


export async function seedProfessionsActivities(db: MySql2Database<any>) {
  console.log("  → Seeding normalized professionCategories / activities2026...");

  await db.delete(professionCategoryPhases);
  await db.delete(professionCategoryJobs);
  await db.delete(professionCategoriesTable);

  for (const cat of professionCategories) {
    await db.insert(professionCategoriesTable).values({
      id: cat.id,
      label: cat.label,
      required: cat.required,
      note: cat.note,
      examples: cat.examples,
      minWage: cat.minWage,
    });
    if (cat.jobs) {
      await db.insert(professionCategoryJobs).values(
        cat.jobs.map((j, i) => ({ categoryId: cat.id, name: j.name, minWage: j.minWage, sortOrder: i })),
      );
    }
    if (cat.phases) {
      await db.insert(professionCategoryPhases).values(
        cat.phases.map((p, i) => ({ categoryId: cat.id, date: p.date, rate: p.rate, label: p.label, sortOrder: i })),
      );
    }
  }

  await db.delete(activities2026Table);
  await db.insert(activities2026Table).values(
    ACTIVITIES_2026.map((a, i) => ({
      name: a.name,
      mLow: String(a.m.low),
      mMid: String(a.m.mid),
      mHigh: String(a.m.high),
      mPlat: String(a.m.plat),
      thLow: String(a.th.low),
      thMid: String(a.th.mid),
      thHigh: String(a.th.high),
      thPlat: String(a.th.plat),
      sortOrder: i,
    })),
  );

  console.log("    ✓ professionCategories (" + professionCategories.length + " categories)");
  console.log("    ✓ activities2026 (" + ACTIVITIES_2026.length + " activities)");
}
