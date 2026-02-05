// ========================================
// BACKEND - DRIVINGSCHOOL
// Système de Gestion d'Auto-École Complet
// Par: Mekondane Albert 2
// ========================================

class DrivingDB {
    constructor() {
        this.init();
    }

    init() {
        if (!localStorage.getItem('drivingDB')) {
            const initialData = {
                students: [],
                instructors: [],
                vehicles: [],
                lessons: [],
                theorySessions: [],
                exams: [],
                payments: [],
                results: [],
                settings: {
                    schoolName: 'Auto-École Elite',
                    licenseNumber: 'AE-2024-001',
                    address: 'Douala, Cameroun',
                    permitPrices: {
                        A: 150000,
                        A1: 120000,
                        B: 200000,
                        C: 350000,
                        D: 400000,
                        E: 180000
                    }
                }
            };
            localStorage.setItem('drivingDB', JSON.stringify(initialData));
            this.addSampleData();
        }
    }

    addSampleData() {
        // Ajouter moniteurs
        this.addInstructor({
            firstName: 'Jean',
            lastName: 'Mbarga',
            specialties: 'A, B, C',
            license: 'MON-2023-045',
            phone: '+237 670 111 222',
            email: 'jean.mbarga@autoecole.cm'
        });

        this.addInstructor({
            firstName: 'Marie',
            lastName: 'Ngono',
            specialties: 'A, B',
            license: 'MON-2023-067',
            phone: '+237 670 222 333',
            email: 'marie.ngono@autoecole.cm'
        });

        // Ajouter véhicules
        this.addVehicle({
            plate: 'LT-1234-DLA',
            type: 'Voiture',
            category: 'B',
            brand: 'Toyota',
            model: 'Corolla',
            mileage: 45000
        });

        this.addVehicle({
            plate: 'LT-5678-DLA',
            type: 'Moto',
            category: 'A',
            brand: 'Yamaha',
            model: 'XTZ 125',
            mileage: 12000
        });

        // Ajouter candidats
        this.addStudent({
            firstName: 'Paul',
            lastName: 'Ewane',
            birthDate: '2000-05-15',
            phone: '+237 690 111 222',
            email: 'paul.ewane@email.cm',
            address: 'Bonapriso, Douala',
            permitType: 'B'
        });

        this.addStudent({
            firstName: 'Sophie',
            lastName: 'Kamga',
            birthDate: '1998-08-20',
            phone: '+237 690 222 333',
            email: 'sophie.kamga@email.cm',
            address: 'Akwa, Douala',
            permitType: 'A'
        });
    }

    getData() {
        return JSON.parse(localStorage.getItem('drivingDB'));
    }

    saveData(data) {
        localStorage.setItem('drivingDB', JSON.stringify(data));
    }

    // ========== CANDIDATS ==========
    addStudent(studentData) {
        const data = this.getData();
        const id = data.students.length > 0 ? Math.max(...data.students.map(s => s.id)) + 1 : 1;

        const student = {
            id,
            fileNumber: `CAN${String(id).padStart(5, '0')}`,
            firstName: studentData.firstName,
            lastName: studentData.lastName,
            fullName: `${studentData.firstName} ${studentData.lastName}`,
            birthDate: studentData.birthDate,
            phone: studentData.phone,
            email: studentData.email,
            address: studentData.address,
            permitType: studentData.permitType,
            progression: 0,
            status: 'Actif',
            enrollmentDate: new Date().toISOString(),
            codeExamPassed: false,
            drivingExamPassed: false
        };

        data.students.push(student);
        
        // Créer paiement
        this.createPayment(student, data);
        
        this.saveData(data);
        return student;
    }

    getStudents() {
        return this.getData().students;
    }

    getStudentById(id) {
        return this.getData().students.find(s => s.id === id);
    }

    deleteStudent(id) {
        const data = this.getData();
        data.students = data.students.filter(s => s.id !== id);
        this.saveData(data);
    }

    updateStudentProgression(id, progression) {
        const data = this.getData();
        const student = data.students.find(s => s.id === id);
        if (student) {
            student.progression = progression;
            this.saveData(data);
        }
    }

    // ========== MONITEURS ==========
    addInstructor(instructorData) {
        const data = this.getData();
        const id = data.instructors.length > 0 ? Math.max(...data.instructors.map(i => i.id)) + 1 : 1;

        const instructor = {
            id,
            instructorId: `INS${String(id).padStart(3, '0')}`,
            firstName: instructorData.firstName,
            lastName: instructorData.lastName,
            fullName: `${instructorData.firstName} ${instructorData.lastName}`,
            specialties: instructorData.specialties,
            license: instructorData.license,
            phone: instructorData.phone,
            email: instructorData.email,
            availability: 'Disponible'
        };

        data.instructors.push(instructor);
        this.saveData(data);
        return instructor;
    }

    getInstructors() {
        return this.getData().instructors;
    }

    deleteInstructor(id) {
        const data = this.getData();
        data.instructors = data.instructors.filter(i => i.id !== id);
        this.saveData(data);
    }

    // ========== VÉHICULES ==========
    addVehicle(vehicleData) {
        const data = this.getData();
        const id = data.vehicles.length > 0 ? Math.max(...data.vehicles.map(v => v.id)) + 1 : 1;

        const vehicle = {
            id,
            plate: vehicleData.plate,
            type: vehicleData.type,
            category: vehicleData.category,
            brand: vehicleData.brand,
            model: vehicleData.model,
            fullModel: `${vehicleData.brand} ${vehicleData.model}`,
            mileage: parseInt(vehicleData.mileage),
            status: 'Disponible'
        };

        data.vehicles.push(vehicle);
        this.saveData(data);
        return vehicle;
    }

    getVehicles() {
        return this.getData().vehicles;
    }

    deleteVehicle(id) {
        const data = this.getData();
        data.vehicles = data.vehicles.filter(v => v.id !== id);
        this.saveData(data);
    }

    getVehiclesByCategory(category) {
        return this.getData().vehicles.filter(v => v.category === category);
    }

    // ========== LEÇONS ==========
    addLesson(lessonData) {
        const data = this.getData();
        const id = data.lessons.length > 0 ? Math.max(...data.lessons.map(l => l.id)) + 1 : 1;

        const student = data.students.find(s => s.id === parseInt(lessonData.studentId));
        const instructor = data.instructors.find(i => i.id === parseInt(lessonData.instructorId));
        const vehicle = lessonData.vehicleId ? data.vehicles.find(v => v.id === parseInt(lessonData.vehicleId)) : null;

        const lesson = {
            id,
            studentId: parseInt(lessonData.studentId),
            studentName: student ? student.fullName : '',
            instructorId: parseInt(lessonData.instructorId),
            instructorName: instructor ? instructor.fullName : '',
            vehicleId: lessonData.vehicleId ? parseInt(lessonData.vehicleId) : null,
            vehiclePlate: vehicle ? vehicle.plate : '',
            date: lessonData.date,
            time: lessonData.time,
            datetime: `${lessonData.date}T${lessonData.time}`,
            type: lessonData.type,
            status: 'Planifiée',
            createdAt: new Date().toISOString()
        };

        data.lessons.push(lesson);
        this.saveData(data);
        return lesson;
    }

    getLessons() {
        return this.getData().lessons;
    }

    getTodayLessons() {
        const today = new Date().toISOString().split('T')[0];
        return this.getData().lessons.filter(l => l.date === today);
    }

    completLesson(id) {
        const data = this.getData();
        const lesson = data.lessons.find(l => l.id === id);
        if (lesson) {
            lesson.status = 'Complétée';
            
            // Mettre à jour progression étudiant
            const student = data.students.find(s => s.id === lesson.studentId);
            if (student && student.progression < 100) {
                student.progression = Math.min(100, student.progression + 5);
            }
            
            this.saveData(data);
        }
    }

    cancelLesson(id) {
        const data = this.getData();
        const lesson = data.lessons.find(l => l.id === id);
        if (lesson) {
            lesson.status = 'Annulée';
            this.saveData(data);
        }
    }

    // ========== SESSIONS THÉORIQUES ==========
    addTheorySession(sessionData) {
        const data = this.getData();
        const id = data.theorySessions.length > 0 ? Math.max(...data.theorySessions.map(s => s.id)) + 1 : 1;

        const instructor = data.instructors.find(i => i.id === parseInt(sessionData.instructorId));

        const session = {
            id,
            date: sessionData.date,
            time: sessionData.time,
            theme: sessionData.theme,
            instructorId: parseInt(sessionData.instructorId),
            instructorName: instructor ? instructor.fullName : '',
            room: sessionData.room,
            participants: 0,
            maxParticipants: 30
        };

        data.theorySessions.push(session);
        this.saveData(data);
        return session;
    }

    getTheorySessions() {
        return this.getData().theorySessions;
    }

    // ========== EXAMENS ==========
    addExam(examData) {
        const data = this.getData();
        const id = data.exams.length > 0 ? Math.max(...data.exams.map(e => e.id)) + 1 : 1;

        const student = data.students.find(s => s.id === parseInt(examData.studentId));

        const exam = {
            id,
            studentId: parseInt(examData.studentId),
            studentName: student ? student.fullName : '',
            permitType: student ? student.permitType : '',
            date: examData.date,
            type: examData.type,
            center: examData.center,
            result: 'En attente',
            score: null,
            createdAt: new Date().toISOString()
        };

        data.exams.push(exam);
        this.saveData(data);
        return exam;
    }

    getExams() {
        return this.getData().exams;
    }

    getUpcomingExams() {
        const today = new Date().toISOString().split('T')[0];
        return this.getData().exams.filter(e => e.date >= today && e.result === 'En attente');
    }

    getMonthExams() {
        const data = this.getData();
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1).toISOString().split('T')[0];
        const lastDay = new Date(now.getFullYear(), now.getMonth() + 1, 0).toISOString().split('T')[0];
        
        return data.exams.filter(e => e.date >= firstDay && e.date <= lastDay).length;
    }

    recordExamResult(examId, result, score = null) {
        const data = this.getData();
        const exam = data.exams.find(e => e.id === examId);
        
        if (exam) {
            exam.result = result;
            exam.score = score;
            exam.resultDate = new Date().toISOString();
            
            // Mettre à jour statut étudiant
            if (result === 'Réussi') {
                const student = data.students.find(s => s.id === exam.studentId);
                if (student) {
                    if (exam.type === 'Code') {
                        student.codeExamPassed = true;
                    } else if (exam.type === 'Conduite') {
                        student.drivingExamPassed = true;
                    }
                    
                    if (student.codeExamPassed && student.drivingExamPassed) {
                        student.status = 'Diplômé';
                        student.progression = 100;
                    }
                }
            }
            
            // Ajouter aux résultats
            this.addResult(exam);
            
            this.saveData(data);
        }
    }

    // ========== RÉSULTATS ==========
    addResult(exam) {
        const data = this.getData();
        const result = {
            id: data.results.length + 1,
            examId: exam.id,
            studentName: exam.studentName,
            permitType: exam.permitType,
            examType: exam.type,
            date: exam.date,
            result: exam.result,
            score: exam.score,
            comment: exam.result === 'Réussi' ? 'Félicitations!' : 'Peut mieux faire'
        };
        
        data.results.push(result);
        this.saveData(data);
    }

    getResults() {
        return this.getData().results;
    }

    getSuccessRate() {
        const data = this.getData();
        const total = data.results.length;
        const passed = data.results.filter(r => r.result === 'Réussi').length;
        return total > 0 ? Math.round((passed / total) * 100) : 0;
    }

    getCodeSuccessRate() {
        const data = this.getData();
        const codeResults = data.results.filter(r => r.examType === 'Code');
        const total = codeResults.length;
        const passed = codeResults.filter(r => r.result === 'Réussi').length;
        return total > 0 ? Math.round((passed / total) * 100) : 0;
    }

    getDrivingSuccessRate() {
        const data = this.getData();
        const drivingResults = data.results.filter(r => r.examType === 'Conduite');
        const total = drivingResults.length;
        const passed = drivingResults.filter(r => r.result === 'Réussi').length;
        return total > 0 ? Math.round((passed / total) * 100) : 0;
    }

    // ========== PAIEMENTS ==========
    createPayment(student, data) {
        const price = data.settings.permitPrices[student.permitType] || 200000;
        
        const payment = {
            id: data.payments.length + 1,
            studentId: student.id,
            studentName: student.fullName,
            permitType: student.permitType,
            totalAmount: price,
            paidAmount: 0,
            remainingAmount: price,
            status: 'Impayé'
        };
        
        data.payments.push(payment);
    }

    getPayments() {
        return this.getData().payments;
    }

    recordPayment(paymentId, amount) {
        const data = this.getData();
        const payment = data.payments.find(p => p.id === paymentId);
        
        if (payment) {
            payment.paidAmount += parseFloat(amount);
            payment.remainingAmount = payment.totalAmount - payment.paidAmount;
            payment.status = payment.remainingAmount <= 0 ? 'Payé' : 'Partiel';
            payment.lastPaymentDate = new Date().toISOString();
            
            this.saveData(data);
        }
    }

    getMonthlyRevenue() {
        const data = this.getData();
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
        
        return data.payments
            .filter(p => p.lastPaymentDate && new Date(p.lastPaymentDate) >= firstDay)
            .reduce((sum, p) => sum + p.paidAmount, 0);
    }

    getUnpaidAmount() {
        return this.getData().payments
            .filter(p => p.status !== 'Payé')
            .reduce((sum, p) => sum + p.remainingAmount, 0);
    }

    // ========== STATISTIQUES PERMIS ==========
    getPermitStats() {
        const data = this.getData();
        const permitTypes = ['A', 'A1', 'B', 'C', 'D', 'E'];
        
        return permitTypes.map(type => {
            const students = data.students.filter(s => s.permitType === type);
            const exams = data.exams.filter(e => e.permitType === type);
            const passed = data.results.filter(r => r.permitType === type && r.result === 'Réussi').length;
            const revenue = data.payments
                .filter(p => p.permitType === type && p.status === 'Payé')
                .reduce((sum, p) => sum + p.paidAmount, 0);
            
            return {
                type,
                activeStudents: students.length,
                totalExams: exams.length,
                successRate: exams.length > 0 ? Math.round((passed / exams.length) * 100) : 0,
                revenue
            };
        });
    }

    // ========== STATS GLOBALES ==========
    getStats() {
        const data = this.getData();
        return {
            totalStudents: data.students.filter(s => s.status === 'Actif').length,
            todayLessons: this.getTodayLessons().length,
            successRate: this.getSuccessRate(),
            monthExams: this.getMonthExams()
        };
    }
}

// ========================================
// INTERFACE UTILISATEUR
// ========================================

const db = new DrivingDB();

function init() {
    loadDashboard();
}

// Navigation
function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.add('page-hidden'));
    document.getElementById(pageId).classList.remove('page-hidden');
    document.querySelectorAll('.menu-item').forEach(m => m.classList.remove('active'));
    event.currentTarget.classList.add('active');

    switch(pageId) {
        case 'dashboard': loadDashboard(); break;
        case 'students': loadStudents(); break;
        case 'permits': loadPermits(); break;
        case 'instructors': loadInstructors(); break;
        case 'vehicles': loadVehicles(); break;
        case 'lessons': loadLessons(); break;
        case 'theory': loadTheory(); break;
        case 'exams': loadExams(); break;
        case 'payments': loadPayments(); break;
        case 'results': loadResults(); break;
    }
}

// ========== DASHBOARD ==========
function loadDashboard() {
    const stats = db.getStats();
    
    document.getElementById('totalStudents').textContent = stats.totalStudents;
    document.getElementById('todayLessons').textContent = stats.todayLessons;
    document.getElementById('successRate').textContent = stats.successRate + '%';
    document.getElementById('monthExams').textContent = stats.monthExams;

    // Leçons du jour
    const todayLessons = db.getTodayLessons();
    const todayTable = document.getElementById('todayLessonsTable');
    todayTable.innerHTML = '';
    
    todayLessons.slice(0, 5).forEach(lesson => {
        todayTable.innerHTML += `
            <tr>
                <td>${lesson.time}</td>
                <td>${lesson.studentName}</td>
                <td>${lesson.instructorName}</td>
                <td>${lesson.type}</td>
            </tr>
        `;
    });

    if (todayLessons.length === 0) {
        todayTable.innerHTML = '<tr><td colspan="4" style="text-align: center;">Aucune leçon aujourd\'hui</td></tr>';
    }

    // Prochains examens
    const upcomingExams = db.getUpcomingExams();
    const examsTable = document.getElementById('upcomingExams');
    examsTable.innerHTML = '';
    
    upcomingExams.slice(0, 5).forEach(exam => {
        examsTable.innerHTML += `
            <tr>
                <td>${formatDate(exam.date)}</td>
                <td>${exam.studentName}</td>
                <td>${exam.type}</td>
                <td>Permis ${exam.permitType}</td>
            </tr>
        `;
    });

    if (upcomingExams.length === 0) {
        examsTable.innerHTML = '<tr><td colspan="4" style="text-align: center;">Aucun examen prévu</td></tr>';
    }
}

// ========== CANDIDATS ==========
function loadStudents() {
    const students = db.getStudents();
    const table = document.getElementById('studentsTable');
    table.innerHTML = '';

    students.forEach(student => {
        const statusClass = student.status === 'Diplômé' ? 'badge-success' : 
                          student.status === 'Actif' ? 'badge-info' : 'badge-warning';

        table.innerHTML += `
            <tr>
                <td>${student.fileNumber}</td>
                <td>${student.fullName}</td>
                <td>Permis ${student.permitType}</td>
                <td>${student.phone}</td>
                <td>${student.progression}%</td>
                <td><span class="badge ${statusClass}">${student.status}</span></td>
                <td>
                    <button class="btn btn-danger btn-small" onclick="deleteStudent(${student.id})">Supprimer</button>
                </td>
            </tr>
        `;
    });

    if (students.length === 0) {
        table.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucun candidat</td></tr>';
    }
}

function searchStudents() {
    const term = document.getElementById('searchStudents').value.toLowerCase();
    const students = db.getStudents().filter(s => 
        s.fullName.toLowerCase().includes(term) ||
        s.fileNumber.toLowerCase().includes(term) ||
        s.phone.includes(term)
    );

    const table = document.getElementById('studentsTable');
    table.innerHTML = '';

    students.forEach(student => {
        const statusClass = student.status === 'Diplômé' ? 'badge-success' : 
                          student.status === 'Actif' ? 'badge-info' : 'badge-warning';

        table.innerHTML += `
            <tr>
                <td>${student.fileNumber}</td>
                <td>${student.fullName}</td>
                <td>Permis ${student.permitType}</td>
                <td>${student.phone}</td>
                <td>${student.progression}%</td>
                <td><span class="badge ${statusClass}">${student.status}</span></td>
                <td>
                    <button class="btn btn-danger btn-small" onclick="deleteStudent(${student.id})">Supprimer</button>
                </td>
            </tr>
        `;
    });
}

function showAddStudentModal() {
    document.getElementById('studentModal').style.display = 'block';
}

function addStudent(e) {
    e.preventDefault();

    const studentData = {
        firstName: document.getElementById('studentFirstName').value,
        lastName: document.getElementById('studentLastName').value,
        birthDate: document.getElementById('studentBirthDate').value,
        phone: document.getElementById('studentPhone').value,
        email: document.getElementById('studentEmail').value,
        address: document.getElementById('studentAddress').value,
        permitType: document.getElementById('studentPermitType').value
    };

    db.addStudent(studentData);
    closeModal('studentModal');
    loadStudents();
    loadDashboard();
    e.target.reset();
    alert('Candidat inscrit avec succès!');
}

function deleteStudent(id) {
    if (confirm('Supprimer ce candidat?')) {
        db.deleteStudent(id);
        loadStudents();
        loadDashboard();
    }
}

// ========== PERMIS ==========
function loadPermits() {
    const stats = db.getPermitStats();
    const table = document.getElementById('permitStatsTable');
    table.innerHTML = '';

    const permitNames = {
        A: 'Moto/Scooter',
        A1: 'Moto légère',
        B: 'Voiture',
        C: 'Poids lourd',
        D: 'Transport public',
        E: 'Remorque'
    };

    stats.forEach(stat => {
        table.innerHTML += `
            <tr>
                <td>Permis ${stat.type} - ${permitNames[stat.type]}</td>
                <td>${stat.activeStudents}</td>
                <td>${stat.totalExams}</td>
                <td>${stat.successRate}%</td>
                <td>${stat.revenue.toLocaleString()} FCFA</td>
            </tr>
        `;
    });
}

function showPermitDetails(type) {
    const permitInfo = {
        A: { name: 'Permis A - Moto/Scooter', price: '150,000 FCFA', duration: '3 mois' },
        A1: { name: 'Permis A1 - Moto légère', price: '120,000 FCFA', duration: '2 mois' },
        B: { name: 'Permis B - Voiture', price: '200,000 FCFA', duration: '4 mois' },
        C: { name: 'Permis C - Poids lourd', price: '350,000 FCFA', duration: '6 mois' },
        D: { name: 'Permis D - Transport public', price: '400,000 FCFA', duration: '6 mois' },
        E: { name: 'Permis E - Remorque', price: '180,000 FCFA', duration: '3 mois' }
    };
    
    const info = permitInfo[type];
    alert(`${info.name}\nPrix: ${info.price}\nDurée moyenne: ${info.duration}`);
}

// ========== MONITEURS ==========
function loadInstructors() {
    const instructors = db.getInstructors();
    const table = document.getElementById('instructorsTable');
    table.innerHTML = '';

    instructors.forEach(instructor => {
        table.innerHTML += `
            <tr>
                <td>${instructor.instructorId}</td>
                <td>${instructor.fullName}</td>
                <td>Permis ${instructor.specialties}</td>
                <td>${instructor.license}</td>
                <td>${instructor.phone}</td>
                <td><span class="badge badge-success">${instructor.availability}</span></td>
                <td>
                    <button class="btn btn-danger btn-small" onclick="deleteInstructor(${instructor.id})">Supprimer</button>
                </td>
            </tr>
        `;
    });

    if (instructors.length === 0) {
        table.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucun moniteur</td></tr>';
    }
}

function showAddInstructorModal() {
    document.getElementById('instructorModal').style.display = 'block';
}

function addInstructor(e) {
    e.preventDefault();

    const instructorData = {
        firstName: document.getElementById('instructorFirstName').value,
        lastName: document.getElementById('instructorLastName').value,
        specialties: document.getElementById('instructorSpecialties').value,
        license: document.getElementById('instructorLicense').value,
        phone: document.getElementById('instructorPhone').value,
        email: document.getElementById('instructorEmail').value
    };

    db.addInstructor(instructorData);
    closeModal('instructorModal');
    loadInstructors();
    e.target.reset();
    alert('Moniteur ajouté!');
}

function deleteInstructor(id) {
    if (confirm('Supprimer ce moniteur?')) {
        db.deleteInstructor(id);
        loadInstructors();
    }
}

// ========== VÉHICULES ==========
function loadVehicles() {
    const vehicles = db.getVehicles();
    const table = document.getElementById('vehiclesTable');
    table.innerHTML = '';

    vehicles.forEach(vehicle => {
        const statusClass = vehicle.status === 'Disponible' ? 'badge-success' : 'badge-warning';

        table.innerHTML += `
            <tr>
                <td>${vehicle.plate}</td>
                <td>${vehicle.type}</td>
                <td>${vehicle.fullModel}</td>
                <td>Permis ${vehicle.category}</td>
                <td>${vehicle.mileage.toLocaleString()} km</td>
                <td><span class="badge ${statusClass}">${vehicle.status}</span></td>
                <td>
                    <button class="btn btn-danger btn-small" onclick="deleteVehicle(${vehicle.id})">Supprimer</button>
                </td>
            </tr>
        `;
    });

    if (vehicles.length === 0) {
        table.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucun véhicule</td></tr>';
    }
}

function showAddVehicleModal() {
    document.getElementById('vehicleModal').style.display = 'block';
}

function addVehicle(e) {
    e.preventDefault();

    const vehicleData = {
        plate: document.getElementById('vehiclePlate').value,
        type: document.getElementById('vehicleType').value,
        category: document.getElementById('vehicleCategory').value,
        brand: document.getElementById('vehicleBrand').value,
        model: document.getElementById('vehicleModel').value,
        mileage: document.getElementById('vehicleMileage').value
    };

    db.addVehicle(vehicleData);
    closeModal('vehicleModal');
    loadVehicles();
    e.target.reset();
    alert('Véhicule ajouté!');
}

function deleteVehicle(id) {
    if (confirm('Supprimer ce véhicule?')) {
        db.deleteVehicle(id);
        loadVehicles();
    }
}

// ========== LEÇONS ==========
function loadLessons() {
    loadStudentOptions();
    loadInstructorOptions();
    loadVehicleOptions();

    const lessons = db.getLessons();
    const table = document.getElementById('lessonsTable');
    table.innerHTML = '';

    lessons.slice(-20).reverse().forEach(lesson => {
        const statusClass = lesson.status === 'Complétée' ? 'badge-success' : 
                          lesson.status === 'Annulée' ? 'badge-danger' : 'badge-warning';

        table.innerHTML += `
            <tr>
                <td>${formatDate(lesson.date)} ${lesson.time}</td>
                <td>${lesson.studentName}</td>
                <td>${lesson.type}</td>
                <td>${lesson.instructorName}</td>
                <td>${lesson.vehiclePlate || '-'}</td>
                <td><span class="badge ${statusClass}">${lesson.status}</span></td>
                <td>
                    ${lesson.status === 'Planifiée' ? `
                        <button class="btn btn-success btn-small" onclick="completLesson(${lesson.id})">Terminer</button>
                        <button class="btn btn-danger btn-small" onclick="cancelLesson(${lesson.id})">Annuler</button>
                    ` : '-'}
                </td>
            </tr>
        `;
    });

    if (lessons.length === 0) {
        table.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucune leçon</td></tr>';
    }
}

function filterLessons() {
    const typeFilter = document.getElementById('lessonTypeFilter').value;
    const dateFilter = document.getElementById('lessonDateFilter').value;
    
    let lessons = db.getLessons();
    
    if (typeFilter) {
        lessons = lessons.filter(l => l.type === typeFilter);
    }
    
    if (dateFilter) {
        lessons = lessons.filter(l => l.date === dateFilter);
    }

    const table = document.getElementById('lessonsTable');
    table.innerHTML = '';

    lessons.forEach(lesson => {
        const statusClass = lesson.status === 'Complétée' ? 'badge-success' : 
                          lesson.status === 'Annulée' ? 'badge-danger' : 'badge-warning';

        table.innerHTML += `
            <tr>
                <td>${formatDate(lesson.date)} ${lesson.time}</td>
                <td>${lesson.studentName}</td>
                <td>${lesson.type}</td>
                <td>${lesson.instructorName}</td>
                <td>${lesson.vehiclePlate || '-'}</td>
                <td><span class="badge ${statusClass}">${lesson.status}</span></td>
                <td>
                    ${lesson.status === 'Planifiée' ? `
                        <button class="btn btn-success btn-small" onclick="completLesson(${lesson.id})">Terminer</button>
                        <button class="btn btn-danger btn-small" onclick="cancelLesson(${lesson.id})">Annuler</button>
                    ` : '-'}
                </td>
            </tr>
        `;
    });
}

function showAddLessonModal() {
    loadStudentOptions();
    loadInstructorOptions();
    loadVehicleOptions();
    document.getElementById('lessonModal').style.display = 'block';
}

function addLesson(e) {
    e.preventDefault();

    const lessonData = {
        studentId: document.getElementById('lessonStudent').value,
        date: document.getElementById('lessonDate').value,
        time: document.getElementById('lessonTime').value,
        type: document.getElementById('lessonType').value,
        instructorId: document.getElementById('lessonInstructor').value,
        vehicleId: document.getElementById('lessonVehicle').value
    };

    db.addLesson(lessonData);
    closeModal('lessonModal');
    loadLessons();
    loadDashboard();
    e.target.reset();
    alert('Leçon planifiée!');
}

function completLesson(id) {
    db.completLesson(id);
    loadLessons();
    alert('Leçon terminée!');
}

function cancelLesson(id) {
    if (confirm('Annuler cette leçon?')) {
        db.cancelLesson(id);
        loadLessons();
    }
}

// ========== CODE DE LA ROUTE ==========
function loadTheory() {
    const sessions = db.getTheorySessions();
    const data = db.getData();
    
    document.getElementById('activeSessions').textContent = sessions.length;
    document.getElementById('theoryStudents').textContent = data.students.filter(s => !s.codeExamPassed).length;
    document.getElementById('theorySuccessRate').textContent = db.getCodeSuccessRate() + '%';

    const table = document.getElementById('theorySessionsTable');
    table.innerHTML = '';

    sessions.forEach(session => {
        table.innerHTML += `
            <tr>
                <td>${formatDate(session.date)}</td>
                <td>${session.time}</td>
                <td>${session.theme}</td>
                <td>${session.instructorName}</td>
                <td>${session.participants}/${session.maxParticipants}</td>
                <td>${session.room}</td>
            </tr>
        `;
    });

    if (sessions.length === 0) {
        table.innerHTML = '<tr><td colspan="6" style="text-align: center;">Aucune session</td></tr>';
    }
}

function showAddTheorySessionModal() {
    loadInstructorOptions();
    document.getElementById('theorySessionModal').style.display = 'block';
}

function addTheorySession(e) {
    e.preventDefault();

    const sessionData = {
        date: document.getElementById('sessionDate').value,
        time: document.getElementById('sessionTime').value,
        theme: document.getElementById('sessionTheme').value,
        instructorId: document.getElementById('sessionInstructor').value,
        room: document.getElementById('sessionRoom').value
    };

    db.addTheorySession(sessionData);
    closeModal('theorySessionModal');
    loadTheory();
    e.target.reset();
    alert('Session créée!');
}

// ========== EXAMENS ==========
function loadExams() {
    loadStudentOptions();

    const exams = db.getExams();
    const table = document.getElementById('examsTable');
    table.innerHTML = '';

    exams.forEach(exam => {
        const statusClass = exam.result === 'Réussi' ? 'badge-success' : 
                          exam.result === 'Échoué' ? 'badge-danger' : 'badge-warning';

        table.innerHTML += `
            <tr>
                <td>${formatDate(exam.date)}</td>
                <td>${exam.studentName}</td>
                <td>${exam.type}</td>
                <td>Permis ${exam.permitType}</td>
                <td>${exam.center}</td>
                <td><span class="badge ${statusClass}">${exam.result}</span></td>
                <td>
                    ${exam.result === 'En attente' ? `
                        <button class="btn btn-success btn-small" onclick="recordResult(${exam.id}, 'Réussi')">Réussi</button>
                        <button class="btn btn-danger btn-small" onclick="recordResult(${exam.id}, 'Échoué')">Échoué</button>
                    ` : '-'}
                </td>
            </tr>
        `;
    });

    if (exams.length === 0) {
        table.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucun examen</td></tr>';
    }
}

function showAddExamModal() {
    loadStudentOptions();
    document.getElementById('examModal').style.display = 'block';
}

function addExam(e) {
    e.preventDefault();

    const examData = {
        studentId: document.getElementById('examStudent').value,
        date: document.getElementById('examDate').value,
        type: document.getElementById('examType').value,
        center: document.getElementById('examCenter').value
    };

    db.addExam(examData);
    closeModal('examModal');
    loadExams();
    loadDashboard();
    e.target.reset();
    alert('Candidat inscrit à l\'examen!');
}

function recordResult(examId, result) {
    if (confirm(`Confirmer le résultat: ${result}?`)) {
        db.recordExamResult(examId, result);
        loadExams();
        loadResults();
        loadDashboard();
        alert('Résultat enregistré!');
    }
}

// ========== PAIEMENTS ==========
function loadPayments() {
    const payments = db.getPayments();
    const monthlyRevenue = db.getMonthlyRevenue();
    const paidCount = payments.filter(p => p.status === 'Payé').length;
    const unpaidAmount = db.getUnpaidAmount();

    document.getElementById('monthlyRevenue').textContent = monthlyRevenue.toLocaleString() + ' FCFA';
    document.getElementById('paidCount').textContent = paidCount;
    document.getElementById('unpaidAmount').textContent = unpaidAmount.toLocaleString() + ' FCFA';

    const table = document.getElementById('paymentsTable');
    table.innerHTML = '';

    payments.forEach(payment => {
        const statusClass = payment.status === 'Payé' ? 'badge-success' : 
                          payment.status === 'Partiel' ? 'badge-warning' : 'badge-danger';

        table.innerHTML += `
            <tr>
                <td>${payment.studentName}</td>
                <td>Permis ${payment.permitType}</td>
                <td>${payment.totalAmount.toLocaleString()} FCFA</td>
                <td>${payment.paidAmount.toLocaleString()} FCFA</td>
                <td>${payment.remainingAmount.toLocaleString()} FCFA</td>
                <td><span class="badge ${statusClass}">${payment.status}</span></td>
                <td>
                    ${payment.remainingAmount > 0 ? 
                        `<button class="btn btn-success btn-small" onclick="recordPayment(${payment.id})">Payer</button>` : 
                        '-'}
                </td>
            </tr>
        `;
    });

    if (payments.length === 0) {
        table.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucun paiement</td></tr>';
    }
}

function recordPayment(paymentId) {
    const amount = prompt('Montant du paiement (FCFA):');
    if (amount && !isNaN(amount) && parseFloat(amount) > 0) {
        db.recordPayment(paymentId, amount);
        loadPayments();
        alert('Paiement enregistré!');
    }
}

// ========== RÉSULTATS ==========
function loadResults() {
    const results = db.getResults();
    const table = document.getElementById('resultsTable');
    table.innerHTML = '';

    results.slice(-20).reverse().forEach(result => {
        const statusClass = result.result === 'Réussi' ? 'badge-success' : 'badge-danger';

        table.innerHTML += `
            <tr>
                <td>${formatDate(result.date)}</td>
                <td>${result.studentName}</td>
                <td>${result.examType}</td>
                <td>Permis ${result.permitType}</td>
                <td><span class="badge ${statusClass}">${result.result}</span></td>
                <td>${result.score || '-'}</td>
                <td>${result.comment}</td>
            </tr>
        `;
    });

    if (results.length === 0) {
        table.innerHTML = '<tr><td colspan="7" style="text-align: center;">Aucun résultat</td></tr>';
    }

    // Statistiques
    document.getElementById('codeSuccessRate').textContent = db.getCodeSuccessRate() + '%';
    document.getElementById('drivingSuccessRate').textContent = db.getDrivingSuccessRate() + '%';
    document.getElementById('globalSuccessRate').textContent = db.getSuccessRate() + '%';
}

// ========== OPTIONS ==========
function loadStudentOptions() {
    const students = db.getStudents();
    const selects = [
        document.getElementById('lessonStudent'),
        document.getElementById('examStudent')
    ];

    selects.forEach(select => {
        if (select) {
            select.innerHTML = '<option value="">Sélectionner...</option>';
            students.forEach(s => {
                select.innerHTML += `<option value="${s.id}">${s.fullName} (${s.fileNumber})</option>`;
            });
        }
    });
}

function loadInstructorOptions() {
    const instructors = db.getInstructors();
    const selects = [
        document.getElementById('lessonInstructor'),
        document.getElementById('sessionInstructor'),
        document.getElementById('planningInstructor')
    ];

    selects.forEach(select => {
        if (select) {
            select.innerHTML = '<option value="">Sélectionner...</option>';
            instructors.forEach(i => {
                select.innerHTML += `<option value="${i.id}">${i.fullName}</option>`;
            });
        }
    });
}

function loadVehicleOptions() {
    const vehicles = db.getVehicles();
    const selects = [
        document.getElementById('lessonVehicle'),
        document.getElementById('planningVehicle')
    ];

    selects.forEach(select => {
        if (select) {
            select.innerHTML = '<option value="">Sélectionner...</option>';
            vehicles.forEach(v => {
                select.innerHTML += `<option value="${v.id}">${v.plate} (${v.fullModel})</option>`;
            });
        }
    });
}

// ========== UTILITAIRES ==========
function closeModal(modalId) {
    document.getElementById(modalId).style.display = 'none';
}

function formatDate(dateString) {
    const date = new Date(dateString);
    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = date.getFullYear();
    return `${day}/${month}/${year}`;
}

window.onclick = function(event) {
    if (event.target.classList.contains('modal')) {
        event.target.style.display = 'none';
    }
}

window.onload = init;
