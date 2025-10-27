 nombre_alumno_array=[];
function submit(){
    var nombre_1=document.getElementById("nombre_de_alumno1").value;
var nombre_2=document.getElementById("nombre_de_alumno2").value;
var nombre_3=document.getElementById("nombre_de_alumno3").value;
var nombre_4=document.getElementById("nombre_de_alumno4").value;

nombre_alumno_array.push(nombre_1);
nombre_alumno_array.push(nombre_2);

nombre_alumno_array.push(nombre_3);

nombre_alumno_array.push(nombre_4);


console.log(nombre_alumno_array);
document.getElementById("display_nombre").innerHTML=nombre_alumno_array;

document.getElementById("buton_enviar").style.display=none;
document.getElementsByTagName("boton_ordenar").style.display="inline.block";




}