'use client';

import React, { useState, useMemo } from 'react';
import { useLocale } from 'next-intl';
import { Link } from '@/i18n/routing';
import { Scale, Search, X } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config';
import ContactCta from '@/components/common/ContactCta';

// ============================================================
// DATA STRUCTURE & HOSPITAL DIRECTORY DATA
// ============================================================

type HospitalType = 'allopathy' | 'ayurveda';

interface Hospital {
  id: string;
  nameEn: string;
  nameAr: string;
  type: HospitalType;
  cityEn: string;
  cityAr: string;
  accreditations: string[];
  overviewEn: string;
  overviewAr: string;
  focusEn: string;
  focusAr: string;
  specialitiesEn: string[];
  specialitiesAr: string[];
  website: string;
}

const HOSPITALS_DATA: Hospital[] = [
  // ── ALLOPHY (MODERN MEDICINE) ──
  {
    id: 'aster-medcity',
    nameEn: 'Aster Medcity (Kochi)',
    nameAr: 'أستر ميدسيتي (كوتشي)',
    type: 'allopathy',
    cityEn: 'Kochi',
    cityAr: 'كوتشي',
    accreditations: ['JCI Accredited', 'NABH Certified', 'NABL'],
    overviewEn: 'A massive, world-class waterfront quaternary care hospital featuring state-of-the-art diagnostic and clinical infrastructure.',
    overviewAr: 'مستشفى رعاية رباعي ضخم عالمي المستوى يطل على واجهة بحرية، ويضم بنية تحتية تشخيصية وعلاجية هي الأحدث من نوعها.',
    focusEn: 'Dedicated international patient desk, multi-lingual coordinators (Arabic/English), visa invitation letters, and custom rehabilitation suites.',
    focusAr: 'مكتب مخصص للمرضى الدوليين، منسقون متعددو اللغات (العربية/الإنجليزية)، خطابات دعوة التأشيرة، وأجنحة تأهيل مخصصة.',
    specialitiesEn: ['Cardiology', 'Neurology & Spine', 'Oncology', 'Organ Transplants', 'Joint Replacement'],
    specialitiesAr: ['القلب والشرايين', 'الأعصاب والعمود الفقري', 'الأورام والسرطان', 'زراعة الأعضاء', 'استبدال المفاصل'],
    website: 'https://www.asterhospitals.in/hospitals/aster-medcity-kochi'
  },
  {
    id: 'meitra-hospital',
    nameEn: 'Meitra Hospital (Calicut)',
    nameAr: 'مستشفى ميترا (كالكوت)',
    type: 'allopathy',
    cityEn: 'Calicut (Kozhikode)',
    cityAr: 'كالكوت (كوزيكود)',
    accreditations: ['JCI Accredited', 'NABH Certified'],
    overviewEn: 'One of the most modern paperless digital hospitals in India, renowned for its modular designs and high clinical outcomes.',
    overviewAr: 'أحد أكثر المستشفيات الرقمية حداثة وخالٍ تماماً من المعاملات الورقية في الهند، ويشتهر بتصاميمه الذكية ونتائجه العلاجية العالية.',
    focusEn: 'JCI accreditation standard, Arabic translators, priority clinical queues, custom estimates, airport pickup from Calicut Airport.',
    focusAr: 'معيار اعتماد JCI العالمي، مترجمون فوريون للعربية، طوابير سريرية ذات أولوية، تقديرات أسعار مخصصة، واستقبال من مطار كالكوت.',
    specialitiesEn: ['Cardiac Surgery', 'Orthopaedics & Joint', 'Neurosurgery', 'Urology & Kidney'],
    specialitiesAr: ['جراحة القلب', 'العظام والمفاصل', 'جراحة الأعصاب', 'المسالك البولية والكلى'],
    website: 'https://www.meitra.com/'
  },
  {
    id: 'amrita-hospital',
    nameEn: 'Amrita Hospital (Kochi)',
    nameAr: 'مستشفى أمريتا (كوتشي)',
    type: 'allopathy',
    cityEn: 'Kochi',
    cityAr: 'كوتشي',
    accreditations: ['NABH Certified', 'JCI Accredited', 'NABL Approved'],
    overviewEn: 'One of South India\'s largest cross-specialty teaching hospitals with over 1,300 beds and a massive global reputation for research and complex surgeries.',
    overviewAr: 'واحد من أكبر المستشفيات التعليمية متعددة التخصصات في جنوب الهند مع أكثر من ١٣٠٠ سرير وسمعة عالمية واسعة في الأبحاث والعمليات المعقدة.',
    focusEn: 'Experienced international relations team, medical travel insurance assistance, and dedicated recovery apartments.',
    focusAr: 'فريق علاقات دولية ذو خبرة عالية، مساعدة في التأمين الطبي للسفر، وشقق مخصصة للنقاهة والتعافي.',
    specialitiesEn: ['Cardiology & Bypass', 'Pediatric Heart Surgery', 'Oncology Care', 'Robotic Surgery', 'Gastroenterology'],
    specialitiesAr: ['القلب وجراحة المجازة', 'جراحة قلب الأطفال', 'علاج الأورام', 'الجراحة الروبوتية', 'الجهاز الهضمي'],
    website: 'https://www.amritahospitals.org/'
  },
  {
    id: 'aster-mims-calicut',
    nameEn: 'Aster MIMS Hospital (Calicut)',
    nameAr: 'أستر ميمس (كالكوت)',
    type: 'allopathy',
    cityEn: 'Calicut (Kozhikode)',
    cityAr: 'كالكوت (كوزيكود)',
    accreditations: ['NABH Certified', 'NABL Accredited'],
    overviewEn: 'A leading quaternary care hospital serving Malabar region, known for highly qualified doctors and international standard ICU setups.',
    overviewAr: 'مستشفى رائد للرعاية الرباعية يخدم منطقة مالابار بالكامل، ويشتهر بأطبائه المؤهلين تأهيلاً عالياً ووحدات العناية المركزة ذات المعايير الدولية.',
    focusEn: 'International Patient Desk, language translation, visa invitation letters, post-discharge remote doctor follow-ups.',
    focusAr: 'مكتب مخصص للمرضى الدوليين، ترجمة فورية للغات، خطابات دعوة التأشيرة، ومتابعة طبية عن بعد بعد العودة للوطن.',
    specialitiesEn: ['Oncology & Bone Marrow', 'Gastroenterology', 'Cardiology & Bypass', 'Neurosurgery & Spine'],
    specialitiesAr: ['الأورام وزراعة النخاع', 'الجهاز الهضمي', 'أمراض وجراحة القلب', 'جراحة الأعصاب والعمود الفقري'],
    website: 'https://www.asterhospitals.in/hospitals/aster-mims-calicut'
  },
  {
    id: 'apollo-adlux',
    nameEn: 'Apollo Adlux Hospital (Cochin)',
    nameAr: 'أبولو أدلوكس (كوتشي/أنغامالي)',
    type: 'allopathy',
    cityEn: 'Kochi',
    cityAr: 'كوتشي',
    accreditations: ['NABH Certified', 'Apollo Quality Standards'],
    overviewEn: 'A state-of-the-art super-specialty hospital located close to Cochin International Airport, backed by the prestigious Apollo clinical network.',
    overviewAr: 'مستشفى تخصصي فائق التطور يقع بالقرب من مطار كوتشي الدولي، مدعوم بشبكة أبولو الطبية المرموقة في الهند.',
    focusEn: '3 Tesla MRI diagnostics, robotic cancer surgeries, swift airport reception, and premium suites for overseas patients.',
    focusAr: 'تشخيصات الرنين المغناطيسي 3 تسلا، جراحات السرطان الروبوتية، استقبال سريع بالمطار، وأجنحة ممتازة للمرضى الأجانب.',
    specialitiesEn: ['Robotic Oncology', 'Cardiac Sciences', 'Advanced Orthopaedics', 'Critical Care'],
    specialitiesAr: ['جراحة الأورام الروبوتية', 'علوم وجراحة القلب', 'جراحة العظام المتقدمة', 'العناية المركزة والطوارئ'],
    website: 'https://www.apolloadluxhospital.co/'
  },
  {
    id: 'baby-memorial',
    nameEn: 'Baby Memorial Hospital (BMH)',
    nameAr: 'مستشفى بيبي التذكاري (كالكوت)',
    type: 'allopathy',
    cityEn: 'Calicut (Kozhikode)',
    cityAr: 'كالكوت (كوزيكود)',
    accreditations: ['NABH Certified', 'NABL accredited labs'],
    overviewEn: 'One of the largest, most trusted multi-specialty hospitals in Kerala, boasting over 800 beds and comprehensive diagnostic systems.',
    overviewAr: 'واحد من أكبر مستشفيات التخصصات المتعددة وأكثرها ثقة في كيرلا، ويضم أكثر من ٨٠٠ سرير وأنظمة تشخيص شاملة.',
    focusEn: 'Dedicated International Relations division, currency exchange assistance, Arabic interpreter, and custom food plans.',
    focusAr: 'قسم علاقات دولية مخصص، مساعدة في تصريف العملات، مترجم لغة عربية، وخطة تغذية مخصصة للمريض ومرافقه.',
    specialitiesEn: ['Orthopedics & Spine', 'Plastic & Reconstructive Surgery', 'Urology', 'Diagnostics'],
    specialitiesAr: ['العظام والعمود الفقري', 'التجميل والترميم والجراحة', 'المسالك البولية', 'الفحوصات الشاملة'],
    website: 'https://www.babymemorialhospital.org/'
  },
  {
    id: 'mar-sleeva',
    nameEn: 'Mar Sleeva Medcity (Palai)',
    nameAr: 'مار سليفا ميدسيتي (بالاي)',
    type: 'allopathy',
    cityEn: 'Kottayam',
    cityAr: 'كوتايام',
    accreditations: ['NABH Certified'],
    overviewEn: 'A premier quaternary care medical hub in Central Kerala, providing compassionate care and advanced surgery setups.',
    overviewAr: 'مركز طبي رائد للرعاية الرباعية في وسط كيرلا، يوفر رعاية طبية متكاملة وغرف جراحة متطورة.',
    focusEn: 'Quiet recovery atmosphere, custom international patient estimates, and dedicated family stay suites.',
    focusAr: 'بيئة نقاهة هادئة، تقديرات أسعار مخصصة للمرضى الدوليين، وأجنحة سكنية مخصصة للعائلات.',
    specialitiesEn: ['Cardiology', 'Advanced Diagnostics', 'General Surgery', 'Neurology'],
    specialitiesAr: ['القلب والشرايين', 'التشخيص والفحوصات المتقدمة', 'الجراحة العامة', 'أطباء الأعصاب'],
    website: 'https://www.marsleevamedcity.com/'
  },
  {
    id: 'cmc-vellore',
    nameEn: 'Christian Medical College (CMC Vellore)',
    nameAr: 'مستشفى كلية الطب المسيحية (CMC فيلور)',
    type: 'allopathy',
    cityEn: 'Vellore, Tamil Nadu',
    cityAr: 'فيلور، تاميل نادو',
    accreditations: ['NABH Certified', 'Institutional Excellence', 'NABL'],
    overviewEn: 'One of India\'s most prestigious, historical, and largest quaternary medical facilities, internationally renowned for treating complex clinical cases.',
    overviewAr: 'واحد من أكثر المرافق الطبية المرموقة والتاريخية والأكبر في الهند، ويحظى بشهرة دولية واسعة في علاج الحالات الطبية والسريرية المعقدة.',
    focusEn: 'Specialized international patient care coordination, multi-lingual translators, custom clinical queues, and close liaison with consulates.',
    focusAr: 'تنسيق رعاية المرضى الدوليين المتخصص، مترجمون متعددو اللغات، طوابير سريرية مخصصة، وتواصل وثيق مع القنصليات والبعثات الدبلوماسية.',
    specialitiesEn: ['Haematology & Oncology', 'Neurosurgery', 'Pediatrics', 'Rheumatology', 'Endocrinology'],
    specialitiesAr: ['أمراض الدم والأورام', 'جراحة المخ والأعصاب', 'طب الأطفال وجراحتها', 'الروماتيزم والمفاصل', 'الغدد الصماء والهرمونات'],
    website: 'https://www.cmch-vellore.edu/'
  },
  {
    id: 'apollo-greams-road',
    nameEn: 'Apollo Hospital, Greams Road (Chennai)',
    nameAr: 'مستشفى أبولو، طريق غريمز (تشيناي)',
    type: 'allopathy',
    cityEn: 'Chennai, Tamil Nadu',
    cityAr: 'تشيناي، تاميل نادو',
    accreditations: ['JCI Accredited', 'NABH Certified', 'Apollo Centers of Excellence'],
    overviewEn: 'The flagship hospital of the Apollo Group, globally acclaimed for pioneer work in cardiac surgeries, oncology treatments, and organ transplants.',
    overviewAr: 'المستشفى الرئيسي لمجموعة أبولو الشهيرة، وحائز على تقدير عالمي كبير لدوره الريادي في جراحات القلب وعلاجات الأورام وزراعة الأعضاء.',
    focusEn: 'Comprehensive foreign client coordinator, luxury inpatient suites, fast-track consultation bookings, and embassy support.',
    focusAr: 'منسق شامل للعملاء الأجانب، أجنحة تنويم فاخرة، حجز سريع للاستشارات مع كبار الأطباء، ودعم كامل للبعثات والملحقيات.',
    specialitiesEn: ['Cardiology & CABG', 'Oncology (Proton Therapy)', 'Liver & Renal Transplant', 'Orthopaedics', 'Robotic Spine Surgery'],
    specialitiesAr: ['القلب وجراحة الصدر', 'الأورام والعلاج بالبروتونات', 'زراعة الكبد والكلى', 'جراحة العظام والمفاصل', 'جراحة العمود الفقري الروبوتية'],
    website: 'https://www.apollohospitals.com/'
  },

  // ── AYURVEDA & wellness ──
  {
    id: 'kottakkal-avs',
    nameEn: 'Kottakkal Arya Vaidya Sala',
    nameAr: 'مركز كوتاكال أريا فيديا سالا',
    type: 'ayurveda',
    cityEn: 'Kottakkal (Malappuram)',
    cityAr: 'كوتاكال (مالابورام)',
    accreditations: ['NABH Certified', 'Green Leaf Certified', 'AYUSH Standard'],
    overviewEn: 'Established in 1902, this is the undisputed global epicenter for authentic classical Ayurveda and Panchakarma therapies.',
    overviewAr: 'تأسس عام ١٩٠٢، وهو المركز العالمي الأبرز والأكثر عراقة لعلاجات الأيورفيدا الكلاسيكية الأصيلة والبانشاكارما.',
    focusEn: 'Premium international guest blocks, highly expert traditional physicians, herbal medicine production on-site, and translation support.',
    focusAr: 'أجنحة ضيافة ممتازة للمرضى الأجانب، أطباء تقليديون خبراء، إنتاج الأدوية العشبية محلياً، ودعم الترجمة.',
    specialitiesEn: ['Authentic Panchakarma', 'Neurological Rehab', 'Arthritis & Disc Issues', 'Chronic Disease Management'],
    specialitiesAr: ['البانشاكارما الأصيلة', 'التأهيل العصبي والشلل', 'التهاب المفاصل والديسك', 'علاج الأمراض المزمنة'],
    website: 'https://www.aryavaidyasala.com/'
  },
  {
    id: 'ayurmana',
    nameEn: 'AyurMana - Dharma Ayurveda',
    nameAr: 'أيرومانا - دارما أيورفيدا (تيروفانانتابورام)',
    type: 'ayurveda',
    cityEn: 'Thiruvananthapuram',
    cityAr: 'تيروفانانتابورام',
    accreditations: ['NABH Certified', '9 Generations Lineage'],
    overviewEn: 'A premier advanced traditional healing center located on a tranquil hilltop, backed by 9 generations of Ayurvedic expertise.',
    overviewAr: 'مركز رائد للشفاء التقليدي المتقدم يقع على تلة هادئة، مدعوم بتسعة أجيال متتالية من خبرة عائلة دارما أيورفيدا.',
    focusEn: 'Focus on chronic stroke recovery, severe spine/disc treatments, peaceful environment, and tailored organic diet plans.',
    focusAr: 'التركيز على التعافي من السكتة الدماغية، علاجات العمود الفقري والديسك الشديدة، بيئة هادئة، وتغذية عضوية مخصصة.',
    specialitiesEn: ['Stroke & Paralysis Rehab', 'Severe Disc Slip & Back Pain', 'Rheumatoid Arthritis', 'Stress Elimination'],
    specialitiesAr: ['إعادة تأهيل الشلل والسكتات', 'الديسك الشديد وآلام الظهر', 'الروماتيزم والتهاب المفاصل', 'التخلص من الإجهاد والتوتر'],
    website: 'https://www.ayurmana.in/'
  },
  {
    id: 'somatheeram',
    nameEn: 'Somatheeram Ayurveda Village',
    nameAr: 'قرية سوماتيرام للأيورفيدا (كوفالام)',
    type: 'ayurveda',
    cityEn: 'Kovalam (Trivandrum)',
    cityAr: 'كوفالام (تيروفانانتابورام)',
    accreditations: ['NABH Accredited', 'National Tourism Award Winner'],
    overviewEn: 'The world\'s first Ayurvedic resort, combining resort-style beachfront cottages with strict clinical Ayurveda treatments.',
    overviewAr: 'أول منتجع للأيورفيدا في العالم، يجمع بين الأكواخ الشاطئية على طراز المنتجعات وعلاجات الأيورفيدا الطبية الصارمة.',
    focusEn: 'Highly popular with European and Middle Eastern guests, English/German/Arabic translation guides, beach recovery walks.',
    focusAr: 'يحظى بشعبية كبيرة بين الضيوف الأوروبيين والخليجيين، أدلة ترجمة (الإنجليزية/الألمانية/العربية)، ونقاهة على الشاطئ.',
    specialitiesEn: ['Body Purification (Panchakarma)', 'Anti-Aging & Rejuvenation', 'Slimming Packages', 'Stress Management & Yoga'],
    specialitiesAr: ['تطهير الجسم (البانشاكارما)', 'مكافحة الشيخوخة والتجديد', 'باقات التخسيس الوزن', 'إدارة التوتر واليوغا المرافقة'],
    website: 'https://somatheeram.net/'
  },
  {
    id: 'athreya-ayurvedic',
    nameEn: 'Athreya Ayurvedic Centre (Kottayam)',
    nameAr: 'مركز أتريا للأيورفيدا (كوتايام)',
    type: 'ayurveda',
    cityEn: 'Kottayam',
    cityAr: 'كوتايام',
    accreditations: ['NABH Certified', '5 Generations Lineage'],
    overviewEn: 'An authentic medical Ayurvedic hospital run by a family of traditional physicians, offering customized holistic treatments.',
    overviewAr: 'مستشفى أيورفيدي طبي أصيل تديره عائلة من الأطباء التقليديين، ويقدم علاجات مخصصة وشاملة لكل حالة.',
    focusEn: 'Strictly clinical protocols, daily doctor consultations, peaceful paddy-field surroundings, and customized treatment diets.',
    focusAr: 'بروتوكولات طبية صارمة، استشارات يومية من الأطباء، بيئة هادئة محاطة بحقول الأرز، ووجبات علاجية مخصصة.',
    specialitiesEn: ['Panchakarma Detox', 'Rejuvenation Therapies', 'Psoriasis & Skin Care', 'Spine & Joint Care'],
    specialitiesAr: ['سموم البانشاكارما', 'علاجات التجديد والحيوية', 'الصدفية والعناية بالبشرة', 'رعاية العمود الفقري والمفاصل'],
    website: 'https://theathreya.com/'
  },
  {
    id: 'vaidyaratnam',
    nameEn: 'Vaidyaratnam Oushadhasala (Thrissur)',
    nameAr: 'مركز فيدياراتنام أوشاداسالا (تريشور)',
    type: 'ayurveda',
    cityEn: 'Thrissur',
    cityAr: 'تريشور',
    accreditations: ['NABH Accredited', 'Ashtavaidya Tradition'],
    overviewEn: 'Rooted deeply in the classical Ashtavaidya tradition since 1941, combining traditional medicine with modern diagnosis.',
    overviewAr: 'متجذر بعمق في تقاليد الأشتوفايديا الكلاسيكية للأيورفيدا منذ عام ١٩٤١، ويجمع بين الطب التقليدي والتشخيص الحديث.',
    focusEn: 'State-of-the-art research facility, comfortable nursing homes, and authentic formulation of herbal remedies.',
    focusAr: 'مرفق أبحاث متطور للغاية، دور تمريض مريحة، وتركيبات عشبية أصلية.',
    specialitiesEn: ['Traditional Panchakarma', 'Chronic Pain Management', 'Neurological Ailments', 'Rejuvenation Packages'],
    specialitiesAr: ['البانشاكارما التقليدية', 'إدارة الآلام المزمنة', 'الأمراض العصبية', 'باقات التجديد والاستشفاء'],
    website: 'https://www.vaidyaratnammooss.com/'
  },
  {
    id: 'punarnava',
    nameEn: 'Punarnava Ayurveda Hospital',
    nameAr: 'مستشفى بونارنافا للأيورفيدا (كوتشي)',
    type: 'ayurveda',
    cityEn: 'Kochi',
    cityAr: 'كوتشي',
    accreditations: ['NABH Certified', 'Green Leaf Certified'],
    overviewEn: 'Operating for over three decades, Punarnava is highly regarded for treating lifestyle diseases and chronic pain in a serene atmosphere.',
    overviewAr: 'يعمل منذ أكثر من ثلاثة عقود، ويحظى بتقدير كبير في علاج أمراض نمط الحياة والآلام المزمنة في بيئة هادئة ومريحة.',
    focusEn: 'Multidisciplinary experts, digital follow-ups, and specialized programs for weight-loss and lifestyle disorders.',
    focusAr: 'خبراء متعددو التخصصات، متابعة رقمية، وبرامج متخصصة لتخفيف الوزن واضطرابات نمط الحياة.',
    specialitiesEn: ['Lifestyle Diseases Care', 'Metabolic Disorders', 'Chronic Joint Pain', 'Detox & Wellness'],
    specialitiesAr: ['رعاية أمراض نمط الحياة', 'الاضطرابات الأيضية', 'آلام المفاصل المزمنة', 'التخلص من السموم والعافية'],
    website: 'https://punarnava.com/'
  },
  {
    id: 'sakalya-ayurveda',
    nameEn: 'Sakalya Ayurveda Hospital (Calicut)',
    nameAr: 'مستشفى ساكاليا للأيورفيدا (كالكوت)',
    type: 'ayurveda',
    cityEn: 'Calicut (Kozhikode)',
    cityAr: 'كالكوت (كوزيكود)',
    accreditations: ['NABH Certified', 'Harivihar Partnership'],
    overviewEn: 'Partners with the 170-year-old Harivihar Heritage Homestead, allowing patients to experience clinical Ayurveda inside a luxurious heritage retreat.',
    overviewAr: 'شريك مع بيت هاري فيهار التراثي الذي يبلغ عمره ١٧٠ عاماً، مما يتيح للمرضى تجربة الأيورفيدا السريرية في منتجع تراثي فاخر.',
    focusEn: 'Luxury heritage stay, rigorous medical Ayurveda, personalized wellness itineraries, yoga training.',
    focusAr: 'إقامة تراثية فاخرة، أيورفيدا طبية دقيقة، مسارات عافية مخصصة، وتدريب على اليوغا.',
    specialitiesEn: ['Preventive Medicine', 'Inpatient Rehabilitation', 'Classical Rejuvenation', 'Yoga Therapy'],
    specialitiesAr: ['الطب الوقائي', 'تأهيل المرضى المنومين', 'التجديد الكلاسيكي', 'العلاج باليوغا مكمل'],
    website: 'https://www.sakalya.com/'
  },
  {
    id: 'edhini-ayurveda',
    nameEn: 'Edhini Ayurveda Hospital (Calicut)',
    nameAr: 'مستشفى إدهيني للأيورفيدا (كالكوت)',
    type: 'ayurveda',
    cityEn: 'Calicut (Kozhikode)',
    cityAr: 'كالكوت (كوزيكود)',
    accreditations: ['Authentic Ayurvedic Setup'],
    overviewEn: 'Located on a sprawling five-acre property surrounded by nature, providing the perfect tranquil environment for healing.',
    overviewAr: 'يقع في ملكية فسيحة تبلغ مساحتها خمسة أفدنة وتحيط بها الطبيعة الخلابة، مما يوفر البيئة الهادئة المثالية للاستشفاء.',
    focusEn: 'Nature-centric recovery, specialized stroke rehabilitation program, and tailored diet itineraries.',
    focusAr: 'التعافي المرتكز على الطبيعة، برنامج متخصص لتأهيل السكتات الدماغية، وأنظمة غذائية مخصصة.',
    specialitiesEn: ['Stroke Rehabilitation', 'Spine & Joint Care', 'Stress Management', 'Holistic Wellness'],
    specialitiesAr: ['إعادة تأهيل الشلل', 'رعاية المفاصل والعمود الفقري', 'علاج التوتر والضغوط', 'العافية الشاملة'],
    website: 'https://edhiniayurveda.com/'
  }
];

// ============================================================
// COMPONENT RENDERING
// ============================================================

export default function HospitalsDirectoryPage() {
  const locale = useLocale();
  const isRtl = locale === 'ar';

  const [activeType, setActiveType] = useState<'all' | HospitalType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCompare, setSelectedCompare] = useState<string[]>([]);
  const [isCompareOpen, setIsCompareOpen] = useState(false);

  const toggleCompare = (id: string) => {
    setSelectedCompare((prev) => {
      if (prev.includes(id)) {
        return prev.filter((item) => item !== id);
      }
      if (prev.length >= 3) {
        return prev;
      }
      return [...prev, id];
    });
  };

  const comparedHospitals = useMemo(() => {
    return HOSPITALS_DATA.filter((h) => selectedCompare.includes(h.id));
  }, [selectedCompare]);

  const filteredHospitals = useMemo(() => {
    return HOSPITALS_DATA.filter((h) => {
      // 1. Type Filter
      if (activeType !== 'all' && h.type !== activeType) return false;

      // 2. Search Query Filter
      if (searchQuery.trim()) {
        const query = searchQuery.toLowerCase();
        const nameMatch = h.nameEn.toLowerCase().includes(query) || h.nameAr.includes(query);
        const cityMatch = h.cityEn.toLowerCase().includes(query) || h.cityAr.includes(query);
        const specMatch = h.specialitiesEn.some((s) => s.toLowerCase().includes(query)) ||
                          h.specialitiesAr.some((s) => s.includes(query));
        const overviewMatch = h.overviewEn.toLowerCase().includes(query) || h.overviewAr.includes(query);

        return nameMatch || cityMatch || specMatch || overviewMatch;
      }

      return true;
    });
  }, [activeType, searchQuery]);

  return (
    <div className="page-top border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] pb-16 lg:pb-24">
      <div className="container-site">
        {/* Header */}
        <div className="mb-10 max-w-2xl space-y-4">
          <span className="eyebrow block">
            {isRtl ? 'دليل المستشفيات' : 'Partner directory'}
          </span>
          <h1 className="type-hero">
            {isRtl ? 'المستشفيات ومراكز الأيورفيدا في كيرلا.' : 'Hospitals and Ayurveda centres in Kerala.'}
          </h1>
          <p className="copy">
            {isRtl
              ? 'مستشفيات حديثة معتمدة من JCI وNABH، ومراكز أيورفيدا أصيلة.'
              : 'JCI and NABH accredited hospitals and authentic Ayurveda centres.'}
          </p>
        </div>

        {/* Regional hubs */}
        <ul className="grid grid-cols-1 border-s border-t border-dotted border-[#1B4332]/25 md:grid-cols-3">
          {[
            {
              href: '/hospitals/kochi',
              regionEn: 'Central Kerala',
              regionAr: 'وسط كيرلا',
              nameEn: 'Kochi (Ernakulam)',
              nameAr: 'كوتشين (إرناكولام)',
              descEn: 'Organ transplants, oncology and robotic surgery.',
              descAr: 'زراعة الأعضاء والأورام وجراحة الروبوت.',
              airport: 'COK',
            },
            {
              href: '/hospitals/calicut',
              regionEn: 'North Kerala',
              regionAr: 'شمال كيرلا',
              nameEn: 'Calicut (Kozhikode)',
              nameAr: 'كوزيكود (كالكوت)',
              descEn: 'Robotic joint replacement and cardiac surgery.',
              descAr: 'جراحات المفاصل بالروبوت وجراحة القلب.',
              airport: 'CCJ',
            },
            {
              href: '/hospitals/kottakkal',
              regionEn: 'Ayurveda',
              regionAr: 'الأيورفيدا',
              nameEn: 'Kottakkal (Malappuram)',
              nameAr: 'كوتاكال (مالابورام)',
              descEn: 'Kottakkal Arya Vaidya Sala and Ayurveda centres.',
              descAr: 'كوتاكال آريا فايديا شالا ومراكز الأيورفيدا.',
              airport: 'CCJ',
            },
          ].map((hub) => (
            <li key={hub.href} className="flex">
              <Link
                href={hub.href}
                className="group flex flex-1 flex-col gap-2 border-e border-b border-dotted border-[#1B4332]/25 p-5 sm:p-6"
              >
                <span className="eyebrow block">{isRtl ? hub.regionAr : hub.regionEn}</span>
                <h2 className="type-h3 transition-colors group-hover:text-[#2D6A4F]">
                  {isRtl ? hub.nameAr : hub.nameEn}
                </h2>
                <p className="text-sm leading-relaxed text-[#4A5C52]">
                  {isRtl ? hub.descAr : hub.descEn}
                </p>
                <p className="mt-auto pt-2 text-xs text-[#5D6B64]">{hub.airport}</p>
              </Link>
            </li>
          ))}
        </ul>

        {/* Search and filters */}
        <div className="mt-14 space-y-5">
          <div className="relative">
            <Search
              aria-hidden="true"
              className="pointer-events-none absolute start-0 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5D6B64]"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={isRtl ? 'ابحث باسم المستشفى أو المدينة أو التخصص...' : 'Search a hospital, city or specialty…'}
              aria-label={isRtl ? 'ابحث في المستشفيات' : 'Search hospitals'}
              className="w-full rounded-none border-0 border-b border-dotted border-[#1B4332]/25 bg-transparent py-3 pe-9 ps-7 text-base text-[#1B4332] placeholder-[#5D6B64] focus:border-[#1B4332] focus:outline-none focus:ring-0"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                aria-label={isRtl ? 'مسح البحث' : 'Clear search'}
                className="absolute end-0 top-1/2 -translate-y-1/2 cursor-pointer p-2 text-[#5D6B64] hover:text-[#1B4332]"
              >
                <X className="h-4 w-4" />
              </button>
            )}
          </div>

          <div className="flex flex-col justify-between gap-4 border-b border-dotted border-[#1B4332]/25 pb-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-5">
              {([
                { key: 'all' as const, labelEn: 'All', labelAr: 'الكل' },
                { key: 'allopathy' as const, labelEn: 'Modern', labelAr: 'الحديث' },
                { key: 'ayurveda' as const, labelEn: 'Ayurveda', labelAr: 'الأيورفيدا' },
              ]).map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveType(tab.key)}
                  aria-pressed={activeType === tab.key}
                  className={`text-sm transition-colors cursor-pointer ${
                    activeType === tab.key
                      ? 'font-semibold text-[#1B4332] underline underline-offset-[6px]'
                      : 'text-[#5D6B64] hover:text-[#1B4332]'
                  }`}
                >
                  {isRtl ? tab.labelAr : tab.labelEn}
                </button>
              ))}
            </div>

            <span className="text-sm text-[#5D6B64]">
              {isRtl
                ? `${filteredHospitals.length} مستشفى`
                : `${filteredHospitals.length} ${filteredHospitals.length === 1 ? 'hospital' : 'hospitals'}`}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm">
            <span className="text-xs font-semibold text-[#5D6B64]">
              {isRtl ? 'شائع:' : 'Popular:'}
            </span>
            {(isRtl
              ? [
                  { label: 'كوتشي', val: 'كوتشي' },
                  { label: 'كالكوت', val: 'كالكوت' },
                  { label: 'القلب', val: 'القلب' },
                  { label: 'الأيورفيدا', val: 'الأيورفيدا' },
                  { label: 'العمود الفقري', val: 'العمود الفقري' },
                ]
              : [
                  { label: 'Kochi', val: 'Kochi' },
                  { label: 'Calicut', val: 'Calicut' },
                  { label: 'Cardiology', val: 'Cardiology' },
                  { label: 'Ayurveda', val: 'Ayurveda' },
                  { label: 'Spine', val: 'Spine' },
                ]).map((tag) => {
                const isSelected = searchQuery.toLowerCase() === tag.val.toLowerCase();
                return (
                  <button
                    key={tag.label}
                    onClick={() => setSearchQuery(isSelected ? '' : tag.val)}
                    className={`transition-colors cursor-pointer ${
                      isSelected
                        ? 'font-semibold text-[#1B4332] underline underline-offset-4'
                        : 'text-[#5D6B64] hover:text-[#1B4332]'
                    }`}
                  >
                    {tag.label}
                  </button>
                );
              })}
          </div>
        </div>

        {/* Directory */}
        {filteredHospitals.length > 0 ? (
          <div className="mt-8 divide-y divide-dotted divide-[#1B4332]/25 border-y border-dotted border-[#1B4332]/25">
            {filteredHospitals.map((hospital) => {
              const isAllopathy = hospital.type === 'allopathy';
              const name = isRtl ? hospital.nameAr : hospital.nameEn;
              const city = isRtl ? hospital.cityAr : hospital.cityEn;
              const specs = isRtl ? hospital.specialitiesAr : hospital.specialitiesEn;

              return (
                <div
                  key={hospital.id}
                  className="grid grid-cols-1 gap-x-10 gap-y-3 py-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-start"
                  dir={isRtl ? 'rtl' : 'ltr'}
                >
                  <div className="space-y-1.5">
                    <span className="eyebrow block">
                      {isAllopathy
                        ? (isRtl ? 'طب حديث' : 'Allopathy')
                        : (isRtl ? 'أيورفيدا' : 'Ayurveda')}
                    </span>
                    <h2 className="type-h3">{name}</h2>
                    <p className="text-xs text-[#5D6B64]">
                      {city}
                      <span aria-hidden="true" className="mx-1.5 text-[#1B4332]/25">·</span>
                      {hospital.accreditations.join(' · ')}
                    </p>
                    <p className="text-sm leading-relaxed text-[#4A5C52]">
                      {specs.slice(0, 3).join(' · ')}
                    </p>
                  </div>

                  <div className="flex items-center gap-5 sm:justify-end sm:pt-6">
                    <button
                      type="button"
                      onClick={() => toggleCompare(hospital.id)}
                      aria-label={
                        selectedCompare.includes(hospital.id)
                          ? (isRtl ? 'إزالة من المقارنة' : 'Remove from compare')
                          : (isRtl ? 'أضف للمقارنة' : 'Add to compare')
                      }
                      title={selectedCompare.length >= 3 && !selectedCompare.includes(hospital.id)
                        ? (isRtl ? 'الحد الأقصى للمقارنة ٣ مستشفيات' : 'Max 3 hospitals can be compared')
                        : undefined}
                      className={`inline-flex h-8 w-8 items-center justify-center rounded-md border transition-colors cursor-pointer ${
                        selectedCompare.includes(hospital.id)
                          ? 'border-[#1B4332] bg-[#1B4332] text-white'
                          : 'border-[#1B4332]/8 text-[#5D6B64] hover:border-[#1B4332]'
                      }`}
                    >
                      <Scale className="h-3.5 w-3.5" />
                    </button>

                    <a
                      href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(isRtl ? `مرحباً علاج في كيرلا، أود الاستفسار عن العلاج في: ${name}` : `Hello TreatInKerala, I would like an estimate for treatment at: ${name}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 transition-colors hover:decoration-[#1B4332]"
                    >
                      {isRtl ? 'واتساب' : 'WhatsApp'}
                    </a>
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="mt-8 max-w-xl space-y-4 border-y border-dotted border-[#1B4332]/25 py-12">
            <h2 className="type-h3">
              {isRtl ? 'لم نعثر على مستشفيات مطابقة' : 'No hospitals match'}
            </h2>
            <p className="text-sm leading-relaxed text-[#4A5C52]">
              {isRtl
                ? 'جرّب تخصصاً أو مدينة أخرى، أو أعد ضبط البحث.'
                : 'Try another specialty or city, or reset the search.'}
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setActiveType('all');
              }}
              className="cursor-pointer text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 hover:decoration-[#1B4332]"
            >
              {isRtl ? 'إعادة ضبط البحث' : 'Reset filters'}
            </button>
          </div>
        )}

        {/* One action */}
        <div className="mt-16 max-w-3xl space-y-5 border-t border-dotted border-[#1B4332]/25 pt-10">
          <h2 className="type-title">
            {isRtl ? 'تحتاج مساعدة في الاختيار؟' : 'Need help choosing?'}
          </h2>
          <p className="max-w-xl text-base leading-relaxed text-[#4A5C52]">
            {isRtl
              ? 'أرسل تقاريرك ونرشح لك المستشفى والمدينة المناسبين.'
              : 'Send your reports and we will suggest a hospital and city.'}
          </p>
          <ContactCta
            locale={locale}
            tone="light"
            topic="Hospitals: Talk to a Coordinator"
            waMessage={isRtl
              ? 'مرحباً، أود المساعدة في اختيار مستشفى في كيرلا.'
              : 'Hello, I would like help choosing a hospital in Kerala.'}
          />
        </div>
      </div>

      {/* Compare bar */}
      {selectedCompare.length > 0 && (
        <div className="pointer-events-none fixed inset-x-0 bottom-6 z-50 px-4">
          <div className="pointer-events-auto mx-auto flex max-w-3xl flex-col items-center justify-between gap-4 rounded-2xl bg-[#1B4332] p-4 text-white sm:flex-row sm:px-6">
            <div className="w-full text-start sm:w-auto">
              <p className="text-sm font-semibold">
                {isRtl ? `${selectedCompare.length} من ٣ مستشفيات` : `${selectedCompare.length} of 3 hospitals`}
              </p>
              <p className="max-w-sm truncate text-xs text-white/70">
                {comparedHospitals.map((h) => (isRtl ? h.nameAr : h.nameEn)).join(' · ')}
              </p>
            </div>
            <div className="flex w-full items-center justify-end gap-4 sm:w-auto">
              <button
                type="button"
                onClick={() => setSelectedCompare([])}
                className="cursor-pointer text-xs text-white/70 underline hover:text-white"
              >
                {isRtl ? 'إلغاء' : 'Clear'}
              </button>
              <button
                type="button"
                onClick={() => setIsCompareOpen(true)}
                disabled={selectedCompare.length < 2}
                className="text-sm font-semibold text-white underline underline-offset-4 transition-opacity cursor-pointer hover:decoration-white disabled:opacity-50"
              >
                {isRtl ? 'قارن' : 'Compare'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Compare modal */}
      {isCompareOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/60 p-4 sm:p-6">
          <div
            className="my-auto flex max-h-[90dvh] w-full max-w-5xl flex-col overflow-y-auto rounded-2xl bg-[#FAF7F2]"
            dir={isRtl ? 'rtl' : 'ltr'}
          >
            <div className="sticky top-0 flex items-center justify-between border-b border-dotted border-[#1B4332]/25 bg-[#FAF7F2] px-6 py-5">
              <h2 className="type-h4">
                {isRtl ? 'مقارنة المستشفيات' : 'Compare hospitals'}
              </h2>
              <button
                type="button"
                onClick={() => setIsCompareOpen(false)}
                aria-label={isRtl ? 'إغلاق' : 'Close'}
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#5D6B64] transition-colors hover:text-[#1B4332]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="grid gap-8 p-6 md:grid-cols-3">
              {comparedHospitals.map((h) => {
                const name = isRtl ? h.nameAr : h.nameEn;
                const city = isRtl ? h.cityAr : h.cityEn;
                const specs = isRtl ? h.specialitiesAr : h.specialitiesEn;

                return (
                  <div key={h.id} className="flex flex-col gap-4 border-t border-dotted border-[#1B4332]/25 pt-4">
                    <div className="space-y-1">
                      <span className="eyebrow block">
                        {h.type === 'allopathy'
                          ? (isRtl ? 'طب حديث' : 'Allopathy')
                          : (isRtl ? 'أيورفيدا' : 'Ayurveda')}
                      </span>
                      <h3 className="type-h4">{name}</h3>
                      <p className="text-xs text-[#5D6B64]">{city}</p>
                    </div>

                    <div className="text-sm">
                      <p className="text-xs font-semibold text-[#5D6B64]">
                        {isRtl ? 'الاعتمادات' : 'Accreditations'}
                      </p>
                      <p className="mt-1 leading-relaxed">{h.accreditations.join(' · ')}</p>
                    </div>

                    <div className="text-sm">
                      <p className="text-xs font-semibold text-[#5D6B64]">
                        {isRtl ? 'التخصصات' : 'Specialties'}
                      </p>
                      <p className="mt-1 leading-relaxed">{specs.join(' · ')}</p>
                    </div>

                    <div className="mt-auto flex items-center justify-between gap-4 pt-2">
                      <button
                        type="button"
                        onClick={() => toggleCompare(h.id)}
                        className="cursor-pointer text-xs text-[#5D6B64] underline hover:text-[#1B4332]"
                      >
                        {isRtl ? 'إزالة' : 'Remove'}
                      </button>
                      <a
                        href={`https://wa.me/${SITE_CONFIG.whatsappRaw}?text=${encodeURIComponent(isRtl ? `مرحباً علاج في كيرلا، أود الاستفسار عن العلاج في: ${name}` : `Hello TreatInKerala, I would like an estimate for treatment at: ${name}`)}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm font-semibold text-[#1B4332] underline decoration-[#1B4332]/30 underline-offset-4 hover:decoration-[#1B4332]"
                      >
                        {isRtl ? 'واتساب' : 'WhatsApp'}
                      </a>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
