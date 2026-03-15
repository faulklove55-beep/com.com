// Room Data Definitions
const rooms = [
    {
        id: 'r1',
        name: 'Lab 1 - Gaming & Render',
        capacity: 30,
        specs: 'Intel i9 / RTX 4080 / 32GB RAM',
        software: 'Adobe CC, Unreal Engine, Unity',
        icon: 'fa-gamepad'
    },
    {
        id: 'r2',
        name: 'Lab 2 - Data Science',
        capacity: 40,
        specs: 'Intel i7 / RTX 3060 / 32GB RAM',
        software: 'Python, R, TensorFlow, SPSS',
        icon: 'fa-database'
    },
    {
        id: 'r3',
        name: 'Lab 3 - General Purpose',
        capacity: 50,
        specs: 'Intel i5 / 16GB RAM / 500GB SSD',
        software: 'MS Office, Web Browsers',
        icon: 'fa-laptop-code'
    },
    {
        id: 'r4',
        name: 'Studio A - Audio/Video',
        capacity: 5,
        specs: 'Mac Studio / M2 Ultra / 64GB RAM',
        software: 'Logic Pro, Final Cut, DaVinci',
        icon: 'fa-photo-film'
    }
];

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Initialize Date Constraints
    const dateInput = document.getElementById('bookingDate');
    const today = new Date().toISOString().split('T')[0];
    dateInput.min = today;
    dateInput.value = today;

    // 2. Populate Rooms
    const roomGrid = document.getElementById('roomGrid');
    const roomSelect = document.getElementById('roomSelect');

    rooms.forEach(room => {
        // Create Showcase Cards
        const card = document.createElement('div');
        card.className = 'room-card';
        card.innerHTML = `
            <div class="status-badge status-available"><i class="fa-solid fa-circle-check"></i> ว่าง</div>
            <i class="fa-solid ${room.icon} room-icon"></i>
            <h3>${room.name}</h3>
            <div class="room-details">
                <span><i class="fa-solid fa-users"></i> ความจุ: ${room.capacity} ที่นั่ง</span>
                <span><i class="fa-solid fa-microchip"></i> ${room.specs}</span>
                <span><i class="fa-solid fa-window-restore"></i> ${room.software}</span>
            </div>
        `;
        roomGrid.appendChild(card);

        // Populate Select Dropdown
        const option = document.createElement('option');
        option.value = room.id;
        option.textContent = room.name;
        roomSelect.appendChild(option);
    });

    // 3. Handle Form Submission with micro-interactions
    const form = document.getElementById('bookingForm');
    
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        // Form states
        const roomName = roomSelect.options[roomSelect.selectedIndex].text;
        const date = dateInput.value;
        const time = document.getElementById('timeSlot').value;
        
        // Loading animation simulation
        const btn = document.getElementById('submitBtn');
        const originalText = btn.innerHTML;
        btn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> กำลังดำเนินการ...';
        btn.style.opacity = '0.8';
        btn.disabled = true;

        // Simulate network request
        setTimeout(() => {
            // Restore button
            btn.innerHTML = originalText;
            btn.style.opacity = '1';
            btn.disabled = false;
            
            // Format Display Date (Optional: improve readability)
            const dateObj = new Date(date);
            const formattedDate = dateObj.toLocaleDateString('th-TH', {
                year: 'numeric',
                month: 'long',
                day: 'numeric'
            });

            // Show Success Modal
            const msg = `คุณได้ทำการจอง <strong>${roomName}</strong><br>วันที่ ${formattedDate} เวลา ${time} เรียบร้อยแล้ว`;
            document.getElementById('successMessage').innerHTML = msg;
            
            const modal = document.getElementById('successModal');
            modal.classList.add('active');
            
            // Reset form
            form.reset();
            dateInput.value = today;
        }, 1200);
    });
});

// Modal Logic
function closeModal() {
    const modal = document.getElementById('successModal');
    modal.classList.remove('active');
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('successModal');
    if (event.target == modal) {
        closeModal();
    }
}

// Smooth scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        if(targetId === '#') return;
        
        const targetElement = document.querySelector(targetId);
        if(targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
});
