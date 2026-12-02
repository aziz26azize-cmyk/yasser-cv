const sections = document.querySelectorAll('.snap-section');
const dots = document.querySelectorAll('.dot');

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // تفعيل حركة ظهور المحتوى
            entry.target.classList.add('visible');

            // تحديث النقطة النشطة في القائمة الجانبية
            const id = entry.target.getAttribute('id');
            dots.forEach(dot => {
                dot.classList.toggle('active', dot.getAttribute('href') === `#${id}`);
            });
        }
    });
}, { threshold: 0.6 });

sections.forEach(section => observer.observe(section));