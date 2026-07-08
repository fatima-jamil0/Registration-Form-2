let savedData = "";

function formSubmit(){
  event.preventDefault();

  let gender = "Not selected";

  if(document.getElementById('female').checked){
    gender = 'female';
  }
  if(document.getElementById('male').checked){
    gender = 'male';
  }

  let skillsList = "";
  let skillsSelect = document.getElementById('skills');
  
  for(let i = 0; i < skillsSelect.options.length; i++){
    if(skillsSelect.options[i].selected){
        skillsList = skillsList + skillsSelect.options[i].value + ", ";
    }
  }
  if(skillsList == ""){
    skillsList = "None";
  }

  savedData = 
  "Name: " + document.getElementById('name').value + '\n' +
  "Father Name: " + document.getElementById('fname').value + '\n' +
  "Age: " + document.getElementById('age').value + '\n' +
  "Gender: " + gender + '\n' +
  "Phone Number: " + document.getElementById('phonenum').value + '\n' +
  "Email: " + document.getElementById('email').value + '\n' +
  "Address: " + document.getElementById('address').value + '\n' +
  "Education: " + document.getElementById('edu').value + '\n' +
  "Skills: " + skillsList;

  alert('Form Submitted Successfully!✅');
}

function show(){
let output = document.getElementById('output');

if(output == null){
    output = document.createElement('p');
    output.id = 'output';
    output.style.whiteSpace = 'pre-line';
    output.style.marginTop = '20px';
    document.body.appendChild(output);
}

if(savedData == ""){
    output.innerText = 'No data yet, submit first.';
    output.className = 'no-data';
}
else{
    output.innerText = savedData;
    output.className = 'div';
}

output.className('result');
}


function clearOutput(){
let output = document.getElementById('output');
if(output != null){
    output.innerText = "";
}
document.getElementById('name').form.reset();
savedData = "";
}