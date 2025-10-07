const form = document.getElementById('travel-form'); // Cambiado el ID por si acaso
const successMessage = document.getElementById('success-message');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  const scriptURL = 'https://script.google.com/macros/s/AKfycbx6XaBZ6ZV4wkHy8v51BhLjm-bOTyFbb0BKTsvBnG9je8SU9ySDi00MRJG8jqX221YG/exec'; // <-- ¡Pega tu URL aquí!
  const formData = new FormData(form);

  fetch(scriptURL, { method: 'POST', body: formData})
    .then(response => {
      console.log('Success!', response);
      form.reset(); // Limpia el formulario después de enviar
      successMessage.style.display = 'block';
      setTimeout(() => { successMessage.style.display = 'none'; }, 3000); // Oculta el mensaje después de 3 segundos
    })
    .catch(error => console.error('Error!', error.message));
});