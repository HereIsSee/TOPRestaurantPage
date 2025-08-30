export default function() {
    const content = document.querySelector('#content');

    const description = document.createElement('div');
    const location = document.createElement('div');
    const workHours = document.createElement('div');
    description.classList.add('item');
    location.classList.add('item');
    workHours.classList.add('item');

    description.innerHTML = `
        <h1>Description</h1>
        <p>
            Beneath the withered roots of forgotten woods lies a place where hunger is never sated. 
            The Hollow Maw offers dishes whispered into existence by things that should not have 
            voices. Every flavor lingers too long, every texture feels alive, and every bite carries 
            the weight of a promise you did not mean to make. Here, the feast devours you in return.
        </p>
    `; 
    location.innerHTML = `
        <h1>Location</h1>
        <p>
            Deep within the Blackfen Hollows, past the drowned chapel and the path of weeping stones. 
            Few who wander there return with their names intact. Follow the lanterns — but do not look 
            at what carries them.
        </p>
    `;
    workHours.innerHTML = `
        <h1>Work Hours</h1>
        <ul>
            <li><b>Moonrise Feast</b>: 7:66 PM — 13:00 AM (when the air smells of iron)</li>
            <li><b>Blood Sabbath</b>: Every third eclipse of the Ashen Moon</li>
            <li><b>Closed on Sunlit Days</b> (the cooks refuse to touch food beneath “that cursed light”)</li>
        </ul>
    `;

    content.append(description, location, workHours);
}