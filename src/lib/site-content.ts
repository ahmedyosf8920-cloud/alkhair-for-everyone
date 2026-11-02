import contactImage from "@/assets/contact.png.asset.json";
import orphanImage from "@/assets/orphan-visit.png.asset.json";
import cashImage from "@/assets/cash-donations.png.asset.json";
import overviewImage from "@/assets/association-overview.png.asset.json";
import storeImage from "@/assets/donation-store.png.asset.json";
import caseImage from "@/assets/case-portal.png.asset.json";
import workImage from "@/assets/work-areas.png.asset.json";
import signImage from "@/assets/association-sign.png.asset.json";
import cartonsImage from "@/assets/cartons-distribution.png.asset.json";
import waterImage from "@/assets/water-housing.png.asset.json";
import cashImage2 from "@/assets/cash-donations-2.png.asset.json";
import volunteerImage from "@/assets/volunteer-portal.png.asset.json";
import hospitalImage from "@/assets/hospital-57357.png.asset.json";
import blanketsImage from "@/assets/blankets.png.asset.json";
import adhiyaImage from "@/assets/adhiya.png.asset.json";
import logoImage from "@/assets/association-logo.jpg.asset.json";

export type SiteImage = { src: string; alt: string };

export const images = {
  logo: logoImage.url,
  contact: { src: contactImage.url, alt: "بطاقة جمعية الخير للجميع للتبرع أو الاستفسار على الرقم 01147270703." },
  overview: { src: overviewImage.url, alt: "تصميم تعريفي لجمعية الخير للجميع يعرض الإطعام والمساعدات العينية والنقدية ووصلات المياه والإعمار والعلاج وتجهيز العرائس ومعارض الملابس." },
  sign: { src: signImage.url, alt: "لافتة جمعية الخير للجميع تعرض مجالات العمل ورقم الهاتف والكاش 01147270703." },
  work: { src: workImage.url, alt: "مجالات عمل جمعية الخير للجميع العشرة، مع رقم التواصل 01147270703." },
  portals: [
    { src: caseImage.url, alt: "بوابة تسجيل الحالات: تقديم طلب المساعدة إلكترونياً، وإرفاق المستندات المطلوبة، ومتابعة طلب سابق." },
    { src: storeImage.url, alt: "متجر التبرعات: اختيار باب الخير، وتسجيل التبرع، ورفع إيصال التحويل، ومتابعة حالة التبرع إلكترونياً." },
    { src: volunteerImage.url, alt: "تسجيل المتطوعين: الانضمام إلى فريق المتطوعين في جمعية الخير للجميع للمساهمة في خدمة المجتمع." },
  ] as SiteImage[],
};

export const workAreas = ["تنمية المجتمع المحلي", "المساعدات الاجتماعية", "الخدمات الصحية", "رعاية الأسرة", "رعاية الطفولة والأمومة", "الخدمات الثقافية والعلمية", "حماية البيئة", "رعاية ذوي الاحتياجات الخاصة والمعاقين", "التنظيم والإدارة", "حماية المستهلك"];

export type Activity = { slug: string; title: string; summary: string; points: string[]; images: SiteImage[]; seoTitle: string; seoDescription: string };

export const activities: Activity[] = [
  { slug: "orphanage-visit", title: "زيارة دار الأيتام.. رحلة أمل", seoTitle: "زيارة دور الأيتام | جمعية الخير للجميع", seoDescription: "زيارات جمعية الخير للجميع لدور الأيتام في بني سويف: دعم نفسي ومعنوي، واحتياجات أساسية، وأنشطة تفاعلية ترسم البسمة.", summary: "من خلال الزيارات الدورية لدار الأيتام، تقدم الجمعية الدعم النفسي والمعنوي للأطفال، وتساهم في توفير احتياجاتهم الأساسية، مع أنشطة تفاعلية تمنحهم لحظات من الفرح والأمل.", points: ["الدعم النفسي والمعنوي للأطفال.", "المساهمة في توفير الاحتياجات الأساسية.", "أنشطة تفاعلية ترسم البسمة."], images: [{ src: orphanImage.url, alt: "زيارة دار الأيتام: متطوع من جمعية الخير للجميع يشارك الأطفال لحظات الفرح، ورقم التبرع 01147270703." }] },
  { slug: "hospital-57357-visit", title: "زيارة مستشفى 57357.. الأمل يستحق الدعم", seoTitle: "زيارة مستشفى 57357 | جمعية الخير للجميع", seoDescription: "جمعية الخير للجميع تقف بجانب أطفال مستشفى 57357 بالدعم النفسي والمعنوي والهدايا الرمزية.", summary: "وراء كل طفل حكاية صبر وبطولة. نظّمت الجمعية زيارة ميدانية لمستشفى 57357 للوقوف بجانب أبطال الأمل ومشاركتهم لحظات الدعم النفسي والمعنوي.", points: ["تقديم الدعم المعنوي بإهداء الألعاب والهدايا الرمزية للأطفال.", "تعزيز التكافل المجتمعي خلف أبطالنا الصغار وعائلاتهم.", "صنع الفارق: كل مساهمة رسالة حب وأمل."], images: [{ src: hospitalImage.url, alt: "زيارة مستشفى 57357: متطوع من جمعية الخير للجميع يهدي طفلة مريضة دباً قطنياً أمام مبنى المستشفى." }] },
  { slug: "housing-water-connections", title: "إعمار ووصلات مياه.. قطرة حياة", seoTitle: "توصيل مياه الشرب وإعمار المنازل | جمعية الخير للجميع", seoDescription: "مساهمة جمعية الخير للجميع في توصيل مياه الشرب النظيفة وإعمار منازل الأسر الأكثر احتياجاً.", summary: "نساهم في توصيل المياه وإعمار احتياجات الأسر الأكثر احتياجاً لتصل المياه النظيفة إلى كل بيت محتاج.", points: ["توفير مياه نظيفة وصحية للأسر المحتاجة.", "دعم المجتمعات المستحقة وتخفيف المعاناة.", "إحداث أثر مستدام وتحسين جودة الحياة."], images: [{ src: waterImage.url, alt: "إعمار ووصلات مياه: منزل قيد الإعمار ويد تتلقى مياه الشرب من صنبور." }] },
  { slug: "in-kind-donations", title: "التبرعات العينية.. خير يصل إلى البيوت", seoTitle: "التبرعات العينية | جمعية الخير للجميع", seoDescription: "تستقبل جمعية الخير للجميع التبرعات العينية من ملابس وأغطية ومواد غذائية ومستلزمات منزلية وتوصلها لمستحقيها.", summary: "نستقبل التبرعات العينية ونوصلها لمستحقيها بكل شفافية وأمانة. فالعطاء ليس بحجمه ولكن بأثره.", points: ["الملابس والأغطية.", "المواد الغذائية والمؤونة.", "المستلزمات والأدوات المنزلية."], images: [] },
  { slug: "cash-donations", title: "التبرعات النقدية.. ساهم بما تستطيع", seoTitle: "التبرعات النقدية | جمعية الخير للجميع", seoDescription: "تبرع نقدياً لجمعية الخير للجميع عبر محفظة الكاش على الرقم 01147270703 لمساعدة الأسر المحتاجة.", summary: "بمساهمتك تكون سبباً في مساعدة أسرة أو تفريج كرب محتاج. مهما كان مبلغ تبرعك، له أثر طيب.", points: ["يداً بيد نصنع فرقاً."], images: [{ src: cashImage.url, alt: "دعوة للتبرعات النقدية لجمعية الخير للجميع مع صندوق تبرعات ورقم التواصل 01147270703." }, { src: cashImage2.url, alt: "تبرعات نقدية: يد تضع ورقة مئة جنيه في صندوق التبرعات." }] },
  { slug: "food-cartons", title: "توزيع كراتين الخير.. الخير في كل بيت", seoTitle: "توزيع كراتين المواد الغذائية | جمعية الخير للجميع", seoDescription: "توزيع جمعية الخير للجميع كراتين المواد الغذائية على الأسر الأولى بالرعاية في بني سويف.", summary: "نوفّر ونوزّع كراتين المواد الغذائية على الأسر الأولى بالرعاية لتخفيف الأعباء وإدخال الطمأنينة إلى بيوتهم.", points: ["كن شريكاً في الخير وساهم في تجهيز كرتونة لأسرة محتاجة."], images: [{ src: cartonsImage.url, alt: "توزيع الكراتين: متطوع يسلم كرتونة مواد غذائية لسيدة مسنة." }] },
  { slug: "blankets", title: "توزيع البطاطين.. دفء في شتاء بارد", seoTitle: "توزيع البطاطين | جمعية الخير للجميع", seoDescription: "ساهم مع جمعية الخير للجميع في توزيع البطاطين والأغطية على الأسر المحتاجة في الشتاء.", summary: "ضمن التبرعات العينية، تساهم الجمعية في إيصال البطاطين والأغطية إلى الأسر المحتاجة لتخفيف برد الشتاء.", points: ["البطاطين والأغطية من أبواب التبرع العيني."], images: [{ src: blanketsImage.url, alt: "توزيع البطاطين: مجموعة بطاطين ملونة ضمن التبرعات العينية، دفء في شتاء بارد." }] },
  { slug: "adhiya-meat-distribution", title: "ذبح الأضحية وتوزيع اللحوم.. أضحيتك فرحة لغيرك", seoTitle: "توزيع لحوم الأضاحي | جمعية الخير للجميع", seoDescription: "شارك في مشروع الأضاحي مع جمعية الخير للجميع لإيصال اللحوم إلى الأسر المستحقة في العيد.", summary: "شارك في مشروع الأضاحي وساهم في إيصال اللحوم إلى الأسر المستحقة حتى تعم فرحة العيد.", points: ["اجعل لأضحيتك أثراً طيباً في حياة الآخرين."], images: [{ src: adhiyaImage.url, alt: "ذبح الأضحية وتوزيع اللحوم: خروف ولحوم طازجة، فرحة العيد لكل محتاج." }] },
];

export type Article = { slug: string; title: string; summary: string; image?: SiteImage; related: string[] };

export const articles: Article[] = [
  { slug: "orphanage-visit-journey-of-hope", title: "زيارة دار الأيتام.. رحلة أمل تسعد قلوبهم وترسم البسمة", summary: "من خلال الزيارات الدورية لدار الأيتام، تقدم الجمعية الدعم النفسي والمعنوي للأطفال، وتساهم في توفير احتياجاتهم الأساسية. وتمنحهم الأنشطة التفاعلية والمشاركة لحظات من الفرح والأمل وترسم البسمة على وجوههم.", image: activities[0]!.images[0]!, related: ["orphanage-visit"] },
  { slug: "empowering-people-of-determination", title: "تمكين ذوي الهمم والأسر الأكثر احتياجاً ببني سويف", summary: "تسعى الجمعية إلى تمكين ذوي الهمم والأسر الأكثر احتياجاً في بني سويف عبر كفالة الأسرة، والمساهمة في توفير الأجهزة التعويضية والدعم الطبي، بما يخفف الأعباء ويعزز الرعاية والحياة الكريمة.", related: ["cash-donations", "in-kind-donations"] },
];
