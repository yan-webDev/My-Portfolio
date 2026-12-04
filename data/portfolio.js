// ============================================================
// ALL PORTFOLIO CONTENT LIVES HERE.
// Anything marked PLACEHOLDER is replaced with your real info later.
// ============================================================

const profile = {
    name: 'Yan Paing Oo',
    initials: 'YPO',
    roles: ['Full Stack Developer', 'DevOps Learner'], // hero typing line
    tagline: 'I build clean, user-friendly web applications from database to interface.', // PLACEHOLDER
    location: 'Singapore',
    availability: 'Happy to hear from you about anything',        // PLACEHOLDER
    email: 'yanpaingoo.eduvalor.2025a@gmail.com',
    github: 'https://github.com/yan-webDev',
    linkedin: 'https://www.linkedin.com/in/yan-paing-oo-3833b9376',
    resume: '/docs/resume.pdf',                                // put your PDF at public/docs/resume.pdf
    photo: null                                              // later: '/images/me.jpg'
};

// Skills, not tools. Tools show as small tags under each skill.
const skills = [
    { icon: 'bi-window-stack', title: 'Web Development',     text: 'Responsive, accessible front ends.',     tools: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'], level: 80 },
    { icon: 'bi-hdd-network',  title: 'Backend Development', text: 'Server-side logic, auth and APIs.',      tools: ['Node.js', 'Express', 'EJS'],              level: 75 },
    { icon: 'bi-database',     title: 'Database Design',     text: 'Relational schemas and clean queries.',  tools: ['MySQL'],                                  level: 70 },
    { icon: 'bi-bezier2',      title: 'UI / UX Design',      text: 'Wireframes and prototypes before code.', tools: ['Figma'],                                  level: 65 }
];

// At least 2 certifications go on the About page (thumbnail links to the certificate).
const certifications = [
    { title: 'Certification One', issuer: 'PLACEHOLDER', year: '2026', image: null, link: '#' },
    { title: 'Certification Two', issuer: 'PLACEHOLDER', year: '2026', image: null, link: '#' }
];

// "Milestones" cards on the About page. Each card opens its own details page at /about/<slug>.
// Optional on a card: image: '/images/xxx.jpg'  (otherwise the icon shows).
// layout: 'timeline' = rows joined by a line (Awards style) | 'rows' = photo and text side by side (Volunteering style)
// Optional on an item: image (photo), icon (shown when there is no photo), role, text, tag ('Latest'), file + fileLabel (button)
const explore = [
    {
        slug: 'awards', icon: 'bi-award', title: 'Awards', layout: 'timeline',
        summary: "Inducted into the Director's Roll of Honour in the Diploma in Information Technology.",
        items: [
            { title: "Director's Roll of Honour", meta: 'AY2026 · Semester 1', tag: 'Latest', file: '/docs/rollofhonour-2026-sem1.pdf', fileLabel: 'View certificate' },
            { title: "Director's Roll of Honour", meta: 'AY2025 · Semester 2',                file: '/docs/rollofhonour-2025-sem2.pdf', fileLabel: 'View certificate' },
            { title: "Director's Roll of Honour", meta: 'AY2025 · Semester 1',                file: '/docs/rollofhonour-2025-sem1.pdf', fileLabel: 'View certificate' }
        ]
    },
    {
        slug: 'volunteering', icon: 'bi-people', title: 'Volunteering', layout: 'rows', image: '/images/open-house-2026.jpg',
        summary: 'Helping at school events and in the community, from welcoming guests to being part of the show.',
        items: [
            {
                title: 'Open House 2026', role: 'Diploma Ambassador', image: '/images/open-house-2026.jpg',
                imageAlt: 'Open House 2026 volunteers at the Diploma in Information Technology booth',
                text: "At RP's Open House 2026, I was one of the Diploma ambassadors for the Diploma in Information Technology. I looked after our VR escape room station, guiding visitors through the experience and making sure everyone had a great time. Between rounds, I chatted with prospective students and their parents, sharing what the diploma is about and what it's like to learn here."
            },
            {
                title: 'National Day Observance Ceremony 2025', role: 'Student Volunteer', image: '/images/national-day-2025.jpg',
                imageAlt: 'Student volunteers forming the national flag at the National Day Observance Ceremony 2025',
                text: 'For the National Day Observance Ceremony 2025, I volunteered as part of a human formation. Together with other student volunteers, I stood in position to form the shape of the national flag. It took good timing, listening to instructions and teamwork, because the picture only worked when everyone stayed in the right place.'
            },
            {
                title: 'Sensory Theatre, FOH crew', role: 'Gateway Theatre Black Box · Feb 2026', image: '/images/sensory-theatre.jpg',
                imageAlt: 'Children and families playing under a shimmering fabric at the Little Island Shores sensory show',
                text: "I joined the front-of-house crew for Little Island Shores, a multi-sensory show by RP's Sensory Circus team, staged at Gateway Theatre. The show was made for neurodiverse audiences, so everything had to feel calm, welcoming and easy to follow. As an usher, I welcomed guests at the door and showed them to their seats, so every family could settle in and enjoy the show at their own pace."
            }
        ]
    },
    {
        slug: 'competitions-events', icon: 'bi-trophy', title: 'Competitions & Events', layout: 'timeline',
        summary: 'Competitions I took part in and events I attended.',   // TEMPORARY - we still design this card
        items: [
            { title: 'iDARE', meta: 'Competitor · Certificate of Participation' },
            { title: 'SG Perspective Dialogue 2026', meta: 'Attended' },
            { title: 'RISE Awards', meta: 'Attended' }
        ]
    },
    {
        slug: 'sports', icon: 'bi-bullseye', title: 'Sports', layout: 'timeline',
        summary: 'Table tennis and badminton, my way to stay calm under pressure.',   // TEMPORARY - we still design this card
        items: [
            { title: 'Sports Club: Table Tennis', meta: 'Member · AY2026' }
        ]
    },
    {
        // Certifications are split by where they come from. A group with no items is hidden automatically.
        // To add one: put { title, meta: 'Month Year', file: 'link', fileLabel: 'View certificate' } inside that group's items.
        // moreLink + moreLabel adds a button under the group (e.g. your LinkedIn profile).
        slug: 'certifications', icon: 'bi-patch-check', title: 'Certifications', layout: 'timeline',
        summary: 'Industry certificates I have earned, grouped by where they come from.',
        groups: [
            {
                name: 'HackerRank', icon: 'bi-code-slash', note: 'Coding skill certificates',
                items: [
                    { title: 'JavaScript (Basic)', meta: 'Nov 2026', file: 'https://www.hackerrank.com/certificates/iframe/4756e8a01e07', fileLabel: 'View certificate' }
                ]
            },
            {
                name: 'LinkedIn', icon: 'bi-linkedin', note: 'Learning courses and skill certificates', placeholder: true,
                moreLink: null, moreLabel: 'See all on LinkedIn',   // later: your LinkedIn profile link
                items: []
            },
            {
                name: 'AWS', icon: 'bi-cloud', note: 'Cloud certificates and badges', placeholder: true,
                items: []
            },
            {
                name: 'Cisco', icon: 'bi-hdd-network', note: 'Cisco Networking Academy certificates, offered through Republic Polytechnic',
                items: [
                    { title: 'DevNet Associate', meta: 'Jul 2026', file: '/docs/cisco-devnet-associate.pdf', fileLabel: 'View certificate' },
                    { title: 'Networking Basics', meta: 'Aug 2025', file: '/docs/cisco-networking-basics.pdf', fileLabel: 'View certificate' }
                ]
            }
        ]
    }
];

// About page: intro text and the quote at the bottom
const about = {
    intro: [
        "I'm an aspiring full stack developer studying the Diploma in Information Technology (Full Stack major) at Republic Polytechnic. I enjoy turning ideas into user-friendly web applications, from planning and design to the database and deployment.",
        'PLACEHOLDER - a second paragraph: what you are learning, what you enjoy building, what you want to do next.'
    ],
    traits: [                                                          // the 3 badges under your intro (PLACEHOLDER - edit)
        { icon: 'bi-code-slash',     text: 'Full Stack Developer' },
        { icon: 'bi-lightbulb',      text: 'Problem Solver' },
        { icon: 'bi-rocket-takeoff', text: 'Always Learning' }
    ],
    quote: 'I enjoy turning ideas into real solutions.'                // PLACEHOLDER - your own line
};

const education = [
    { title: 'Diploma in Information Technology (Full Stack)', place: 'Republic Polytechnic', years: 'PLACEHOLDER - e.g. 2025 - 2028', text: 'PLACEHOLDER - modules you enjoyed, GPA or projects.' },
    { title: 'PLACEHOLDER - previous school', place: 'PLACEHOLDER', years: 'PLACEHOLDER', text: 'PLACEHOLDER - e.g. O-Levels / N-Levels.' }
];

// Skill groups for the bars on the About page (level is 0 - 100)
const skillGroups = [
    { icon: 'bi-window-stack', name: 'Frontend', level: 80, tools: ['HTML', 'CSS', 'JavaScript', 'Bootstrap'] },
    { icon: 'bi-hdd-network',  name: 'Backend',  level: 75, tools: ['Node.js', 'Express', 'EJS'] },
    { icon: 'bi-database',     name: 'Database', level: 70, tools: ['MySQL'] },
    { icon: 'bi-tools',        name: 'Tools',    level: 70, tools: ['Git', 'GitHub', 'VS Code', 'Figma'] }
];


// ------------------------------------------------------------
// PROJECT CATEGORIES (the tabs on the Portfolio page, in this order)
// ------------------------------------------------------------
const categories = [
    { key: 'web',    label: 'Web Development',     icon: 'bi-window-stack',          accent: 'var(--primary)',       blurb: 'Full stack web apps, from database to interface.' },
    { key: 'mobile', label: 'Mobile Development',  icon: 'bi-phone',                 accent: 'var(--accent-sky)',    blurb: 'Apps built for phones and tablets.' },
    { key: 'uiux',   label: 'UI / UX Design',      icon: 'bi-bezier2',               accent: 'var(--accent-indigo)', blurb: 'Research, wireframes and prototypes before any code.' },
    { key: 'devops', label: 'DevOps & Automation', icon: 'bi-gear-wide-connected',   accent: 'var(--accent-mint)',   blurb: 'Pipelines, containers, tests and automated workflows.' }
];

// ------------------------------------------------------------
// HOW TO FILL IN A PROJECT  (copy this shape, delete what you do not need)
//
// category : the tab the project appears in  ->  'web' | 'mobile' | 'uiux' | 'devops'
// types    : (optional) what the project covers, first one is shown first.
//            e.g. ['web', 'devops'] shows the Web block AND the DevOps block in "Tech Used".
// show     : (optional) pick the sections you want, in any case. Leave it out = every section
//            that has content is shown. Empty sections are always hidden.
//            Names: 'overview' 'audience' 'tech' 'features' 'demo' 'learning'
//
// detail: {
//   overview : 'General description of the project (no problem statement).',
//   audience : [ { icon: 'bi-person', title: 'Customers', text: 'Who they are and what they need.' } ],
//   tech     : [ { icon: 'bi-hdd-network', name: 'Node.js + Express', use: 'Brief: what you used it for and where in the project.' },
//                { name: 'MySQL', use: 'Stores users, movies and bookings.' } ],
//   features : [ { icon: 'bi-stars', title: 'Feature', text: 'What it does.' } ],   // heading changes by type
//   demoVideo: 'https://www.youtube.com/embed/VIDEO_ID',
//   liveUrl  : 'https://...',
//   github   : 'https://github.com/...',
//   learning : [ 'One thing I learned.', 'Another thing I learned.' ]
// }
// ------------------------------------------------------------
// Layout-only placeholder content for each project type. Replace per project when you have real data.
const phCommon = {
    overview: 'PLACEHOLDER - 2 to 3 sentences about the project in general: what it is and what it does.',
    audience: [
        { icon: 'bi-person',      title: 'PLACEHOLDER - main users', text: 'PLACEHOLDER - who they are and what they need.' },
        { icon: 'bi-person-gear', title: 'PLACEHOLDER - other users', text: 'PLACEHOLDER - e.g. admins or staff.' }
    ],
    demoVideo: '',
    liveUrl: '',
    github: '',
    learning: [
        'PLACEHOLDER - something technical you learned.',
        'PLACEHOLDER - something about teamwork or planning.',
        'PLACEHOLDER - something you would do differently next time.'
    ]
};
const phFeatures = [
    { icon: 'bi-stars',            title: 'PLACEHOLDER - feature one',   text: 'PLACEHOLDER - what it does.' },
    { icon: 'bi-lightning-charge', title: 'PLACEHOLDER - feature two',   text: 'PLACEHOLDER - what it does.' },
    { icon: 'bi-shield-check',     title: 'PLACEHOLDER - feature three', text: 'PLACEHOLDER - what it does.' },
    { icon: 'bi-grid',             title: 'PLACEHOLDER - feature four',  text: 'PLACEHOLDER - what it does.' }
];
const phGroup = (icon, title) => ({ icon, title, points: ['PLACEHOLDER - a skill you learned here.', 'PLACEHOLDER - how you improved at it.'] });
const phLearn = {
    web:    [phGroup('bi-hdd-network', 'Back-end skills'), phGroup('bi-window-stack', 'Front-end skills'), phGroup('bi-people', 'Teamwork and Git')],
    mobile: [phGroup('bi-phone', 'App building skills'), phGroup('bi-cpu', 'Working with the device'), phGroup('bi-bug', 'Testing and debugging')],
    uiux:   [phGroup('bi-search', 'Research skills'), phGroup('bi-vector-pen', 'Design skills'), phGroup('bi-chat-square-text', 'Feedback and improving')],
    devops: [phGroup('bi-diagram-3', 'Pipeline and automation skills'), phGroup('bi-box-seam', 'Containers and tools'), phGroup('bi-shield-check', 'Testing and reliability')]
};
const phDetail = {
    web: {
        ...phCommon,
        learning: phLearn.web,
        tech: [
            { icon: 'bi-hdd-network', name: 'Node.js + Express', use: 'PLACEHOLDER - what you used it for and where in the project, e.g. the server, routes and login.' },
            { icon: 'bi-database',    name: 'MySQL',             use: 'PLACEHOLDER - e.g. where the data is stored and what is saved.' },
            { icon: 'bi-window',      name: 'EJS + Bootstrap',   use: 'PLACEHOLDER - e.g. how the pages are built and styled.' }
        ],
        features: phFeatures
    },
    mobile: {
        ...phCommon,
        learning: phLearn.mobile,
        tech: [
            { icon: 'bi-phone',    name: 'React Native', use: 'PLACEHOLDER - what you used it for and where in the app.' },
            { icon: 'bi-database', name: 'PLACEHOLDER',  use: 'PLACEHOLDER - e.g. storage or API used and where.' }
        ],
        features: phFeatures
    },
    uiux: {
        ...phCommon,
        learning: phLearn.uiux,
        prototypeUrl: '',
        tech: [
            { icon: 'bi-bezier2', name: 'Figma',       use: 'PLACEHOLDER - wireframes, high-fidelity screens and the clickable prototype.' },
            { icon: 'bi-brush',   name: 'PLACEHOLDER', use: 'PLACEHOLDER - e.g. research or testing tools and where you used them.' }
        ],
        features: [
            { icon: 'bi-palette',    title: 'PLACEHOLDER - design goal one',   text: 'PLACEHOLDER - what the design aims for.' },
            { icon: 'bi-universal-access', title: 'PLACEHOLDER - design goal two', text: 'PLACEHOLDER - what the design aims for.' },
            { icon: 'bi-eye',        title: 'PLACEHOLDER - design goal three', text: 'PLACEHOLDER - what the design aims for.' },
            { icon: 'bi-phone',      title: 'PLACEHOLDER - design goal four',  text: 'PLACEHOLDER - what the design aims for.' }
        ]
    },
    devops: {
        ...phCommon,
        learning: phLearn.devops,
        tech: [
            { icon: 'bi-box-seam',     name: 'Docker',          use: 'PLACEHOLDER - e.g. packages the app into a container.' },
            { icon: 'bi-github',       name: 'GitHub Actions',  use: 'PLACEHOLDER - e.g. runs the build and tests on every push.' },
            { icon: 'bi-robot',        name: 'n8n',             use: 'PLACEHOLDER - e.g. automated workflows and Telegram messages.' },
            { icon: 'bi-hdd-stack',    name: 'Ansible',         use: 'PLACEHOLDER - e.g. configures and deploys the server.' }
        ],
        features: [
            { icon: 'bi-arrow-repeat',  title: 'PLACEHOLDER - automation one',   text: 'PLACEHOLDER - what it automates.' },
            { icon: 'bi-robot',         title: 'PLACEHOLDER - automation two',   text: 'PLACEHOLDER - what it automates.' },
            { icon: 'bi-shield-check',  title: 'PLACEHOLDER - automation three', text: 'PLACEHOLDER - what it automates.' },
            { icon: 'bi-bell',          title: 'PLACEHOLDER - automation four',  text: 'PLACEHOLDER - what it automates.' }
        ]
    }
};

const projects = [
    {
        slug: 'showtime',
        title: 'ShowTime Cinema Booking',
        category: 'web',
        course: 'C237 CA2',
        summary: 'Full-stack cinema booking web app with accounts, user and admin roles, seat booking and an admin dashboard.',
        tags: ['Node.js', 'Express', 'MySQL', 'EJS'],
        image: '/images/showtime-cover.jpg',
        placeholder: false,
        detail: {
            overview: 'ShowTime is an online cinema booking web app. Customers register and log in, browse the movies that are showing, pick a cinema and showtime, choose their seats on a seat map and book their tickets. They can look back at their booking history, cancel a booking, and rate and review movies. Payment is not handled inside the app: a booking is saved with all its details and the customer pays in person at the cinema. Admins log in to their own dashboard, where they see an overview of the system and manage the movies, cinemas and user accounts. Every page is built on the server with EJS, and all the data lives in one MySQL database, so whatever an admin changes shows up for customers straight away.',
            audience: [
                { icon: 'bi-person-check', title: 'Cinema customers', text: 'People who want to look through what is showing, choose their seats and book tickets without queuing at the counter.' },
                { icon: 'bi-person-gear',  title: 'Cinema admins',    text: 'Staff who keep movies, cinemas and user accounts up to date from one dashboard.' }
            ],
            tech: [
                { icon: 'bi-filetype-html', name: 'HTML',                  use: 'Gives structure to every page: login, movie list, seat selection, bookings and the admin dashboard. It is written inside EJS templates.' },
                { icon: 'bi-filetype-css',  name: 'CSS + Bootstrap',       use: 'A custom stylesheet gives ShowTime its look, and Bootstrap 5 with Bootstrap Icons handles the responsive layout, forms and buttons.' },
                { icon: 'bi-filetype-js',   name: 'JavaScript',            use: 'Runs all the server logic (routes, validation, booking and role checks). Small scripts in the browser show or hide the password on the login, register and reset pages.' },
                { icon: 'bi-hdd-network',   name: 'Node.js + Express',     use: 'Runs the server and the routes. Middleware checks that a user is logged in, or is an admin, before a protected page opens.' },
                { icon: 'bi-window',        name: 'EJS',                   use: 'Builds each page on the server from the database data, such as the movies, showtimes, seat map and booking history.' },
                { icon: 'bi-database',      name: 'MySQL',                 use: 'Stores users, cinemas, halls, movies, showtimes, bookings, booked seats and reviews. SQL queries from the mysql2 library read and write the data.' },
                { icon: 'bi-shield-lock',   name: 'express-session + connect-flash', use: 'Keeps users logged in between pages and shows one-time success and error messages.' }
            ],
            features: [
                { icon: 'bi-person-lock',       title: 'Accounts & login',        text: 'Register, log in and out, edit your profile and email, delete your account, and reset a forgotten password with a verification code.' },
                { icon: 'bi-people',            title: 'User and admin roles',    text: 'Customers and admins see different menus and pages, and protected pages are blocked for anyone without the right role.' },
                { icon: 'bi-film',              title: 'Movies, cinemas & showtimes', text: 'Browse and search what is showing, where, and when, with details for each movie.' },
                { icon: 'bi-grid-3x3-gap',      title: 'Seat selection & booking', text: 'Pick seats on a seat map, book tickets, and check or cancel your bookings later.' },
                { icon: 'bi-star',              title: 'Movie reviews',           text: 'Rate and review movies you have watched.' },
                { icon: 'bi-speedometer2',      title: 'Admin dashboard',         text: 'Admins see an overview and manage movies, cinemas, halls, showtimes, bookings and user accounts in one place.' }
            ],
            screenshots: [
                { image: '/images/showtime-movies.png',    caption: 'Movies: browse what is showing and see which cinemas play each one' },
                { image: '/images/showtime-cinemas.png',   caption: 'Cinemas: pick where to watch' },
                { image: '/images/showtime-showtimes.png', caption: 'Showtimes: dates, times and seats available' }
            ],
            // Videos: for one video use  demoVideo: 'https://www.youtube.com/embed/VIDEO_ID'
            // For two (customer and admin) use the list below. A file like '/videos/showtime-customer.mp4' also works.
            demos: [
                { title: 'ShowTime demo', url: '/videos/Showtime_demo.mp4',
                  text: 'A short walkthrough of the app in use: browsing movies and cinemas, checking showtimes, choosing seats and booking tickets.' }
                // { title: 'Another video', url: 'https://www.youtube.com/embed/VIDEO_ID' },
            ],
            liveUrl: 'https://c237-008-showtime-8k6i.onrender.com/login',
            github: 'https://github.com/Muhd-Hariz-25/C237-008-ShowTime',
            learning: [
                {
                    icon: 'bi-hdd-network', title: 'Back-end development',
                    points: [
                        'Went from simple pages to a full server: routes, forms, sessions and middleware that decide who can open which page.',
                        'Got comfortable reading and fixing server errors instead of guessing.'
                    ]
                },
                {
                    icon: 'bi-shield-lock', title: 'Security and accounts',
                    points: [
                        'Learned how login, roles (user and admin) and protected pages fit together.',
                        'Built a password reset with a 6-digit code that expires after 10 minutes, and learned why input must be checked on the server, not just in the form.'
                    ]
                },
                {
                    icon: 'bi-database', title: 'Databases',
                    points: [
                        'Improved at working with related tables (users, bookings, showtimes) and writing queries that connect them.'
                    ]
                },
                {
                    icon: 'bi-people', title: 'Teamwork and Git',
                    points: [
                        'Learned to split an app into modules, work on separate Git branches and merge without breaking the main code.',
                        'Learned that clear communication saves more time than fast typing.'
                    ]
                }
            ]
        }
    },
    {
        slug: 'c270-devops',
        title: 'RP Sports Facility Booking',
        category: 'devops',
        types: ['devops', 'web'],
        course: 'C270 CA2',
        summary: 'A sports facility booking web app for Republic Polytechnic, with a Jenkins pipeline that tests, scans and deploys it automatically.',
        tags: ['Jenkins', 'Docker', 'Ansible', 'Jest', 'n8n'],
        image: '/images/c270-home.png',
        placeholder: false,
        detail: {
            overview: 'RP Sports Facility Booking is a web app where students and staff check which sports facility slots are free and book them online. Before this, the booking form had no live availability, no cancellation and no maintenance notices. Users search by facility name and date and see a live grid where every time slot is Available, Booked or Under Maintenance. Facilities are closed on Sundays and public holidays, slots that have already passed are hidden, and the same slot can never be booked twice. Users can view their booking history and cancel a booking. Admins add, edit and delete facilities and schedule maintenance over a date range, which automatically cancels the bookings in that window and shows the affected users an alert the next time they log in. The DevOps side turns the app into a pipeline: Jenkins pulls every change from GitHub, tests it with Jest, packages it with Docker, scans it with Trivy and deploys it to a cloud server, with Ansible preparing the server and a cloud database behind it.',
            audience: [
                { icon: 'bi-mortarboard', title: 'RP students', text: 'Sign up with their 8-digit RP email to see free slots and book, cancel and track their bookings.' },
                { icon: 'bi-person-badge', title: 'RP staff', text: 'Use their RP staff email to book facilities for training and events.' }
            ],
            appFeatures: [
                { title: 'Sign up and login',        text: 'Only RP student (@myrp.edu.sg) and staff (@rp.edu.sg) emails can register. Passwords are hashed with bcrypt, and users and admins get different access.' },
                { title: 'Forgot password',          text: 'A verification code is sent by email, and the password can be reset once the code is correct.' },
                { title: 'Facility search',          text: 'Filter the facilities by name and date.' },
                { title: 'Live availability',        text: 'Every time slot shows as Available, Booked or Under Maintenance. Facilities are closed on Sundays and public holidays, and slots that have already passed are hidden.' },
                { title: 'Booking',                  text: 'Book any available slot straight from the search page. The same facility, date and time can never be booked twice.' },
                { title: 'My bookings',              text: 'See your booking history and cancel a booking.' },
                { title: 'Facility management (admin)', text: 'Add, edit and delete facilities, and see full details such as capacity, category, location, equipment and description.' },
                { title: 'Maintenance (admin)',      text: 'Mark a facility unavailable for a date range. Bookings inside that range are cancelled automatically and the affected users see an alert the next time they log in.' },
                { title: 'Reminders endpoint',       text: 'An API at /api/bookings/reminders that automation tools like n8n can use to send booking reminders.' }
            ],
            tech: [
                { icon: 'bi-filetype-js',        name: 'Node.js, Express and EJS', use: 'The back end and the page templates: routes, login pages, search, bookings and the admin pages.' },
                { icon: 'bi-bootstrap',          name: 'Bootstrap 5 and Icons',    use: 'Styling the pages so they work on desktop and phone.' },
                { icon: 'bi-database',           name: 'MySQL',                    use: 'Stores users, facilities, bookings and maintenance. An init.sql file creates the tables and the 8 facilities for local development.' },
                { icon: 'bi-lock',               name: 'bcryptjs and express-session', use: 'Hashing passwords and keeping users logged in, with separate user and admin roles.' },
                { icon: 'bi-envelope',           name: 'Nodemailer',               use: 'Sends the welcome email, the forgot-password code and the notice when an admin cancels a booking.' },
                { icon: 'bi-github',             name: 'GitHub',                   use: 'Keeps the code, branches and merges, and is where Jenkins pulls the latest code from.' },
                { icon: 'bi-bug',                name: 'Jest and Supertest',        use: '39 automated tests cover authentication, bookings and facility routes. They run in the pipeline, and a failing test blocks the deployment.' },
                { icon: 'bi-box-seam',           name: 'Docker',                   use: 'A Dockerfile (node:22-alpine) packages the app into an image that runs the same everywhere, and a .dockerignore keeps node_modules, .env and .git out of it.' },
                { icon: 'bi-layers',             name: 'Docker Compose and nginx', use: 'Compose runs the app and nginx together. Nginx is a reverse proxy that sends traffic from port 80 to the app on port 3000.' },
                { icon: 'bi-gear-wide-connected', name: 'Jenkins',                 use: 'Runs the whole pipeline from a Jenkinsfile. Jenkins itself runs in a Docker container.' },
                { icon: 'bi-hdd-rack',           name: 'Ansible',                  use: 'A playbook sets up the cloud server and installs Docker and the Docker Compose plugin, so no manual setup is needed.' },
                { icon: 'bi-shield-check',       name: 'Trivy',                    use: 'A reusable script (trivy-scan.sh) scans the Docker image for HIGH and CRITICAL vulnerabilities on every build.' },
                { icon: 'bi-cloud',              name: 'AWS EC2',                  use: 'The Ubuntu cloud server the app was deployed to.' },
                { icon: 'bi-database-gear',      name: 'AWS RDS',                  use: 'A managed MySQL database for production. db.js reads its connection details from environment variables, so switching between local and cloud needs no code changes.' },
                { icon: 'bi-key',                name: 'Environment variables',    use: 'Database and email credentials are supplied at runtime, and .gitignore keeps .env and the SSH key out of GitHub.' },
                { icon: 'bi-diagram-2',          name: 'n8n',                      use: 'Automation workflows. The app calls an n8n webhook when maintenance cancels bookings.' }
            ],
            features: [
                { icon: 'bi-arrow-repeat',   title: 'Jenkins pipeline',          text: 'One run does it all: pull the code, set up the server, install, test, build the image, scan it, deploy and check the containers are running.' },
                { icon: 'bi-hdd-rack',       title: 'Server setup with Ansible', text: 'A playbook updates packages, installs Docker and the Compose plugin and sets permissions, so a fresh server is ready with one command.' },
                { icon: 'bi-bug',            title: 'Tests as a gate',           text: 'The Jest and Supertest tests must pass before the Docker image is built, so broken code never gets deployed.' },
                { icon: 'bi-shield-check',   title: 'Security scan',             text: 'Trivy scans every Docker image for serious vulnerabilities on every build.' },
                { icon: 'bi-box-seam',       title: 'Containers and proxy',      text: 'Docker Compose runs the app behind an nginx reverse proxy, ready for HTTPS later.' },
                { icon: 'bi-database-gear',  title: 'Cloud database',            text: 'The app moved from local MySQL to AWS RDS by changing environment variables only, with no code changes.' },
                { icon: 'bi-calendar-x',     title: 'Maintenance automation',    text: 'Scheduling maintenance cancels the affected bookings, blocks those slots and alerts the users on their next login.' },
                { icon: 'bi-key',            title: 'No secrets in GitHub',      text: 'Credentials come from environment variables, and .gitignore keeps .env and the SSH key out of the repo.' }
            ],
            screenshots: [
                { image: '/images/c270-search.png',      caption: 'Search: live availability for every time slot' },
                { image: '/images/c270-facilities.png',  caption: 'Facilities: admins add, edit and delete facilities' },
                { image: '/images/c270-maintenance.png', caption: 'Maintenance: block a facility for a date range' }
            ],
            demos: [
                { title: 'App demo',         url: '/videos/RP_Sports_facility_demo.mp4', text: 'The booking app in use. A user searches a facility and date, books a slot and cancels one. Then an admin manages facilities and schedules maintenance, which cancels the affected bookings automatically and blocks those slots.' },
                { title: 'Jenkins pipeline', url: '/videos/Jenkins_demo.mp4',            text: 'A walkthrough of a previous pipeline run: checkout from GitHub, Ansible server setup, the 39 Jest tests, the Docker build, the Trivy scan, and the deployment to AWS, finishing with the running containers.' }
            ],
            liveUrl: 'https://c270-rp-sports-facility.onrender.com',
            github: 'https://github.com/WeiXiangWee/C270-DevOps-Team5',
            learning: [
                {
                    icon: 'bi-arrow-repeat', title: 'CI/CD pipelines',
                    points: [
                        'Learned to write a Jenkinsfile and split a release into stages.',
                        'Improved at reading failed build logs to find the cause, such as a git authentication error or a missing report.'
                    ]
                },
                {
                    icon: 'bi-box-seam', title: 'Containers',
                    points: [
                        'Learned Docker, Docker Compose and health checks.',
                        'Understood why DB_HOST=db works inside containers but localhost does not.'
                    ]
                },
                {
                    icon: 'bi-cloud', title: 'Cloud and servers',
                    points: [
                        'Launched an EC2 server, connected with SSH keys, opened a port with a security group, moved the database to AWS RDS and got more comfortable with Linux.',
                        'Learned why Ansible prepares the server while Jenkins deploys the app.'
                    ]
                },
                {
                    icon: 'bi-bug', title: 'Testing',
                    points: [
                        'Wrote Jest and Supertest tests and saw how they act as a quality gate before a build.',
                        'Realised most of my tests check logic, not the real routes or database, so next time I would test those too.'
                    ]
                },
                {
                    icon: 'bi-shield-lock', title: 'Security',
                    points: [
                        'Practised password hashing with bcrypt, SQL placeholders, keeping secrets in environment variables and out of GitHub, and scanning images for vulnerabilities.'
                    ]
                },
                {
                    icon: 'bi-people', title: 'Debugging and teamwork',
                    points: [
                        'Fixed real problems: a dotenv version issue, an SMTP certificate error and duplicate routes.',
                        'Worked with Git branches and merge conflicts, and shared DevOps tasks across the team.'
                    ]
                }
            ]
        }
    },
    {
        slug: 'mobile-1',
        title: 'Mobile Project One',
        category: 'mobile',
        course: 'PLACEHOLDER',
        summary: 'PLACEHOLDER - a mobile app project, not added yet.',
        tags: ['Mobile'],
        image: null,
        placeholder: true,
        detail: phDetail.mobile
    },
    {
        slug: 'sneakers-spot',
        title: 'Sneakers Spot',
        category: 'uiux',
        course: 'Solo UI / UX project',
        summary: 'A sustainable e-commerce website for recycled, vegan and pre-loved sneakers, designed in Figma from research and wireframes to a clickable prototype.',
        tags: ['Figma', 'User Research', 'Wireframes', 'Prototyping', 'Mobile Design'],
        image: '/images/sneakers-cover.png',
        placeholder: false,
        show: ['overview', 'audience', 'tech', 'features', 'design'],
        detail: {
            overview: 'Sneakers Spot is a sustainable e-commerce website that I designed on my own in Figma. It sells recycled, vegan and pre-loved sneakers, so shoppers can buy everyday pairs without costing the earth. I started with user research and a persona, planned the pages with low-fi and hi-fi wireframes, chose a warm, earthy visual direction (cream, sand and amber, a bold heading font, a clean body font and a monospace font for buttons and labels), and then built the final desktop and mobile designs and a Figma prototype with real interactions.',
            audience: [
                { icon: 'bi-people', title: 'Sustainable shoppers', text: 'Anyone who wants everyday sneakers and would like to buy them in a more sustainable way, from recycled and vegan materials to pre-loved pairs.' }
            ],
            tech: [
                { icon: 'bi-bezier2',  name: 'Figma',            use: 'Used for the moodboard, low-fi and hi-fi wireframes (web and mobile), components and the clickable prototype, with interactions, animations, variables and conditionals.' },
                { icon: 'bi-image',    name: 'Unsplash plugin',  use: 'Brings in photos for the hero, feature cards and moodboard so the pages look real.' },
                { icon: 'bi-emoji-smile', name: 'Icons8 plugin', use: 'Provides the icons used across the navigation, product pages and sustainability details.' }
            ],
            features: [
                { icon: 'bi-bag',                  title: 'Cart drawer',               text: 'A slide-in bag that confirms an item was added, with quick View cart and Check out buttons.' },
                { icon: 'bi-bag-x',                title: 'Smart empty bag',           text: 'An empty bag gives helpful next steps instead of a dead end.' },
                { icon: 'bi-person-lock',          title: 'Login before checkout',     text: 'Shoppers are asked to log in first, and a saved address makes checkout faster.' },
                { icon: 'bi-images',               title: 'Thumbnail gallery',         text: 'Product photos can be browsed with a thumbnail strip and arrows.' },
                { icon: 'bi-tags',                 title: 'Recycled and Pre-loved tags', text: 'Clear tags and sustainability details on every product show what makes each pair greener.' },
                { icon: 'bi-list',                 title: 'Sticky menu',               text: 'The navigation stays at the top while scrolling, so the bag and search are always close.' }
            ],
            designGroups: [
                { title: 'Moodboard & Visual Direction', nav: 'Moodboard', icon: 'bi-palette', text: 'The colours, fonts and UI elements that set the warm, earthy look: cream, sand and amber, a bold heading font, a clean body font and a monospace font for buttons and labels. Inspiration images were made with Figma AI.',
                  items: [
                    { image: '/images/sneakers-moodboard.png', caption: 'Colour palette, typography and UI elements' }
                  ] },
                { title: 'Low-fi wireframes (web)', nav: 'Low-fi Wireframes', icon: 'bi-grid-3x3', text: 'First sketches of every page in black and white, to plan the layout and the clicks before choosing any colours.',
                  items: [
                    { image: '/images/sneakers-lowfi-home.png',     caption: 'Home' },
                    { image: '/images/sneakers-lowfi-shop.png',     caption: 'Shop with filters' },
                    { image: '/images/sneakers-lowfi-product.png',  caption: 'Product page' },
                    { image: '/images/sneakers-lowfi-cart.png',     caption: 'Cart and empty state' },
                    { image: '/images/sneakers-lowfi-checkout.png', caption: 'Checkout (logged in and logged out)' }
                  ] },
                { title: 'Hi-fi designs (web)', nav: 'Hi-fi Web', icon: 'bi-display', text: 'The final desktop pages with the real colours, fonts, photos and icons.',
                  items: [
                    { image: '/images/sneakers-home.png',     caption: 'Home' },
                    { image: '/images/sneakers-shop.png',     caption: 'Shop with filters for material, type and size' },
                    { image: '/images/sneakers-product.png',  caption: 'Product page with thumbnail gallery and sustainability details' },
                    { image: '/images/sneakers-cart.png',     caption: 'Cart with order summary' },
                    { image: '/images/sneakers-checkout.png', caption: 'Checkout with login prompt, shipping and delivery options' }
                  ] }
            ],
            prototypeUrl: 'https://www.figma.com/proto/aove8o9MpNdbPZliCUrAp5/Sneaker-Spot?node-id=37-66&t=6wm63Mi8GxzoWL6Z-1'
        }
    },
    {
        slug: 'web-2',
        title: 'Web Project Two',
        category: 'web',
        course: 'PLACEHOLDER',
        summary: 'PLACEHOLDER - a web project, not added yet.',
        tags: ['Web'],
        image: null,
        placeholder: true,
        detail: phDetail.web
    },
    {
        slug: 'devops-2',
        title: 'DevOps Project Two',
        category: 'devops',
        course: 'PLACEHOLDER',
        summary: 'PLACEHOLDER - a DevOps project, not added yet.',
        tags: ['DevOps'],
        image: null,
        placeholder: true,
        detail: phDetail.devops
    },
    {
        slug: 'livewell',
        title: 'Livewell',
        category: 'mobile',
        course: 'C346 CA1',
        summary: 'A weekly work-life balance tracker that helps busy working adults compare the hours they spend on work, wellbeing and rest against their own targets.',
        tags: ['React Native', 'Expo', 'JavaScript', 'AsyncStorage', 'React Navigation'],
        image: '/images/livewell-cover.jpg',
        placeholder: false,
        detail: {
            overview: 'Livewell is a mobile app for tracking work-life balance one week at a time. Many working adults do not know where their weekly hours go, or whether their routine is improving. Users add activities under Work commitments, Personal wellbeing and Rest and sleep, and set a goal to reduce, increase or maintain each one. During the week, they log the hours they spend, and the app shows their progress against each target. After seven days, the user ends the week to see final results, compare them with the previous week, and plan the next week. All data is saved on the phone, so progress is kept between sessions.',
            audience: [
                { icon: 'bi-person-workspace', title: 'Busy working adults', text: 'Working adults in Singapore who want to balance work, personal wellbeing and rest.' }
            ],
            tech: [
                { icon: 'bi-phone',             name: 'React Native',            use: 'Building the app\'s screens and components.' },
                { icon: 'bi-lightning-charge',  name: 'Expo',                    use: 'Running, testing and configuring the app.' },
                { icon: 'bi-filetype-js',       name: 'JavaScript',              use: 'App logic, validation and calculations.' },
                { icon: 'bi-signpost-split',    name: 'React Navigation',        use: 'Moving between the Home, Add, Edit and Summary screens with a native stack.' },
                { icon: 'bi-device-hdd',        name: 'AsyncStorage',            use: 'Saving activities, the current week and past week results on the phone.' },
                { icon: 'bi-emoji-smile',       name: 'Expo Vector Icons',       use: 'The logo, the navigation bar, the activity icons and the lock icons (Ionicons).' },
                { icon: 'bi-menu-button-wide',  name: 'React Native Picker',     use: 'Choosing an activity\'s category.' },
                { icon: 'bi-phone-landscape',   name: 'Safe Area Context',       use: 'Keeping the floating navigation bar above the phone\'s bottom edge.' },
                { icon: 'bi-hourglass-split',   name: 'Expo Splash Screen',      use: 'A custom splash screen with the app logo.' },
                { icon: 'bi-tools',             name: 'WebStorm, Android Studio emulator and Expo Go', use: 'Writing and testing the app.' },
                { icon: 'bi-github',            name: 'GitHub',                  use: 'Version control and submission.' }
            ],
            features: [
                { icon: 'bi-bar-chart-line',   title: 'Weekly activity tracking', text: 'Users log the hours spent on each activity, grouped into three categories.' },
                { icon: 'bi-bullseye',         title: 'Goal types',               text: 'Each activity can be set to Reduce, Increase or Maintain, with its own weekly target.' },
                { icon: 'bi-funnel',           title: 'Progress filter',          text: 'Users can filter activities by All, Needs attention or On track.' },
                { icon: 'bi-shield-check',     title: 'Input validation',         text: 'The app checks for missing fields, invalid numbers, duplicate names, goals that do not make sense, and weekly totals over 168 hours.' },
                { icon: 'bi-lock',             title: 'Week lock',                text: 'During a week, targets cannot be changed and activities cannot be deleted, so results stay honest.' },
                { icon: 'bi-calendar-check',   title: 'Seven-day week cycle',     text: 'A week can only be ended after seven days, then its results are frozen and saved.' },
                { icon: 'bi-graph-up-arrow',   title: 'Weekly review and comparison', text: 'Users see goals met, each activity\'s result, and a comparison with the previous week.' },
                { icon: 'bi-grid',             title: 'Icon picker and saved data', text: 'Users choose an icon for each activity, and everything is saved on the phone.' }
            ],
            screenshots: [
                { image: '/images/livewell-home.jpg',    caption: 'Home: weekly activities with progress, the week status card and filters' },
                { image: '/images/livewell-add.jpg',     caption: 'Add activity: name, icon, category, goal type, usual hours and target' },
                { image: '/images/livewell-summary.jpg', caption: 'Summary: targets reached, limits kept, and hours recorded vs planned' },
                { image: '/images/livewell-edit.jpg',    caption: 'Edit activity: during a week only hours, name, icon and notes can be changed' }
            ],
            // Demo video and GitHub link: coming soon
            learning: [
                {
                    icon: 'bi-signpost-split', title: 'Multi-screen apps',
                    points: [
                        'Learned how to build a multi-screen React Native app with navigation and shared data.'
                    ]
                },
                {
                    icon: 'bi-device-hdd', title: 'Saving data',
                    points: [
                        'Learned to save and load data with AsyncStorage, and to design a feature that actually needs saved data.'
                    ]
                },
                {
                    icon: 'bi-shield-check', title: 'Validation and edge cases',
                    points: [
                        'Learned to validate user input and handle edge cases, such as zero hours and totals over 168 hours.'
                    ]
                },
                {
                    icon: 'bi-diagram-3', title: 'Planning app logic',
                    points: [
                        'Learned to plan an app\'s logic carefully, because one change, like resetting weekly hours, can affect other screens.'
                    ]
                }
            ]
        }
    },
    {
        slug: 'uiux-2',
        title: 'UI / UX Project Two',
        category: 'uiux',
        course: 'PLACEHOLDER',
        summary: 'PLACEHOLDER - a UI / UX design project, not added yet.',
        tags: ['Figma'],
        image: null,
        placeholder: true,
        detail: phDetail.uiux
    }
];

// ---- do not edit below: fills in the defaults so the pages stay simple ----
const catByKey = Object.fromEntries(categories.map(c => [c.key, c]));
projects.forEach(p => {
    p.types = (p.types && p.types.length) ? p.types : [p.category];
    p.categoryLabel = catByKey[p.category].label;
    p.categoryIcon = catByKey[p.category].icon;
    p.accent = catByKey[p.category].accent;
    p.detail = p.detail || {};
});

module.exports = { profile, about, education, skillGroups, skills, certifications, explore, categories, projects };