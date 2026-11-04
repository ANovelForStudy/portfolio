export type Experience = {
  company: string;
  location?: string;
  period: string;
  duration: string;
  role: string;
  description: string;
  achievements: string[];
  tags: string[];
};

export const resume = {
  name: "Роман Лихачев",
  role: "Lead Python Backend Engineer",
  location: "Ростов-на-Дону",
  email: "anovelforstudy@gmail.com",
  telegram: "https://t.me/anovelforstudy",
  github: "https://github.com/ANovelForStudy",
  leetcode: "https://leetcode.com/u/anovelforstudy/",
  codewars: "https://www.codewars.com/users/ANovelForStudy",
  summary:
    "Проектирую backend-системы, платформы данных и инженерные процессы. Беру сложные технические задачи — от модели хранения до наблюдаемости и поставки в production.",
  highlights: [
    { value: "3+ года", label: "в backend-разработке" },
    { value: "10B+", label: "записей в data-системах" },
    { value: "1 час → мс", label: "ускорение аналитики" },
    { value: "2 инженера", label: "выведены до Middle" },
  ],
  focus: [
    {
      title: "Architecture",
      icon: "lucide:blocks",
      text: "Монолиты и микросервисы, границы доменов, асинхронные интеграции и эволюция legacy-систем.",
    },
    {
      title: "Data systems",
      icon: "lucide:database-zap",
      text: "ClickHouse, PostgreSQL, ETL и геоаналитика: моделирование данных под реальные нагрузки.",
    },
    {
      title: "Platform engineering",
      icon: "lucide:radar",
      text: "Наблюдаемость, CI/CD, качество кода и повторяемая инфраструктура для команд.",
    },
  ],
  experience: [
    {
      company: "ФГАНУ НИИ «Спецвузавтоматика»",
      location: "Ростов-на-Дону",
      period: "Сентябрь 2024 — настоящее время",
      duration: "2 года 3 месяца",
      role: "Lead Python Backend Engineer",
      description:
        "Разработка и сопровождение информационных систем, аналитических платформ и high-load приложений.",
      achievements: [
        "Веду архитектуру, code review, релизы и техническое развитие нескольких проектов.",
        "Мигрировал аналитическую подсистему с PostgreSQL на ClickHouse: запросы ускорены с порядка часа до долей секунды, хранилище — с десятков ТБ до сотен ГБ.",
        "Спроектировал ETL и хранилища для десятков миллиардов записей; внедрил PostGIS и ParadeDB вместо отдельного Elasticsearch-кластера.",
        "Построил observability-стек на Prometheus, Grafana, Loki, Alloy/Vector и ClickHouse; автоматизировал CI/CD с Testcontainers, SonarQube и security-проверками.",
        "Провожу технические интервью и менторинг; подготовил двух инженеров до самостоятельного уровня Middle.",
      ],
      tags: ["Python", "ClickHouse", "PostgreSQL", "PostGIS", "Kafka", "Prometheus"],
    },
    {
      company: "StarLadder",
      period: "Апрель 2023 — Ноябрь 2023",
      duration: "8 месяцев",
      role: "Backend Python Developer",
      description: "Разработка международной киберспортивной платформы.",
      achievements: [
        "Разработал ключевые компоненты управления турнирами, пользовательскими матчами и генерацией сеток.",
        "Реализовал персональные рекомендации турниров на базе пользовательской активности.",
        "Оптимизировал SQL и коммуникацию компонентов, сократив объём передаваемых данных в пользовательских сценариях.",
      ],
      tags: ["Python", "SQL", "Product development"],
    },
    {
      company: "ООО «ИТР-ГРУПП»",
      location: "Ростов-на-Дону",
      period: "Июнь 2022 — Июль 2022",
      duration: "2 месяца",
      role: "Machine Learning Engineer · проектная работа",
      description: "Computer vision для промышленной безопасности.",
      achievements: [
        "Подготовил и разметил датасет для задачи компьютерного зрения.",
        "Обучил и внедрил YOLOv5 для обнаружения возгораний в видеопотоке промышленных камер.",
        "Интегрировал автоматическое оповещение о потенциальных инцидентах.",
      ],
      tags: ["Python", "YOLOv5", "Computer vision"],
    },
    {
      company: "ООО «МЖК Южный»",
      location: "Ростов-на-Дону",
      period: "Июль 2021 — Февраль 2022",
      duration: "8 месяцев",
      role: "Backend Python Developer",
      description: "Внутренние системы управления заказами и складскими остатками.",
      achievements: [
        "Разработал модуль складской отчётности и бизнес-аналитики для ERP.",
        "Профилировал Python-код и SQL-запросы, улучшая производительность ключевых процессов.",
        "Покрыл критичные бизнес-процессы интеграционными тестами.",
      ],
      tags: ["Python", "SQL", "ERP", "Testing"],
    },
  ] satisfies Experience[],
  skills: [
    {
      title: "Backend",
      items: ["Python", "FastAPI", "Litestar", "SQLAlchemy", "AsyncIO", "Celery"],
    },
    {
      title: "Data",
      items: ["PostgreSQL", "ClickHouse", "Redis", "MongoDB", "MySQL", "ETL", "ParadeDB"],
    },
    { title: "Platform", items: ["Docker", "Linux", "GitLab CI", "Ansible", "Nginx", "SonarQube"] },
    { title: "Observability", items: ["Prometheus", "Grafana", "Loki", "Alloy", "Vector"] },
    { title: "Messaging", items: ["Kafka", "RabbitMQ"] },
    { title: "Languages", items: ["Go", "JavaScript", "Bash", "SQL"] },
  ],
  education: [
    {
      year: "2026",
      degree: "Магистр",
      school: "Донской государственный технический университет",
      detail: "Информационные системы и технологии · с отличием",
    },
    {
      year: "2024",
      degree: "Бакалавр",
      school: "Донской государственный технический университет",
      detail: "Прикладная информатика · с отличием",
    },
  ],
  languages: ["Русский · родной", "English · C1", "Deutsch · A1"],
};
