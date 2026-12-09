// Single source of truth for every public claim about Bytecode.
// Pages read from here so a number never differs between the home page, /impact, /en and /schools.
// Only the founder changes a figure, and only when it is true. Confirmed 2026-12-09.

export const FOUNDED = { year: 2023, month: 5 }

export const FOUNDER = { name: 'Bilegt Amartuvshin', roleMn: 'Үүсгэн байгуулагч', roleEn: 'Founder' }

export interface PartnerSchool {
  nameMn: string
  nameEn: string
  placeMn: string
  placeEn: string
}

export const PARTNER_SCHOOLS: PartnerSchool[] = [
  {
    nameMn: 'Баянмод багийн ерөнхий боловсролын сургууль',
    nameEn: 'Bayanmod General Education School',
    placeMn: 'Баянмод баг, Цэнхэрмандал сум, Хэнтий аймаг',
    placeEn: 'Tsenkhermandal soum, Khentii Province',
  },
  {
    nameMn: 'Бэрх ерөнхий боловсролын сургууль',
    nameEn: 'Berkh General Education School',
    placeMn: 'Бэрх тосгон, Батноров сум, Хэнтий аймаг',
    placeEn: 'Batnorov soum, Khentii Province',
  },
]

export const CLASSROOM = {
  schoolMn: 'Эхлэл сургууль',
  schoolEn: 'Ekhlel School',
  cityMn: 'Улаанбаатар',
  cityEn: 'Ulaanbaatar',
  weeklyStudents: '24–40',
}

export const REACH = {
  users: '3,000–4,000',
  courses: 6,
  chapters: '120+',
  languages: ['HTML', 'CSS', 'JavaScript', 'Python', 'C++', 'C#'],
}

/** How each headline figure is defined and counted. Shown on /impact so a reader can check it. */
export const METRIC_DEFINITIONS = [
  {
    value: REACH.users,
    labelMn: 'хэрэглэгч',
    labelEn: 'users',
    defMn: '2023 оноос хойш Bytecode-ийн хичээлийг ашигласан хүмүүсийн тоо. Нэг хүнийг нэг удаа тоолно.',
    defEn: 'People who have used Bytecode lessons since 2023, each person counted once.',
    sourceMn: 'Платформын түүхэн бүртгэл',
    sourceEn: 'Platform records',
  },
  {
    value: REACH.chapters,
    labelMn: 'бүлэг, 6 хичээлд',
    labelEn: 'chapters across 6 courses',
    defMn: 'HTML, CSS, JavaScript, Python, C++, C# хичээлүүдэд монгол хэлээр бичсэн бүлгүүд.',
    defEn: 'Chapters written in Mongolian across the HTML, CSS, JavaScript, Python, C++ and C# courses.',
    sourceMn: 'Хичээлийн агуулга',
    sourceEn: 'Curriculum content',
  },
  {
    value: CLASSROOM.weeklyStudents,
    labelMn: 'сурагч долоо хоног бүр',
    labelEn: 'students every week',
    defMn: 'Эхлэл сургууль дахь үнэ төлбөргүй, сайн дурын кодын хичээлд долоо хоногт хамрагддаг сурагчид.',
    defEn: 'Students attending the free, volunteer-led weekly coding classes at Ekhlel School.',
    sourceMn: 'Ангийн ирцийн бүртгэл',
    sourceEn: 'Class attendance',
  },
  {
    value: String(PARTNER_SCHOOLS.length),
    labelMn: 'хамтрагч сургууль',
    labelEn: 'partner public schools',
    defMn: 'Bytecode-ийн хөтөлбөрийг хичээлдээ ашигладаг Хэнтий аймгийн ерөнхий боловсролын сургуулиуд.',
    defEn: 'Public schools in Khentii Province that use the Bytecode curriculum in their teaching.',
    sourceMn: 'Сургуулиудтай хийсэн хамтын ажиллагаа',
    sourceEn: 'School partnerships',
  },
]
