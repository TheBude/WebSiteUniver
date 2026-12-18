/**
 * Fakultet, institut va kafedra sahifalarini InnerPage tushunadigan ko'rinishga keltiradi.
 * Ma'lumotning o'zi (samduStructureData.js) katta bo'lgani uchun alohida chunk sifatida
 * faqat kerak bo'lganda yuklanadi; bu yerda esa faqat kalitlar (nomlar) ishlatiladi.
 */
import { structureKeys } from './samduStructureKeys';

const keyMap = new Map(structureKeys.map((key) => [key.toLowerCase(), key]));

export function findStructureKey(label) {
  if (typeof label !== 'string') return null;
  return keyMap.get(label.trim().toLowerCase()) || null;
}

export function isStructureLabel(label) {
  return findStructureKey(label) !== null;
}

const CATEGORY = {
  faculty: { uz: 'Fakultet', ru: 'Факультет', en: 'Faculty' },
  institute: { uz: 'Institut', ru: 'Институт', en: 'Institute' },
  list: { uz: 'Kafedralar', ru: 'Кафедры', en: 'Departments' },
  department: { uz: 'Kafedra', ru: 'Кафедра', en: 'Department' },
};

const LABELS = {
  departments: { uz: 'Kafedralar', ru: 'Кафедры', en: 'Departments' },
  head: { uz: 'Kafedra mudiri', ru: 'Заведующий кафедрой', en: 'Head of department' },
  members: { uz: 'Kafedra a’zolari', ru: 'Сотрудники кафедры', en: 'Department members' },
  parent: { uz: 'Tegishli bo‘lim', ru: 'Относится к', en: 'Part of' },
  noContent: {
    uz: 'Bu bo‘lim bo‘yicha batafsil ma’lumot rasmiy saytda joylashtirilgan.',
    qr: 'Bul bólim boyınsha tolıq maǵlıwmat rásmiy saytta jaylastırılǵan.',
    ru: 'Подробная информация по этому разделу размещена на официальном сайте.',
    en: 'Detailed information for this section is published on the official website.',
  },
  source: {
    uz: 'Rasmiy saytda ochish (samdu.uz)',
    qr: 'Rásmiy saytta ashıw (samdu.uz)',
    ru: 'Открыть на официальном сайте (samdu.uz)',
    en: 'Open on the official website (samdu.uz)',
  },
};

const pick = (obj, lang) => (obj ? obj[lang] || obj.uz : undefined);

export function formatStructurePage(entry, key, lang) {
  if (!entry) return null;
  const l = ['uz', 'ru', 'en'].includes(lang) ? lang : 'uz';
  const sections = (pick(entry.sections, l) || []).map((sec) => ({
    title: sec.title,
    paragraphs: sec.paragraphs,
    items: sec.items,
  }));

  const facts = [];
  if (entry.kind === 'department') {
    const head = pick(entry.head, l);
    if (head) facts.push({ label: LABELS.head[l], value: head });
    const members = pick(entry.members, l);
    if (members && members.length > 0) sections.push({ title: LABELS.members[l], items: members });
  } else {
    facts.push(...(pick(entry.facts, l) || []));
  }

  const relatedLinks = [];
  if (entry.departments && entry.departments.length > 0) {
    relatedLinks.push({
      title: LABELS.departments[l],
      items: entry.departments.map((dept) => ({
        label: (dept.title && (dept.title[l] || dept.title.uz)) || dept.key,
        hash: dept.hasPage ? dept.key : null,
      })),
    });
  }
  if (entry.kind === 'department' && entry.parentKey) {
    relatedLinks.push({
      title: LABELS.parent[l],
      items: [{ label: entry.parentKey, hash: entry.parentKey }],
    });
  }

  const paragraphs = pick(entry.paragraphs, l) || [];
  const hasContent = paragraphs.length > 0 || sections.length > 0 || relatedLinks.length > 0 || facts.length > 0;

  return {
    id: entry.slug,
    title: (entry.title && (entry.title[l] || entry.title.uz)) || key,
    category: CATEGORY[entry.kind]?.[l] || CATEGORY.department[l],
    lead: pick(entry.lead, l),
    paragraphs: hasContent ? paragraphs : [LABELS.noContent[l]],
    facts,
    sections,
    relatedLinks,
    officialLink: { url: (entry.source && (entry.source[l] || entry.source.uz)) || 'https://www.samdu.uz', label: LABELS.source[l] },
    contact: {
      address: '140104, Samarqand shahri, Universitet xiyoboni, 15-uy',
      phone: '+998 (66) 240-38-40',
      email: 'devonxona@samdu.uz',
    },
    rawKey: key,
  };
}
