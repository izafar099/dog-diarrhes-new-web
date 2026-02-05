// Mobile Navigation Toggle
const mobileToggle = document.querySelector('.mobile-toggle');
const mainNav = document.querySelector('.main-nav');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        mainNav.classList.toggle('open');
        const icon = mobileToggle.querySelector('i');
        if (mainNav.classList.contains('open')) {
            mobileToggle.innerHTML = '✖';
        } else {
            mobileToggle.innerHTML = '☰';
        }
    });
}
