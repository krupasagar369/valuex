/**
 * VALUEX INNOVATIONS - PROJECTS PAGE JAVASCRIPT
 * Handles project filtering.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATA ---
    const allProjects = [
        { title: 'E-commerce Platform', category: 'e-commerce', icon: 'fa-shopping-cart', desc: 'Full-featured online shopping platform.', tech: ['React', 'Node.js', 'MongoDB', 'Stripe'] },
        { title: 'Smart Home System', category: 'iot', icon: 'fa-home', desc: 'IoT-based home automation with mobile app.', tech: ['Arduino', 'React Native', 'MQTT', 'Firebase'] },
        { title: 'AI Chatbot', category: 'ai', icon: 'fa-robot', desc: 'Intelligent customer service bot with NLP.', tech: ['Python', 'TensorFlow', 'Flask', 'NLP'] },
        { title: 'Restaurant Management', category: 'web', icon: 'fa-utensils', desc: 'Complete ordering and management system.', tech: ['React', 'Express', 'PostgreSQL', 'Tailwind'] },
        { title: 'Fitness Tracking App', category: 'mobile', icon: 'fa-dumbbell', desc: 'Mobile app for workout tracking and health.', tech: ['Flutter', 'Firebase', 'HealthKit', 'Charts'] },
        { title: "Workflow Automation", category: 'automation', icon: 'fa-cogs', desc: 'n8n-based automation for business processes.', tech: ['n8n', 'Node.js', 'API', 'Webhooks'] },
        { title: 'Social Media Dashboard', category: 'web', icon: 'fa-chart-bar', desc: 'Analytics and management for social platforms.', tech: ['Vue.js', 'Laravel', 'MySQL', 'Chart.js'] },
        { title: 'Image Recognition App', category: 'ai', icon: 'fa-image', desc: 'AI-powered image classification and tagging.', tech: ['Python', 'OpenCV', 'TensorFlow', 'React'] },
        { title: 'Delivery Tracking System', category: 'mobile', icon: 'fa-truck', desc: 'Real-time delivery tracking with GPS integration.', tech: ['React Native', 'Google Maps', 'Node.js', 'Socket.io'] },
    ];

    // --- 2. DOM ELEMENTS ---
    const projectsGrid = document.getElementById('projectsGrid');
    const filterButtons = document.querySelectorAll('.filter-btn');

    // --- 3. FUNCTIONS ---

    /**
     * Renders projects to the DOM.
     * @param {Array} projects - The array of project objects to display.
     */
    function displayProjects(projects) {
        projectsGrid.innerHTML = '';
        if (projects.length === 0) {
            projectsGrid.innerHTML = '<p class="text-center text-muted">No projects found in this category.</p>';
            return;
        }

        projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'col-lg-4 col-md-6';
            projectCard.setAttribute('data-aos', 'fade-up');
            
            projectCard.innerHTML = `
                <div class="project-card">
                    <div class="project-image">
                        <i class="fas ${project.icon}"></i>
                    </div>
                    <div class="project-content">
                        <span class="project-category">${project.category.replace('-', ' ')}</span>
                        <h4 class="project-title">${project.title}</h4>
                        <p class="project-desc">${project.desc}</p>
                        <div class="tech-stack">
                            ${project.tech.map(t => `<span class="tech-badge">${t}</span>`).join('')}
                        </div>
                        <a href="#" class="project-link mt-auto">View Details →</a>
                    </div>
                </div>
            `;
            projectsGrid.appendChild(projectCard);
        });
    }

    /**
     * Filters projects based on the selected category.
     * @param {string} filter - The category to filter by ('all', 'web', etc.).
     */
    function filterProjects(filter) {
        if (filter === 'all') {
            displayProjects(allProjects);
        } else {
            const filtered = allProjects.filter(project => project.category === filter);
            displayProjects(filtered);
        }
    }

    // --- 4. EVENT LISTENERS ---
    filterButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Update active button
            filterButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Filter projects
            const filterValue = button.getAttribute('data-filter');
            filterProjects(filterValue);
        });
    });

    // --- 5. INITIALIZATION ---
    AOS.init({
        duration: 800,
        once: true
    });
    
    displayProjects(allProjects); // Display all projects on initial load
});
