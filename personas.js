const initialPeople = [
  { firstName: 'Ana', lastName: 'Rojas', age: 28, height: 1.65, weight: 58 },
  { firstName: 'Bruno', lastName: 'Mena', age: 35, height: 1.78, weight: 82 }
];

const form = document.getElementById('personForm');
const tableBody = document.querySelector('#peopleTable tbody');
let people = [...initialPeople];

function calculateImc(weight, height) {
  const value = weight / (height * height);
  return Number(value.toFixed(1));
}

function createRow(person, index) {
  const row = document.createElement('tr');
  const imc = calculateImc(person.weight, person.height);

  row.innerHTML = `
    <td>${person.firstName}</td>
    <td>${person.lastName}</td>
    <td>${person.age}</td>
    <td>${person.height.toFixed(2)}</td>
    <td>${person.weight.toFixed(1)}</td>
    <td>${imc}</td>
    <td><button class="secondary remove-button" data-index="${index}">Eliminar</button></td>
  `;

  return row;
}

function renderTable() {
  tableBody.innerHTML = '';
  people.forEach((person, index) => {
    tableBody.appendChild(createRow(person, index));
  });
}

function getFormData() {
  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const age = Number(document.getElementById('age').value);
  const height = Number(document.getElementById('height').value);
  const weight = Number(document.getElementById('weight').value);

  return { firstName, lastName, age, height, weight };
}

function addPerson(event) {
  event.preventDefault();
  const newPerson = getFormData();

  if (!newPerson.firstName || !newPerson.lastName || newPerson.age <= 0 || newPerson.height <= 0 || newPerson.weight <= 0) {
    alert('Por favor completa todos los campos con valores válidos.');
    return;
  }

  people.push(newPerson);
  renderTable();
  form.reset();
}

function removePerson(event) {
  const button = event.target.closest('.remove-button');
  if (!button) {
    return;
  }

  const index = Number(button.dataset.index);
  if (!Number.isNaN(index) && index >= 0) {
    people = people.filter((_, personIndex) => personIndex !== index);
    renderTable();
  }
}

form.addEventListener('submit', addPerson);
tableBody.addEventListener('click', removePerson);

renderTable();
