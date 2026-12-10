(() => {
    const header = document.querySelector(".header");
    let lastScroll = 0;

    window.addEventListener("scroll", ()=>{
        const currentScroll = window.scrollY;

        if(currentScroll <= 0){
            header.classList.remove("hide");
            return;
        }

        if(currentScroll > lastScroll){
            header.classList.add("hide");
        } else {
            header.classList.remove("hide");
        }

        lastScroll = currentScroll;
    });
})();