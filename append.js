//parant node
const mainContainer = document.getElementById('main-container');

//create child node / section in container which name is placesSection.
const placesSection = document.createElement('section');

//appent placesSection to the mainContainer
mainContainer.appendChild(placesSection);

//create h1 in section
const h1 =document.createElement('h1');
h1.innerText= 'Places i want to visit'
placesSection.append(h1);

//ul create in section
const ul = document.createElement('ul');
placesSection.append(ul);

//list create in ul
const li1 =document.createElement('li');
li1.innerText = 'coxs bazar'
ul.append(li1);
const li2 =document.createElement('li');
li2.innerText = 'sajek'
ul.append(li2);
const li3 =document.createElement('li');
li3.innerText = 'bandorbon'
ul.append(li3);



//---------------------------------------
const booksSection =document.createElement('section');

booksSection.innerHTML =`
<h1>Books i need to read</h1>
<ul>
    <li>math</li>
    <li>economics</li>
    <li>english</li>
    <li>physics</li>
</ul>
`
mainContainer.appendChild(booksSection);