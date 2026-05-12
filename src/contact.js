export default function loadContact() {
    const content = document.getElementById('content');

    const h2 = document.createElement('h2');
    h2.textContent = 'Contact Us';
    content.appendChild(h2);

    const contactInfo = {
        phone: '123-456-7890',
        email: 'info@toprestaurant.com',
        address: '123 Main St, Anytown, Somewhere'
    }

    const contactList = document.createElement('ul');
    Object.entries(contactInfo).forEach(([key, value]) => {
        const listItem = document.createElement('li');
        listItem.textContent = `${key.charAt(0)
                                  .toUpperCase()
                                  + key.slice(1)}
                                  : ${value}`;
        contactList.appendChild(listItem);
    });

    content.appendChild(contactList);
}