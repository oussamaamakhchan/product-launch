document.getElementById("year").textContent = new Date().getFullYear();
const form = document.getElementById("early");
const msg = document.getElementById("msg");
form.addEventListener("submit", e=>{
  e.preventDefault();
  const email = new FormData(form).get("email");
  setTimeout(()=>{
    msg.textContent = `Thanks, ${email}! You're on the list.`;
    form.reset();
  }, 400);
});
