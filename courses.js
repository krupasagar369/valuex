/**
 * VALUEX INNOVATIONS - COURSES PAGE JAVASCRIPT
 * Handles search, filtering, and pagination.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATA ---
    // All your course data is stored here.
    const allCourses = [
        { title: 'C Programming', category: 'programming', level: 'beginner', duration: '2 Months', desc: 'Master the fundamentals of programming with C', features: ['Core programming concepts', 'Data structures basics', 'Memory management', 'Hands-on coding practice'] },
        { title: 'Python Development', category: 'programming', level: 'beginner', duration: '3 Months', desc: 'Learn Python for web, data, and automation', features: ['Python syntax & fundamentals', 'Web frameworks (Django/Flask)', 'Data analysis basics', 'Automation scripts'] },
        { title: 'AI & Machine Learning', category: 'data', level: 'advanced', duration: '4 Months', desc: 'Build intelligent systems with AI/ML', features: ['ML algorithms & models', 'Neural networks & deep learning', 'Natural language processing', 'Real-world AI projects'] },
        { title: 'Java Full Stack', category: 'web-dev', level: 'intermediate', duration: '5 Months', desc: 'End-to-end Java application development', features: ['Core Java & advanced concepts', 'Spring Boot framework', 'Database integration', 'RESTful API development'] },
        { title: 'MEAN Stack', category: 'web-dev', level: 'intermediate', duration: '4 Months', desc: 'MongoDB, Express, Angular, Node.js', features: ['Full JavaScript stack', 'Angular frontend development', 'Node.js backend', 'MongoDB database'] },
        { title: 'Web Technology', category: 'web-dev', level: 'beginner', duration: '3 Months', desc: 'HTML, CSS, JavaScript & modern frameworks', features: ['HTML5 & CSS3 fundamentals', 'JavaScript & ES6+', 'Responsive web design', 'Modern frameworks intro'] },
        { title: 'Digital Marketing', category: 'marketing', level: 'beginner', duration: '2 Months', desc: 'Master online marketing strategies', features: ['SEO & content marketing', 'Social media strategies', 'Google Ads & Facebook Ads', 'Analytics & reporting'] },
        { title: 'Embedded Systems', category: 'hardware', level: 'advanced', duration: '4 Months', desc: 'IoT and embedded programming', features: ['Microcontroller programming', 'Sensor integration', 'Real-time operating systems', 'IoT protocols'] },
        { title: 'Mobile App Development', category: 'web-dev', level: 'intermediate', duration: '4 Months', desc: 'Build native & cross-platform apps', features: ['React Native / Flutter', 'iOS & Android development', 'App deployment', 'Mobile UI/UX'] },
        { title: 'Internet of Things (IoT)', category: 'hardware', level: 'intermediate', duration: '3 Months', desc: 'Connect the physical and digital worlds', features: ['IoT Architecture', 'Sensor Networks', 'Cloud Integration', 'Smart Device Projects'] },
        { title: 'Cloud & DevOps', category: 'web-dev', level: 'advanced', duration: '3 Months', desc: 'AWS, Azure, Docker, Kubernetes', features: ['Cloud platforms (AWS/Azure)', 'Docker containerization', 'CI/CD pipelines', 'Infrastructure as code'] },
        { title: 'Data Science & Analytics', category: 'data', level: 'advanced', duration: '5 Months', desc: 'Turn data into insights', features: ['Statistics & probability', 'Python for data science', 'Data visualization', 'Machine learning basics'] },
        { title: 'SQL & Database', category: 'programming', level: 'beginner', duration: '2 Months', desc: 'Master relational databases', features: ['SQL queries & joins', 'Database design', 'Stored procedures', 'Performance optimization'] },
        { title: 'Advanced MS-OFFICE', category: 'marketing', level: 'beginner', duration: '1 Month', desc: 'Boost your productivity', features: ['Advanced Excel Functions', 'PowerPoint Presentations', 'Word Automation', 'Data Analysis with Excel'] },
    ];

    // --- 2. STATE MANAGEMENT ---
    // Manages the current state of filters, search, and pagination.
    let state = {
        courses: allCourses,
        currentPage: 1,
        coursesPerPage: 6,
        searchTerm: '',
        category: 'all',
        level: 'all'
    };

    // --- 3. DOM ELEMENTS ---
    const courseGrid = document.getElementById('courseGrid');
    const paginationElement = document.getElementById('pagination');
    const searchInput = document.getElementById('courseSearch');
    const categoryFilter = document.getElementById('categoryFilter');
    const levelFilter = document.getElementById('levelFilter');
    const noResults = document.getElementById('noResults');

    // --- 4. CORE FUNCTIONS ---

    /**
     * Renders the course cards to the DOM based on the current state.
     */
    function displayCourses() {
        courseGrid.innerHTML = '';
        noResults.style.display = 'none';

        // Apply filters and search
        let filteredCourses = state.courses.filter(course => {
            const matchesSearch = course.title.toLowerCase().includes(state.searchTerm.toLowerCase());
            const matchesCategory = state.category === 'all' || course.category === state.category;
            const matchesLevel = state.level === 'all' || course.level === state.level;
            return matchesSearch && matchesCategory && matchesLevel;
        });
        
        if (filteredCourses.length === 0) {
            noResults.style.display = 'block';
        }

        // Apply pagination
        const startIndex = (state.currentPage - 1) * state.coursesPerPage;
        const endIndex = startIndex + state.coursesPerPage;
        const paginatedCourses = filteredCourses.slice(startIndex, endIndex);

        // Create and append cards
        paginatedCourses.forEach(course => {
            const courseCard = document.createElement('div');
            courseCard.className = 'col-lg-6';
            courseCard.setAttribute('data-aos', 'fade-up');
            
            courseCard.innerHTML = `
                <div class="course-card">
                    <div class="course-card-header">
                        <span class="level-badge ${course.level}">${course.level.charAt(0).toUpperCase() + course.level.slice(1)}</span>
                        <span class="duration"><i class="far fa-clock"></i> ${course.duration}</span>
                    </div>
                    <div class="course-card-body">
                        <h3 class="course-title">${course.title}</h3>
                        <p class="course-desc">${course.desc}</p>
                        <ul class="course-features">
                            ${course.features.map(feature => `<li><i class="fas fa-check"></i> ${feature}</li>`).join('')}
                        </ul>
                    </div>
                    <div class="course-card-footer">
                        <div class="course-meta">
                            <span><i class="fas fa-video"></i> Live</span>
                            <span><i class="fas fa-certificate"></i> Certified</span>
                        </div>
                        <a href="contact.html" class="btn btn-enroll">Enroll Now</a>
                    </div>
                </div>
            `;
            courseGrid.appendChild(courseCard);
        });
        
        setupPagination(filteredCourses.length);
    }

    /**
     * Sets up the pagination controls.
     * @param {number} totalCourses - The total number of courses after filtering.
     */
    function setupPagination(totalCourses) {
        paginationElement.innerHTML = '';
        const pageCount = Math.ceil(totalCourses / state.coursesPerPage);
        
        if (pageCount <= 1) return;

        const ul = document.createElement('ul');
        ul.className = 'pagination';

        for (let i = 1; i <= pageCount; i++) {
            const li = document.createElement('li');
            li.className = `page-item ${i === state.currentPage ? 'active' : ''}`;
            const a = document.createElement('a');
            a.className = 'page-link';
            a.href = '#';
            a.innerText = i;
            a.addEventListener('click', (e) => {
                e.preventDefault();
                state.currentPage = i;
                displayCourses();
                window.scrollTo(0, document.querySelector('.courses-main-content').offsetTop);
            });
            li.appendChild(a);
            ul.appendChild(li);
        }
        paginationElement.appendChild(ul);
    }

    // --- 5. EVENT LISTENERS ---
    searchInput.addEventListener('input', (e) => {
        state.searchTerm = e.target.value;
        state.currentPage = 1;
        displayCourses();
    });

    categoryFilter.addEventListener('change', (e) => {
        state.category = e.target.value;
        state.currentPage = 1;
        displayCourses();
    });

    levelFilter.addEventListener('change', (e) => {
        state.level = e.target.value;
        state.currentPage = 1;
        displayCourses();
    });
    
    // --- 6. INITIALIZATION ---
    AOS.init({
        duration: 800,
        once: true
    });
    
    displayCourses();
});
