// const sections = document.getElementsByTagName('section');
const sections = document.querySelectorAll('section');
// console.log(sections);

//styles add with inline
for(const section of sections){
    console.log(section);
    section.style.backgroundColor = 'green';
    section.style.color = 'white';
    section.style.padding = '20px';
    section.style.border = '5px solid red';
    section.style.marginBottom = '5px'
}


//styels with dynamic class
for(const div of sections){
    div.classList.add('section-card');
}