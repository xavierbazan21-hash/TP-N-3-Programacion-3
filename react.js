const { useState } = React;

function calculateImc(weight, height) {
  const value = weight / (height * height);
  return Number(value.toFixed(1));
}

function PersonForm(props) {
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [age, setAge] = useState('');
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');

  function submit(event) {
    event.preventDefault();
    const person = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      age: Number(age),
      height: Number(height),
      weight: Number(weight)
    };

    if (!person.firstName || !person.lastName || person.age <= 0 || person.height <= 0 || person.weight <= 0) {
      alert('Por favor completa todos los campos con valores válidos.');
      return;
    }

    props.onAdd(person);
    setFirstName('');
    setLastName('');
    setAge('');
    setHeight('');
    setWeight('');
  }

  return React.createElement(
    'form',
    { className: 'form-grid', onSubmit: submit },
    React.createElement(
      'div',
      { className: 'field-group' },
      React.createElement('label', { htmlFor: 'firstNameReact' }, 'Nombre'),
      React.createElement('input', {
        id: 'firstNameReact',
        value: firstName,
        onChange: (event) => setFirstName(event.target.value)
      })
    ),
    React.createElement(
      'div',
      { className: 'field-group' },
      React.createElement('label', { htmlFor: 'lastNameReact' }, 'Apellido'),
      React.createElement('input', {
        id: 'lastNameReact',
        value: lastName,
        onChange: (event) => setLastName(event.target.value)
      })
    ),
    React.createElement(
      'div',
      { className: 'field-group' },
      React.createElement('label', { htmlFor: 'ageReact' }, 'Edad'),
      React.createElement('input', {
        id: 'ageReact',
        type: 'number',
        min: '1',
        value: age,
        onChange: (event) => setAge(event.target.value)
      })
    ),
    React.createElement(
      'div',
      { className: 'field-group' },
      React.createElement('label', { htmlFor: 'heightReact' }, 'Altura (m)'),
      React.createElement('input', {
        id: 'heightReact',
        type: 'number',
        step: '0.01',
        min: '0.5',
        value: height,
        onChange: (event) => setHeight(event.target.value)
      })
    ),
    React.createElement(
      'div',
      { className: 'field-group' },
      React.createElement('label', { htmlFor: 'weightReact' }, 'Peso (kg)'),
      React.createElement('input', {
        id: 'weightReact',
        type: 'number',
        step: '0.1',
        min: '10',
        value: weight,
        onChange: (event) => setWeight(event.target.value)
      })
    ),
    React.createElement(
      'div',
      { className: 'field-group buttons-cell' },
      React.createElement('button', { type: 'submit' }, 'Agregar persona')
    )
  );
}

function PeopleTable(props) {
  return React.createElement(
    'div',
    { className: 'table-shell' },
    React.createElement(
      'table',
      null,
      React.createElement(
        'thead',
        null,
        React.createElement(
          'tr',
          null,
          ['Nombre', 'Apellido', 'Edad', 'Altura', 'Peso', 'IMC', 'Acción'].map((title) => React.createElement('th', { key: title }, title))
        )
      ),
      React.createElement(
        'tbody',
        null,
        props.people.map((person, index) =>
          React.createElement(
            'tr',
            { key: index },
            React.createElement('td', null, person.firstName),
            React.createElement('td', null, person.lastName),
            React.createElement('td', null, person.age),
            React.createElement('td', null, person.height.toFixed(2)),
            React.createElement('td', null, person.weight.toFixed(1)),
            React.createElement('td', null, calculateImc(person.weight, person.height)),
            React.createElement(
              'td',
              null,
              React.createElement(
                'button',
                {
                  className: 'secondary',
                  onClick: () => props.onRemove(index)
                },
                'Eliminar'
              )
            )
          )
        )
      )
    )
  );
}

function App() {
  const [people, setPeople] = useState([
    { firstName: 'Carla', lastName: 'Lopez', age: 23, height: 1.68, weight: 60 },
    { firstName: 'Diego', lastName: 'Velazquez', age: 41, height: 1.82, weight: 86 }
  ]);

  function addPerson(person) {
    setPeople((current) => [...current, person]);
  }

  function removePerson(index) {
    setPeople((current) => current.filter((_, itemIndex) => itemIndex !== index));
  }

  return React.createElement(
    React.Fragment,
    null,
    React.createElement('section', { className: 'section-header' }, React.createElement('h2', null, 'Agregar persona')),
    React.createElement(PersonForm, { onAdd: addPerson }),
    React.createElement(PeopleTable, { people: people, onRemove: removePerson })
  );
}

const rootElement = document.getElementById('react-app');
const root = ReactDOM.createRoot(rootElement);
root.render(React.createElement(App));
