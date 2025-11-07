// patient-appointments.js
document.addEventListener('DOMContentLoaded', () => {
  if (typeof TOKEN === 'undefined') return;

  const appointmentsTbody = document.getElementById('appointments-tbody');
  const bookingForm = document.getElementById('book-appointment-form');
  const specializationSelect = document.getElementById('specialization-select');
  const doctorSelect = document.getElementById('doctor-select');
  const bookError = document.getElementById('book-error');

  let allDoctors = [];

  // 1️⃣ Fetch Patient Appointments
  async function fetchPatientAppointments() {
    try {
      const response = await fetch(`${API_BASE_URL}/appointments/patient`, {
        headers: { 'Authorization': `Bearer ${TOKEN}` }
      });
      if (!response.ok) throw new Error(await response.text());
      const appointments = await response.json();
      renderAppointments(appointments);
    } catch (error) {
      appointmentsTbody.innerHTML = <tr><td colspan="5" style="color:red">${error.message}</td></tr>;
    }
  }

  function renderAppointments(appointments) {
    if (!appointments.length) {
      appointmentsTbody.innerHTML = '<tr><td colspan="5">No appointments found.</td></tr>';
      return;
    }

    appointmentsTbody.innerHTML = '';
    appointments.forEach(app => {
      const doctorName = app.doctor ? `Dr. ${app.doctor.firstName} ${app.doctor.lastName}` : 'N/A';
      appointmentsTbody.innerHTML += `
        <tr>
          <td>${doctorName}</td>
          <td>${app.appointmentDate}</td>
          <td>${app.time}</td>
          <td>${app.reason}</td>
          <td><span class="status status-${app.status.toLowerCase()}">${app.status}</span></td>
        </tr>`;
    });
  }

  // 2️⃣ Fetch Doctors List
  async function fetchDoctors() {
    try {
      const res = await fetch(`${API_BASE_URL}/doctors/list`, {
        headers: { Authorization: `Bearer ${TOKEN}` }
      });
      if (!res.ok) throw new Error('Failed to load doctors');
      allDoctors = await res.json();

      const specializations = [...new Set(allDoctors.map(d => d.specialisation))];
      specializationSelect.innerHTML = '<option value="">Select specialization...</option>';
      specializations.forEach(spec => {
        const opt = document.createElement('option');
        opt.value = spec;
        opt.textContent = spec;
        specializationSelect.add(opt);
      });
    } catch (err) {
      specializationSelect.innerHTML = <option>${err.message}</option>;
    }
  }

  // 3️⃣ Filter Doctors by Specialization
  specializationSelect.addEventListener('change', () => {
    const selected = specializationSelect.value;
    doctorSelect.innerHTML = '<option value="">Select doctor...</option>';
    if (selected) {
      const filtered = allDoctors.filter(d => d.specialisation === selected);
      filtered.forEach(d => {
        const opt = document.createElement('option');
        opt.value = d.id;
        opt.textContent = `Dr. ${d.firstName} ${d.lastName}`;
        doctorSelect.add(opt);
      });
      doctorSelect.disabled = false;
    } else doctorSelect.disabled = true;
  });

  // 4️⃣ Book Appointment
  bookingForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    bookError.style.display = 'none';

    const appointmentData = {
      doctor: { id: doctorSelect.value },
      appointmentDate: document.getElementById('appointment-date').value,
      time: document.getElementById('appointment-time').value,
      reason: document.getElementById('appointment-reason').value,
      status: 'PENDING'
    };

    try {
      const response = await fetch(`${API_BASE_URL}/appointments/create`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${TOKEN}`
        },
        body: JSON.stringify(appointmentData)
      });

      if (!response.ok) throw new Error(await response.text());
      alert('Appointment booked successfully!');
      bookingForm.reset();
      fetchPatientAppointments();
    } catch (err) {
      bookError.textContent = err.message;
      bookError.style.display = 'block';
    }
  });

  // 5️⃣ Initial Load
  fetchDoctors();
  fetchPatientAppointments();
});