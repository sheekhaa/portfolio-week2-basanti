const menuButton = document.getElementById('menu-button');
const navLinks = document.querySelector('.nav-links');

function toggleMenu() {
    navLinks.classList.toggle('open');

    const isExpanded = navLinks.classList.contains('open');
    menuButton.setAttribute('aria-expanded', isExpanded);

    menuButton.innerHTML = isExpanded ? '✕' : '☰';
}

// When menu button clicked → open/close
menuButton.addEventListener('click', toggleMenu);

// When any link clicked → close menu automatically
navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
        if (navLinks.classList.contains('open')) {
            toggleMenu();
        }
    });
});



const contactForm = document.getElementById('contact-form-id');
const messageDiv = document.getElementById('form-message');

if(contactForm && messageDiv){
	contactForm.addEventListener('submit', function (event) {
		event.preventDefault();

		const nameInput = document.getElementById('name').value.trim();
		const emailInput = document.getElementById('email').value.trim();
		const phoneInput = document.getElementById('number').value.trim();
		const commentInput = document.getElementById('comment').value.trim();

		if(!nameInput || !emailInput || !phoneInput || !commentInput){
			messageDiv.textContent = "Please fill out all required fields!"
			messageDiv.style.color = "red";
		}
		else
		{
			messageDiv.textContent = "Thank you for your message! I will be in touch shortly!!"
			messageDiv.style.color = "green";
		}
		contactForm.reset();
	
	}) 
}