let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
let patients = JSON.parse(localStorage.getItem("patients")) || [];
let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
let medicines = JSON.parse(localStorage.getItem("medicines")) || [];
let bedData = JSON.parse(localStorage.getItem("beds")) || { total: 50, occupied: 10 };

// ---------------- DOCTORS ----------------
function addDoctor() {
  doctors.push({
    name: docName.value,
    department: dept.value,
    available: avail.value
  });

  localStorage.setItem("doctors", JSON.stringify(doctors));
  docName.value = "";
  dept.value = "";
  loadDoctors();
}

function loadDoctors() {
  const list = document.getElementById("doctorList");
  if (!list) return;
  list.innerHTML = "";
  doctors.forEach(d => {
    list.innerHTML += `<li>${d.name} - ${d.department} - ${d.available}</li>`;
  });
}

// ---------------- PATIENTS ----------------
function addPatient() {
  patients.push({
    name: pname.value,
    age: age.value,
    disease: disease.value,
    contact: contact.value
  });

  localStorage.setItem("patients", JSON.stringify(patients));
  pname.value = "";
  age.value = "";
  disease.value = "";
  contact.value = "";
  loadPatients();
}

function loadPatients() {
  const list = document.getElementById("patientList");
  if (!list) return;
  list.innerHTML = "";
  patients.forEach(p => {
    list.innerHTML += `<li>${p.name} | Age:${p.age} | ${p.disease} | ${p.contact}</li>`;
  });
}

// ---------------- APPOINTMENTS ----------------
function addAppointment() {
  appointments.push({
    patient: apName.value,
    doctor: apDoctor.value,
    date: apDate.value
  });

  localStorage.setItem("appointments", JSON.stringify(appointments));
  apName.value = "";
  apDoctor.value = "";
  apDate.value = "";
  loadAppointments();
}

function loadAppointments() {
  const list = document.getElementById("appointmentList");
  if (!list) return;
  list.innerHTML = "";
  appointments.forEach(a => {
    list.innerHTML += `<li>Patient:${a.patient} | Doctor:${a.doctor} | Date:${a.date}</li>`;
  });
}

// ---------------- MEDICINES ----------------
function addMedicine() {
  medicines.push({
    name: mname.value,
    quantity: qty.value
  });

  localStorage.setItem("medicines", JSON.stringify(medicines));
  mname.value = "";
  qty.value = "";
  loadMedicines();
}

function loadMedicines() {
  const list = document.getElementById("medicineList");
  if (!list) return;
  list.innerHTML = "";
  medicines.forEach(m => {
    list.innerHTML += `<li>${m.name} | Qty:${m.quantity}</li>`;
  });
}

// ---------------- BEDS ----------------
function showBeds() {
  const bed = document.getElementById("bedInfo");
  if (!bed) return;
  const available = bedData.total - bedData.occupied;
  bed.innerHTML = `
    <p><b>Total Beds:</b> ${bedData.total}</p>
    <p><b>Occupied Beds:</b> ${bedData.occupied}</p>
    <p><b>Available Beds:</b> ${available}</p>
  `;
}

function bookBed() {
  if (bedData.occupied < bedData.total) {
    bedData.occupied++;
    localStorage.setItem("beds", JSON.stringify(bedData));
    showBeds();
  } else {
    alert("❌ No beds available");
  }
}

function releaseBed() {
  if (bedData.occupied > 0) {
    bedData.occupied--;
    localStorage.setItem("beds", JSON.stringify(bedData));
    showBeds();
  } else {
    alert("❌ No occupied beds");
  }
}

// ---------------- INITIAL LOAD ----------------
loadDoctors();
loadPatients();
loadAppointments();
loadMedicines();
showBeds();
