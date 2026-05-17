import React from "react";
import TerminalModule from "react-console-emulator";
import MacWindow from "./MacWindow";
import "./eli.scss";
const Terminal = TerminalModule.default; 

const Eli = ({windowKey, windowName, windows, setWindows}) => {
  const welcomeMessage = `

                  Welcome to Amir's Portfolio                   
                         Terminal v1.0                         


Type 'help' to see all available commands.
Happy exploring! 
`;

  return (
    <MacWindow windowName={windowName} windowKey={windowKey} windows={windows} setWindows={setWindows}>
      <div className="cli-window">
        <Terminal
          commands={{
           
            
            about: {
              description: "About Amir",
              usage: "about",
              fn: () => `
Hi! I'm Amir Khan, a full-stack developer passionate about 
building beautiful and functional web applications. 
I love working with modern technologies and creating 
amazing user experiences.

Location: Khan's Digital Studio 🏢
Experience: 3+ years in web development
Passion: Coding, Design, and Open Source
`,
            },
            projects: {
              description: "List all projects",
              usage: "projects",
              fn: () => `
Featured Projects:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
1. Portfolio Website - React, SCSS, Vite
   A modern macOS-themed portfolio showcase

2. E-Commerce Platform - React, Node.js, MongoDB
   Full-stack marketplace with payment integration

3. Weather App - React, OpenWeather API
   Real-time weather data visualization

4. Task Manager - React, Redux, Firebase
   Collaborative task management system

5. Music Player - React, Spotify API
   Streaming music interface with playlists

Run 'projects --details' for more information
`,
            },
            skills: {
              description: "Display technical skills",
              usage: "skills [--frontend, --backend, --tools]",
              fn: (option) => {
                const frontendSkills = "React • Vue • JavaScript • TypeScript • CSS/SCSS • Tailwind • HTML5";
                const backendSkills = "Node.js • Express • MongoDB • PostgreSQL • Firebase • RESTful APIs";
                const tools = "Git • Docker • Webpack • Vite • VS Code • Figma • Linux • AWS";

                if (option === "--frontend") return `Frontend:\n${frontendSkills}`;
                if (option === "--backend") return `Backend:\n${backendSkills}`;
                if (option === "--tools") return `Tools & Platforms:\n${tools}`;

                return `
Technical Skills:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Frontend:  ${frontendSkills}
Backend:   ${backendSkills}
Tools:     ${tools}

Use 'skills --frontend' for frontend skills
Use 'skills --backend' for backend skills
Use 'skills --tools' for tools & platforms
`;
              },
            },
            experience: {
              description: "Show work experience",
              usage: "experience",
              fn: () => `
Work Experience:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Senior Developer @ Tech Corp (2022 - Present)
  • Led development of 5+ production applications
  • Mentored junior developers
  • Improved performance by 40%

Full Stack Developer @ Digital Solutions (2020 - 2022)
  • Built responsive web applications
  • Managed databases and APIs
  • Collaborated with design teams

Junior Developer @ StartUp Inc (2019 - 2020)
  • Developed frontend components
  • Fixed bugs and maintained code quality
  • Participated in code reviews
`,
            },
            contact: {
              description: "Display contact information",
              usage: "contact",
              fn: () => `
Contact Information:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Email:    amir.khan@email.com
Phone:    +1 (555) 123-4567
Location: San Francisco, CA
Website:  www.amirkhan.dev

Available for: Freelance • Full-time • Consulting

Feel free to reach out! 📧
`,
            },
            socials: {
              description: "Show social media links",
              usage: "socials",
              fn: () => `
Connect with me:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
GitHub:     github.com/amirkhan
LinkedIn:   linkedin.com/in/amirkhan
Twitter:    @amirkhandev
Instagram:  @amirkhan.codes
CodePen:    codepen.io/amirkhan
DevTo:      dev.to/amirkhan
`,
            },
            resume: {
              description: "Open resume",
              usage: "resume",
              fn: () => `
Opening resume...
📄 Resume - Amir Khan.pdf
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
✓ Full resume has been downloaded
✓ View it in your downloads folder

or visit: www.amirkhan.dev/resume
`,
            },
            whois: {
              description: "Who am I?",
              usage: "whois",
              fn: () => `
=====================================
User: Amir Khan
Role: Full Stack Developer
Status: Available for opportunities ✓
Mood: Always ready to code 💻
Coffee Consumption: 3 cups/day ☕
=====================================
`,
            },
            joke: {
              description: "Get a random tech joke",
              usage: "joke",
              fn: () => {
                const jokes = [
                  "Why do Java developers wear glasses? Because they can't C#!",
                  "How many programmers does it take to change a light bulb? None, that's a hardware problem.",
                  "Why do programmers prefer dark mode? Because light attracts bugs!",
                  "Why do variable names never go to the beach? Because they never get released!",
                  "What's a programmer's favorite hangout place? Foo Bar!",
                  "Why did the developer go broke? Because he used up all his cache!",
                ];
                return jokes[Math.floor(Math.random() * jokes.length)];
              },
            },
            "now-playing": {
              description: "Show currently playing song",
              usage: "now-playing",
              fn: () => `
🎵 Now Playing:
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Track: Midnight City
Artist: M83
Album: Hurry Up, We're Dreaming
Duration: ▮▮▮▮▮▮▮▯ 3:45
Status: Playing ⏵

🎧 On Spotify
`,
            },
            date: {
              description: "Show current date and time",
              usage: "date",
              fn: () => new Date().toString(),
            },
            locate: {
              description: "Locate a file (demo)",
              usage: "locate <filename>",
              fn: (...args) => {
                const filename = args.join(" ");
                if (!filename) return "locate: missing filename argument";
                return `Searching for "${filename}"...\n✓ File found at /Users/amir/Documents/${filename}`;
              },
            },
            echo: {
              description: "Echo a passed string",
              usage: "echo <string>",
              fn: (...args) => args.join(" "),
            },
          }}
          welcomeMessage={welcomeMessage}
          promptLabel="amir@khan:~$"
          promptLabelStyle={{ color: "#00FF41" }} 
          
        />
      </div>
    </MacWindow>
  );
};

export default Eli;
