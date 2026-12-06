export const navigation = [
  ["cases", "Кейсы"],
  ["expertise", "Экспертиза"],
  ["technologies", "Технологии"],
  ["experience", "Опыт"],
  ["team", "Команда"],
  ["stack", "Стек"],
  ["education", "Образование"],
  ["languages", "Языки"],
];

export const expertise = [
  {
    code: "01 / ARCHITECTURE",
    title: "Архитектура под реальные ограничения",
    text: "Проектирую монолитные и микросервисные системы. Выбираю технологии, планирую развитие платформ и перевожу legacy-компоненты на асинхронный стек.",
    result: "От технического решения до code review и подготовки релиза.",
    tags: ["Системное проектирование", "Миграции", "Асинхронные интеграции"],
  },
  {
    code: "02 / DATA ENGINEERING",
    title: "Аналитика, которой не нужно ждать",
    text: "Миграция PostgreSQL → ClickHouse: переработал модель хранения и использовал возможности специализированной СУБД для критичных аналитических запросов.",
    result: "Порядка часа → доли секунды. Десятки ТБ → сотни ГБ.",
    tags: ["ClickHouse", "ETL", "Десятки миллиардов записей"],
  },
  {
    code: "03 / OPERATIONS",
    title: "Системы, которые можно наблюдать",
    text: "Объединил метрики и логи распределённых сервисов через Prometheus, Grafana, Loki, Alloy/Vector и ClickHouse.",
    result: "Сократил время обнаружения и локализации проблем.",
    tags: ["Observability", "Метрики", "Централизация логов"],
  },
  {
    code: "04 / DELIVERY",
    title: "Повторяемая поставка изменений",
    text: "Построил GitLab CI/CD для нескольких проектов: тестирование через Testcontainers, контроль качества SonarQube и проверки безопасности.",
    result: "Автоматизированные окружения, проверяемые релизы, единые шаблоны сервисов.",
    tags: ["CI/CD", "Интеграционные тесты", "Стандартизация"],
  },
];

export const technologies = [
  {
    name: "Python",
    icon: "python",
    group: "BACKEND",
    note: "Основной язык backend-разработки",
    url: "https://www.python.org/",
  },
  {
    name: "Go",
    icon: "go",
    group: "LANGUAGE",
    note: "Язык для системных и производительных сервисов",
    url: "https://go.dev/",
  },
  {
    name: "PostgreSQL + PostGIS",
    icon: "postgresql",
    group: "DATABASE / GIS",
    note: "Реляционные данные, поиск и геоаналитика",
    url: "https://postgis.net/",
  },
  {
    name: "ClickHouse",
    icon: "clickhouse",
    group: "ANALYTICS",
    note: "Аналитические нагрузки и большие объёмы данных",
    url: "https://clickhouse.com/",
  },
  {
    name: "TimescaleDB",
    icon: "timescale",
    group: "TIME SERIES",
    note: "Расширение PostgreSQL для временных рядов",
    url: "https://www.timescale.com/",
  },
  {
    name: "MongoDB",
    icon: "mongodb",
    group: "DOCUMENT DB",
    note: "Документное хранилище для прикладных систем",
    url: "https://www.mongodb.com/",
  },
  {
    name: "Elasticsearch",
    icon: "elasticsearch",
    group: "SEARCH",
    note: "Полнотекстовый поиск и аналитика",
    url: "https://www.elastic.co/elasticsearch",
  },
  {
    name: "Redis / Valkey",
    icon: "redis",
    group: "IN-MEMORY",
    note: "Кеширование и быстрые структуры данных",
    url: "https://valkey.io/",
  },
  {
    name: "Apache Kafka",
    icon: "apachekafka",
    group: "MESSAGING",
    note: "Асинхронное взаимодействие сервисов",
    url: "https://kafka.apache.org/",
  },
  {
    name: "RabbitMQ",
    icon: "rabbitmq",
    group: "MESSAGING",
    note: "Брокер сообщений для backend-систем",
    url: "https://www.rabbitmq.com/",
  },
  {
    name: "Docker",
    icon: "docker",
    group: "PLATFORM",
    note: "Контейнеризация приложений и окружений",
    url: "https://www.docker.com/",
  },
  {
    name: "Prometheus",
    icon: "prometheus",
    group: "OBSERVABILITY",
    note: "Сбор метрик распределённых сервисов",
    url: "https://prometheus.io/",
  },
  {
    name: "Grafana",
    icon: "grafana",
    group: "OBSERVABILITY",
    note: "Наблюдаемость и диагностика систем",
    url: "https://grafana.com/",
  },
  {
    name: "ParadeDB",
    icon: "postgresql",
    group: "SEARCH",
    note: "Поиск в PostgreSQL без отдельного кластера",
    url: "https://www.paradedb.com/",
  },
  {
    name: "Ansible",
    icon: "ansible",
    group: "AUTOMATION",
    note: "Воспроизводимая конфигурация и автоматизация инфраструктуры",
    url: "https://www.ansible.com/",
  },
  {
    name: "Kubernetes",
    icon: "kubernetes",
    group: "ORCHESTRATION",
    note: "Оркестрация и масштабирование сервисов",
    url: "https://kubernetes.io/",
  },
  {
    name: "GitLab CI/CD",
    icon: "gitlab",
    group: "DELIVERY",
    note: "Автоматизированные пайплайны качества и поставки",
    url: "https://docs.gitlab.com/ci/",
  },
  {
    name: "Terraform",
    icon: "terraform",
    group: "INFRASTRUCTURE",
    note: "Инфраструктура как код и управляемые окружения",
    url: "https://www.terraform.io/",
  },
  {
    name: "Pulumi",
    icon: "pulumi",
    group: "INFRASTRUCTURE",
    note: "Infrastructure as Code на привычных языках",
    url: "https://www.pulumi.com/",
  },
  {
    name: "OpenTelemetry",
    icon: "opentelemetry",
    group: "OBSERVABILITY",
    note: "Единый стандарт телеметрии сервисов",
    url: "https://opentelemetry.io/",
  },
];

export const flagshipCases = [
  {
    number: "01",
    label: "GEOANALYTICS / DATA PLATFORM",
    visual: "geo" as const,
    title: "Геоаналитика, которая стала работать в реальном времени",
    context:
      "Сотни миллиардов геопространственных записей. PostgreSQL + PostGIS перестали укладываться в аналитические нагрузки: индексам требовалось много места, данные плохо сжимались, а критичные запросы занимали больше часа.",
    approach:
      "Исследовал ClickHouse и Uber H3, провёл эксперименты, спроектировал новую модель хранения и внедрил специализированные кодеки. Затем продолжил углублять оптимизацию запросов и хранения.",
    outcomes: [
      { value: ">3 600×", label: "консервативная нижняя граница ускорения" },
      { value: "секунды", label: "вместо часа и более" },
      { value: "1,5 ТБ → 200 ГБ", label: "объём одной базы после оптимизации" },
    ],
    tools: ["ClickHouse", "Uber H3", "PostgreSQL", "PostGIS", "Кодеки", "Data modeling"],
  },
  {
    number: "02",
    label: "TECHNICAL LEADERSHIP / LEGACY",
    visual: "architecture" as const,
    title: "Миграция legacy-системы на Clean Architecture и DDD",
    context:
      "Технический лидер проекта с постоянной командой из 10 человек. Legacy-код затруднял поддержку, тестирование и предсказуемую поставку новых возможностей.",
    approach:
      "Несколько месяцев планомерно вёл заранее спроектированную миграцию: выделение границ доменов, декомпозиция зависимостей, повышение тестируемости и постепенная замена без остановки развития продукта.",
    outcomes: [
      { value: "100k+", label: "строк кода в зоне архитектурной миграции" },
      { value: "10", label: "человек в постоянной команде" },
      { value: "−50%", label: "среднее время поставки новых фич" },
    ],
    tools: ["Clean Architecture", "DDD", "Code review", "Testing", "Legacy modernization"],
  },
  {
    number: "03",
    label: "SYSTEM DESIGN / DELIVERY",
    visual: "contracts" as const,
    title: "Сервисная система под сжатые сроки и ограничения",
    context:
      "Привлекался на отдельный проект как ведущий разработчик, архитектор и backend-инженер. Требовалось согласовать работу команды и спроектировать взаимодействие множества сервисов при существенных ограничениях.",
    approach:
      "Спроектировал сервисные контракты и backend, синхронизировал технические решения со всей командой, затем передал контекст и зону ответственности новым инженерам.",
    outcomes: [
      { value: "9", label: "человек в проектной команде" },
      { value: "3 роли", label: "архитектор, lead-разработчик, backend" },
      { value: "Передача", label: "архитектурный контекст передан новой команде" },
    ],
    tools: ["System design", "Service contracts", "Backend", "Architecture handoff"],
  },
];

export const credentials = [
  {
    kind: "ФИНАЛ",
    title: "Цифровой марафон",
    issuer: "Сбер / Школа 21",
    year: "2024",
    description:
      "Финал всероссийского конкурса по цифровым навыкам. Участие в заключительном этапе в Москве.",
  },
  {
    kind: "40 МЕСТО",
    title: "Yandex CodeRun",
    issuer: "Второй сезон · Frontend",
    year: "2024",
    description: "40-е место в общем рейтинге трека; 12 из 29 решённых задач.",
  },
  {
    kind: "ADVANCED",
    title: "Python: теория и практика",
    issuer: "ИТ-компетенции",
    year: "до 2027",
    description: "Подтверждён продвинутый уровень компетенции.",
  },
  {
    kind: "ХАКАТОН",
    title: "Цифровой прорыв",
    issuer: "Участник",
    year: "2022",
    description: "Участие в профильном хакатоне.",
  },
];

export const spokenLanguages = [
  {
    name: "Русский",
    level: "Родной",
    detail: "Свободное профессиональное общение",
    icon: "lucide:message-circle",
  },
  {
    name: "English",
    level: "C1",
    detail: "Укрепляю уровень для профессиональной коммуникации",
    icon: "lucide:languages",
  },
  { name: "Deutsch", level: "A2", detail: "Для релокации и путешествий", icon: "lucide:compass" },
];

// Technologies and practices from the supplied resume. Exploration is explicitly separate.
export const stack = [
  {
    title: "Backend / async",
    items: [
      "Python",
      "FastAPI",
      "Litestar",
      "SQLAlchemy",
      "Celery",
      "Асинхронное программирование",
      "Backend-сервисы",
      "Legacy-модернизация",
    ],
  },
  {
    title: "Хранение / запросы",
    items: [
      "PostgreSQL",
      "ClickHouse",
      "MongoDB",
      "MySQL",
      "SQL",
      "Redis",
      "KeyDB",
      "Моделирование данных",
      "Оптимизация SQL",
    ],
  },
  {
    title: "Data engineering",
    items: [
      "ETL",
      "Data Analysis",
      "Аналитические платформы",
      "Миграции СУБД",
      "Проектирование схем",
      "Большие объёмы данных",
      "Оптимизация хранения",
    ],
  },
  {
    title: "Поиск / геоданные",
    items: [
      "ParadeDB",
      "Полнотекстовый поиск",
      "PostGIS",
      "Геопространственная аналитика",
      "Геоинформационные инструменты",
      "Упрощение поисковой инфраструктуры",
    ],
  },
  {
    title: "Архитектура / интеграции",
    items: [
      "Монолитные системы",
      "Микросервисы",
      "Распределённые сервисы",
      "Kafka",
      "RabbitMQ",
      "Брокеры сообщений",
      "Асинхронные интеграции",
      "Выбор технологий",
    ],
  },
  {
    title: "Инфраструктура",
    items: [
      "Docker",
      "Linux",
      "Ansible",
      "Nginx",
      "Bash",
      "Системное администрирование",
      "Инфраструктурные шаблоны",
    ],
  },
  {
    title: "Observability",
    items: [
      "Prometheus",
      "Grafana",
      "Loki",
      "Alloy",
      "Vector",
      "Сбор метрик",
      "Сбор логов",
      "Диагностика сервисов",
    ],
  },
  {
    title: "Delivery / качество",
    items: [
      "GitLab CI/CD",
      "Testcontainers",
      "SonarQube",
      "Интеграционное тестирование",
      "Security-проверки",
      "Автоматизация деплоя",
      "Подготовка релизов",
      "Code review",
    ],
  },
  {
    title: "Прикладные задачи",
    items: [
      "YOLOv5",
      "Computer vision",
      "Разметка датасетов",
      "Обучение моделей",
      "Видеоаналитика",
      "Рекомендательные системы",
      "ERP",
      "Профилирование Python",
    ],
  },
  {
    title: "Инженерное лидерство",
    items: [
      "Технические интервью",
      "Менторство",
      "Развитие команды",
      "Шаблоны сервисов",
      "Внутренние инструменты",
      "Стандартизация разработки",
    ],
  },
  { title: "Другие языки", items: ["Go", "JavaScript", "SQL", "Bash"] },
  {
    title: "Изучаю / вне production-опыта",
    items: [
      "Rust",
      "Haskell",
      "Nim",
      "Парадигмы программирования",
      "Устройство языков",
      "Устройство ОС",
    ],
  },
];
