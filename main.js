document.addEventListener('DOMContentLoaded',()=>{
 const form=document.getElementById('registroForm');
 if(form){
  const fecha=document.getElementById('fecha');
  if(fecha){const hoy=new Date();fecha.min=new Date(hoy.getTime()-hoy.getTimezoneOffset()*60000).toISOString().split('T')[0];}
  form.addEventListener('submit',event=>{
   event.preventDefault();event.stopPropagation();
   if(!form.checkValidity()){form.classList.add('was-validated');return;}
   const message=document.getElementById('formMessage');
   message.textContent='¡Gracias! Tus datos fueron validados correctamente. Esta demostración no almacena ni envía información.';
   message.classList.remove('d-none');form.classList.remove('was-validated');
  });
  form.addEventListener('reset',()=>{const message=document.getElementById('formMessage');if(message)message.classList.add('d-none');form.classList.remove('was-validated');});
 }
});