// Load students from localStorage or initialize empty array
let students = JSON.parse(localStorage.getItem('students')) || [];

const studentForm = document.getElementById('studentForm');
const studentList = document.getElementById('studentList');
const searchInput = document.getElementById('search');
const sortSelect = document.getElementById('sort');

// Display students initially
displayStudents();

// Add student
studentForm.addEventListener('submit', function(e){
    e.preventDefault();

    const name = document.getElementById('name').value.trim();
    let room = document.getElementById('room').value.trim();
    const department = document.getElementById('department').value.trim();
    const contact = document.getElementById('contact').value.trim();

    // Auto assign room if not entered
    if(!room){
        let roomNumber = 1;
        while(students.filter(s => s.room === `Room ${roomNumber}`).length >= 6){
            roomNumber++;
        }
        room = `Room ${roomNumber}`;
    }

    // Room capacity: max 6 students
    const roomCount = students.filter(s => s.room === room).length;
    if(roomCount >= 6){
        alert(`Room ${room} is full! Maximum capacity is 6 students.`);
        return;
    }

    const student = { name, room, department, contact };
    students.push(student);
    localStorage.setItem('students', JSON.stringify(students));
    displayStudents();
    studentForm.reset();
});

// Search functionality
searchInput.addEventListener('input', displayStudents);

// Sort functionality
sortSelect.addEventListener('change', displayStudents);

// Display students in table
function displayStudents() {
    let filtered = students.filter(s =>
        s.name.toLowerCase().includes(searchInput.value.toLowerCase()) ||
        s.room.toLowerCase().includes(searchInput.value.toLowerCase())
    );

    if(sortSelect.value === 'name'){
        filtered.sort((a,b) => a.name.localeCompare(b.name));
    } else if(sortSelect.value === 'room'){
        filtered.sort((a,b) => a.room.localeCompare(b.room));
    }

    studentList.innerHTML = '';

    filtered.forEach((student, index) => {
        const row = document.createElement('tr');

        const roomCount = students.filter(s => s.room === student.room).length;

        let badgeClass = 'green';
        let statusText = 'Available';
        if(roomCount >= 6){
            badgeClass = 'red';
            statusText = 'Full';
        } else if(roomCount >= 4){
            badgeClass = 'yellow';
            statusText = 'Almost Full';
        }

        if(roomCount >= 6){
            row.classList.add('full-room');
        } else {
            row.classList.remove('full-room');
        }

        row.innerHTML = `
            <td data-label="Name">${student.name}</td>
            <td data-label="Room">${student.room}</td>
            <td data-label="Department">${student.department}</td>
            <td data-label="Contact">${student.contact}</td>
            <td data-label="Occupancy">${roomCount}/6</td>
            <td data-label="Status"><span class="badge ${badgeClass}">${statusText}</span></td>
            <td data-label="Actions">
                <button class="edit" onclick="editStudent(${index})">Edit</button>
                <button class="delete" onclick="deleteStudent(${index})">Delete</button>
            </td>
        `;
        studentList.appendChild(row);
    });
}


// Edit student
function editStudent(index) {
    const student = students[index];
    document.getElementById('name').value = student.name;
    document.getElementById('room').value = student.room;
    document.getElementById('department').value = student.department;
    document.getElementById('contact').value = student.contact;

    students.splice(index, 1);
    localStorage.setItem('students', JSON.stringify(students));
    displayStudents();
}
