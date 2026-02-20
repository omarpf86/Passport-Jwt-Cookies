
const form=document.getElementById('form')
const inputEmail= document.getElementById('email')
const inputPassword=document.getElementById('password')
const boton= document.getElementById('boton')


//Por cookie

form.onsubmit=(e)=>{
  e.preventDefault();
 fetch('http://localhost:8080/api/login', {
    method: 'POST',
    body: JSON.stringify({
      email: inputEmail.value,
      password: inputPassword.value
    }),
    headers: {
      'Content-Type': 'application/json'
    },
    credentials: 'include' // 👈 necesario para enviar y recibir cookies
  })
    .then(res => res.json()) //en el frontend como es este caso esta liniea transforma el mensaje json que proviene del controller en un objeto java script y ese objeto es data {msg:"LOGIN OK"} 
    .then(data => {
      if (data.msg === "LOGIN Ok") {
        window.location.href = '/profile-github?message=Bienvenido';
      } else {
        alert(data.msg || 'Error en login');
      }
    })
    .catch(err => console.error('Error al hacer login:', err));
};

 