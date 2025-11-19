// This script runs ONLY on admin-dashboard.html

document.addEventListener('DOMContentLoaded', () => {
    // Basic tab switching logic
    window.switchTab = function(tabName) {
        // Hide all tabs
        document.querySelectorAll('.page-content').forEach(el => {
            el.style.display = 'none';
        });
        
        // Show selected tab
        const target = document.getElementById('tab-' + tabName);
        if (target) target.style.display = 'block';

        // Update sidebar active state
        document.querySelectorAll('.sidebar-nav a').forEach(el => {
            el.classList.remove('active');
        });
        // Add active class to the clicked link (event bubbling handling)
        const activeLink = document.querySelector(`.sidebar-nav a[onclick*="${tabName}"]`);
        if(activeLink) activeLink.classList.add('active');
    };

    // --- Populate Verification Table (Mock Data) ---
    const verificationTable = document.querySelector('#verification-table tbody');
    
    // In a real app, fetch this from /api/admin/doctors/pending
    const pendingDoctors = [
        { name: "Dr. Amit Patel", license: "L-88920", spec: "Cardiology", hosp: "Apollo Hospitals" },
        { name: "Dr. Sara Lee", license: "L-99215", spec: "Neurology", hosp: "KIMS" },
        { name: "Dr. Raj Singh", license: "L-11203", spec: "General", hosp: "City Care Clinic" }
    ];

    if (verificationTable) {
        pendingDoctors.forEach(doc => {
            const row = `
                <tr>
                    <td><strong>${doc.name}</strong></td>
                    <td>${doc.license}</td>
                    <td>${doc.spec}</td>
                    <td>${doc.hosp}</td>
                    <td>
                        <button class="btn btn-primary btn-sm">Approve</button>
                        <button class="btn btn-outline btn-sm" style="color: #dc3545; border-color: #dc3545;">Reject</button>
                    </td>
                </tr>
            `;
            verificationTable.innerHTML += row;
        });
    }
});