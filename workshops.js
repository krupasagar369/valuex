/**
 * VALUEX INNOVATIONS - WORKSHOPS PAGE JAVASCRIPT
 * Handles workshop filtering.
 */

'use strict';

document.addEventListener('DOMContentLoaded', () => {

    // --- 1. DATA ---
    const allWorkshops = [
        { title: 'Full Stack Web Development Bootcamp', date: 'March 15-17, 2025', time: '10:00 AM - 5:00 PM', mode: 'hybrid', status: 'upcoming', topics: ['React & modern JavaScript', 'Database integration', 'Node.js backend development', 'Deployment & hosting'] },
        { title: 'AI & Machine Learning Workshop', date: 'March 22-23, 2025', time: '2:00 PM - 6:00 PM', mode: 'online', status: 'upcoming', topics: ['ML fundamentals & algorithms', 'Building AI models', 'Neural networks basics', 'Real-world applications'] },
        { title: 'Mobile App Development', date: 'April 5-7, 2025', time: '10:00 AM - 4:00 PM', mode: 'in-person', status: 'upcoming', topics: ['React Native fundamentals', 'App deployment strategies', 'Cross-platform development', 'Best practices & optimization'] },
        { title: 'Data Science with Python', date: 'Feb 10-12, 2025', time: '10:00 AM - 5:00 PM', mode: 'online', status: 'past', topics: ['Pandas & NumPy', 'Data visualization', 'Intro to Scikit-learn', 'Case studies'] },
        { title: 'Cloud & DevOps Fundamentals', date: 'Jan 20-21, 2025', time: '11:00 AM - 4:00 PM', mode: 'hybrid', status: 'past', topics: ['Intro to AWS & Azure', 'Docker basics', 'CI/CD pipelines', 'Infrastructure as Code'] },
    ];

    // --- 2. DOM ELEMENTS ---
    const workshopsList = document.getElementById('workshopsList');
    const filterTabs = document.querySelectorAll('.filter-tab-btn');
    const noWorkshopsMessage = document.getElementById('noWorkshops');

    // --- 3. FUNCTIONS ---

    function displayWorkshops(filter) {
        workshopsList.innerHTML = '';
        noWorkshopsMessage.style.display = 'none';

        let filteredWorkshops = allWorkshops;
        if (filter !== 'all') {
            filteredWorkshops = allWorkshops.filter(ws => ws.status === filter);
        }

        if (filteredWorkshops.length === 0) {
            noWorkshopsMessage.style.display = 'block';
        }

        filteredWorkshops.forEach(workshop => {
            const workshopCard = document.createElement('div');
            workshopCard.className = 'workshop-card';
            workshopCard.setAttribute('data-aos', 'fade-up');
            
            const topicsHTML = workshop.topics.map(topic => `<li><i class="fas fa-check"></i> ${topic}</li>`).join('');

            workshopCard.innerHTML = `
                <div class="workshop-header">
                    <div>
                        <h3 class="workshop-title">${workshop.title}</h3>
                        <div class="workshop-meta">
                            <span><i class="far fa-calendar-alt"></i> ${workshop.date}</span>
                            <span><i class="far fa-clock"></i> ${workshop.time}</span>
                        </div>
                    </div>
                    <span class="mode-badge ${workshop.mode}">${workshop.mode.charAt(0).toUpperCase() + workshop.mode.slice(1)}</span>
                </div>
                <div class="workshop-details">
                    <h5>What you'll learn:</h5>
                    <div class="row">
                        <div class="col-md-6">
                            <ul class="learn-list">
                                ${workshop.topics.slice(0, 2).map(topic => `<li><i class="fas fa-check"></i> ${topic}</li>`).join('')}
                            </ul>
                        </div>
                        <div class="col-md-6">
                            <ul class="learn-list">
                                ${workshop.topics.slice(2, 4).map(topic => `<li><i class="fas fa-check"></i> ${topic}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    <a href="contact.html" class="btn btn-register mt-3">Register Now</a>
                </div>
            `;
            workshopsList.appendChild(workshopCard);
        });
    }

    // --- 4. EVENT LISTENERS ---
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            displayWorkshops(tab.getAttribute('data-filter'));
        });
    });

    // --- 5. INITIALIZATION ---
    AOS.init({
        duration: 800,
        once: true,
        offset: 50,
    });
    
    displayWorkshops('upcoming'); // Show upcoming workshops by default
});
