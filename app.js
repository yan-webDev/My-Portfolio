// ==========================================
// IMPORTS & SETUP
// ==========================================
const express = require('express');
const session = require('express-session');
const flash = require('connect-flash');
const path = require('path');
require('dotenv').config();

const { profile, about, education, skillGroups, skills, certifications, explore, categories, projects } = require('./data/portfolio');
const { sendContactEmail } = require('./mailer');

const app = express();

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

app.use(express.urlencoded({ extended: false }));
app.use(express.static('public'));

app.use(session({
    secret: process.env.SESSION_SECRET || 'dev-secret',
    resave: false,
    saveUninitialized: true,
    cookie: { maxAge: 1000 * 60 * 60 } // 1 hour
}));
app.use(flash());

// ==========================================
// GLOBAL VARIABLES (available in every .ejs file)
// ==========================================
app.use((req, res, next) => {
    res.locals.success = req.flash('success');
    res.locals.error = req.flash('error');
    res.locals.profile = profile;
    res.locals.currentPath = req.path;
    next();
});

// ==========================================
// ROUTES
// ==========================================

// Quick check that the server works (you can delete this later)
app.get('/ping', (req, res) => {
    res.send('Server is running!');
});

// HOME
app.get('/', (req, res) => {
    res.render('index', {
        pageTitle: 'Home',
        featured: projects.filter(p => !p.placeholder).slice(0, 3),
        skills
    });
});

// PORTFOLIO - ?cat=web | mobile | uiux | devops picks the starting tab. Anything else = all.
app.get('/portfolio', (req, res) => {
    const cat = categories.some(c => c.key === req.query.cat) ? req.query.cat : 'all';
    res.render('portfolio', {
        pageTitle: 'Portfolio',
        cat,
        total: projects.length,
        groups: categories.map(c => ({ ...c, items: projects.filter(p => p.category === c.key) }))
    });
});

// ONE PROJECT'S PAGE
app.get('/project/:slug', (req, res) => {
    const project = projects.find(p => p.slug === req.params.slug);
    if (!project) return res.redirect('/portfolio');   // unknown project -> back to the list

    res.render('project', {
        pageTitle: project.title,
        project,
        categories
    });
});

// ABOUT
app.get('/about', (req, res) => {
    res.render('about', { pageTitle: 'About', about, education, skillGroups, certifications, explore });
});

// ONE MILESTONE'S DETAILS PAGE (Awards, Volunteering, ...)
app.get('/about/:slug', (req, res) => {
    const milestone = explore.find(x => x.slug === req.params.slug);
    if (!milestone) return res.redirect('/about');   // unknown name -> back to About
    res.render('milestone', { pageTitle: milestone.title, milestone });
});

// CONTACT - show the page (and keep what the visitor typed if something went wrong)
app.get('/contact', (req, res) => {
    const form = req.session.formData || {};
    delete req.session.formData;
    res.render('contact', { pageTitle: 'Contact', form });
});

// CONTACT - form submitted
app.post('/contact', async (req, res) => {
    const name = (req.body.name || '').trim();
    const email = (req.body.email || '').trim();
    const message = (req.body.message || '').trim();
    const topics = ['Project', 'Collaboration', 'Portfolio feedback', 'Just saying hi'];
    const topic = topics.includes(req.body.topic) ? req.body.topic : '';

    // hidden "website" box: real people leave it empty, bots fill it in -> quietly ignore
    if (req.body.website) {
        req.flash('success', 'Thanks! Your message has been sent.');
        return res.redirect('/contact');
    }

    // 1. check the input
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!name || !emailOk || message.length < 10 || name.length > 80 || message.length > 3000) {
        req.session.formData = { name, email, message, topic };
        req.flash('error', 'Please fill in your name, a valid email and a message of at least 10 characters.');
        return res.redirect('/contact');
    }

    // 2. one message every 30 seconds per visitor
    const now = Date.now();
    if (req.session.lastSent && now - req.session.lastSent < 30000) {
        req.session.formData = { name, email, message, topic };
        req.flash('error', 'Please wait a few seconds before sending another message.');
        return res.redirect('/contact');
    }

    // 3. send the email - only say "sent" if it really was
    try {
        await sendContactEmail({ name, email, message: topic ? `Topic: ${topic}\n\n${message}` : message });
        req.session.lastSent = now;
        req.flash('success', 'Thanks! Your message has been sent. I will get back to you soon.');
    } catch (err) {
        console.error('Contact email failed:', err.message);
        req.session.formData = { name, email, message, topic };
        req.flash('error', 'Sorry, your message could not be sent right now. Please email me directly instead.');
    }
    res.redirect('/contact');
});

// ==========================================
// START SERVER
// ==========================================
const PORT = process.env.PORT || 3000; // Render gives its own port when live
app.listen(PORT, () => {
    console.log(`Portfolio running at http://localhost:${PORT}`);
});