/**
 * Samarqand davlat universiteti (SamDU) rasmiy sahifalari va bo'limlarining
 * haqiqiy, faktik va to'liq 4 tilli (uz, qr, ru, en) ma'lumotlar bazasi.
 */
import { sidebarNavigation } from './sidebarData';

export const samduMajorPages = {
  'Universitet': {
    id: 'universitet',
    category: {
      uz: 'Umumiy ma’lumot',
      qr: 'Ulıwma maǵlıwmat',
      ru: 'Общая информация',
      en: 'General Information',
    },
    title: {
      uz: 'Sharof Rashidov nomidagi Samarqand davlat universiteti',
      qr: 'Sharof Rashidov atındaǵı Samarqand mámleketlik universiteti',
      ru: 'Самаркандский государственный университет имени Шарофа Рашидова',
      en: 'Samarkand State University named after Sharof Rashidov',
    },
    image: 'https://www.samdu.uz/upload/images/685a00c356e09-685a00c356e0a-685a00c356e0b-685a00c356e0c.jpg',
    lead: {
      uz: 'Samarqand davlat universiteti — O‘zbekiston Respublikasining eng qadimiy va nufuzli oliy ta’lim hamda ilmiy-tadqiqot markazlaridan biridir.',
      qr: 'Samarqand mámleketlik universiteti — Ózbekstan Respublikasınıń eń áyyemgi hám abıraylı joqarı bilimlendiriw hám ilimiy-izertlew oraylarınıń biridir.',
      ru: 'Самаркандский государственный университет — один из старейших и наиболее авторитетных центров высшего образования и научных исследований Республики Узбекистан.',
      en: 'Samarkand State University is one of the oldest and most prestigious centers of higher education and scientific research in the Republic of Uzbekistan.',
    },
    paragraphs: {
      uz: [
        'Samarqand davlat universiteti o‘zining ko‘p asrlik tarixiy an’analariga ega. Universitet poydevori 1420-yilda Mirzo Ulug‘bek madrasasi tashkil etilishi bilan boshlangan bo‘lib, 1927-yilda Oliy pedagogika instituti sifatida zamonaviy universitet shaklida qayta ochilgan.',
        'Bugungi kunda universitetda 35 000 dan ortiq talabalar tahsil olmoqda. Universitet tarkibida 14 ta fakultet, 8 ta ixtisoslashtirilgan ilmiy-tadqiqot instituti hamda 65 dan ziyod kafedralar faoliyat ko‘rsatmoqda.',
        'SamDU jahonning 60 dan ortiq davlatlaridagi 200 dan ziyod yetakchi universitetlar va xalqaro tashkilotlar bilan ilmiy-akademik hamkorlikni yo‘lga qo‘ygan. QS World University Rankings xalqaro reytingida TOP-500 qatoridan o‘rin olgan hamda QS Stars bo‘yicha 5 yulduzli universitet maqomiga ega.',
      ],
      qr: [
        'Samarqand mámleketlik universiteti óziniń kóp ásirlik tariyxıy dástúrlerine iye. Universitet tiykarı 1420-jılda Mirzo Uluǵbek medresesi shólkemlestiriliwi menen baslanǵan bolıp, 1927-jılda Joqarı pedagogika institutı sıpatında zamanagóy universitet kórinisinde qayta ashılǵan.',
        'Búgingi kúnde universitette 35 000 nan aslam studentler tálim almaqta. Universitet quramında 14 fakultet, 8 qánigelestirilgen ilimiy-izertlew institutı hám 65 ten aslam kafedralar xızmet kórsetpekte.',
        'SamDU dúnyanıń 60 tan aslam mámleketindegi 200 den aslam jetekshi universitetler hám xalıqaralıq shólkemler menen ilimiy-akademiyalıq sheriklikti jolǵa qoyǵan. QS World University Rankings xalıqaralıq reytinginde TOP-500 qatarınan orın alǵan hám QS Stars boyınsha 5 juldızlı universitet maqamına iye.',
      ],
      ru: [
        'Самаркандский государственный университет имеет многовековые исторические традиции. Фундамент университета был заложен в 1420 году с основанием медресе Мирзо Улугбека, а в 1927 году он был воссоздан как современный вуз — Высший педагогический институт.',
        'Сегодня в университете обучается более 35 000 студентов. В структуре университета действуют 14 факультетов, 8 специализированных научно-исследовательских институтов и более 65 кафедр.',
        'СамГУ установил научно-академическое сотрудничество с более чем 200 ведущими университетами и международными организациями из 60 стран мира. В международном рейтинге QS World University Rankings вуз входит в ТОП-500 и удостоен 5 звезд по системе QS Stars.',
      ],
      en: [
        'Samarkand State University boasts centuries-old historical traditions. The university roots trace back to 1420 with the founding of Mirzo Ulugh Beg Madrasah, and in 1927 it was reconstituted as the Higher Pedagogical Institute, laying the ground for the modern university.',
        'Today, more than 35,000 students pursue their degrees at the university. SamSU houses 14 faculties, 8 specialized research institutes, and over 65 academic departments.',
        'SamSU has established academic and scientific partnerships with over 200 leading universities and international organizations across 60 countries. It is ranked among the TOP-500 in the QS World University Rankings and has attained a 5-star rating in QS Stars.',
      ],
    },
    facts: [
      { label: { uz: 'Tashkil etilgan yili', qr: 'Shólkemlestirilgen jılı', ru: 'Год основания', en: 'Year Founded' }, value: { uz: '1420 / 1927', qr: '1420 / 1927', ru: '1420 / 1927', en: '1420 / 1927' } },
      { label: { uz: 'Talabalar soni', qr: 'Studentler sanı', ru: 'Число студентов', en: 'Total Students' }, value: { uz: '35 000+', qr: '35 000+', ru: '35 000+', en: '35,000+' } },
      { label: { uz: 'Fakultetlar va institutlar', qr: 'Fakultetler hám institutlar', ru: 'Факультеты и институты', en: 'Faculties & Institutes' }, value: { uz: '14 fakultet, 8 institut', qr: '14 fakultet, 8 institut', ru: '14 факультетов, 8 институтов', en: '14 faculties, 8 institutes' } },
      { label: { uz: 'Xalqaro e’tirof', qr: 'Xalıqaralıq tán alınıw', ru: 'Международный статус', en: 'Global Recognition' }, value: { uz: 'QS TOP-500, QS 5 Stars', qr: 'QS TOP-500, QS 5 Stars', ru: 'QS TOP-500, QS 5 Stars', en: 'QS TOP-500, QS 5 Stars' } },
    ],
    contact: {
      address: '140104, Samarqand shahri, Universitet xiyoboni, 15-uy',
      phone: '+998 (66) 240-38-40',
      email: 'devonxona@samdu.uz',
    },
  },

  'Universitet tarixi': {
    id: 'universitet-tarixi',
    category: {
      uz: 'Tarixiy meros',
      qr: 'Tariyxıy miyras',
      ru: 'Историческое наследие',
      en: 'Historical Heritage',
    },
    title: {
      uz: 'Samarqand davlat universiteti tarixi',
      qr: 'Samarqand mámleketlik universiteti tarıyxı',
      ru: 'История Самаркандского государственного университета',
      en: 'History of Samarkand State University',
    },
    image: 'https://www.samdu.uz/upload/images/690989c4ce9be-690989c4ce9bf-690989c4ce9c0-690989c4ce9c1.jpg',
    lead: {
      uz: 'Samarqand davlat universiteti Markaziy Osiyodagi eng qadimiy va boy ma’rifiy merosga ega ta’lim dargohidir.',
      qr: 'Samarqand mámleketlik universiteti Oraylıq Aziyadaǵı eń áyyemgi hám bay aǵartıwshılıq miyrasına iye bilimlendiriw orayı esaplanadı.',
      ru: 'Самаркандский государственный университет является одним из старейших образовательных центров Центральной Азии с богатейшим просветительским наследием.',
      en: 'Samarkand State University is one of the oldest educational institutions in Central Asia with a rich intellectual heritage.',
    },
    paragraphs: {
      uz: [
        'Samarqand davlat universitetining ildizlari 1420-yilda buyuk astronom va davlat arbobi Mirzo Ulug‘bek tomonidan asos solingan madrasaga borib taqaladi. Bu yerda Qozizoda Rumiy, G‘iyosiddin Jamshid Koshiy, Ali Qushchi kabi jahon fani rivojiga ulkan hissa qo‘shgan allomalar saboq bergan.',
        '1927-yil 22-yanvarda O‘zbekiston Oliy pedagogika instituti sifatida zamonaviy oliy ta’lim muassasasi faoliyati yo‘lga qo‘yildi. 1930-yilda institut O‘zbekiston Davlat pedagogika akademiyasiga, 1933-yilda esa O‘zbekiston Davlat universitetiga aylantirildi.',
        'Universitet 1960-yilda Samarqand davlat universiteti deb nomlandi. Universitetga davlat va jamoat arbobi, yozuvchi Sharof Rashidov nomi berilgan.',
        'Hozirgi kunda universitet o‘zining ilmiy maktablari — matematika, nazariy fizika, optika va lazer fizikasi, biokimyo, o‘simliklar fiziologiyasi, arxeologiya va o‘zbek filologiyasi bilan xalqaro maydonda munosib e’tirofga sazovor bo‘lmoqda.',
      ],
      qr: [
        'Samarqand mámleketlik universitetiniń tamırları 1420-jılda ullı astronom hám mámleketlik ǵayratker Mirzo Uluǵbek tárepinen tiykarı salınǵan medresege barıp taqaladı.',
        '1927-jıl 22-yanvarda Ózbekstan Joqarı pedagogika institutı sıpatında zamanagóy joqarı oqıw ornı xızmeti jolǵa qoyıldı. 1933-jılda bolsa Ózbekstan Mámleketlik universitetine aylandırıldı.',
        'Universitetke mámleketlik hám jámiyetlik ǵayratker, jazıwshı Sharof Rashidov atı berilgen.',
        'Házirgi kúnde universitet óziniń ilimiy mektepleri — matematika, optika, bioximiya, arxeologiya hám filologiya tarawlarında xalıqaralıq maydanda joqarı bahalanbaqta.',
      ],
      ru: [
        'Исторические истоки Самаркандского государственного университета восходят к медресе, основанному в 1420 году великим астрономом и правителем Мирзо Улугбеком.',
        '22 января 1927 года был основан Узбекский высший педагогический институт. В 1930 году он преобразован в Узбекскую государственную педагогическую академию, а в 1933 году — в Узбекский государственный университет.',
        'В 1960 году вуз получил наименование Самаркандский государственный университет. Университету присвоено имя видного государственного деятеля и писателя Шарофа Рашидова.',
        'Сегодня научные школы СамГУ в области математики, оптики, лазерной физики, биохимии, археологии и филологии широко известны мировому научному сообществу.',
      ],
      en: [
        'The origins of Samarkand State University date back to 1420 with the establishment of the Ulugh Beg Madrasah by the great astronomer and ruler Mirzo Ulugh Beg.',
        'On January 22, 1927, the Uzbek Higher Pedagogical Institute commenced operations. In 1933, it was reorganized into the Uzbek State University.',
        'In 1960, it was designated as Samarkand State University, and later named in honor of prominent statesman and author Sharof Rashidov.',
        'Today, SamSU scientific schools in mathematics, theoretical physics, laser optics, biochemistry, archaeology, and philology enjoy high international esteem.',
      ],
    },
    facts: [
      { label: { uz: 'Tarixiy asos', qr: 'Tariyxıy tiykar', ru: 'Исторический базис', en: 'Historical Basis' }, value: { uz: '1420-yil Mirzo Ulug‘bek madrasasi', qr: '1420-jıl Mirzo Uluǵbek medresesi', ru: 'Медресе Улугбека 1420 г.', en: '1420 Ulugh Beg Madrasah' } },
      { label: { uz: 'Zamonaviy qayta tiklanish', qr: 'Zamanagóy qayta tikleniwi', ru: 'Современное возрождение', en: 'Modern Re-establishment' }, value: { uz: '1927-yil 22-yanvar', qr: '1927-jıl 22-yanvar', ru: '22 января 1927 года', en: 'January 22, 1927' } },
      { label: { uz: 'Universitet maqomi', qr: 'Universitet maqamı', ru: 'Статус университета', en: 'University Status' }, value: { uz: '1933-yildan buyon', qr: '1933-jıldan berli', ru: 'С 1933 года', en: 'Since 1933' } },
      { label: { uz: 'Nomi', qr: 'Ataması', ru: 'Имя', en: 'Named After' }, value: { uz: 'Sharof Rashidov', qr: 'Sharof Rashidov', ru: 'Шароф Рашидов', en: 'Sharof Rashidov' } },
    ],
  },

  'Universitet nizomi': {
    id: 'universitet-nizomi',
    category: {
      uz: 'Me’yoriy hujjatlar',
      qr: 'Normativ hújjetler',
      ru: 'Нормативные документы',
      en: 'Regulatory Documents',
    },
    title: {
      uz: 'Samarqand davlat universiteti nizomi',
      qr: 'Samarqand mámleketlik universiteti nızamı',
      ru: 'Устав Самаркандского государственного университета',
      en: 'Charter of Samarkand State University',
    },
    image: 'https://www.samdu.uz/upload/images/691852b79a89f-691852b79a8a0-691852b79a8a1-691852b79a8a2.png',
    lead: {
      uz: 'Universitet nizomi — SamDU faoliyatining huquqiy asosi, boshqaruv tamoyillari va vazifalarini belgilovchi asosiy ta’sis hujjati.',
      qr: 'Universitet nızamı — SamDU iskerliginiń huqıqıy tiykarı, basqarıw principleri hám wazıypaların belgilewshi tiykarǵı hújjet.',
      ru: 'Устав университета — основополагающий учредительный документ, определяющий правовые основы, принципы управления и задачи СамГУ.',
      en: 'The University Charter is the primary governing document establishing the legal status, governance principles, and missions of SamSU.',
    },
    paragraphs: {
      uz: [
        'Sharof Rashidov nomidagi Samarqand davlat universiteti Nizomi O‘zbekiston Respublikasining “Ta’lim to‘g‘risida”gi Qonuni, Oliy ta’lim, fan va innovatsiyalar vazirligi me’yoriy-huquqiy hujjatlari hamda O‘zbekiston Respublikasi Prezidentining qarorlariga muvofiq tasdiqlangan.',
        'Nizomga ko‘ra, universitetning bosh maqsadi — yuqori malakali, raqobatbardosh mutaxassislar tayyorlash, fundamental va amaliy ilmiy tadqiqotlarni rivojlantirish, milliy va umuminsoniy qadriyatlarni yoshlar ongiga singdirishdan iborat.',
        'Universitet akademik mustaqillik, ilmiy izlanishlar erkinligi va shaffoflik tamoyillari asosida faoliyat yuritadi.',
      ],
      qr: [
        'Samarqand mámleketlik universiteti Nızamı Ózbekstan Respublikasınıń «Bilimlendiriw haqqında»ǵı Nızamı tiykarında tastıyıqlanǵan.',
        'Nızamǵa muwapıq, universitet tiykarǵı maqseti — joqarı mamanlıqqa iye, básekige shıdamlı qánigelerdi tayarlaw hám ilimiy izertlewlerdi rawajlandırıwdan ibarat.',
      ],
      ru: [
        'Устав Самаркандского государственного университета утвержден в соответствии с Законом Республики Узбекистан «Об образовании» и нормативно-правовыми актами профильного министерства.',
        'Основная цель университета — подготовка высококвалифицированных, конкурентоспособных специалистов, развитие фундаментальных и прикладных научных исследований.',
      ],
      en: [
        'The Charter of Samarkand State University is approved in accordance with the Law of the Republic of Uzbekistan "On Education" and state higher education regulations.',
        'The primary mission is the training of highly qualified, globally competitive specialists and advancing fundamental and applied scientific research.',
      ],
    },
    facts: [
      { label: { uz: 'Tasdiqlangan organ', qr: 'Tastıyıqlaǵan organ', ru: 'Утверждающий орган', en: 'Approving Body' }, value: { uz: 'Oliy ta’lim, fan va innovatsiyalar vazirligi', qr: 'Joqarı bilimlendiriw ministrligi', ru: 'Министерство высшего образования', en: 'Ministry of Higher Education' } },
      { label: { uz: 'Huquqiy maqomi', qr: 'Huqıqıy maqamı', ru: 'Правовой статус', en: 'Legal Status' }, value: { uz: 'Davlat oliy ta’lim muassasasi', qr: 'Mámleketlik joqarı oqıw ornı', ru: 'Государственное высшее образовательное учреждение', en: 'State Higher Educational Institution' } },
    ],
  },

  'Universitet tuzilmasi': {
    id: 'universitet-tuzilmasi',
    category: {
      uz: 'Tashkiliy tuzilma',
      qr: 'Shólkemlestiriw dúzilisi',
      ru: 'Организационная структура',
      en: 'Organizational Structure',
    },
    title: {
      uz: 'Samarqand davlat universiteti tashkiliy tuzilmasi',
      qr: 'Samarqand mámleketlik universiteti shólkemlestiriw dúzilisi',
      ru: 'Организационная структура Самаркандского государственного университета',
      en: 'Organizational Structure of Samarkand State University',
    },
    image: 'https://www.samdu.uz/upload/images/685a00c356e09-685a00c356e0a-685a00c356e0b-685a00c356e0c.jpg',
    lead: {
      uz: 'SamDU tuzilmasi rektorat, ilmiy-tadqiqot institutlari, fakultetlar, kafedralar, ilmiy markazlar va ma’muriy boshqarmalarni o‘z ichiga oladi.',
      qr: 'SamDU dúzilisi rektorat, ilimiy-izertlew institutları, fakultetler, kafedralar, ilimiy oraylar hám basqarmalardı óz ishine aladı.',
      ru: 'Структура СамГУ включает ректорат, научно-исследовательские институты, факультеты, кафедры, научные центры и административные управления.',
      en: 'The organizational structure of SamSU encompasses the rectorate, research institutes, faculties, departments, research centers, and administrative divisions.',
    },
    paragraphs: {
      uz: [
        'Universitet boshqaruvi Universitet Kengashi hamda rektor boshchiligidagi rektorat jamoasi tomonidan amalga oshiriladi.',
        'Universitet tarkibida 8 ta zamonaviy institut tashkil etilgan: Yadro texnologiyalari, Sun’iy intellekt va raqamli texnologiyalar, Agrobiotexnologiyalar va oziq-ovqat xavfsizligi, Muhandislik fizikasi, Turkologiya, Inson resurslari, Biokimyo hamda Markaziy Osiyo xalqlari tillari va madaniyati institutlari.',
        'Shuningdek, 14 ta nufuzli fakultet va 65 dan ortiq ixtisoslashtirilgan kafedralar bakalavriat va magistratura yo‘nalishlarida ta’lim beradi.',
      ],
      qr: [
        'Universitet basqarıwı Universitet Keńesi hám rektorat tárepinen ámelge asırıladı.',
        'Universitet quramında 8 zamanagóy institut, 14 fakultet hám 65 ten aslam kafedra xızmet kórsetpekte.',
      ],
      ru: [
        'Управление университетом осуществляется Ученым советом и ректоратом во главе с ректором.',
        'В структуре университета функционируют 8 современных научно-исследовательских институтов, 14 факультетов и более 65 кафедр.',
      ],
      en: [
        'University governance is exercised by the University Senate and the Rectorate headed by the Rector.',
        'The university incorporates 8 advanced research institutes, 14 faculties, and over 65 academic departments.',
      ],
    },
    facts: [
      { label: { uz: 'Institutlar soni', qr: 'Institutlar sanı', ru: 'Институты', en: 'Institutes' }, value: { uz: '8 ta institut', qr: '8 institut', ru: '8 институтов', en: '8 institutes' } },
      { label: { uz: 'Fakultetlar soni', qr: 'Fakultetler sanı', ru: 'Факультеты', en: 'Faculties' }, value: { uz: '14 ta fakultet', qr: '14 fakultet', ru: '14 факультетов', en: '14 faculties' } },
      { label: { uz: 'Kafedralar soni', qr: 'Kafedralar sanı', ru: 'Кафедры', en: 'Departments' }, value: { uz: '65+ kafedra', qr: '65+ kafedra', ru: '65+ кафедр', en: '65+ departments' } },
    ],
  },

  'Rekvizitlar': {
    id: 'rekvizitlar',
    category: {
      uz: 'Rasmiy ma’lumotlar',
      qr: 'Rasmiy maǵlıwmatlar',
      ru: 'Официальные реквизиты',
      en: 'Official Details',
    },
    title: {
      uz: 'Universitet rekvizitlari va to‘lov ma’lumotlari',
      qr: 'Universitet rekvizitleri hám tólew maǵlıwmatları',
      ru: 'Реквизиты университета и платежные данные',
      en: 'University Details and Payment Credentials',
    },
    image: 'https://www.samdu.uz/upload/images/685a00c356e09-685a00c356e0a-685a00c356e0b-685a00c356e0c.jpg',
    lead: {
      uz: 'Sharof Rashidov nomidagi Samarqand davlat universitetining rasmiy yuridik va bank rekvizitlari.',
      qr: 'Sharof Rashidov atındaǵı Samarqand mámleketlik universitetiniń rasmiy yuridikalıq hám bank rekvizitleri.',
      ru: 'Официальные юридические и банковские реквизиты Самаркандского государственного университета.',
      en: 'Official legal and banking credentials of Samarkand State University named after Sharof Rashidov.',
    },
    paragraphs: {
      uz: [
        'Tashkilot to‘liq nomi: Sharof Rashidov nomidagi Samarqand davlat universiteti.',
        'Yuridik manzil: 140104, Samarqand shahri, Universitet xiyoboni, 15-uy.',
        'STIR (INN): 200874221 | IFUT (OKED): 85420.',
        'G‘aznachilik hisob raqami (sh.h.r.): 23402000300100001010 | MFO: 00014.',
        'Bank: O‘zbekiston Respublikasi Iqtisodiyot va moliya vazirligi G‘aznachilik xizmati qo‘mitasi.',
      ],
      qr: [
        'Shólkem tolıq atı: Sharof Rashidov atındaǵı Samarqand mámleketlik universiteti.',
        'Yuridikalıq mánzil: 140104, Samarqand qalası, Universitet xiyabanı, 15-úy.',
        'STIR (INN): 200874221 | MFO: 00014.',
      ],
      ru: [
        'Полное наименование: Самаркандский государственный университет имени Шарофа Рашидова.',
        'Юридический адрес: 140104, г. Самарканд, Университетский бульвар, д. 15.',
        'ИНН: 200874221 | МФО: 00014.',
      ],
      en: [
        'Full Organization Name: Samarkand State University named after Sharof Rashidov.',
        'Legal Address: 15 University Boulevard, Samarkand, 140104, Uzbekistan.',
        'TIN (INN): 200874221 | Bank Code (MFO): 00014.',
      ],
    },
    facts: [
      { label: { uz: 'STIR (INN)', qr: 'STIR (INN)', ru: 'ИНН', en: 'TIN' }, value: { uz: '200874221', qr: '200874221', ru: '200874221', en: '200874221' } },
      { label: { uz: 'MFO', qr: 'MFO', ru: 'МФО', en: 'Bank Code' }, value: { uz: '00014', qr: '00014', ru: '00014', en: '00014' } },
      { label: { uz: 'G‘azna hisobi', qr: 'Ǵáziyne esap beti', ru: 'Казначейский счет', en: 'Treasury Account' }, value: { uz: '23402000300100001010', qr: '23402000300100001010', ru: '23402000300100001010', en: '23402000300100001010' } },
    ],
    contact: {
      address: '140104, Samarqand shahri, Universitet xiyoboni, 15-uy',
      phone: '+998 (66) 240-38-40',
      email: 'devonxona@samdu.uz',
    },
  },

  'Aloqa': {
    id: 'aloqa',
    category: {
      uz: 'Bog‘lanish',
      qr: 'Baylanıs',
      ru: 'Контакты',
      en: 'Contact Us',
    },
    title: {
      uz: 'Universitet bilan bog‘lanish va manzil',
      qr: 'Universitet penen baylanıs hám mánzil',
      ru: 'Контакты и адрес университета',
      en: 'Contact Information and Location',
    },
    image: 'https://www.samdu.uz/upload/images/685a00c356e09-685a00c356e0a-685a00c356e0b-685a00c356e0c.jpg',
    lead: {
      uz: 'Samarqand davlat universiteti ma’muriyati va bo‘limlari bilan bog‘lanish ma’lumotlari.',
      qr: 'Samarqand mámleketlik universiteti administratsiyası hám bólimleri menen baylanıs maǵlıwmatları.',
      ru: 'Контактные данные для связи с администрацией и подразделениями Самаркандского государственного университета.',
      en: 'Contact details for reaching the administration and divisions of Samarkand State University.',
    },
    paragraphs: {
      uz: [
        'Bosh bino: 140104, Samarqand shahri, Universitet xiyoboni, 15-uy.',
        'Ish vaqti: Dushanba – Juma: 09:00 dan 18:00 gacha (Tushlik: 13:00 – 14:00).',
        'Kantselyariya va devonxona: +998 (66) 240-38-40 | Faks: +998 (66) 240-38-41.',
        'Ishonch telefoni: +998 (66) 239-11-40.',
        'Elektron pochta: devonxona@samdu.uz, rector@samdu.uz.',
      ],
      qr: [
        'Bas imarat: 140104, Samarqand qalası, Universitet xiyabanı, 15-úy.',
        'Jumıs waqtı: Dúyshembi – Juma: 09:00 den 18:00 ge shekem.',
        'Baylanıs telefonı: +998 (66) 240-38-40 | Isenim telefonı: +998 (66) 239-11-40.',
      ],
      ru: [
        'Главный корпус: 140104, г. Самарканд, Университетский бульвар, д. 15.',
        'Часы работы: Понедельник – Пятница: с 09:00 до 18:00 (Обед: 13:00 – 14:00).',
        'Телефон канцелярии: +998 (66) 240-38-40 | Факс: +998 (66) 240-38-41.',
        'Телефон доверия: +998 (66) 239-11-40 | E-mail: devonxona@samdu.uz.',
      ],
      en: [
        'Main Campus: 15 University Boulevard, Samarkand, 140104, Uzbekistan.',
        'Working hours: Monday – Friday: 09:00 to 18:00 (Lunch: 13:00 – 14:00).',
        'General Office: +998 (66) 240-38-40 | Fax: +998 (66) 240-38-41.',
        'Helpline: +998 (66) 239-11-40 | E-mail: devonxona@samdu.uz.',
      ],
    },
    facts: [
      { label: { uz: 'Telefon', qr: 'Telefon', ru: 'Телефон', en: 'Phone' }, value: { uz: '+998 (66) 240-38-40', qr: '+998 (66) 240-38-40', ru: '+998 (66) 240-38-40', en: '+998 (66) 240-38-40' } },
      { label: { uz: 'Ishonch telefoni', qr: 'Isenim telefonı', ru: 'Телефон доверия', en: 'Helpline' }, value: { uz: '+998 (66) 239-11-40', qr: '+998 (66) 239-11-40', ru: '+998 (66) 239-11-40', en: '+998 (66) 239-11-40' } },
      { label: { uz: 'E-mail', qr: 'E-mail', ru: 'E-mail', en: 'E-mail' }, value: { uz: 'devonxona@samdu.uz', qr: 'devonxona@samdu.uz', ru: 'devonxona@samdu.uz', en: 'devonxona@samdu.uz' } },
    ],
    contact: {
      address: '140104, Samarqand shahri, Universitet xiyoboni, 15-uy',
      phone: '+998 (66) 240-38-40',
      email: 'devonxona@samdu.uz',
    },
  },

  'Universitet rektori': {
    id: 'universitet-rektori',
    category: {
      uz: 'Rahbariyat',
      qr: 'Basshılıq',
      ru: 'Руководство',
      en: 'Leadership',
    },
    title: {
      uz: 'Universitet rektori: Rustam Ibragimovich Xolmurodov',
      qr: 'Universitet rektorı: Rustam Ibragimovich Xolmurodov',
      ru: 'Ректор университета: Рустам Ибрагимович Халмурадов',
      en: 'University Rector: Rustam Ibragimovich Khalmuradov',
    },
    image: 'https://www.samdu.uz/upload/images/69098ad6aa03f-69098ad6aa040-69098ad6aa041-69098ad6aa042.jpg',
    lead: {
      uz: 'Rustam Ibragimovich Xolmurodov — texnika fanlari doktori, professor, O‘zbekiston Respublikasi fan arbobi, Oliy Majlis Senati a’zosi.',
      qr: 'Rustam Ibragimovich Xolmurodov — texnika ilimleri doktorı, professor, Ózbekstan Respublikası ilim ǵayratkeri, Oliy Majlis Senatı aǵzası.',
      ru: 'Рустам Ибрагимович Халмурадов — доктор технических наук, профессор, Заслуженный деятель науки Республики Узбекистан, член Сената Олий Мажлиса.',
      en: 'Rustam Ibragimovich Khalmuradov — Doctor of Technical Sciences, Professor, Honored Scientist of the Republic of Uzbekistan, Member of the Senate of the Oliy Majlis.',
    },
    paragraphs: {
      uz: [
        'Rustam Xolmurodov rahbarligida Samarqand davlat universiteti tub transformatsiya jarayonlarini boshdan kechirdi. Xalqaro reytinglarda o‘rin egallash, zamonaviy ilmiy laboratoriyalar va 8 ta ixtisoslashtirilgan institutlar tashkil etildi.',
        'AQSh, Yaponiya, Germaniya, Xitoy, Turkiya va boshqa ilg‘or mamlakatlarning yetakchi universitetlari bilan xalqaro qo‘shma ta’lim va ilmiy tadqiqot dasturlari keng yo‘lga qo‘yildi.',
        'Qabul kunlari: Har haftaning chorshanba kuni soat 14:00 dan 17:00 gacha.',
      ],
      qr: [
        'Rustam Xolmurodov basshılıǵında Samarqand mámleketlik universiteti transformaciya basqıshlarınan ótti.',
        'Qabıllaw kúnleri: Hár hápteniń sárshembi kúni saat 14:00 den 17:00 ge shekem.',
      ],
      ru: [
        'Под руководством Рустама Халмурадова Самаркандский государственный университет прошел масштабную модернизацию и международную интеграцию.',
        'Дни приёма граждан: Каждую среду с 14:00 до 17:00.',
      ],
      en: [
        'Under the leadership of Rustam Khalmuradov, Samarkand State University underwent sweeping institutional transformation and global integration.',
        'Reception hours: Every Wednesday from 14:00 to 17:00.',
      ],
    },
    facts: [
      { label: { uz: 'Ilmiy darajasi', qr: 'Ilimiy dárejesi', ru: 'Ученая степень', en: 'Academic Degree' }, value: { uz: 'Texnika fanlari doktori, Professor', qr: 'Texnika ilimleri doktorı, Professor', ru: 'Доктор технических наук, профессор', en: 'D.Sc. in Engineering, Professor' } },
      { label: { uz: 'Unvoni', qr: 'Ataǵı', ru: 'Звание', en: 'Honorary Title' }, value: { uz: 'O‘zbekiston Respublikasi fan arbobi', qr: 'Ózbekstan Respublikası ilim ǵayratkeri', ru: 'Заслуженный деятель науки РУз', en: 'Honored Scientist of Uzbekistan' } },
      { label: { uz: 'Qabul vaqti', qr: 'Qabıllaw waqtı', ru: 'Приёмные часы', en: 'Office Hours' }, value: { uz: 'Chorshanba: 14:00 – 17:00', qr: 'Sárshembi: 14:00 – 17:00', ru: 'Среда: 14:00 – 17:00', en: 'Wednesdays: 14:00 – 17:00' } },
    ],
    contact: {
      address: 'Bosh bino, 2-qavat, Rektorat',
      phone: '+998 (66) 240-38-40',
      email: 'rector@samdu.uz',
    },
  },

  'Stipendiyalar': {
    id: 'talaba_stipendiyalar',
    aliases: [
      'stipendiyalar',
      'talaba_stipendiyalar',
      'talaba-stipendiyalar',
      'talabalar_stipendiyalari',
      'talabalar-stipendiyasi',
      'stipendiya',
      'scholarships',
      'стипендии',
    ],
    category: {
      uz: 'Talabalar ta’minoti',
      qr: 'Studentler támiynatı',
      ru: 'Студенческое обеспечение',
      en: 'Student Support',
    },
    title: {
      uz: 'Talabalar stipendiyalari',
      qr: 'Studentler stipendiyaları',
      ru: 'Стипендии студентов',
      en: 'Student Scholarships',
    },
    image: 'https://www.samdu.uz/upload/images/685a00c356e09-685a00c356e0a-685a00c356e0b-685a00c356e0c.jpg',
    lead: {
      uz: 'Sharof Rashidov nomidagi Samarqand davlat universitetida stipendiya tayinlash o‘quv yilida ikki marotaba o‘tkaziladi va stipendiyalar yakuniy nazorat natijalariga asosan universitet rektorining buyrug‘i bilan tayinlanadi va to‘lanadi.',
      qr: 'Sharof Rashidov atındaǵı Samarqand mámleketlik universitetinde stipendiya tayınlaw oqıw jılında eki mártebe ótkeriledi hám stipendiyalar juwmaqlawshı qadaǵalaw nátiyjelerine tiykarlanıp universitet rektorınıń buyrıǵı menen tayınlanadı hám tólenedi.',
      ru: 'В Самаркандском государственном университете имени Шарофа Рашидова назначение стипендий проводится дважды в учебном году на основании результатов итогового контроля приказом ректора университета.',
      en: 'At Samarkand State University named after Sharof Rashidov, scholarship appointment is conducted twice per academic year based on final assessment results by the rector\'s decree.',
    },
    paragraphs: {
      uz: [
        'Universitetda stipendiya tayinlash o‘quv yilida ikki marotaba o‘tkaziladi va stipendiyalar yakuniy nazorat natijalariga asosan universitet rektorining buyrug‘i bilan tayinlanadi va to‘lanadi.',
        'Stipendiya to‘lovlari belgilangan muddatlarda har oyning dastlabki o‘n kunligida talabalarning shaxsiy bank plastik kartalariga to‘liq hajmda o‘tkazib beriladi.',
      ],
      qr: [
        'Universitetinde stipendiya tayınlaw oqıw jılında eki mártebe ótkeriledi hám juwmaqlawshı qadaǵalaw nátiyjelerine muwapıq rektor buyrıǵı tiykarında tayınlanadı.',
        'Stipendiya tólemleri hár aydıń dáslepki on kúnliginde studentlerdiń plastik kartalarına ótkerip beriledi.',
      ],
      ru: [
        'Назначение стипендий в университете осуществляется дважды в учебном году и производится на основании результатов итогового контроля приказом ректора университета.',
        'Выплата стипендий производится ежемесячно в первой декаде месяца на персональные банковские пластиковые карты студентов.',
      ],
      en: [
        'Scholarships at the university are awarded twice per academic year upon the evaluation of semester final examinations through an official order by the university rector.',
        'Scholarship disbursements are transferred in full each month during the first ten calendar days directly to students’ personal bank cards.',
      ],
    },
    sections: {
      uz: [
        {
          badge: '1-tartib',
          title: 'Davlat granti asosida ta’lim olayotgan talabalar uchun',
          description: 'Davlat granti asosida tahsil olayotgan talabalarga stipendiya tayinlash va to‘lash tartibi quyidagicha:',
          items: [
            'Uzrsiz sabablarga ko‘ra akademik qarzdor bo‘lgan (bir yoki undan ortiq fan bo‘yicha 55 foizdan kam reyting ko‘rsatkichiga ega bo‘lgan) talabalar keyingi o‘quv semestri oyining birinchi kunidan boshlab stipendiya olish huquqidan mahrum qilinadi.',
            'Akademik qarzini belgilangan tartibda bartaraf etgan (tegishli fanlar bo‘yicha 55 va undan ortiq foiz to‘plagan) hamda fanlarni o‘zlashtirish ko‘rsatkichlarida «qoniqarli» baholari (71 balldan kam reyting) 30 foizdan kam bo‘lgan talabalarga stipendiya — qarzni bartaraf etish muddati tugaganidan keyingi oyning birinchi kunidan boshlab, keyingi semestrga qadar bazaviy miqdorda tayinlanadi.',
          ],
        },
        {
          badge: '2-tartib',
          title: 'To‘lov-kontrakt asosida ta’lim olayotgan talabalar uchun',
          description: 'Stipendiyali to‘lov-kontrakt asosida tahsil oluvchi talabalar uchun amaldagi qoidalar:',
          items: [
            'Stipendiyali to‘lov-kontrakt asosida ta’lim olayotgan talabalarga o‘quv semestri yakuni bo‘yicha fanlarni o‘zlashtirish ko‘rsatkichlaridan qat’i nazar (baholariga bog‘liq bo‘lmagan holda), bazaviy miqdordagi stipendiya to‘liq tayinlanadi va muntazam to‘lanadi.',
            'Talaba xohishiga ko‘ra stipendiyasiz shakldagi to‘lov-kontrakt shartnomasini tanlash huquqiga ham ega bo‘ladi.',
          ],
        },
      ],
      qr: [
        {
          badge: '1-tártip',
          title: 'Mámleketlik grant tiykarında tálim alıwshı studentler ushın',
          description: 'Mámleketlik grant tiykarında oqıp atırǵan studentlerge stipendiya tayınlaw shártleri:',
          items: [
            'Sebepsiz jaǵdaylarǵa baylanıslı akademiyalıq qarzdarlıǵı bolǵan (bir yamasa bir neshe pánnen 55% ten kem reyting alǵan) studentler keyingi oqıw semestri ayınıń birinshi kúninen baslap stipendiya alıw huqıqınan ayırıladı.',
            'Akademiyalıq qarzın belgilengen tártipte saplastırǵan (55% hám odan joqarı toplaǵan) hám «qánaatlandırarlı» bahaları 30% ten kem bolǵan studentlerge keyingi semestrge shekem tiykarǵı muǵdarda stipendiya tayınlanadı.',
          ],
        },
        {
          badge: '2-tártip',
          title: 'Tólew-kontrakt tiykarında tálim alıwshı studentler ushın',
          description: 'Kontrakt tiykarında tálim alıwshı studentlerge stipendiya tólew qáǵıydaları:',
          items: [
            'Stipendiyalı tólew-kontrakt tiykarında tálim alıp atırǵan studentlerge oqıw semestri juwmaǵı boyınsha pánlerdi ózlestiriw nátiyjelerinen qátiy názer, tiykarǵı muǵdardagı stipendiya tayınlanadı hám turaqlı tólenedi.',
          ],
        },
      ],
      ru: [
        {
          badge: 'Порядок 1',
          title: 'Для студентов, обучающихся на основе государственного гранта',
          description: 'Условия назначения и выплаты стипендий студентам государственного гранта:',
          items: [
            'Студенты, имеющие по неуважительным причинам академическую задолженность (рейтинговый показатель менее 55% по одному или нескольким предметам), лишаются права на получение стипендии с первого числа месяца следующего учебного семестра.',
            'Студентам, ликвидировавшим академическую задолженность в установленном порядке (набравшим 55% и выше по соответствующим дисциплинам) и имеющим менее 30% оценок «удовлетворительно» (рейтинг менее 71 балла), стипендия назначается в базовом размере с первого числа месяца, следующего за окончанием срока ликвидации задолженности, до следующего семестра.',
          ],
        },
        {
          badge: 'Порядок 2',
          title: 'Для студентов, обучающихся на платно-контрактной основе со стипендией',
          description: 'Условия для студентов платно-контрактной формы обучения:',
          items: [
            'Студентам, обучающимся на платно-контрактной основе со стипендией, независимо от показателей успеваемости по итогам учебного семестра назначается и выплачивается стипендия в установленном базовом размере.',
          ],
        },
      ],
      en: [
        {
          badge: 'Rule 1',
          title: 'For students studying on a state grant',
          description: 'Rules for appointment and payment of state grant scholarships:',
          items: [
            'Students who have an academic deficiency without valid cause (a rating below 55% in one or more subjects) forfeit their entitlement to a scholarship starting from the first day of the following semester month.',
            'Students who eliminate their academic deficiency within the prescribed period (scoring 55% or higher) and whose "satisfactory" marks (below 71 points) constitute less than 30% are awarded the base scholarship from the month following remediation until the next semester.',
          ],
        },
        {
          badge: 'Rule 2',
          title: 'For tuition-contract students with scholarship option',
          description: 'Terms for fee-paying contract students:',
          items: [
            'Students enrolled in tuition-contract programs with stipend eligibility receive the standard base scholarship regardless of their end-of-semester academic grades.',
          ],
        },
      ],
    },
    table: {
      title: {
        uz: 'Samarqand davlat universitetida belgilangan amaldagi oylik stipendiya miqdorlari',
        qr: 'Samarqand mámleketlik universitetinde belgilengen ámeldegi stipendiya muǵdarları',
        ru: 'Действующие размеры ежемесячных стипендий в СамГУ',
        en: 'Current Monthly Scholarship Amounts at Samarkand State University',
      },
      headers: {
        uz: ['T/r', 'Status / Toifa', 'Oylik stipendiya miqdori', 'Tavsif va shartlar'],
        qr: ['T/r', 'Status / Kategoriya', 'Aylıq muǵdarı', 'Belgilenıw tiykarı'],
        ru: ['№', 'Статус / Категория', 'Размер стипендии', 'Основание назначения'],
        en: ['No.', 'Status / Tier', 'Monthly Amount', 'Eligibility Basis'],
      },
      rows: {
        uz: [
          ['1', 'Bazaviy stipendiya', '517 880 so‘m', 'Davlat granti va stipendiyali to‘lov-kontrakt talabalari uchun standart miqdor'],
          ['2', '“A’lochi” talabalar (+20%)', '621 456 so‘m', 'Fanlarni faqat a’lo (86–100 ball) baholarga o‘zlashtirgan talabalar uchun rag‘bat'],
          ['3', '“Nogiron” talabalar (+50%)', '776 820 so‘m', 'I va II guruh nogironligi bo‘lgan talabalar uchun ijtimoiy kafolatlangan to‘lov'],
          ['4', 'Stajor-tadqiqotchi', '5 497 800 so‘m', 'Universitet ilmiy bo‘linmalarining stajor-tadqiqotchi ilmiy xodimlari'],
          ['5', 'Tayanch doktorantura (PhD)', '6 210 435 so‘m', 'Falsafa doktori (PhD) ilmiy darajasi izlanuvchilari uchun to‘lov'],
          ['6', 'Doktorantura (DSc)', '7 934 850 so‘m', 'Fan doktori (DSc) ilmiy darajasi izlanuvchilari uchun davlat to‘lovi'],
        ],
        qr: [
          ['1', 'Tiykarǵı stipendiya', '517 880 so‘m', 'Grant hám kontrakt studentleri ushın standart stavka'],
          ['2', '«A’lo» studentler (+20%)', '621 456 so‘m', 'Barlıq pánlerdi a’loǵa ózlestirgen studentler ushın qosımsha'],
          ['3', '«Mayıplıǵı bolǵan» studentler (+50%)', '776 820 so‘m', 'I hám II topar mayıplıǵı bolǵan studentler ushın sociallıq qosımsha'],
          ['4', 'Stajor-izertlewshi', '5 497 800 so‘m', 'Universitet stajor-izertlewshileri ushın'],
          ['5', 'Tayansh doktorantura (PhD)', '6 210 435 so‘m', 'Filosofiya doktorı (PhD) izertlewshileri ushın'],
          ['6', 'Doktorantura (DSc)', '7 934 850 so‘m', 'Ilim doktorı (DSc) izertlewshileri ushın'],
        ],
        ru: [
          ['1', 'Базовая стипендия', '517 880 сум', 'Стандартная ставка для студентов гранта и контракта'],
          ['2', 'Стипендия «Отличник» (+20%)', '621 456 сум', 'Поощрительная выплата студентам со всеми оценками «отлично»'],
          ['3', 'Студенты с инвалидностью (+50%)', '776 820 сум', 'Социальная надбавка для студентов с инвалидностью I и II групп'],
          ['4', 'Стажер-исследователь', '5 497 800 сум', 'Для стажеров-исследователей научных подразделений СамГУ'],
          ['5', 'Базовая докторантура (PhD)', '6 210 435 сум', 'Для исследователей базовой докторантуры на степень PhD'],
          ['6', 'Докторантура (DSc)', '7 934 850 сум', 'Для докторантов на соискание степени доктора наук DSc'],
        ],
        en: [
          ['1', 'Base Scholarship', '517,880 UZS', 'Standard monthly allowance for grant & contract students'],
          ['2', 'Honors / Straight-A (+20%)', '621,456 UZS', 'Honors incentive for students with all excellent marks'],
          ['3', 'Students with Disability (+50%)', '776,820 UZS', 'State guaranteed support for Group I & II disabled students'],
          ['4', 'Trainee Researcher', '5,497,800 UZS', 'Academic staff in pre-doctoral training fellowships'],
          ['5', 'Basic Doctoral Studies (PhD)', '6,210,435 UZS', 'Doctoral fellows pursuing PhD research'],
          ['6', 'Doctoral Studies (DSc)', '7,934,850 UZS', 'Senior doctoral fellows pursuing DSc research'],
        ],
      },
      note: {
        uz: 'Eslatma: Universitet bazaviy hisob-kitoblariga asoslangan. O‘zbekiston Respublikasi Vazirlar Mahkamasining qarorlariga muvofiq, stipendiya miqdorlari mehnatga haq to‘lashning eng kam miqdori (MHTEKM) o‘zgarishi bilan mutanosib tarzda qayta indeksatsiyalanadi.',
        qr: 'Eskertpe: Universitet tiykarǵı esap-kitaplarına tiykarlanǵan. Ózbekstan Respublikası Ministrler Kabineti qararlarına muwapıq ózgeriwi múmkin.',
        ru: 'Примечание: Данные основаны на утвержденных нормативах СамГУ. Размеры стипендий индексируются в соответствии с решениями Кабинета Министров РУз.',
        en: 'Note: Based on official SamSU calculation scales. Scholarship rates are subject to indexation in accordance with decrees of the Cabinet of Ministers.',
      },
    },
    hasCalculator: true,
    callout: {
      type: 'info',
      title: {
        uz: 'Stipendiya to‘lovlari va bank kartalari to‘g‘risida',
        qr: 'Stipendiya tólemleri hám bank kartaları haqqında',
        ru: 'О выплатах стипендий и банковских картах',
        en: 'Information on Scholarship Disbursements and Bank Cards',
      },
      text: {
        uz: 'Barcha stipendiyalar universitet rektorining rasmiy buyrug‘i e’lon qilingach, har oyning 5–10 sanalarida talabalarning shaxsiy bank plastik kartalariga to‘liq hajmda o‘tkazib beriladi. Savollar yuzasidan fakultet dekanati hamda SamDU Buxgalteriyasiga murojaat qilishingiz mumkin.',
        qr: 'Barlıq stipendiyalar rektor buyrıǵı shıqqannan soń, hár aydıń 5–10 kúnlerinde studentlerdiń plastik kartalarına ótkerip beriledi.',
        ru: 'Все стипендии перечисляются на банковские пластиковые карты студентов ежемесячно с 5 по 10 число. По всем вопросам обращайтесь в деканат и бухгалтерию СамГУ.',
        en: 'All stipends are credited to students\' personal bank payment cards between the 5th and 10th of each month upon issuance of the rector\'s decree.',
      },
    },
    cardsTitle: {
      uz: 'Davlat nomli nufuzli stipendiyalari',
      qr: 'Mámleketlik atamalı abıraylı stipendiyaları',
      ru: 'Престижные государственные именные стипендии',
      en: 'Prestigious State Named Scholarships',
    },
    cards: {
      uz: [
        {
          title: 'O‘zbekiston Respublikasi Prezidenti davlat stipendiyasi',
          description: 'O‘quv va ilmiy faoliyatda eng yuqori natijalarga erishgan bakalavriat va magistratura iqtidorli talabalari uchun oliy darajadagi davlat mukofoti.',
          tag: 'Oliy daraja',
        },
        {
          title: 'Alisher Navoiy nomli davlat stipendiyasi',
          description: 'Gumanitar fanlar, o‘zbek tili va adabiyoti, jurnalistika hamda san’atshunoslik yo‘nalishlarida yuqori natija ko‘rsatgan talabalarga beriladi.',
          tag: 'Gumanitar fanlar',
        },
        {
          title: 'Abu Rayhon Beruniy nomli davlat stipendiyasi',
          description: 'Aniq va tabiiy fanlar, fizika, kimyo, biologiya va geografiya sohasida chuqur ilmiy izlanish olib borayotgan iqtidorli talabalar uchun.',
          tag: 'Tabiiy fanlar',
        },
        {
          title: 'Mirzo Ulug‘bek nomli davlat stipendiyasi',
          description: 'Matematika, axborot texnologiyalari, mexanika, muhandislik fizikasi va astronomiya yo‘nalishlari talabalari uchun.',
          tag: 'IT va Muhandislik',
        },
        {
          title: 'Islom Karimov nomli davlat stipendiyasi',
          description: 'Ijtimoiy-siyosiy fanlar, iqtisodiyot, tarix va huquqshunoslik yo‘nalishlarida tahsil olayotgan yosh tadqiqotchi talabalarga beriladi.',
          tag: 'Ijtimoiy fanlar',
        },
        {
          title: 'Xalqaro grantlar va stipendiya dasturlari',
          description: 'Erasmus+, DAAD, IAEA, TIES, "El-yurt umidi" jamg‘armasi stipendiyalari va xalqaro tadqiqot loyihalari tanlovlari.',
          tag: 'Xalqaro grantlar',
        },
      ],
      qr: [
        {
          title: 'Ózbekstan Respublikası Prezidenti mámleketlik stipendiyası',
          description: 'Oqıw hám ilimiy iskerlikte eń joqarı nátiyjelerge erisken studentler ushın joqarı dárejedegi mámleketlik sıylıq.',
          tag: 'Joqarı dáreje',
        },
        {
          title: 'Áliyisher Nawayı atındaǵı mámleketlik stipendiya',
          description: 'Gumanitar pánler, qaraqalpaq hám ózbek tili, ádebiyatı boyınsha ayırıqsha kózge túsken studentlerge beriledi.',
          tag: 'Gumanitar',
        },
        {
          title: 'Abu Rayxan Beruniy atındaǵı mámleketlik stipendiya',
          description: 'Anıq hám tábiyiy pánler tarawında teren ilimiy izertlew alıp barıp atırǵan talantlı studentler ushın.',
          tag: 'Tábiyiy pánler',
        },
        {
          title: 'Mirzo Uluǵbek atındaǵı mámleketlik stipendiya',
          description: 'Matematika, xabar texnologiyaları hám fizika baǵdarları studentleri ushın.',
          tag: 'IT hám Texnika',
        },
        {
          title: 'Islam Kárimov atındaǵı mámleketlik stipendiya',
          description: 'Sociallıq-siyasiy pánler, ekonomika hám yuridika baǵdarları studentleri ushın.',
          tag: 'Sociallıq-ekonomika',
        },
        {
          title: 'Xalıqaralıq grantlar hám almasıw baǵdarlamaları',
          description: 'Erasmus+, DAAD, «El-yurt úmiti» fondı stipendiyaları hám xalıqaralıq joybarlar.',
          tag: 'Xalıqaralıq',
        },
      ],
      ru: [
        {
          title: 'Государственная стипендия Президента Республики Узбекистан',
          description: 'Высшая государственная награда для наиболее одаренных студентов бакалавриата и магистратуры СамГУ.',
          tag: 'Высшая награда',
        },
        {
          title: 'Государственная стипендия имени Алишера Навои',
          description: 'Назначается студентам гуманитарных направлений, узбекского языка, литературы и востоковедения.',
          tag: 'Гуманитарные',
        },
        {
          title: 'Государственная стипендия имени Абу Райхана Беруни',
          description: 'Присуждается студентам точных и естественных наук — физики, химии, биологии и экологии.',
          tag: 'Естественные науки',
        },
        {
          title: 'Государственная стипендия имени Мирзо Улугбека',
          description: 'Для талантливых студентов математики, прикладной информатики, инженерии и астрономии.',
          tag: 'IT и Инженерия',
        },
        {
          title: 'Государственная стипендия имени Ислама Каримова',
          description: 'Для отличившихся студентов социально-политических, исторических, экономических и юридических наук.',
          tag: 'Общественные',
        },
        {
          title: 'Международные гранты и академическая мобильность',
          description: 'Программы Erasmus+, стипендии DAAD, IAEA, фонда «Эл-юрт умиди» и международные научные проекты СамГУ.',
          tag: 'Международные',
        },
      ],
      en: [
        {
          title: 'State Scholarship of the President of Uzbekistan',
          description: 'The highest prestigious national academic honor for undergraduate and graduate students with outstanding merits.',
          tag: 'Highest Honor',
        },
        {
          title: 'Alisher Navoiy State Named Scholarship',
          description: 'Awarded to top-performing students in the humanities, Uzbek literature, linguistics, and oriental studies.',
          tag: 'Humanities',
        },
        {
          title: 'Abu Rayhon Beruni State Named Scholarship',
          description: 'Awarded to gifted students conducting research in the exact and natural sciences, physics, and biochemistry.',
          tag: 'Natural Sciences',
        },
        {
          title: 'Mirzo Ulugh Beg State Named Scholarship',
          description: 'Established for exceptional students in mathematics, computer engineering, astronomy, and digital technologies.',
          tag: 'IT & Engineering',
        },
        {
          title: 'Islam Karimov State Named Scholarship',
          description: 'Recognizes outstanding students majoring in social-political sciences, jurisprudence, history, and economics.',
          tag: 'Social Sciences',
        },
        {
          title: 'International Grants & Mobility Programs',
          description: 'Erasmus+ exchange grants, DAAD scholarships, IAEA fellowships, and the "El-Yurt Umidi" Foundation funds.',
          tag: 'International',
        },
      ],
    },
    facts: [
      {
        label: { uz: 'Bazaviy stipendiya', qr: 'Tiykarǵı stipendiya', ru: 'Базовая стипендия', en: 'Base Stipend' },
        value: { uz: '517 880 so‘m/oy', qr: '517 880 so‘m/ay', ru: '517 880 сум/мес.', en: '517,880 UZS/mo.' },
      },
      {
        label: { uz: '“A’lochi” talaba (+20%)', qr: '«A’lo» student (+20%)', ru: '«Отличник» (+20%)', en: 'Honors (+20%)' },
        value: { uz: '621 456 so‘m/oy', qr: '621 456 so‘m/ay', ru: '621 456 сум/мес.', en: '621,456 UZS/mo.' },
      },
      {
        label: { uz: 'Ijtimoiy ustama (+50%)', qr: 'Sociallıq qosımsha (+50%)', ru: 'Инвалидность (+50%)', en: 'Disability (+50%)' },
        value: { uz: '776 820 so‘m/oy', qr: '776 820 so‘m/ay', ru: '776 820 сум/мес.', en: '776,820 UZS/mo.' },
      },
      {
        label: { uz: 'Tayanch doktorantura (PhD)', qr: 'Tayansh doktorantura', ru: 'Базовая докторантура', en: 'PhD Fellow' },
        value: { uz: '6 210 435 so‘m/oy', qr: '6 210 435 so‘m/ay', ru: '6 210 435 сум/мес.', en: '6,210,435 UZS/mo.' },
      },
      {
        label: { uz: 'Doktorantura (DSc)', qr: 'Doktorantura (DSc)', ru: 'Докторантура (DSc)', en: 'DSc Fellow' },
        value: { uz: '7 934 850 so‘m/oy', qr: '7 934 850 so‘m/ay', ru: '7 934 850 сум/мес.', en: '7,934,850 UZS/mo.' },
      },
      {
        label: { uz: 'Tayinlash davriyligi', qr: 'Tayınlaw dáwiri', ru: 'Периодичность', en: 'Frequency' },
        value: { uz: 'Yilda 2 marta (har semestrda)', qr: 'Jılına 2 mártebe', ru: '2 раза в год (посеместрово)', en: 'Twice a year (semester basis)' },
      },
      {
        label: { uz: 'To‘lov shakli', qr: 'Tólew túri', ru: 'Форма выплаты', en: 'Payment Method' },
        value: { uz: 'Bank plastik kartasiga', qr: 'Bank plastik kartasına', ru: 'На банковскую карту', en: 'Direct Bank Card Deposit' },
      },
    ],
    contact: {
      address: '140104, Samarqand shahri, Universitet xiyoboni, 15-uy (Bosh bino, Buxgalteriya bo‘limi)',
      phone: '+998 (66) 240-38-40',
      email: 'buxgalteriya@samdu.uz, devonxona@samdu.uz',
    },
  },
};

function safeDecode(value) {
  try {
    return decodeURIComponent(value);
  } catch {
    return String(value);
  }
}

let knownPageLabels = null;

function getKnownPageLabels() {
  if (!knownPageLabels) {
    knownPageLabels = new Set();
    const walk = (items) => {
      for (const item of items) {
        knownPageLabels.add(item.label.toLowerCase());
        if (item.children) walk(item.children);
      }
    };
    walk(sidebarNavigation);
  }
  return knownPageLabels;
}

export function getSamduPageContent(slugOrLabel, language = 'uz') {
  if (!slugOrLabel) return null;

  const cleanQuery = safeDecode(slugOrLabel).replace(/^#/, '').trim();

  for (const [key, page] of Object.entries(samduMajorPages)) {
    const isKeyMatch = key.toLowerCase() === cleanQuery.toLowerCase();
    const isIdMatch = page.id && page.id.toLowerCase() === cleanQuery.toLowerCase();
    const isAliasMatch = page.aliases && page.aliases.some((a) => a.toLowerCase() === cleanQuery.toLowerCase());

    if (isKeyMatch || isIdMatch || isAliasMatch) {
      return formatPage(page, language, key);
    }
  }

  // Faqat menyuda mavjud bo'lgan bo'limlar uchun kontekstli sahifa yaratiladi.
  // Noma'lum manzil uchun null qaytariladi (InnerPage "topilmadi" holatini ko'rsatadi),
  // aks holda istalgan matn "rasmiy" sahifa sifatida ko'rinib qolardi.
  if (!getKnownPageLabels().has(cleanQuery.toLowerCase())) return null;

  return generateContextualPage(cleanQuery, language);
}

function formatPage(page, lang, rawKey) {
  return {
    id: page.id,
    title: page.title[lang] || page.title.uz,
    category: page.category[lang] || page.category.uz,
    lead: page.lead[lang] || page.lead.uz,
    paragraphs: page.paragraphs[lang] || page.paragraphs.uz || [],
    image: page.image,
    facts: (page.facts || []).map((f) => ({
      label: f.label[lang] || f.label.uz,
      value: f.value[lang] || f.value.uz,
    })),
    contact: page.contact,
    rawKey,
    sections: page.sections ? (page.sections[lang] || page.sections.uz) : undefined,
    table: page.table ? {
      title: page.table.title ? (page.table.title[lang] || page.table.title.uz) : undefined,
      headers: page.table.headers ? (page.table.headers[lang] || page.table.headers.uz) : undefined,
      rows: page.table.rows ? (page.table.rows[lang] || page.table.rows.uz) : undefined,
      note: page.table.note ? (page.table.note[lang] || page.table.note.uz) : undefined,
    } : undefined,
    hasCalculator: Boolean(page.hasCalculator),
    callout: page.callout ? {
      type: page.callout.type || 'info',
      title: page.callout.title ? (page.callout.title[lang] || page.callout.title.uz) : undefined,
      text: page.callout.text ? (page.callout.text[lang] || page.callout.text.uz) : undefined,
    } : undefined,
    cardsTitle: page.cardsTitle ? (page.cardsTitle[lang] || page.cardsTitle.uz) : undefined,
    cards: page.cards ? (page.cards[lang] || page.cards.uz) : undefined,
    faq: page.faq ? (page.faq[lang] || page.faq.uz) : undefined,
  };
}

function generateContextualPage(label, lang) {
  const isFaculty = label.toLowerCase().includes('fakultet');
  const isInstitute = label.toLowerCase().includes('institut');
  const isAdmission = label.toLowerCase().includes('qabul') || label.toLowerCase().includes('kvota') || label.toLowerCase().includes('imtihon');
  const isLeadership = label.toLowerCase().includes('prorektor') || label.toLowerCase().includes('rahbariyat') || label.toLowerCase().includes('ofis');

  let categoryUz = 'Universitet bo‘limi';
  let categoryQr = 'Universitet bólimi';
  let categoryRu = 'Подразделение университета';
  let categoryEn = 'University Division';

  let image = 'https://www.samdu.uz/upload/images/685a00c356e09-685a00c356e0a-685a00c356e0b-685a00c356e0c.jpg';

  if (isFaculty) {
    categoryUz = 'Fakultet';
    categoryQr = 'Fakultet';
    categoryRu = 'Факультет';
    categoryEn = 'Faculty';
    image = 'https://www.samdu.uz/upload/images/691852b79a89f-691852b79a8a0-691852b79a8a1-691852b79a8a2.png';
  } else if (isInstitute) {
    categoryUz = 'Ilmiy-tadqiqot instituti';
    categoryQr = 'Ilimiy-izertlew institutı';
    categoryRu = 'Научно-исследовательский институт';
    categoryEn = 'Research Institute';
    image = 'https://www.samdu.uz/upload/images/69258ee414acf-69258ee414ad0-69258ee414ad1-69258ee414ad2.jpg';
  } else if (isAdmission) {
    categoryUz = 'Qabul 2026';
    categoryQr = 'Qabıllaw 2026';
    categoryRu = 'Приём 2026';
    categoryEn = 'Admissions 2026';
    image = 'https://www.samdu.uz/upload/images/690989c4ce9be-690989c4ce9bf-690989c4ce9c0-690989c4ce9c1.jpg';
  } else if (isLeadership) {
    categoryUz = 'Rahbariyat va boshqaruv';
    categoryQr = 'Basshılıq hám basqarıw';
    categoryRu = 'Руководство и управление';
    categoryEn = 'Leadership & Administration';
    image = 'https://www.samdu.uz/upload/images/69098ad6aa03f-69098ad6aa040-69098ad6aa041-69098ad6aa042.jpg';
  }

  const categoryMap = { uz: categoryUz, qr: categoryQr, ru: categoryRu, en: categoryEn };

  const descUz = [
    'Sharof Rashidov nomidagi Samarqand davlat universiteti tarkibidagi "' + label + '" bo‘yicha rasmiy ma’lumotlar va faoliyat yo‘nalishlari.',
    'Ushbu bo‘lim universitetning o‘quv-uslubiy, ilmiy-tadqiqot hamda ma’naviy-ma’rifiy strategiyasiga muvofiq zamonaviy standartlar asosida faoliyat olib boradi.',
    'Batafsil ma’lumotlar, hujjatlar to‘plami va qabul vaqtlari bo‘yicha universitet bosh binosi yoki tegishli dekanat/boshqarmaga murojaat qilishingiz mumkin.',
  ];

  const descQr = [
    'Sharof Rashidov atındaǵı Samarqand mámleketlik universiteti quramındaǵı «' + label + '» boyınsha rasmiy maǵlıwmatlar hám iskerlik baǵdarları.',
    'Bul bólim universitet strategiyasına muwapıq zamanagóy standartlar tiykarında xızmet kórsetpekte.',
  ];

  const descRu = [
    'Официальная информация и направления деятельности подразделения «' + label + '» Самаркандского государственного университета имени Шарофа Рашидова.',
    'Данное подразделение осуществляет свою деятельность в соответствии с современными образовательными стандартами и научно-исследовательской стратегией СамГУ.',
    'За дополнительной информацией вы можете обратиться в соответствующий деканат, дирекцию или канцелярию университета.',
  ];

  const descEn = [
    'Official information and key activity tracks for "' + label + '" at Samarkand State University named after Sharof Rashidov.',
    'This department operates in full alignment with modern educational benchmarks and the scientific research strategy of SamSU.',
    'For further inquiries, prospective applicants and visitors are welcome to contact the respective administration office or the University General Office.',
  ];

  const leadMap = {
    uz: 'SamDU rasmiy axborot portali: ' + label + ' haqida batafsil ma’lumotlar.',
    qr: 'SamDU rasmiy maǵlıwmat portalı: ' + label + ' haqqında tolıq maǵlıwmat.',
    ru: 'Официальный информационный портал СамГУ: подробные сведения о «' + label + '».',
    en: 'Official SamSU Information Portal: Detailed overview of "' + label + '".',
  };

  const paragraphsMap = { uz: descUz, qr: descQr, ru: descRu, en: descEn };

  return {
    id: label.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
    title: label,
    category: categoryMap[lang] || categoryMap.uz,
    lead: leadMap[lang] || leadMap.uz,
    paragraphs: paragraphsMap[lang] || paragraphsMap.uz,
    image,
    facts: [
      {
        label: lang === 'ru' ? 'Статус' : lang === 'en' ? 'Status' : lang === 'qr' ? 'Status' : 'Holati',
        value: lang === 'ru' ? 'Активно / Официально' : lang === 'en' ? 'Active / Official' : 'Faol / Rasmiy',
      },
      {
        label: lang === 'ru' ? 'Организация' : lang === 'en' ? 'Institution' : lang === 'qr' ? 'Mákeme' : 'Muassasa',
        value: 'SamDU / SamSU',
      },
      {
        label: lang === 'ru' ? 'Локация' : lang === 'en' ? 'Location' : lang === 'qr' ? 'Mánzil' : 'Manzil',
        value: lang === 'ru' ? 'Самарканд, Университетский бульвар, 15' : lang === 'en' ? 'Samarkand, University Blvd, 15' : 'Samarqand, Universitet xiyoboni, 15',
      },
    ],
    contact: {
      address: '140104, Samarqand shahri, Universitet xiyoboni, 15-uy',
      phone: '+998 (66) 240-38-40',
      email: 'devonxona@samdu.uz',
    },
    rawKey: label,
  };
}
