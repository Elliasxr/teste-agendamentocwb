// Banco de dados em memória (limpa ao atualizar a página)
let currentPlate = "";
let selectedDay = null;
const db = {};

function showPlates() {
    document.getElementById('view-plates').classList.remove('hidden');
    document.getElementById('view-calendar').classList.add('hidden');
    document.getElementById('view-form').classList.add('hidden');
}

function selectPlate(plate) {
    currentPlate = plate;
    document.getElementById('calendar-title').innerText = `Veículo: ${plate}`;
    showCalendar();
}

function showCalendar() {
    document.getElementById('view-plates').classList.add('hidden');
    document.getElementById('view-calendar').classList.remove('hidden');
    document.getElementById('view-form').classList.add('hidden');
    renderCalendar();
}

function renderCalendar() {
    const grid = document.getElementById('calendar-days');
    grid.innerHTML = "";
    
    for (let i = 1; i <= 30; i++) {
        const dayDiv = document.createElement('div');
        const isBooked = db[currentPlate] && db[currentPlate][i];
        
        dayDiv.className = `day ${isBooked ? 'booked' : 'available'}`;
        dayDiv.innerText = i;
        dayDiv.onclick = () => handleDayClick(i, isBooked);
        grid.appendChild(dayDiv);
    }
}

function handleDayClick(day, isBooked) {
    selectedDay = day;
    if (isBooked) {
        alert(`Atenção: Este veículo já está reservado no dia ${day} por: ${db[currentPlate][day].nome}`);
    } else {
        document.getElementById('view-calendar').classList.add('hidden');
        document.getElementById('view-form').classList.remove('hidden');
    }
}

function confirmSchedule() {
    const nome = document.getElementById('nome').value;
    const mat = document.getElementById('matricula').value;
    
    if(!nome || !mat) {
        return alert("Por favor, preencha o Nome e a Matrícula.");
    }

    if (!db[currentPlate]) db[currentPlate] = {};
    
    db[currentPlate][selectedDay] = { 
        nome: nome,
        matricula: mat
    };

    alert("Sucesso! Agendamento registrado no sistema SESI.");
    document.getElementById('schedule-form').reset();
    showCalendar();
}