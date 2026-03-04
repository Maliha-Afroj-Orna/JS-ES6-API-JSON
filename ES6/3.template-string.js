const firstName = 'Kamruzzaman';
const lastName = "Shuvo";

// template string / dynamic string
const aboutMe = `My name is ${firstName}`;
console.log(aboutMe);
const giveMe = `Give me money ${(10+20)*2}`;
console.log(giveMe);


function getCardHTML(name, description, price) {
    const div = `
        <div class='card>
            <h2>${name.toUpperCase()} Borolox</h2>
            <p>Price: $ ${price}</p>
            <p>${description}</p>
        </div>
    `;
    console.log(div);
}
getCardHTML('Samsung galaxy', 'This is the best android mobile', 999);