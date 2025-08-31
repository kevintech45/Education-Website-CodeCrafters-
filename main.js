// change navbar styles on scroll

window.addEventListener("scroll", () => {
    document.querySelector("nav").classList.toggle("window-scroll", window.scrollY > 0)
})


// show/hide faq answers

const faqs = document.querySelectorAll(".faq")

faqs.forEach(faq => {
    faq.addEventListener("click", () => {
        faq.classList.toggle("open")

        //change icon
        const icon = faq.querySelector(".faq__icon i")

        if (icon.className === "uil uil-plus") {
            icon.className = "uil uil-minus"
        }
        else {
            icon.className = "uil uil-plus"
        }
    })
})


// show/hide nav bar

const menu = document.querySelector(".nav__menu")
const menuBtn = document.querySelector("#open-menu-btn")
const closeBtn = document.querySelector("#close-menu-btn")


menuBtn.addEventListener("click", () => {
    menu.style.display = "flex";
    closeBtn.style.display = "inline-block";
    menuBtn.style.display = "none";
})


//close nav menu btn

const closeNav = () => {
    menu.style.display = "none";
    closeBtn.style.display = "none";
    menuBtn.style.display = "inline-block";
}

closeBtn.addEventListener("click", closeNav)

// JavaScript for toggle menu (hamburger menu)
const openMenuBtn = document.getElementById('open-menu-btn');
const closeMenuBtn = document.getElementById('close-menu-btn');
const navMenu = document.querySelector('.nav__menu');

// Toggle menu visibility
openMenuBtn.addEventListener('click', () => {
    navMenu.classList.add('show-menu'); // Add class to show menu
    openMenuBtn.style.display = 'none'; // Hide open button
    closeMenuBtn.style.display = 'block'; // Show close button
});

closeMenuBtn.addEventListener('click', () => {
    navMenu.classList.remove('show-menu'); // Remove class to hide menu
    openMenuBtn.style.display = 'block'; // Show open button
    closeMenuBtn.style.display = 'none'; // Hide close button
});

// JavaScript for smooth scrolling for anchor links
const smoothScrollLinks = document.querySelectorAll('a[href^="#"]');
smoothScrollLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault(); // Prevent default anchor click behavior
        const targetId = link.getAttribute('href').substring(1);
        const targetElement = document.getElementById(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 100, // Adjust the scroll position for better visibility
                behavior: 'smooth',
            });
        }
    });
});

// JavaScript for fade-in effect on achievements section when in view
const achievementsSection = document.querySelector('.about__achievements');

function fadeInOnScroll() {
    const sectionTop = achievementsSection.getBoundingClientRect().top;
    const windowHeight = window.innerHeight;

    if (sectionTop < windowHeight - 100) {
        achievementsSection.classList.add('fade-in'); // Add fade-in class when the section is in view
    }
}

window.addEventListener('scroll', fadeInOnScroll);

// JavaScript for handling dynamic content (team members)
const loadMoreButton = document.getElementById('load-more-btn');
const teamMembersContainer = document.getElementById('team-members-container');

if (loadMoreButton) {
    loadMoreButton.addEventListener('click', () => {
        // Dynamically create more team members
        const newTeamMember1 = document.createElement('div');
        newTeamMember1.classList.add('team-member');
        newTeamMember1.innerHTML = `<article class="team__member">
                <div class="team__member-image">
                    <img src="./images/tm7.jpg">
                </div>
                <div class="team__member-info">
                    <h4>Jordan Wells</h4>
                    <p>Senior Educator Specialist</p>
                </div>
                <div class="team__member-socials">
                    <a href="https://instagram.com" target="_blank"><i class="uil uil-instagram"></i></a>
                    <a href="https://twitter.com" target="_blank"><i class="uil uil-twitter-alt"></i></a>
                    <a href="https://linkedin.com" target="_blank"><i class="uil uil-linkedin-alt"></i></a>
                </div>
            </article>`;

        const newTeamMember2 = document.createElement('div');
        newTeamMember2.classList.add('team-member');
        newTeamMember2.innerHTML = `<article class="team__member">
                <div class="team__member-image">
                    <img src="./images/tm3.jpg">
                </div>
                <div class="team__member-info">
                    <h4>Ava Grant</h4>
                    <p>Senior Learning Specialist</p>
                </div>
                <div class="team__member-socials">
                    <a href="https://instagram.com" target="_blank"><i class="uil uil-instagram"></i></a>
                    <a href="https://twitter.com" target="_blank"><i class="uil uil-twitter-alt"></i></a>
                    <a href="https://linkedin.com" target="_blank"><i class="uil uil-linkedin-alt"></i></a>
                </div>
            </article>`;

        const newTeamMember3 = document.createElement('div');
        newTeamMember3.classList.add('team-member');
        newTeamMember3.innerHTML = `<article class="team__member">
                <div class="team__member-image">
                    <img src="./images/tm1.jpg">
                </div>
                <div class="team__member-info">
                    <h4>Ava Grant</h4>
                    <p>Lead Instructor</p>
                </div>
                <div class="team__member-socials">
                    <a href="https://instagram.com" target="_blank"><i class="uil uil-instagram"></i></a>
                    <a href="https://twitter.com" target="_blank"><i class="uil uil-twitter-alt"></i></a>
                    <a href="https://linkedin.com" target="_blank"><i class="uil uil-linkedin-alt"></i></a>
                </div>
            </article>`;

        const newTeamMember4 = document.createElement('div');
        newTeamMember4.classList.add('team-member');
        newTeamMember4.innerHTML = `<article class="team__member">
                    <div class="team__member-image">
                        <img src="./images/tm10.jpg">
                    </div>
                    <div class="team__member-info">
                        <h4>Ava Grant</h4>
                        <p>Tutor & Mentor</p>
                    </div>
                    <div class="team__member-socials">
                        <a href="https://instagram.com" target="_blank"><i class="uil uil-instagram"></i></a>
                        <a href="https://twitter.com" target="_blank"><i class="uil uil-twitter-alt"></i></a>
                        <a href="https://linkedin.com" target="_blank"><i class="uil uil-linkedin-alt"></i></a>
                    </div>
                </article>`;

        // Append the new team members to the container
        teamMembersContainer.appendChild(newTeamMember1);
        teamMembersContainer.appendChild(newTeamMember2);
        teamMembersContainer.appendChild(newTeamMember3);
        teamMembersContainer.appendChild(newTeamMember4);

        // Optionally hide the button after loading more content
        loadMoreButton.style.display = 'none'; // Hide button if no more content to load
    });
}


// JavaScript for handling dynamic content (add courses)
const loadMoreCourses = document.getElementById('load-more-courses');
const addCoursesContainer = document.getElementById('add-courses-container');

if (loadMoreCourses) {
    loadMoreCourses.addEventListener('click', () => {
        // Dynamically create more Courses
        const newCourses1 = document.createElement('div');
        newCourses1.classList.add('course');
        newCourses1.innerHTML = `<article class="course">
                <div class="courses__image">
                    <img src="./images/course1.jpg">
                </div>
                <div class="course__info">
                    <h4>Responsive Social Media Website UI Design</h4>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus veritatis debitis laborum
                        porro!
                        Recusandae, eligendi facere!</p>
                    <a href="courses.html" class="btn btn-primary">Learn More</a>
                </div>
            </article>`;

        const newCourses2 = document.createElement('div');
        newCourses2.classList.add('courses');
        newCourses2.innerHTML = `<article class="course">
                <div class="courses__image">
                    <img src="./images/course5.jpg">
                </div>
                <div class="course__info">
                    <h4>Responsive Social Media Website UI Design</h4>
                    <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus veritatis debitis laborum
                        porro!
                        Recusandae, eligendi facere!</p>
                    <a href="courses.html" class="btn btn-primary">Learn More</a>
                </div>
            </article>`;

        const newCourses3 = document.createElement('div');
        newCourses3.classList.add('courses');
        newCourses3.innerHTML = `<article class="course">
                    <div class="courses__image">
                        <img src="./images/course9.jpg">
                    </div>
                    <div class="course__info">
                        <h4>Responsive Social Media Website UI Design</h4>
                        <p>Lorem ipsum dolor sit amet consectetur, adipisicing elit. Possimus veritatis debitis laborum
                            porro!
                            Recusandae, eligendi facere!</p>
                        <a href="courses.html" class="btn btn-primary">Learn More</a>
                    </div>
                </article>`;

        // Append the new team members to the container
        // addCoursesContainer.appendChild(newCourses1);
        addCoursesContainer.appendChild(newCourses2);
        addCoursesContainer.appendChild(newCourses3);
        


        // Optionally hide the button after loading more content
        loadMoreCourses.style.display = 'none'; // Hide button if no more content to load
    });
}

