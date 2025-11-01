    const header = document.getElementById("header");

    window.addEventListener("scroll", () => {
      if (window.scrollY > 50) {
        header.classList.add("scrolled");
      } else {
        header.classList.remove("scrolled");
      }
    });

    const hamburger = document.querySelector(".hamburger");
    const closeIcon = document.querySelector(".fa-x");
    console.log(hamburger);
    const navLinks = document.querySelector("#dropdown");
    hamburger.addEventListener('click', ()=>{
        navLinks.classList.remove('open');
        console.log("clicked", navLinks);
    });
    closeIcon.addEventListener('click', () => {
        navLinks.classList.add('open');
    })
  