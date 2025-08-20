// Check if user is logged in
document.addEventListener('DOMContentLoaded', () => {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        window.location.href = 'index.html';
        return;
    }

    // Load user data
    loadUserProfile(currentUser);

    // Setup logout
    document.getElementById('logout').addEventListener('click', handleLogout);
});

function loadUserProfile(user) {
    // Update basic info
    document.getElementById('userName').textContent = user.name;
    document.getElementById('userBio').textContent = user.bio || 'Tell us about yourself...';

    // Load skills
    const skillsList = document.getElementById('skillsList');
    skillsList.innerHTML = '';
    if (user.skills && user.skills.length > 0) {
        user.skills.forEach(skill => {
            const skillTag = document.createElement('span');
            skillTag.className = 'skill-tag';
            skillTag.textContent = skill;
            skillsList.appendChild(skillTag);
        });
    }

    // Load experience
    const experienceList = document.getElementById('experienceList');
    experienceList.innerHTML = '';
    if (user.experience && user.experience.length > 0) {
        user.experience.forEach(exp => {
            const expItem = document.createElement('div');
            expItem.className = 'experience-item';
            expItem.innerHTML = `
                <h3>${exp.title}</h3>
                <p class="company">${exp.company}</p>
                <p class="date">${exp.startDate} - ${exp.endDate}</p>
                <p>${exp.description}</p>
            `;
            experienceList.appendChild(expItem);
        });
    }
}

function handleLogout() {
    localStorage.removeItem('currentUser');
    window.location.href = 'index.html';
}

function editBio() {
    const bioElement = document.getElementById('userBio');
    const currentBio = bioElement.textContent;
    const newBio = prompt('Edit your bio:', currentBio);
    
    if (newBio !== null) {
        bioElement.textContent = newBio;
        
        // Update user data
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        currentUser.bio = newBio;
        
        // Update in localStorage
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserInStorage(currentUser);
    }
}

function addSkill() {
    const skill = prompt('Enter new skill:');
    if (skill) {
        const currentUser = JSON.parse(localStorage.getItem('currentUser'));
        if (!currentUser.skills) currentUser.skills = [];
        currentUser.skills.push(skill);
        
        // Update storage and reload profile
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateUserInStorage(currentUser);
        loadUserProfile(currentUser);
    }
}

function addExperience() {
    const title = prompt('Job Title:');
    if (!title) return;
    
    const company = prompt('Company:');
    if (!company) return;
    
    const startDate = prompt('Start Date (MM/YYYY):');
    if (!startDate) return;
    
    const endDate = prompt('End Date (MM/YYYY or "Present"):');
    if (!endDate) return;
    
    const description = prompt('Job Description:');
    if (!description) return;

    const experience = { title, company, startDate, endDate, description };
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser.experience) currentUser.experience = [];
    currentUser.experience.push(experience);
    
    // Update storage and reload profile
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    updateUserInStorage(currentUser);
    loadUserProfile(currentUser);
}

function updateUserInStorage(updatedUser) {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userIndex = users.findIndex(u => u.id === updatedUser.id);
    if (userIndex !== -1) {
        users[userIndex] = updatedUser;
        localStorage.setItem('users', JSON.stringify(users));
    }
}

// Upload Modal Functions
function showUploadModal() {
    const modal = document.getElementById('uploadModal');
    modal.style.display = 'block';
}

function closeUploadModal() {
    const modal = document.getElementById('uploadModal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('uploadModal');
    if (event.target == modal) {
        closeUploadModal();
    }
}

// Handle upload form submission
document.addEventListener('DOMContentLoaded', () => {
    const uploadForm = document.getElementById('uploadForm');
    if (uploadForm) {
        uploadForm.addEventListener('submit', handleUpload);
    }
});

function handleUpload(e) {
    e.preventDefault();
    
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    if (!currentUser) {
        alert('Please log in to upload content');
        return;
    }

    const formData = new FormData(e.target);
    const title = e.target.querySelector('input[type="text"]').value;
    const description = e.target.querySelector('textarea').value;
    const category = e.target.querySelector('select').value;
    const file = e.target.querySelector('input[type="file"]').files[0];

    // Store upload data in localStorage (in a real app, this would be sent to a server)
    const uploads = JSON.parse(localStorage.getItem('uploads') || '[]');
    const newUpload = {
        id: Date.now(),
        userId: currentUser.id,
        userName: currentUser.name,
        title,
        description,
        category,
        fileName: file.name,
        uploadDate: new Date().toISOString()
    };

    uploads.push(newUpload);
    localStorage.setItem('uploads', JSON.stringify(uploads));

    // Reset form and close modal
    e.target.reset();
    closeUploadModal();
    alert('Upload successful!');
}
