const btnform = document.querySelector('#button_js');
const form = document.querySelector('#form_js');

btnform.addEventListener('click', sendform)

function sendform () {
    if(form.classList.contains('inactive')) {
        form.classList.remove('inactive');
        btnform.classList.remove('btn-success');
        btnform.textContent = 'Enviar';
        form.reset();
    } else {
         form.classList.add('inactive');
         btnform.classList.add('btn-success');
         btnform.textContent = 'Enviado';
    }
}