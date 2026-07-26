const nameInput = document.getElementById('nameInput');
const phoneInput = document.getElementById('phoneInput');
const addContactButton = document.getElementById('addContactButton');
const contactList = document.getElementById('contactList');

const contacts = [];

function renderContacts() {
    contactList.innerHTML = '';

    contacts.forEach((contact, index) => {
        const listItem = document.createElement('li');
        const contactInfo = document.createElement('span');
        const deleteButton = document.createElement('button');

        contactInfo.textContent = `${contact.name} - ${contact.phone}`;
        deleteButton.textContent = 'Eliminar';
        deleteButton.type = 'button';

        deleteButton.addEventListener('click', () => {
            contacts.splice(index, 1);
            renderContacts();
        });

        listItem.appendChild(contactInfo);
        listItem.appendChild(deleteButton);
        contactList.appendChild(listItem);
    });
}

function addContact() {
    const name = nameInput.value.trim();
    const phone = phoneInput.value.trim();

    if (!name || !phone) {
        return alert("Por favor, introduce tanto el nombre como el número de teléfono.");
    }

    contacts.push({ name, phone });
    renderContacts();
    nameInput.value = '';
    phoneInput.value = '';
    nameInput.focus();
}

addContactButton.addEventListener('click', addContact);

[nameInput, phoneInput].forEach((input) => {
    input.addEventListener('keydown', (event) => {
        if (event.key === 'Enter') {
            event.preventDefault();
            addContact();
        }
    });
});
