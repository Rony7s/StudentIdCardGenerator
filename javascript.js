function generateID() {
  const photoInput = document.getElementById('photo');
  const name = document.getElementById('name').value.trim();
  const id = document.getElementById('id').value.trim();
  const dept = document.getElementById('department').value.trim();
  const university = document.getElementById('university').value.trim();
  const session = document.getElementById('session').value.trim();

  if (!photoInput.files[0] || !name || !id || !dept || !university || !session) {
    alert("Please fill all fields and upload a photo.");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    document.getElementById('idPhoto').src = e.target.result;
  };
  reader.readAsDataURL(photoInput.files[0]);

  document.getElementById('idName').innerText = name;
  document.getElementById('idNumber').innerText = id;
  document.getElementById('idDept').innerText = dept;
  document.getElementById('idUniversity').innerText = university;
  document.getElementById('idSession').innerText = session;

  document.getElementById('idCard').style.display = 'block';
  window.scrollTo({ top: document.getElementById('idCard').offsetTop, behavior: 'smooth' });
}
