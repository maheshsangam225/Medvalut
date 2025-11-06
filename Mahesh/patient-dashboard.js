// // This script runs ONLY on patient-dashboard.html

// document.addEventListener('DOMContentLoaded', () => {
//     // These variables are loaded from the shared dashboard.js
//     if (typeof TOKEN === 'undefined') return;

//     const appointmentsTbody = document.getElementById('appointments-tbody');
//     const bookingForm = document.getElementById('book-appointment-form');
//     const bookError = document.getElementById('book-error');

//     // --- 1. Fetch and Display Patient's Appointments ---
//     async function fetchPatientAppointments() {
//         try {
//             // Calls /api/appointments/patient from your AppointmentController
//             const response = await fetch(`${API_BASE_URL}/appointments/patient`, {
//                 method: 'GET',
//                 headers: {
//                     // Send the JWT token for authentication
//                     'Authorization': `Bearer ${TOKEN}` 
//                 }
//             });

//             if (!response.ok) {
//                 const errorText = await response.text();
//                 throw new Error(errorText || 'Could not fetch appointments.');
//             }

//             const appointments = await response.json();
//             renderAppointments(appointments);

//         } catch (error) {
//             appointmentsTbody.innerHTML = `<tr><td colspan="5" style="color: red;">${error.message}</td></tr>`;
//         }
//     }

//     function renderAppointments(appointments) {
//         if (!appointments || appointments.length === 0) {
//             appointmentsTbody.innerHTML = '<tr><td colspan="5">No appointments found.</td></tr>';
//             return;
//         }

//         appointmentsTbody.innerHTML = ''; // Clear loading message
//         appointments.forEach(app => {
//             // Adjust 'app.doctor.firstName' if your JSON structure is different
//             // This assumes your backend returns the full Doctor object nested
//             const doctorName = (app.doctor && app.doctor.firstName) ? app.doctor.firstName : 'N/A';
//             const row = `
//                 <tr>
//                     <td>Dr. ${doctorName}</td> 
//                     <td>${app.date || 'N/A'}</td>
//                     <td>${app.time || 'N/A'}</td>
//                     <td>${app.reason || 'N/A'}</td>
//                     <td><span class="status status-${(app.status || 'pending').toLowerCase()}">${app.status || 'N/A'}</span></td>
//                 </tr>
//             `;
//             appointmentsTbody.innerHTML += row;
//         });
//     }

//     // --- 2. Handle Appointment Booking Form ---
//     if (bookingForm) {
//         bookingForm.addEventListener('submit', async (e) => {
//             e.preventDefault();
//             bookError.style.display = 'none';

//             // This object must match the 'Appointment' entity your /create endpoint expects
//             const appointmentData = {
//                 doctor: { 
//                     firstName: document.getElementById('doctor-firstName').value 
//                 },
//                 // The patient ID will be extracted from the token on the backend
//                 date: document.getElementById('appointment-date').value,
//                 time: document.getElementById('appointment-time').value,
//                 reason: document.getElementById('appointment-reason').value,
//                 status: 'PENDING'
//             };

//             try {
//                 // Calls /api/appointments/create from your AppointmentController
//                 const response = await fetch(`${API_BASE_URL}/appointments/create`, {
//                     method: 'POST',
//                     headers: {
//                         'Content-Type': 'application/json',
//                         'Authorization': `Bearer ${TOKEN}` // Send the token
//                     },
//                     body: JSON.stringify(appointmentData)
//                 });

//                 if (!response.ok) {
//                     const errorText = await response.text();
//                     throw new Error(errorText || 'Booking failed.');
//                 }

//                 alert('Appointment booked successfully!');
//                 bookingForm.reset();
//                 fetchPatientAppointments(); // Refresh the list

//             } catch (error) {
//                 bookError.textContent = `Booking Error: ${error.message}`;
//                 bookError.style.display = 'block';
//             }
//         });
//     }

//     // --- Initial Load ---
//     fetchPatientAppointments();
// });
// This script runs ONLY on patient-dashboard.html

document.addEventListener('DOMContentLoaded', () => {
    // These variables are loaded from the shared dashboard.js
    if (typeof TOKEN === 'undefined') return;

    // --- Get Elements ---
    const appointmentsTbody = document.getElementById('appointments-tbody');
    const bookingForm = document.getElementById('book-appointment-form');
    const bookError = document.getElementById('book-error');
    
    // --- NEW Elements for Dropdowns ---
    const specializationSelect = document.getElementById('specialization-select');
    const doctorSelect = document.getElementById('doctor-select');
    let allDoctors = []; // To store the full list of doctors

    // --- 1. Fetch and Display Patient's Appointments (Existing) ---
    async function fetchPatientAppointments() {
        try {
            // Calls /api/appointments/patient from your AppointmentController
            const response = await fetch(`${API_BASE_URL}/appointments/patient`, {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${TOKEN}` 
                }
            });

            if (!response.ok) {
                const errorText = await response.text();
                throw new Error(errorText || 'Could not fetch appointments.');
            }

            const appointments = await response.json();
            renderAppointments(appointments);

        } catch (error) {
            appointmentsTbody.innerHTML = `<tr><td colspan="5" style="color: red;">${error.message}</td></tr>`;
        }
    }

    function renderAppointments(appointments) {
        if (!appointments || appointments.length === 0) {
            appointmentsTbody.innerHTML = '<tr><td colspan="5">No appointments found.</td></tr>';
            return;
        }

        appointmentsTbody.innerHTML = ''; // Clear loading message
        appointments.forEach(app => {
            const doctorName = (app.doctor && app.doctor.firstName) ? app.doctor.firstName : 'N/A';
            const row = `
                <tr>
                    <td>Dr. ${doctorName}</td> 
                    <td>${app.date || 'N/A'}</td>
                    <td>${app.time || 'N/A'}</td>
                    <td>${app.reason || 'N/A'}</td>
                    <td><span class="status status-${(app.status || 'pending').toLowerCase()}">${app.status || 'N/A'}</span></td>
                </tr>
            `;
            appointmentsTbody.innerHTML += row;
        });
    }

    // --- 2. NEW: Fetch Doctors and Populate Dropdowns ---
    async function fetchAndPopulateDoctors() {
        try {
            // This calls the new endpoint: GET /api/doctors/list
            const response = await fetch(`${API_BASE_URL}/doctors/list`, {
                method: 'GET',
                headers: { 'Authorization': `Bearer ${TOKEN}` }
            });
            

            if (!response.ok) {
                throw new Error('Could not load doctor list.');
            }
            
            allDoctors = await response.json(); // Store the full list
            console.log("Fetched doctors:", allDoctors);
            // Get unique specializations from the doctor list
            const specializations = [...new Set(allDoctors.map(doc => doc.specialisation))];
            
            specializationSelect.innerHTML = '<option value="">Select a specialization...</option>'; // Clear loading text
            
            // Populate the specialization dropdown
            specializations.forEach(spec => {
                const option = document.createElement('option');
                option.value = spec;
                // Format the text (e.g., "CARDIO" -> "Cardio")
                option.textContent = spec.charAt(0) + spec.slice(1).toLowerCase();
                specializationSelect.add(option);
            });

        } catch (error) {
            specializationSelect.innerHTML = `<option value="">${error.message}</option>`;
            specializationSelect.disabled = true;
        }
    }

    // --- 3. NEW: Event Listener for Cascading Dropdown ---
    specializationSelect.addEventListener('change', () => {
        const selectedSpec = specializationSelect.value;
        
        doctorSelect.innerHTML = '<option value="">Select a doctor...</option>'; // Clear previous options
        
        if (selectedSpec) {
            // Filter the stored doctor list
            const filteredDoctors = allDoctors.filter(doc => doc.specialisation === selectedSpec);
            
            // Populate the doctor dropdown
            filteredDoctors.forEach(doc => {
                const option = document.createElement('option');
                option.value = doc.id; // The value is the doctor's ID
                option.textContent = `Dr. ${doc.firstName} ${doc.lastName}`;
                doctorSelect.add(option);
            });
            
            doctorSelect.disabled = false; // Enable the doctor dropdown
        } else {
            doctorSelect.disabled = true; // Disable if no specialization is selected
        }
    });

    // --- 4. Handle Appointment Booking Form (Edited) ---
    if (bookingForm) {
        bookingForm.addEventListener('submit', async (e) => {
            e.preventDefault();
            bookError.style.display = 'none';

            // --- THIS SECTION IS EDITED ---
            // Get the selected doctor's ID from the new dropdown
            const selectedDoctorId = document.getElementById('doctor-select').value;

            // This object must match the 'Appointment' entity your /create endpoint expects
            const appointmentData = {
                doctor: { 
                    id: selectedDoctorId // Send the ID from the dropdown
                },
                appointmentDate: document.getElementById('appointment-date').value,
                time: document.getElementById('appointment-time').value,
                reason: document.getElementById('appointment-reason').value,
                status: 'PENDING'
            };
            // --- END OF EDITED SECTION ---

            try {
                // Calls /api/appointments/create from your AppointmentController
                const response = await fetch(`${API_BASE_URL}/appointments/create`, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                        'Authorization': `Bearer ${TOKEN}` // Send the token
                    },
                    body: JSON.stringify(appointmentData)
                });

                if (!response.ok) {
                    const errorText = await response.text();
                    throw new Error(errorText || 'Booking failed.');
                }

                alert('Appointment booked successfully!');
                bookingForm.reset();
                // Clear dropdowns back to default state
                specializationSelect.value = "";
                doctorSelect.innerHTML = '<option value="">Select a specialization first</option>';
                doctorSelect.disabled = true;
                
                fetchPatientAppointments(); // Refresh the list

            } catch (error) {
                bookError.textContent = `Booking Error: ${error.message}`;
                bookError.style.display = 'block';
            }
        });
    }

    // --- 5. Initial Load ---
    fetchPatientAppointments(); // Load existing appointments
    fetchAndPopulateDoctors(); // Load doctors for the form
});