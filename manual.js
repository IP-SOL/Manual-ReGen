(function(){
  var current=document.querySelector('.nav-link.active');
  if(current){current.setAttribute('aria-current','page')}
  document.querySelectorAll('a[href^="#"]').forEach(function(a){
    a.addEventListener('click',function(){document.body.classList.remove('manual-menu-open')});
  });
})();
