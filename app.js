const API_URL = "https://script.google.com/macros/s/AKfycbwG5wv3Uh6qeeGhcs5Wj6kkd0amRQbmdGEvxTzjJ84NvizHSZZCqZxCjiPaXB0jaw4/exec";

document.getElementById("attendanceForm").addEventListener("submit", function(e) {
  e.preventDefault();
  const formData = new FormData(this);
  fetch(API_URL, { method: "POST", body: formData })
    .then(res => res.text())
    .then(data => { document.getElementById("msg").innerText = data; })
    .catch(err => { document.getElementById("msg").innerText = "حدث خطأ في الاتصال"; });
});