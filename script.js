document.addEventListener('DOMContentLoaded', () => {
    const itemInput = document.getElementById('itemInput');
    const addItemBtn = document.getElementById('addItemBtn');
    const shoppingList = document.getElementById('shoppingList');

    addItemBtn.addEventListener('click', addItem);

    function addItem() {
        const itemText = itemInput.value.trim();
        if (itemText === '') return;

        const listItem = document.createElement('li');
        const span = document.createElement('span');
        span.textContent = itemText;
        listItem.appendChild(span);

        const editBtn = document.createElement('button');
        editBtn.textContent = 'Edit';
        editBtn.classList.add('edit-btn');
        editBtn.addEventListener('click', () => editItem(listItem, span, editBtn));
        listItem.appendChild(editBtn);

        const removeBtn = document.createElement('button');
        removeBtn.textContent = 'Remove';
        removeBtn.classList.add('remove-btn');
        removeBtn.addEventListener('click', () => listItem.remove());
        listItem.appendChild(removeBtn);

        shoppingList.appendChild(listItem);
        itemInput.value = '';
    }

    function editItem(listItem, spanElement, editButton) {
        if (editButton.textContent === 'Edit') {
            const currentText = spanElement.textContent;
            const inputField = document.createElement('input');
            inputField.type = 'text';
            inputField.value = currentText;
            listItem.replaceChild(inputField, spanElement);
            editButton.textContent = 'Save';
        } else {
            const inputField = listItem.querySelector('input');
            const newText = inputField.value.trim();
            if (newText === '') return; // Prevent saving empty items

            spanElement.textContent = newText;
            listItem.replaceChild(spanElement, inputField);
            editButton.textContent = 'Edit';
        }
    }
});