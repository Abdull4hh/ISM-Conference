/*
  قائمة مؤتمرات الجمعية — المصدر الوحيد لصفحة الواجهة ولحالة كل مؤتمر.
  The single list of the society's conferences. The home page and every
  conference folder read it. To add a conference, copy one { ... } block,
  put it at the top and change its values (steps in README.md).

  slug                اسم مجلد المؤتمر / the conference's folder name
  submissionDeadline  آخر يوم لاستلام البحوث / last day papers are accepted
  start, end          أول وآخر يوم للمؤتمر / first and last day (YYYY-MM-DD)
  image               صورة البطاقة، أو '' إذا لا توجد / card photo, or '' if none
  stats, links        تظهر بعد انتهاء المؤتمر / shown once the conference has ended

  الحالة تتغير وحدها حسب التاريخ (توقيت بغداد):
  open (الاستلام مفتوح) ثم closed (أُغلق الاستلام) ثم ended (يدخل الأرشيف).
*/
window.ISM_CONFERENCES = [
  {
    slug: 'first-international-conference',
    submissionDeadline: '2026-10-01',
    start: '2026-10-21',
    end: '2026-10-22',
    name: {
      ar: 'المؤتمر الدولي الأول',
      en: 'The First International Conference'
    },
    theme: {
      ar: 'الاتجاهات الحديثة في علم الأحياء المجهرية ودورها في مواجهة تحديات الصحة العامة',
      en: 'Modern Trends in Microbiology and Its Role in Addressing Public Health Challenges'
    },
    date: { ar: '21 – 22 تشرين الأول 2026', en: 'October 21 – 22, 2026' },
    venue: { ar: 'بغداد، جامعة آشور', en: 'Ashur University, Baghdad' },
    image: 'https://i0.wp.com/ismiraq.org/wp-content/uploads/2026/10/WhatsApp-Image-2026-10-21-at-22.17.05-1.jpeg?w=1200',
    result: {
      ar: 'اختتم المؤتمر أعماله بنجاح، ونُشرت بحوثه في عدد خاص من مجلة Iraqi Journal of Bioscience and Biomedical، جامعة النهرين.',
      en: 'The conference concluded successfully, and its papers were published in a special issue of the Iraqi Journal of Bioscience and Biomedical, Al-Nahrain University.'
    },
    stats: [
      { n: 20, ar: 'بحثاً منشوراً', en: 'Published papers' },
      { n: 7, ar: 'متحدثون مدعوون', en: 'Invited speakers' },
      { n: 5, ar: 'محاور علمية', en: 'Themes' }
    ],
    links: [
      { ar: 'البحوث المنشورة', en: 'Published papers', page: 'papers.html' },
      { ar: 'صور المؤتمر', en: 'Photos', page: 'index.html#photos' }
    ],
    submitUrl: 'https://edas.info/N35135'
  }
];
