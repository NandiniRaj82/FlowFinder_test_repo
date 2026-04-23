<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Nandini Raj - Software Developer | Portfolio</title>
    <link href="https://fonts.googleapis.com/css2?family=Nunito:wght@400;600;700&family=Poppins:wght@500;600;700&display=swap" rel="stylesheet">
    <style>
        :root {
            --primary-gradient-start: #FF70A6; /* Pink */
            --primary-gradient-end: #FF9770;   /* Orange */
            --secondary-gradient-start: #7AFEFD; /* Cyan */
            --secondary-gradient-end: #48E5C2; /* Teal */
            --accent-purple: #C85CFF;
            --accent-blue: #5CE1E6;
            --accent-green: #97FC56;
            --text-dark: #2c3e50;
            --text-light: #fefefe;
            --card-bg: rgba(255, 255, 255, 0.9);
            --border-radius-lg: 30px;
            --border-radius-md: 20px;
            --shadow-light: 0 10px 30px rgba(0, 0, 0, 0.1);
            --shadow-bold: 0 15px 40px rgba(0, 0, 0, 0.2);
        }

        /* Base Styles */
        body {
            font-family: 'Nunito', sans-serif;
            margin: 0;
            padding: 0;
            background: linear-gradient(135deg, var(--primary-gradient-start) 0%, var(--primary-gradient-end) 100%);
            color: var(--text-dark);
            line-height: 1.6;
            scroll-behavior: smooth;
            overflow-x: hidden;
        }

        h1, h2, h3, h4 {
            font-family: 'Poppins', sans-serif;
            color: var(--text-dark);
            margin-top: 0;
            margin-bottom: 0.5em;
        }

        h1 { font-size: 3.8em; font-weight: 700; line-height: 1.1; }
        h2 { font-size: 2.8em; font-weight: 700; margin-bottom: 1em;}
        h3 { font-size: 1.8em; font-weight: 600; }
        h4 { font-size: 1.3em; font-weight: 600; }

        p {
            margin-bottom: 1em;
        }

        a {
            color: var(--primary-gradient-start);
            text-decoration: none;
            transition: color 0.3s ease;
        }
        a:hover {
            color: var(--accent-purple);
        }

        .container {
            max-width: 1200px;
            margin: 0 auto;
            padding: 20px;
        }

        section {
            padding: 100px 0;
            position: relative;
            background-size: cover;
            background-position: center;
            opacity: 0;
            transform: translateY(40px);
            transition: opacity 1s ease-out, transform 1s ease-out;
        }
        section.is-visible {
            opacity: 1;
            transform: translateY(0);
        }

        /* Gradient backgrounds for sections */
        #hero {
            background: linear-gradient(135deg, #FF70A6 0%, #FF9770 100%);
            color: var(--text-light);
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            padding-top: 80px; /* Account for sticky nav */
            opacity: 1; /* Hero is visible on load */
            transform: translateY(0);
        }
        #hero h1, #hero p {
            color: var(--text-light);
            text-shadow: 2px 2px 5px rgba(0,0,0,0.2);
        }

        #about {
            background: linear-gradient(135deg, #A8E063 0%, #56AB2F 100%); /* Greenish */
        }

        #tech-stack {
            background: linear-gradient(135deg, #6DD5ED 0%, #2193B0 100%); /* Bluish */
        }

        #projects {
            background: linear-gradient(135deg, #FFD194 0%, #D1913C 100%); /* Golden */
        }

        #experience {
            background: linear-gradient(135deg, #FAD7A1 0%, #E96D71 100%); /* Rosy */
        }

        #contact {
            background: linear-gradient(135deg, #C85CFF 0%, #8D2FE7 100%); /* Purplish */
            color: var(--text-light);
        }
        #contact h2, #contact h3, #contact h4, #contact p {
            color: var(--text-light);
        }

        /* Navigation */
        .navbar {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            background: rgba(255, 255, 255, 0.95);
            box-shadow: var(--shadow-light);
            z-index: 1000;
            padding: 15px 0;
            backdrop-filter: blur(10px);
            border-bottom-left-radius: var(--border-radius-md);
            border-bottom-right-radius: var(--border-radius-md);
        }
        .navbar .container {
            display: flex;
            justify-content: space-between;
            align-items: center;
        }
        .navbar-brand {
            font-family: 'Poppins', sans-serif;
            font-size: 1.5em;
            font-weight: 700;
            color: var(--text-dark);
            text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
        }
        .nav-links {
            list-style: none;
            margin: 0;
            padding: 0;
            display: flex;
            gap: 30px;
        }
        .nav-links a {
            font-family: 'Poppins', sans-serif;
            font-weight: 600;
            color: var(--text-dark);
            position: relative;
            padding: 5px 0;
            transition: color 0.3s ease, transform 0.3s ease;
        }
        .nav-links a::after {
            content: '';
            position: absolute;
            width: 0;
            height: 3px;
            background: linear-gradient(90deg, var(--primary-gradient-start), var(--accent-purple));
            bottom: -5px;
            left: 0;
            transition: width 0.3s ease;
            border-radius: 5px;
        }
        .nav-links a:hover {
            color: var(--accent-purple);
            transform: translateY(-3px);
        }
        .nav-links a:hover::after {
            width: 100%;
        }

        /* Buttons */
        .btn {
            display: inline-block;
            padding: 15px 35px;
            border-radius: var(--border-radius-md);
            font-family: 'Poppins', sans-serif;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 1px;
            cursor: pointer;
            border: none;
            transition: all 0.3s ease-in-out;
            box-shadow: var(--shadow-light);
            text-align: center;
        }
        .btn-primary {
            background: linear-gradient(90deg, var(--primary-gradient-start), var(--accent-purple));
            color: var(--text-light);
            transform: scale(1);
        }
        .btn-secondary {
            background: var(--card-bg);
            color: var(--text-dark);
            border: 2px solid var(--primary-gradient-start);
            transform: scale(1);
        }
        .btn:hover {
            transform: translateY(-5px) scale(1.05);
            box-shadow: var(--shadow-bold);
        }
        .btn-primary:hover {
            background: linear-gradient(90deg, var(--primary-gradient-end), var(--accent-purple));
        }

        /* Hero Section Specifics */
        .hero-content {
            text-align: center;
            max-width: 800px;
            margin: 0 auto;
        }
        .hero-badges {
            display: flex;
            flex-wrap: wrap;
            justify-content: center;
            gap: 15px;
            margin-top: 40px;
        }
        .hero-badge {
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(5px);
            color: var(--text-light);
            padding: 8px 18px;
            border-radius: 50px;
            font-size: 0.9em;
            font-weight: 600;
            text-shadow: 1px 1px 2px rgba(0,0,0,0.1);
            transition: transform 0.2s ease;
        }
        .hero-badge:hover {
            transform: translateY(-3px);
            background: rgba(255, 255, 255, 0.3);
        }

        /* About Section */
        .about-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
            align-items: center;
        }
        .about-text {
            background: var(--card-bg);
            padding: 40px;
            border-radius: var(--border-radius-lg);
            box-shadow: var(--shadow-light);
            color: var(--text-dark);
        }
        .about-skills {
            display: flex;
            flex-direction: column;
            gap: 20px;
        }
        .skill-card {
            background: linear-gradient(45deg, var(--secondary-gradient-start), var(--secondary-gradient-end));
            padding: 30px;
            border-radius: var(--border-radius-lg);
            color: var(--text-light);
            box-shadow: var(--shadow-light);
            transition: transform 0.3s ease;
            text-align: center;
        }
        .skill-card:nth-child(even) {
            background: linear-gradient(45deg, var(--accent-purple), var(--primary-gradient-end));
        }
        .skill-card:hover {
            transform: translateY(-10px);
            box-shadow: var(--shadow-bold);
        }
        .skill-card h4 {
            color: var(--text-light);
            margin-bottom: 10px;
        }

        /* Tech Stack */
        .tech-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 25px;
            margin-top: 50px;
        }
        .tech-item {
            background: var(--card-bg);
            padding: 20px;
            border-radius: var(--border-radius-md);
            box-shadow: var(--shadow-light);
            text-align: center;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            position: relative;
            overflow: hidden;
            border: 2px solid transparent;
        }
        .tech-item h3 {
            font-size: 1.2em;
            color: var(--text-dark);
            margin: 0;
            z-index: 2;
            position: relative;
        }
        .tech-item::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: linear-gradient(45deg, var(--accent-blue), var(--accent-green));
            opacity: 0;
            transition: opacity 0.3s ease;
            z-index: 1;
        }
        .tech-item:hover::before {
            opacity: 0.1;
        }
        .tech-item:hover {
            transform: translateY(-8px) scale(1.03);
            box-shadow: var(--shadow-bold);
            border-color: var(--primary-gradient-start);
        }

        /* Projects */
        .projects-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
            gap: 40px;
            margin-top: 50px;
        }
        .project-card {
            background: var(--card-bg);
            border-radius: var(--border-radius-lg);
            box-shadow: var(--shadow-light);
            overflow: hidden;
            transition: transform 0.3s ease, box-shadow 0.3s ease;
            display: flex;
            flex-direction: column;
        }
        .project-card:hover {
            transform: translateY(-10px);
            box-shadow: var(--shadow-bold);
        }
        .project-image-placeholder {
            width: 100%;
            height: 200px;
            background: linear-gradient(45deg, #FFD194, #D1913C);
            border-bottom: 5px solid var(--primary-gradient-start);
        }
        .project-card:nth-child(2) .project-image-placeholder { background: linear-gradient(45deg, #7AFEFD, #48E5C2); }
        .project-card:nth-child(3) .project-image-placeholder { background: linear-gradient(45deg, #C85CFF, #FF70A6); }
        .project-card:nth-child(4) .project-image-placeholder { background: linear-gradient(45deg, #97FC56, #A8E063); }

        .project-content {
            padding: 30px;
            flex-grow: 1;
            display: flex;
            flex-direction: column;
        }
        .project-content h3 {
            color: var(--primary-gradient-start);
            margin-bottom: 15px;
        }
        .project-tags {
            display: flex;
            flex-wrap: wrap;
            gap: 8px;
            margin-top: 15px;
            margin-bottom: 20px;
        }
        .project-tag {
            background: var(--accent-blue);
            color: var(--text-light);
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 0.85em;
            font-weight: 600;
            box-shadow: 0 2px 5px rgba(0,0,0,0.1);
        }
        .project-actions {
            display: flex;
            gap: 15px;
            margin-top: auto; /* Pushes buttons to the bottom */
            justify-content: flex-start;
            flex-wrap: wrap;
        }
        .project-actions .btn {
            padding: 10px 20px;
            font-size: 0.9em;
        }

        /* Experience */
        .experience-timeline {
            display: flex;
            flex-direction: column;
            gap: 60px;
            position: relative;
            margin-top: 50px;
        }
        .experience-timeline::before {
            content: '';
            position: absolute;
            left: 50%;
            width: 4px;
            background: linear-gradient(to bottom, var(--accent-purple), var(--primary-gradient-end), var(--accent-blue));
            top: 0;
            bottom: 0;
            transform: translateX(-50%);
            border-radius: 2px;
        }
        .experience-item {
            display: flex;
            align-items: center;
            position: relative;
            opacity: 0;
            transform: translateY(40px);
            transition: opacity 1s ease-out, transform 1s ease-out;
        }
        .experience-item.is-visible {
            opacity: 1;
            transform: translateY(0);
        }
        .experience-item:nth-child(even) {
            flex-direction: row-reverse;
        }
        .experience-item-content {
            background: var(--card-bg);
            padding: 35px;
            border-radius: var(--border-radius-lg);
            box-shadow: var(--shadow-light);
            max-width: 45%;
            position: relative;
            flex-grow: 1;
        }
        .experience-item:nth-child(odd) .experience-item-content { margin-right: 5%; }
        .experience-item:nth-child(even) .experience-item-content { margin-left: 5%; }

        .experience-item-content h3 {
            color: var(--primary-gradient-start);
            margin-bottom: 5px;
        }
        .experience-item-content h4 {
            color: var(--accent-purple);
            margin-bottom: 15px;
        }
        .experience-details {
            display: flex;
            flex-wrap: wrap;
            gap: 10px;
            margin-bottom: 15px;
        }
        .experience-tag {
            background: var(--accent-green);
            color: var(--text-light);
            padding: 6px 12px;
            border-radius: 20px;
            font-size: 0.8em;
            font-weight: 600;
        }
        .experience-item-content ul {
            list-style: none;
            padding-left: 0;
            margin-top: 15px;
        }
        .experience-item-content ul li {
            position: relative;
            padding-left: 25px;
            margin-bottom: 8px;
            font-size: 0.95em;
            color: var(--text-dark);
        }
        .experience-item-content ul li::before {
            content: '•';
            position: absolute;
            left: 0;
            color: var(--primary-gradient-start);
            font-size: 1.2em;
            line-height: 1;
        }

        .timeline-dot {
            width: 25px;
            height: 25px;
            border-radius: 50%;
            background: linear-gradient(45deg, var(--accent-purple), var(--primary-gradient-end));
            position: absolute;
            left: 50%;
            transform: translateX(-50%);
            z-index: 1;
            box-shadow: 0 0 0 5px rgba(255, 255, 255, 0.3);
        }

        /* Contact */
        .contact-content {
            text-align: center;
            max-width: 800px;
            margin: 0 auto;
        }
        .contact-info {
            display: flex;
            flex-direction: column;
            gap: 20px;
            margin-top: 40px;
        }
        .contact-item {
            background: rgba(255, 255, 255, 0.2);
            backdrop-filter: blur(5px);
            padding: 20px;
            border-radius: var(--border-radius-md);
            color: var(--text-light);
            box-shadow: var(--shadow-light);
            transition: transform 0.3s ease;
        }
        .contact-item:hover {
            transform: translateY(-8px);
            background: rgba(255, 255, 255, 0.3);
        }
        .contact-item h4 {
            color: var(--text-light);
            margin-bottom: 10px;
        }
        .contact-item p {
            font-size: 1.1em;
            margin: 0;
        }
        .contact-item a {
            color: var(--text-light);
            font-weight: 600;
        }
        .contact-item a:hover {
            color: var(--accent-green);
        }
        .send-message-btn {
            margin-top: 50px;
        }

        /* Footer */
        .footer {
            background: #2c3e50;
            color: rgba(255, 255, 255, 0.7);
            padding: 40px 20px;
            text-align: center;
            font-size: 0.9em;
            line-height: 1.8;
        }
        .footer p {
            margin: 0;
            color: inherit;
        }
        .footer span {
            color: #e74c3c; /* Heart color */
            margin: 0 5px;
        }

        /* Responsive Design */
        @media (max-width: 992px) {
            h1 { font-size: 3em; }
            h2 { font-size: 2.2em; }
            h3 { font-size: 1.6em; }
            section { padding: 80px 0; }
            .nav-links { gap: 20px; }
            .experience-timeline::before { left: 20px; transform: translateX(0); }
            .experience-item { flex-direction: column !important; align-items: flex-start; }
            .experience-item-content { max-width: 100%; margin-left: 0 !important; margin-right: 0 !important; }
            .experience-item:nth-child(odd) .experience-item-content { margin-left: 50px !important; }
            .experience-item:nth-child(even) .experience-item-content { margin-left: 50px !important; }
            .timeline-dot { left: 20px; transform: translateX(-50%); }
        }

        @media (max-width: 768px) {
            .navbar .container { flex-direction: column; gap: 15px; }
            .nav-links { margin-top: 10px; flex-wrap: wrap; justify-content: center; gap: 10px 15px; }
            .nav-links a { padding: 5px 10px; font-size: 0.9em; }
            h1 { font-size: 2.5em; }
            h2 { font-size: 1.8em; }
            h3 { font-size: 1.4em; }
            .btn { padding: 12px 25px; font-size: 0.9em; }
            .about-grid { grid-template-columns: 1fr; }
            .tech-grid, .projects-grid { grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); }
            .project-content { padding: 20px; }
            .project-actions { flex-direction: column; gap: 10px; }
            .contact-info { flex-direction: column; }
        }

        @media (max-width: 480px) {
            h1 { font-size: 2em; }
            h2 { font-size: 1.6em; }
            .navbar-brand { font-size: 1.2em; }
            .hero-badges { gap: 10px; }
            .hero-badge { padding: 6px 14px; font-size: 0.8em; }
            .tech-grid { grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); }
            .project-actions { align-items: center; }
        }

        /* Initial hidden state for fade-in on load effect */
        .initial-hidden {
            opacity: 0;
        }
        .fade-in-on-load {
            opacity: 1;
            transition: opacity 1.5s ease-out;
        }
    </style>
</head>
<body class="initial-hidden">

    <nav class="navbar">
        <div class="container">
            <div class="navbar-brand">Nandini Raj - Software Developer | Portfolio</div>
            <ul class="nav-links">
                <li><a href="#hero">Home</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#tech-stack">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#experience">Experience</a></li>
                <li><a href="#contact">Contact</a></li>
            </ul>
        </div>
    </nav>

    <main>
        <section id="hero">
            <div class="container hero-content">
                <h1>Nandini Raj</h1>
                <p>Crafting exceptional digital experiences with cutting-edge technologies, innovative solutions, and pixel-perfect design</p>
                <div style="display: flex; justify-content: center; gap: 20px; margin-top: 40px; flex-wrap: wrap;">
                    <a href="#contact" class="btn btn-primary">Start a Project</a>
                    <a href="#" class="btn btn-secondary">View Resume</a>
                </div>
                <div class="hero-badges">
                    <span class="hero-badge">NR</span>
                    <span class="hero-badge">const</span>
                    <span class="hero-badge">developer</span>
                    <span class="hero-badge">passionate</span>
                    <span class="hero-badge">true</span>
                    <span class="hero-badge">creative</span>
                    <span class="hero-badge">Skills</span>
                    <span class="hero-badge">'React',</span>
                    <span class="hero-badge">'Node.js',</span>
                    <span class="hero-badge">'Python',</span>
                    <span class="hero-badge">'AWS',</span>
                    <span class="hero-badge">'MongoDB',</span>
                    <span class="hero-badge">'TypeScript'</span>
                    <span class="hero-badge">Nandini Raj</span>
                    <span class="hero-badge">React.js Specia|</span>
                    <span class="hero-badge">exceptional digital experiences</span>
                    <span class="hero-badge">pixel-perfect design</span>
                    <span class="hero-badge">Start a Project</span>
                    <span class="hero-badge">View Resume</span>
                    <span class="hero-badge">Software Developer</span>
                    <span class="hero-badge">React.js, Node.js, and Flutter</span>
                </div>
            </div>
        </section>

        <section id="about" class="scroll-reveal">
            <div class="container">
                <h2>About Me</h2>
                <div class="about-grid">
                    <div class="about-text">
                        <p>Discover More</p>
                        <h3>Get to know me better</h3>
                        <p>Hi, I’m Nandini 👋 I'm a passionate Software Developer with expertise in building scalable web applications and mobile solutions. My journey in technology has been driven by curiosity and a desire to create meaningful digital experiences.</p>
                        <p>With strong foundations in both frontend and backend technologies, I specialize in React.js, Node.js, and Flutter. I enjoy working on projects that challenge me to learn new technologies and solve complex problems.</p>
                        <p>Currently, I'm focused on developing innovative solutions that bridge the gap between user needs and technical possibilities. I believe in writing clean, maintainable code and delivering projects that exceed expectations.</p>
                        <div style="display: flex; flex-wrap: wrap; gap: 10px; margin-top: 30px;">
                            <span class="project-tag">Software Developer</span>
                        </div>
                    </div>
                    <div class="about-skills">
                        <div class="skill-card">
                            <h4>Fast Learner</h4>
                            <p>Always eager to learn new technologies and adapt to changing requirements.</p>
                        </div>
                        <div class="skill-card">
                            <h4>Problem Solver</h4>
                            <p>Love tackling complex challenges and finding efficient solutions.</p>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="tech-stack" class="scroll-reveal">
            <div class="container">
                <h2>Tech Stack</h2>
                <div class="tech-grid">
                    <div class="tech-item"><h3>HTML5</h3></div>
                    <div class="tech-item"><h3>CSS3</h3></div>
                    <div class="tech-item"><h3>JavaScript</h3></div>
                    <div class="tech-item"><h3>TypeScript</h3></div>
                    <div class="tech-item"><h3>React</h3></div>
                    <div class="tech-item"><h3>Next.js</h3></div>
                    <div class="tech-item"><h3>Tailwind</h3></div>
                    <div class="tech-item"><h3>Node.js</h3></div>
                    <div class="tech-item"><h3>Python</h3></div>
                    <div class="tech-item"><h3>PHP</h3></div>
                    <div class="tech-item"><h3>C++</h3></div>
                    <div class="tech-item"><h3>C</h3></div>
                    <div class="tech-item"><h3>Express</h3></div>
                    <div class="tech-item"><h3>FastAPI</h3></div>
                    <div class="tech-item"><h3>Flask</h3></div>
                    <div class="tech-item"><h3>MongoDB</h3></div>
                    <div class="tech-item"><h3>MySQL</h3></div>
                    <div class="tech-item"><h3>Firebase</h3></div>
                    <div class="tech-item"><h3>Flutter</h3></div>
                    <div class="tech-item"><h3>Dart</h3></div>
                    <div class="tech-item"><h3>Docker</h3></div>
                    <div class="tech-item"><h3>Kubernetes</h3></div>
                    <div class="tech-item"><h3>YAML</h3></div>
                    <div class="tech-item"><h3>Git</h3></div>
                    <div class="tech-item"><h3>GitHub</h3></div>
                    <div class="tech-item"><h3>Figma</h3></div>
                    <div class="tech-item"><h3>Postman</h3></div>
                    <div class="tech-item"><h3>Tina CMS</h3></div>
                    <div class="tech-item"><h3>Docusaurus</h3></div>
                    <div class="tech-item"><span class="project-tag">Flutter</span></div>
                    <div class="tech-item"><span class="project-tag">Node.js</span></div>
                    <div class="tech-item"><span class="project-tag">MongoDB</span></div>
                    <div class="tech-item"><span class="project-tag">REST API</span></div>
                    <div class="tech-item"><span class="project-tag">React.js</span></div>
                    <div class="tech-item"><span class="project-tag">Tailwind CSS</span></div>
                    <div class="tech-item"><span class="project-tag">QR Code API</span></div>
                    <div class="tech-item"><span class="project-tag">Express.js</span></div>
                    <div class="tech-item"><span class="project-tag">PHP</span></div>
                    <div class="tech-item"><span class="project-tag">JavaScript</span></div>
                    <div class="tech-item"><span class="project-tag">MySQL</span></div>
                    <div class="tech-item"><span class="project-tag">HTML</span></div>
                    <div class="tech-item"><span class="project-tag">CSS</span></div>
                    <div class="tech-item"><span class="project-tag">Enhanced UI consistency by 25%</span></div>
                    <div class="tech-item"><span class="project-tag">Reduced turnaround time by 40%</span></div>
                    <div class="tech-item"><span class="project-tag">Implemented Figma-to-code workflow</span></div>
                    <div class="tech-item"><span class="project-tag">Built reusable component library</span></div>
                </div>
            </div>
        </section>

        <section id="projects" class="scroll-reveal">
            <div class="container">
                <h2>Featured Projects</h2>
                <p style="text-align: center; font-size: 1.2em; margin-bottom: 50px;">Some of my recent work</p>
                <div class="projects-grid">
                    <div class="project-card">
                        <div class="project-image-placeholder"></div>
                        <div class="project-content">
                            <h3>Service Sphere App</h3>
                            <p>A comprehensive Flutter mobile application for streamlined service scheduling of utilities, integrated with Node.js backend and MongoDB for seamless data management.</p>
                            <div class="project-tags">
                                <span class="project-tag">Flutter</span>
                                <span class="project-tag">Node.js</span>
                                <span class="project-tag">MongoDB</span>
                                <span class="project-tag">REST API</span>
                            </div>
                            <div class="project-actions">
                                <a href="#" class="btn btn-secondary">Code</a>
                                <a href="#" class="btn btn-primary">Live Demo</a>
                            </div>
                        </div>
                    </div>

                    <div class="project-card">
                        <div class="project-image-placeholder"></div>
                        <div class="project-content">
                            <h3>Service Sphere Web</h3>
                            <p>React.js web platform version of Service Sphere, providing the same powerful service management capabilities with responsive web design and optimized user experience.</p>
                            <div class="project-tags">
                                <span class="project-tag">React.js</span>
                                <span class="project-tag">Node.js</span>
                                <span class="project-tag">MongoDB</span>
                                <span class="project-tag">Tailwind CSS</span>
                            </div>
                            <div class="project-actions">
                                <a href="#" class="btn btn-secondary">Code</a>
                                <a href="#" class="btn btn-primary">Live Demo</a>
                            </div>
                        </div>
                    </div>

                    <div class="project-card">
                        <div class="project-image-placeholder"></div>
                        <div class="project-content">
                            <h3>Dynamic QR Code Attendance System</h3>
                            <p>Innovative attendance tracking system using dynamically generated QR codes, built with Node.js and MongoDB for automated and secure attendance management.</p>
                            <div class="project-tags">
                                <span class="project-tag">Node.js</span>
                                <span class="project-tag">MongoDB</span>
                                <span class="project-tag">QR Code API</span>
                                <span class="project-tag">Express.js</span>
                            </div>
                            <div class="project-actions">
                                <a href="#" class="btn btn-secondary">Code</a>
                                <a href="#" class="btn btn-primary">Live Demo</a>
                            </div>
                        </div>
                    </div>

                    <div class="project-card">
                        <div class="project-image-placeholder"></div>
                        <div class="project-content">
                            <h3>Furry Friends</h3>
                            <p>Pet adoption website designed to connect loving families with pets in need of homes, featuring search functionality and adoption management built with PHP and MySQL.</p>
                            <div class="project-tags">
                                <span class="project-tag">PHP</span>
                                <span class="project-tag">JavaScript</span>
                                <span class="project-tag">MySQL</span>
                                <span class="project-tag">HTML</span>
                                <span class="project-tag">CSS</span>
                            </div>
                            <div class="project-actions">
                                <a href="#" class="btn btn-secondary">Code</a>
                                <a href="#" class="btn btn-primary">Live Demo</a>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="experience" class="scroll-reveal">
            <div class="container">
                <h2>Experience</h2>
                <p style="text-align: center; font-size: 1.2em; margin-bottom: 50px;">My professional journey</p>
                <div class="experience-timeline">
                    <div class="experience-item">
                        <div class="timeline-dot"></div>
                        <div class="experience-item-content">
                            <h3>Frontend Developer Intern</h3>
                            <h4>Dokaai</h4>
                            <div class="experience-details">
                                <span class="experience-tag">Jun 2025 – Present</span>
                                <span class="experience-tag">Remote</span>
                            </div>
                            <p>Improved UI consistency by 25% across multiple applications. Collaborated closely with design and backend teams to implement responsive user interfaces and optimize user experience.</p>
                            <ul>
                                <li>• Enhanced UI consistency by 25%</li>
                                <li>• Collaborated with cross-functional teams</li>
                                <li>• Implemented responsive design principles</li>
                            </ul>
                        </div>
                    </div>

                    <div class="experience-item">
                        <div class="timeline-dot"></div>
                        <div class="experience-item-content">
                            <h3>SDE Intern</h3>
                            <h4>Koach</h4>
                            <div class="experience-details">
                                <span class="experience-tag">Jan 2025 – Mar 2025</span>
                                <span class="experience-tag">Remote</span>
                            </div>
                            <p>Implemented interactive UI components from Figma designs, reducing development turnaround time by 40%. Created reusable component library to streamline future development processes.</p>
                            <ul>
                                <li>• Reduced turnaround time by 40%</li>
                                <li>• Implemented Figma-to-code workflow</li>
                                <li>• Built reusable component library</li>
                            </ul>
                        </div>
                    </div>

                    <div class="experience-item">
                        <div class="timeline-dot"></div>
                        <div class="experience-item-content">
                            <h3>Project Lead</h3>
                            <h4>SciTech Club</h4>
                            <div class="experience-details">
                                <span class="experience-tag">Dec 2024 – Present</span>
                                <span class="experience-tag">On-site</span>
                            </div>
                            <p>Leading a team to develop innovative projects for college technical infrastructure. Responsible for backend development, API design, and coordinating team efforts to deliver high-quality solutions.</p>
                            <ul>
                                <li>• Leading development team</li>
                                <li>• Backend architecture design</li>
                                <li>• API development and documentation</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
        </section>

        <section id="contact" class="scroll-reveal">
            <div class="container contact-content">
                <h2>Get In Touch</h2>
                <h3>Let's Connect</h3>
                <p>Let's work together on something amazing</p>
                <p>I'm always interested in hearing about new opportunities and exciting projects. Whether you have a question or just want to say hello, I'll try my best to get back to you!</p>
                <div class="contact-info">
                    <div class="contact-item">
                        <h4>Email</h4>
                        <p><a href="mailto:nandiniraj175@gmail.com">nandiniraj175@gmail.com</a></p>
                    </div>
                    <div class="contact-item">
                        <h4>GitHub</h4>
                        <p><a href="https://github.com/NandiniRaj82" target="_blank" rel="noopener noreferrer">github.com/NandiniRaj82</a></p>
                    </div>
                    <div class="contact-item">
                        <h4>LinkedIn</h4>
                        <p><a href="https://linkedin.com/in/nandini-raj-6787242a1" target="_blank" rel="noopener noreferrer">linkedin.com/in/nandini-raj-6787242a1</a></p>
                    </div>
                </div>
                <a href="mailto:nandiniraj175@gmail.com" class="btn btn-primary send-message-btn">Send Message</a>
            </div>
        </section>
    </main>

    <footer class="footer">
        <p>© 2026 Nandini Raj. Made with <span>❤️</span> and lots of coffee.</p>
        <p>Designed & Built with Next.js, Tailwind CSS, and Framer Motion</p>
    </footer>

    <script>
        document.addEventListener('DOMContentLoaded', () => {
            // Fade-in on load
            document.body.classList.remove('initial-hidden');
            document.body.classList.add('fade-in-on-load');

            // Smooth scroll for navigation links
            document.querySelectorAll('a[href^="#"]').forEach(anchor => {
                anchor.addEventListener('click', function (e) {
                    e.preventDefault();
                    document.querySelector(this.getAttribute('href')).scrollIntoView({
                        behavior: 'smooth'
                    });
                });
            });

            // Scroll Reveal Animation
            const sections = document.querySelectorAll('.scroll-reveal');
            const observerOptions = {
                root: null,
                rootMargin: '0px',
                threshold: 0.15 // Adjust as needed, percentage of element visible
            };

            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target); // Stop observing once visible
                    }
                });
            }, observerOptions);

            sections.forEach(section => {
                observer.observe(section);
            });

            // Special handling for timeline items within experience section
            const experienceItems = document.querySelectorAll('.experience-item');
            const experienceObserver = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('is-visible');
                        observer.unobserve(entry.target);
                    }
                });
            }, {
                root: null,
                rootMargin: '0px',
                threshold: 0.3 // More sensitive for individual timeline items
            });

            experienceItems.forEach(item => {
                experienceObserver.observe(item);
            });
        });
    </script>
</body>
</html>