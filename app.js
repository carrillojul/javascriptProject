const input = document.getElementById('ingresarTarea');
const boton = document.querySelector('button');
const listaDeTarea = document.getElementById('lista-de-tareas');

function agregarTarea(){
    if(input.value){
        let tareaNueva = document.createElement('div');
        tareaNueva.classList.add('tarea'); 


        let texto = document.createElement('p');
        texto.innerText = input.value;
        tareaNueva.appendChild(texto);
        

        let iconos = document.createElement('div');
        iconos.classList.add('iconos');
        tareaNueva.appendChild(iconos);


        let modificar = document.createElement('i');
        modificar.classList.add('bi', 'bi-brush-fill', 'icono-modificar');
        tareaNueva.append(modificar);
        modificar.addEventListener('click', modificarTarea);


        let completar = document.createElement('i');
        completar.classList.add('bi', 'bi-check-circle-fill', 'icono-completar' );
        tareaNueva.appendChild(completar);
        completar.addEventListener('click', completarTarea);



        let eliminar = document.createElement('i');
        eliminar.classList.add('bi', 'bi-trash3-fill', 'icono-eliminar');
        eliminar.addEventListener('click', eliminarTarea)

        iconos.append(completar, eliminar, modificar);

        listaDeTarea.appendChild(tareaNueva);


  } else {
    alert('por favor ingrese una tarea');
  }
}


function completarTarea(e){
    let tarea = e.target.parentElement.parentNode;
    tarea.classList.toggle('completada');
}

function eliminarTarea(e){
    let tarea = e.target.parentNode.parentNode;
    tarea.remove();
}

function modificarTarea(e){
    let tarea = e.target.parentElement.parentNode;
    let texto = tarea.querySelector('p');
    texto.contentEditable = true; texto.focus();
    texto.addEventListener('blur', () => { texto.contentEditable = false; });
}

boton.addEventListener('click',agregarTarea);
input.addEventListener('keydown', (e) =>{
    if(e.key ==='Enter'){
        agregarTarea();
    }
});
texto.addEventListener('keydown', (e) => {
    if(e.key === 'Enter'){
        texto.contentEditable = false;
    }
});
