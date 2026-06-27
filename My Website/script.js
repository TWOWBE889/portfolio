document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    initLanguageDetails();
    initFilters();
    initContactForm();
    animateChartBars();
});

function initMobileMenu() {
    const toggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (!toggle || !navLinks) return;

    toggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        toggle.textContent = navLinks.classList.contains('open') ? '✕' : '☰';
    });

    navLinks.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('open');
            toggle.textContent = '☰';
        });
    });
}

function initLanguageDetails() {
    document.querySelectorAll('.btn-more').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const details = document.getElementById(targetId);

            if (!details) return;

            const isOpen = details.classList.contains('open');

            document.querySelectorAll('.lang-details.open').forEach(el => {
                el.classList.remove('open');
            });
            document.querySelectorAll('.btn-more').forEach(b => {
                b.textContent = 'Толығырақ';
            });

            if (!isOpen) {
                details.classList.add('open');
                btn.textContent = 'Жабу';
            }
        });
    });
}

function initFilters() {
    document.querySelectorAll('[data-filter-group]').forEach(group => {
        const buttons = group.querySelectorAll('.btn-filter');
        const groupName = group.getAttribute('data-filter-group');

        let grid;
        if (groupName === 'blog') {
            grid = document.getElementById('blog-grid');
        } else if (groupName === 'projects') {
            grid = document.getElementById('projects-grid');
        }

        if (!grid) return;

        const items = grid.querySelectorAll('[data-category]');

        buttons.forEach(btn => {
            btn.addEventListener('click', () => {
                buttons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filter = btn.getAttribute('data-filter');

                items.forEach(item => {
                    const category = item.getAttribute('data-category');
                    if (filter === 'all' || category === filter) {
                        item.classList.remove('hidden');
                        item.style.animation = 'fadeInUp 0.4s ease';
                    } else {
                        item.classList.add('hidden');
                    }
                });
            });
        });
    });
}

function initContactForm() {
    const form = document.getElementById('contact-form');
    const successMsg = document.getElementById('form-success');

    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = form.querySelector('#name');
        const email = form.querySelector('#email');
        const message = form.querySelector('#message');

        if (!name.value.trim() || !email.value.trim() || !message.value.trim()) {
            alert('Барлық өрістерді толтырыңыз!');
            return;
        }

        if (!email.value.includes('@') || !email.value.includes('.')) {
            alert('Дұрыс email енгізіңіз!');
            email.focus();
            return;
        }

        if (message.value.trim().length < 10) {
            alert('Хабарлама кемінде 10 таңбадан тұруы керек!');
            message.focus();
            return;
        }

        if (successMsg) {
            successMsg.classList.add('show');
        }

        form.reset();

        setTimeout(() => {
            if (successMsg) {
                successMsg.classList.remove('show');
            }
        }, 5000);
    });
}

function animateChartBars() {
    const bars = document.querySelectorAll('.chart-bar');
    if (!bars.length) return;

    bars.forEach(bar => {
        const targetWidth = bar.style.width;
        bar.style.width = '0%';

        setTimeout(() => {
            bar.style.width = targetWidth;
        }, 300);
    });
}
