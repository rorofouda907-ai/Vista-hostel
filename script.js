document.addEventListener("DOMContentLoaded", function() {
    
    const nextPageBtn = document.getElementById('nextPageBtn');
    const sections = Array.from(document.querySelectorAll('.page-section'));
    let currentIndex = 0;

    // تشغيل حركة الظهور للشاشة الرئيسية فور فتح الموقع
    animateElementsIn(sections[currentIndex]);

    if (nextPageBtn) {
        nextPageBtn.addEventListener('click', function() {
            
            const currentSection = sections[currentIndex];
            const currentElements = currentSection.querySelectorAll('.animation-element');

            // 1. إخفاء عناصر الصفحة الحالية بشكل متطاير ومتتالي (Fly-Out)
            currentElements.forEach((el, index) => {
                setTimeout(() => {
                    el.classList.remove('fly-in');
                    el.classList.add('fly-out');
                }, index * 80); // سرعة اختفاء متتالية ناعمة
            });

            // الانتظار حتى تنتهي حركة الاختفاء تماماً لتغيير الصفحة (حوالي 500ms)
            setTimeout(() => {
                currentSection.classList.remove('active-section');
                
                // الانتقال للصفحة التالية في المصفوفة
                currentIndex = currentIndex + 1;
                
                // 🔄 شرط ذكي: إذا تجاوزنا الصفحة الأخيرة (الآراء)، نعود فوراً للشاشة الرئيسية (فهرس 0)
                if (currentIndex >= sections.length) {
                    currentIndex = 0;
                }
                
                const nextSection = sections[currentIndex];
                nextSection.classList.add('active-section');
                
                // تحديث نص ومظهر الزر ليناسب طبيعة الصفحة القادمة
                if (currentIndex === sections.length - 1) {
                    nextPageBtn.innerText = "Back to Main Video 🔄";
                } else if (currentIndex === 0) {
                    nextPageBtn.innerText = "Explore Vista Host ✨";
                } else {
                    nextPageBtn.innerText = "Next Experience ✨";
                }

                // 2. إدخال عناصر الصفحة الجديدة متطايرة وراء بعضها بالتوالي (Fly-In)
                animateElementsIn(nextSection);

            }, (currentElements.length * 80) + 350);
        });
    }

    // دالة التحكم في تطاير وظهور العناصر بالتوالي خلف بعضها
    function animateElementsIn(section) {
        const nextElements = section.querySelectorAll('.animation-element');
        
        // تنظيف الكلاسات القديمة لتهيئة بيئة الحركة الجديدة
        nextElements.forEach(el => {
            el.classList.remove('fly-out');
            el.classList.remove('fly-in');
        });

        // تشغيل الطيران المتتالي (Stagger Effect)
        nextElements.forEach((el, index) => {
            setTimeout(() => {
                el.classList.add('fly-in');
            }, index * 150); // يظهر كل عنصر متطايراً بفارق 150ms
        });
    }
});
