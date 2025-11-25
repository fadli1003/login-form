const login = document.getElementById('login');
const daftar = document.getElementById('daftar');
const toggle = document.getElementById('toggle');
const daftarLabel = document.getElementById('wrapper-daftar');
const loginLabel = document.getElementById('wrapper-login');

function tukarForm(){
    toggle.classList.toggle('toggle-left');
    toggle.classList.toggle('toggle-right');
    daftar.classList.toggle('hidden');
    login.classList.toggle('hide-login');;
    loginLabel.classList.toggle('sembunyi');
    daftarLabel.classList.toggle('sembunyiKiri');
    
    if(login.classList.contains('hide-login')){
        document.querySelectorAll('#login input').forEach(input => {
            input.disabled = true;
            input.value = "";
        });
        document.querySelectorAll('#daftar input').forEach(input => {
            input.disabled = false;
        });
    } else {
        document.querySelectorAll('#login input').forEach(input => {
            input.disabled = false;
        });
        document.querySelectorAll('#daftar input').forEach(input => {
            input.disabled = true;            
            input.value = "";
        });
    }
}