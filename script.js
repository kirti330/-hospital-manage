let beds = JSON.parse(localStorage.getItem("beds")) || [];
let doctors = JSON.parse(localStorage.getItem("doctors")) || [];
let patients = JSON.parse(localStorage.getItem("patients")) || [];
const url = "http://localhost:5000";
function addDoctor() {
  fetch(url + "/doctors", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: docName.value,
      department: dept.value,
      available: avail.value
    })
  }).then(() => {
    docName.value = "";
    dept.value = "";
    loadDoctors();
  });
}
function loadDoctors() {
  fetch(url + "/doctors")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("doctorList");
      if (!list) return;
      list.innerHTML = "";
      data.forEach(d => {
        list.innerHTML += `<li>${d.name} - ${d.department} - ${d.available}</li>`;
      });
    });
}
function addPatient() {
  fetch(url + "/patients", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: pname.value,
      age: age.value,
      disease: disease.value,
      contact: contact.value
    })
  }).then(() => {
    pname.value = "";
    age.value = "";
    disease.value = "";
    contact.value = "";
    loadPatients();
  });
}
function loadPatients() {
  fetch(url + "/patients")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("patientList");
      if (!list) return;
      list.innerHTML = "";
      data.forEach(p => {
        list.innerHTML += `<li>${p.name} | Age:${p.age} | ${p.disease} | ${p.contact}</li>`;
      });
    });
}
function addAppointment() {
  fetch(url + "/appointments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      patient: apName.value,
      doctor: apDoctor.value,
      date: apDate.value
    })
  }).then(() => {
    apName.value = "";
    apDoctor.value = "";
    apDate.value = "";
    loadAppointments();
  });
}
function loadAppointments() {
  fetch(url + "/appointments")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("appointmentList");
      if (!list) return;
      list.innerHTML = "";
      data.forEach(a => {
        list.innerHTML += `<li>Patient:${a.patient} | Doctor:${a.doctor} | Date:${a.date}</li>`;
      });
    });
}
function addMedicine() {
  fetch(url + "/medicines", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: mname.value,
      quantity: qty.value
    })
  }).then(() => {
    mname.value = "";
    qty.value = "";
    loadMedicines();
  });
}
function loadMedicines() {
  fetch(url + "/medicines")
    .then(res => res.json())
    .then(data => {
      const list = document.getElementById("medicineList");
      if (!list) return;
      list.innerHTML = "";
      data.forEach(m => {
        list.innerHTML += `<li>${m.name} | Qty:${m.quantity} }</li>`;
      });
    });
}
let bedData = {};
function loadBeds() {
  fetch(url + "/beds")
    .then(res => {
      if (!res.ok) {
        throw new Error("Failed to fetch beds");
      }
      return res.json();
    })
    .then(data => {
      if (!Array.isArray(data) || data.length === 0) {
        alert("❌ No beds record found in db.json");
        return;
      }
      bedData = data[0]; // first bed record

      if (!bedData.id) {
        alert("❌ Bed ID missing in db.json");
        return;
      }
      showBeds();
    })
    .catch(err => {
      console.error(err);
      alert("❌ Error loading beds");
    });
}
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
    updateBed();
  } else {
    alert("❌ No beds available");
  }
}
function releaseBed() {
  if (bedData.occupied > 0) {
    bedData.occupied--;
    updateBed();
  } else {
    alert("❌ No occupied beds");
  }
}
function updateBed() {
  fetch(url + "/beds/" + bedData.id, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bedData)
  })
    .then(res => {
      if (!res.ok) {
        throw new Error("Failed to update bed");
      }
      return res.json();
    })
    .then(() => loadBeds())
    .catch(err => {
      console.error(err);
      alert("❌ Error updating bed data");
    });
}
loadDoctors();
loadPatients();
loadAppointments();
loadMedicines();
loadBeds();
