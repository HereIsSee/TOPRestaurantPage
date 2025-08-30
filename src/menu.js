import food1 from "./img/cursed_food_1.png";
import food2 from "./img/cursed_food_2.png";
import food3 from "./img/cursed_food_3.png";

export default function() {
    const content = document.querySelector('#content');

    const menu = document.createElement('div');

    menu.innerHTML = `
        <h1>Menu</h1>

        <div class="menu">
            <div class="food item">
                <img src=${food1} alt="dark fantasy food 1">
                <h1>The Gloomfang Tangle</h1>
                <p>
                    A tangled nest of shadow-drenched noodles from an abyss-dweller's 
                    gut, crowned with a pulsating Mourning Root. It is garnished with 
                    brittle Cinderbloom thorns and oily, black Nightshade berries.
                </p>
            </div>

            <div class="food item">
                <img src=${food2} alt="dark fantasy food 2">
                <h1>Carrion Coil & Bile-Loaf</h1>
                <p>
                    This unholy dish presents a bed of gristle-worms, oozing a viscous, 
                    rust-colored fluid. Nestled beside them are the calcified remains 
                    of a Demon's Spleen, rigid and unyielding, and a spongy Flesh-Gourd
                    , whose texture hints at decayed matter.
                </p>
            </div>

            <div class="food item">
                <img src=${food3} alt="dark fantasy food 2">
                <h1>The Bone-Gnawer's Entanglement</h1>
                <p>
                    A grisly dish featuring a heaping portion of Grave-Lice pasta, 
                    boiled in a thick, sanguineous broth. At its heart lies a single
                    , grotesque Demon's Horn, still weeping a foul, black ichor.
                </p>
            </div>
        </div>
    `;

    content.appendChild(menu);
}