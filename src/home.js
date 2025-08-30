export default function() {
     const content = document.querySelector('#content');

    const greeting = document.createElement('div');
    greeting.classList.add('home-page-greeting');
    greeting.classList.add('item');

    greeting.innerHTML = `
        <h1>
            Welcome<br>to<br><span class="title">The<br>Hollow<br>Maw </span>
        </h1>
    `;

    content.appendChild(greeting);
}