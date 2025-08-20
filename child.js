// document.getElementById('players-container').childNodes[3];
// document.getElementById('players-container').parentNode;


//create element and set innerText or innerHTML
const newChild = document.createElement('li');
newChild.innerText = 'alverez';

//find the parent where are you add the child.
const playList = document.getElementById('player-list');

//append the child to the parent.
playList.appendChild(newChild);
