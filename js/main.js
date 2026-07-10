// ===== 导航栏交互 =====
document.addEventListener('DOMContentLoaded', function() {
  // 高亮当前页面
  const currentPath = window.location.pathname;
  const links = document.querySelectorAll('.nav-links > li > a');
  links.forEach(link => {
    const href = link.getAttribute('href');
    if (currentPath.endsWith(href) || 
        (href !== '/' && currentPath.includes(href.replace('.html','')))) {
      link.classList.add('active');
    }
  });

  // 手机端汉堡菜单
  const toggle = document.querySelector('.menu-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (toggle && navLinks) {
    toggle.addEventListener('click', function() {
      navLinks.classList.toggle('open');
    });
  }

  // 手机端下拉菜单
  document.querySelectorAll('.dropdown > a').forEach(item => {
    item.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle('open');
      }
    });
  });

});
