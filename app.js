let currentStorage = localStorage; 

function updateTable() {
  const tbody = document.getElementById("tableBody");

  tbody.innerHTML = "";

  if (currentStorage.length === 0) {
    const tr = document.createElement("tr");
    const td = document.createElement("td");
    td.colSpan = 3;
    td.textContent = "Нет данных";
    tr.appendChild(td);
    tbody.appendChild(tr);
    return;
  }


  for (let i = 0; i < currentStorage.length; i++) {
    const key = currentStorage.key(i);
    const value = currentStorage.getItem(key);

    const tr = document.createElement("tr");

    const tdKey = document.createElement("td");
    tdKey.textContent = key;

    const tdValue = document.createElement("td");
    tdValue.textContent = value;

    const tdDelete = document.createElement("td");
    const span = document.createElement("span");
    span.textContent = "X";
    span.classList.add("delete-btn");
    span.onclick = () => deleteItem(key);

    tdDelete.appendChild(span);

    tr.appendChild(tdKey);
    tr.appendChild(tdValue);
    tr.appendChild(tdDelete);

    tbody.appendChild(tr);
  }
}

function getStorage(type = "local") {
  currentStorage = type === "local" ? localStorage : sessionStorage;
  updateTable();
}

function saveItem() {
  const keyInput = document.getElementById("keyInput").value;
  const valueInput = document.getElementById("valueInput").value;

  if (!keyInput || !valueInput) {
    alert("Введите ключ и значение!");
    return;
  }

  currentStorage.setItem(keyInput, valueInput);
  updateTable();
}

function deleteItem(key) {
  currentStorage.removeItem(key);
  updateTable();
}

function clearStorage() {
  const confirmResult = confirm("Вы уверены, что хотите полностью очистить локальное хранилище?");
  if (confirmResult) {
    currentStorage.clear();
    updateTable();
  }
}
