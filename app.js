// ------------------ MODAL ------------------
const modal = document.getElementById("feedbackModal");
const openBtn = document.querySelector(".open-modal");
const closeBtn = document.querySelector(".modal-close");

const successModal = document.getElementById("successModal");
const successClose = document.getElementById("successClose");

openBtn.onclick = () => modal.style.display = "flex";
closeBtn.onclick = () => modal.style.display = "none";
successClose.onclick = () => successModal.style.display = "none";

window.onclick = (e) => {
    if(e.target === modal) modal.style.display = "none";
    if(e.target === successModal) successModal.style.display = "none";
}

// ------------------ EMAILJS FORM ------------------
const form = document.getElementById('form');
const btn = document.getElementById('button');

form.addEventListener('submit', function(event){
    event.preventDefault();

    btn.value = 'Отправка...';
    const serviceID = 'default_service';
    const templateID = 'template_y17nx3k';

    emailjs.sendForm(serviceID, templateID, this)
      .then(() => {
          btn.value = 'Отправить';
          modal.style.display = "none";
          successModal.style.display = "flex";
          form.reset();
      }, (err) => {
          btn.value = 'Отправить';
          alert('Ошибка: ' + JSON.stringify(err));
      });
});
