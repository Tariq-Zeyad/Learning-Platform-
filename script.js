document.addEventListener('DOMContentLoaded', () => {
    const coursesData = [
        { id: 1, title: "User Research for UX Design", university: "The Museum of Modern Art", image: "./img/cource1.png", badge: "./img/Course1botoom.png" },
        { id: 2, title: "Buddhism and Modern Psychology", university: "Princeton University", image: "./img/cource2.png", badge: "./img/cource(2).png" },
        { id: 3, title: "Introduction to Philosophy", university: "Duke University", image: "./img/cource3.png", badge: "./img/cource(3).png" },
        { id: 4, title: "Advance Seeing Through Photographs", university: "Duke University", image: "./img/cource4.png", badge: "./img/Course1botoom.png" },
        { id: 5, title: "Think Again I: Understand Arguments", university: "The Museum of Modern Art", image: "./img/cource5.png", badge: "./img/cource(3).png" },
        { id: 6, title: "Modern and Contemporary Art", university: "The Museum of Modern Art", image: "./img/cource6.png", badge: "./img/cource(2).png" }
    ];

    const signupBtn = document.querySelector('.btn-signup'); 
    const modal = document.getElementById('signupModal');
    const closeModal = document.getElementById('closeModal');
    const submitBtn = document.getElementById('submitSignup');
    const coursesContainer = document.getElementById('coursesContainer');
    const searchBtn = document.querySelector('.search-btn');

    function displayCourses(data = coursesData) {
        if (!coursesContainer) return;
        coursesContainer.innerHTML = ""; 

        if (data.length === 0) {
            coursesContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; font-size: 20px; padding: 50px;">No courses found matching your search.</p>`;
            return;
        }

        data.forEach(course => {
            const courseCard = `
                <div class="course-card">
                    <div class="card-image">
                        <img src="${course.image}" alt="${course.title}">
                        <div class="brand-badge">
                            <img src="${course.badge}" alt="Brand">
                        </div>
                    </div>
                    <div class="card-info">
                        <h3>${course.title}</h3>
                        <p>${course.university}</p>
                        <button onclick="enrollUser(${course.id})" style="margin-top:15px; width:100%; padding:10px; background:#fdc800; border:none; border-radius:8px; cursor:pointer; font-weight:bold; transition: 0.3s;">Enroll Now</button>
                    </div>
                </div>
            `;
            coursesContainer.innerHTML += courseCard;
        });
    }

    function updateAuthUI() {
        const currentUser = JSON.parse(localStorage.getItem('activeUser'));
        if (currentUser && signupBtn) {
            signupBtn.innerHTML = `<i class="fa-solid fa-user"></i> ${currentUser.username} (Logout)`;
            signupBtn.onclick = (e) => {
                e.preventDefault();
                localStorage.removeItem('activeUser');
                location.reload();
            };
        } else if (signupBtn) {
            signupBtn.onclick = (e) => {
                e.preventDefault();
                modal.style.display = 'flex';
            };
        }
    }

    if (closeModal) {
        closeModal.onclick = () => modal.style.display = 'none';
    }

    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = "none";
    };

    if (submitBtn) {
        submitBtn.onclick = () => {
            const username = document.getElementById('username').value;
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;

            if (!username || !email || !password) {
                alert("Please fill all fields!");
                return;
            }

            const userData = { username, email };
            localStorage.setItem('activeUser', JSON.stringify(userData));
            
            let allUsers = JSON.parse(localStorage.getItem('users')) || [];
            if (!allUsers.some(u => u.email === email)) {
                allUsers.push({ username, email, password });
                localStorage.setItem('users', JSON.stringify(allUsers));
            }

            alert("Account created successfully!");
            location.reload();
        };
    }

    if (searchBtn) {
        searchBtn.onclick = () => {
            const query = prompt("Search for a course or university:").toLowerCase();
            if (query) {
                const filtered = coursesData.filter(c => 
                    c.title.toLowerCase().includes(query) || 
                    c.university.toLowerCase().includes(query)
                );
                displayCourses(filtered);
            }
        };
    }

    displayCourses();
    updateAuthUI();
});

window.enrollUser = function(courseId) {
    const user = JSON.parse(localStorage.getItem('activeUser'));
    if (!user) {
        alert("Please login first to enroll!");
        document.getElementById('signupModal').style.display = 'flex';
        return;
    }
    alert(`Congratulations ${user.username}! You've successfully enrolled in Course #${courseId}.`);
};