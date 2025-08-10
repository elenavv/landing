
/*querySelectorAll - обращаемся к тегам а которые содержат атрибут 
href и начинаются с решетки, при клике на ссылки отключаем старое
поведение и подлюкчаем новое поведение scrollIntoView - плавный скролл*/
document.querySelectorAll('a[href^="#"]').forEach(link=>{
  link.addEventListener('click', function(e){/*Клик по #s1 Главная */
    e.preventDefault();/*Отменяем стандартное поведение ссылки*/
    document.querySelector(this.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    /*задаем новое поведение */
  });
});