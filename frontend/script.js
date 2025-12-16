
const API = "http://localhost:8080/api/configurations";

function fetchConfig() {
  const id = document.getElementById("configId").value;
  fetch(`${API}/${id}`)
    .then(res => res.json())
    .then(data => {
      document.getElementById("output").innerText = JSON.stringify(data, null, 2);
    });
}

function updateRemark() {
  const id = document.getElementById("configId").value;
  const remark = document.getElementById("remark").value;

  fetch(`${API}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ remark })
  })
  .then(res => res.json())
  .then(() => {
    document.getElementById("message").innerText = "Remark updated successfully";
  });
}
