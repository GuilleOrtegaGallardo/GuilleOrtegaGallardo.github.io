(function(){
  "use strict";
  document.getElementById("year").textContent = new Date().getFullYear();
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if(reduced) return;

  var layers = Array.prototype.slice.call(document.querySelectorAll(".hero .layer, footer .layer"));
  var heroText = document.getElementById("heroText");
  var hero = document.querySelector(".hero");
  var footer = document.querySelector("footer");
  var parallaxEls = Array.prototype.slice.call(document.querySelectorAll("[data-parallax]"));
  var mouseX = 0, mouseY = 0, targetX = 0, targetY = 0, ticking = false;

  /* mouse parallax (desktop, pointer fino) */
  if(window.matchMedia("(pointer: fine)").matches){
    hero.addEventListener("pointermove", function(e){
      targetX = (e.clientX / window.innerWidth - .5) * 2;
      targetY = (e.clientY / window.innerHeight - .5) * 2;
      requestTick();
    });
  }

  function render(){
    ticking = false;
    mouseX += (targetX - mouseX) * .06;
    mouseY += (targetY - mouseY) * .06;
    var sy = window.scrollY || window.pageYOffset;
    var vh = window.innerHeight;

    /* capas del hero: cada una se desplaza a su velocidad -> sensación de entrar */
    if(sy < hero.offsetHeight + 80){
      layers.forEach(function(layer){
        if(footer.contains(layer)) return;
        var d = parseFloat(layer.getAttribute("data-depth")) || 0;
        var y = sy * d * .55;
        var x = mouseX * d * -26;
        var my = mouseY * d * -14;
        layer.style.transform = "translate3d(" + x.toFixed(1) + "px," + (y + my).toFixed(1) + "px,0)";
      });
      var p = Math.min(sy / (vh * .85), 1);
      heroText.style.transform = "translate3d(" + (mouseX * -10).toFixed(1) + "px," + (sy * .34).toFixed(1) + "px,0) scale(" + (1 - p * .06).toFixed(3) + ")";
      heroText.style.opacity = (1 - p * 1.15).toFixed(3);
    }

    /* capa del footer */
    var fr = footer.getBoundingClientRect();
    if(fr.top < vh && fr.bottom > 0){
      var fl = footer.querySelector(".layer");
      var fd = parseFloat(fl.getAttribute("data-depth")) || 0;
      fl.style.transform = "translate3d(0," + ((fr.top - vh) * fd * .4).toFixed(1) + "px,0)";
    }

    /* parallax suave en el contenido */
    parallaxEls.forEach(function(el){
      var r = el.getBoundingClientRect();
      if(r.bottom < -60 || r.top > vh + 60) return;
      var speed = parseFloat(el.getAttribute("data-parallax")) || 0;
      var offset = (r.top + r.height / 2 - vh / 2) * speed;
      el.style.translate = "0 " + offset.toFixed(1) + "px";
    });

    if(Math.abs(targetX - mouseX) > .001 || Math.abs(targetY - mouseY) > .001) requestTick();
  }
  function requestTick(){ if(!ticking){ ticking = true; requestAnimationFrame(render); } }

  window.addEventListener("scroll", requestTick, {passive:true});
  window.addEventListener("resize", requestTick);
  render();
})();
