export const exams = [
  {
    id: 'web-fundamentals',
    title: 'Web Development Fundamentals',
    subject: 'Computer Science',
    code: 'CS-201',
    duration: 15,
    questions: [
      {
        id: 1,
        question: 'Which language is used to structure content on the web?',
        options: ['CSS', 'HTML', 'Python', 'SQL'],
        answer: 1
      },
      {
        id: 2,
        question: 'Which CSS property changes text colour?',
        options: ['font-style', 'background', 'color', 'text-weight'],
        answer: 2
      },
      {
        id: 3,
        question: 'What does DOM stand for?',
        options: [
          'Document Object Model',
          'Data Object Method',
          'Digital Ordinance Model',
          'Document Orientation Mode'
        ],
        answer: 0
      },
      {
        id: 4,
        question: 'Which method selects an element by its ID?',
        options: [
          'queryAll()',
          'getElementById()',
          'getClass()',
          'selectId()'
        ],
        answer: 1
      },
      {
        id: 5,
        question: 'Which HTML element creates a hyperlink?',
        options: ['<link>', '<href>', '<a>', '<url>'],
        answer: 2
      },
    ],
  },

  {
    id: 'software-engineering',
    title: 'Software Engineering',
    subject: 'Software Engineering',
    code: 'SE-202',
    duration: 12,
    questions: [
      {
        id: 1,
        question: 'What is the main purpose of requirements analysis?',
        options: [
          'Design logos',
          'Understand stakeholder needs',
          'Deploy servers',
          'Write advertisements'
        ],
        answer: 1
      },
      {
        id: 2,
        question: 'Which diagram shows interactions over time?',
        options: [
          'Class diagram',
          'Sequence diagram',
          'Use case diagram',
          'Package diagram'
        ],
        answer: 1
      },
      {
        id: 3,
        question: 'What does Agile emphasise?',
        options: [
          'One final delivery only',
          'Iterative development and feedback',
          'No communication',
          'No planning'
        ],
        answer: 1
      },
      {
        id: 4,
        question: 'Which is a functional requirement?',
        options: [
          'System shall load in 2 seconds',
          'System shall allow students to submit exams',
          'System shall use blue buttons',
          'System shall support 99.9% uptime'
        ],
        answer: 1
      },
      {
        id: 5,
        question: 'What is regression testing?',
        options: [
          'Testing only new users',
          'Checking changes have not broken existing features',
          'Deleting old tests',
          'Testing network speed'
        ],
        answer: 1
      },
    ],
  },

  {
    id: 'database-basics',
    title: 'Database Management Basics',
    subject: 'Database Systems',
    code: 'DB-203',
    duration: 10,
    questions: [
      {
        id: 1,
        question: 'What does SQL stand for?',
        options: [
          'Structured Query Language',
          'Simple Question List',
          'System Quality Logic',
          'Sequential Queue Language'
        ],
        answer: 0
      },
      {
        id: 2,
        question: 'Which key uniquely identifies a table row?',
        options: [
          'Foreign key',
          'Primary key',
          'Duplicate key',
          'Sort key'
        ],
        answer: 1
      },
      {
        id: 3,
        question: 'Which command retrieves records?',
        options: ['GET', 'OPEN', 'SELECT', 'PULL'],
        answer: 2
      },
      {
        id: 4,
        question: 'What is a foreign key used for?',
        options: [
          'Encrypting data',
          'Linking related tables',
          'Deleting duplicates',
          'Sorting columns'
        ],
        answer: 1
      },
      {
        id: 5,
        question: 'Which is a relational database?',
        options: ['MongoDB', 'PostgreSQL', 'Redis', 'Cassandra'],
        answer: 1
      },
    ],
  },
]