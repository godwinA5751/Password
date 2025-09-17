const pswElement = document.getElementById('psw');

const pswBtn = document.querySelector('.show-psw');

const generatePassword = () => {
  const nameElement = document.querySelector('#user');
  const nameSplit = (nameElement.value).split(' ')[0];
  const chars = `${nameSplit}0123456789@&$%#*€£¥`;
  let psw = ''
  for(let i = 0; i < 12; i++){
    psw += chars[Math.floor(Math.random() * chars.length)];
  }
  if(pswElement){
    return pswElement.value = psw;
  }
} 

function inputvalidation() {
  if(pswElement.value.length > 0 && pswElement.type === 'password'){
    pswBtn.textContent = '🙈';
  } else{
    pswBtn.textContent = '🙉';
  }
}

const btn = document.querySelector('.button');
btn.addEventListener('click', ()=>{
  if(btn.innerHTML != 'Generate'){
    generatePassword() = false;
  } else{
    generatePassword();
  }
  btn.innerHTML = 'Generated';
  btn.classList.add('hover');
  inputvalidation();
  setTimeout(()=>{
    btn.innerHTML = 'Generate';
    btn.classList.remove('hover');
  }, 1000);
});

pswElement.addEventListener('input', ()=>{
  inputvalidation();
});

pswBtn.addEventListener('click', ()=>{
  inputvalidation();
  if(pswElement.type === 'password'){
    pswElement.type = 'text';
    pswBtn.textContent = '🙉';
  } else{
    pswElement.type = 'password';
    pswBtn.textContent = '🙈';
  }
});