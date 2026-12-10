(() => {
    // const header = document.querySelector(".header");
    const photo = document.querySelectorAll(".detail-photo");
    // const prdImage = document.querySelector(".detail-prd img");
    // const thumbs = document.querySelectorAll(".detail-thumb img");
    const colorImage = document.querySelectorAll(".detail-photo-wrap > div");
    const colorThumbs = document.querySelectorAll(".detail-color img");
    const sizeButton = document.querySelectorAll(".detail-size li");
    // const defaultIndex = Number(document.body.dataset.defaultImage || 0);
    const params = new URLSearchParams(location.search);
    const defaultIndex = Number(params.get("product") || 0);

    // let lastScroll = 0;
    let thumbIndex = 0;
    let colorIndex = 0;

    photo.forEach(photo => {

        const prdImage = photo.querySelector(".detail-prd img");
        const thumbs = photo.querySelectorAll(".detail-thumb img");
        const prev = photo.querySelector(".detail-prev");
        const next = photo.querySelector(".detail-next");

        function showImage(num) {
            thumbIndex = Number(num);
            const thumb = thumbs[num];

            prdImage.src = thumb.dataset.full;

            thumbs.forEach(img => img.classList.remove("active"));
            thumb.classList.add("active");
        }

        thumbs.forEach(thumb => {
            thumb.addEventListener("click", e => {
                showImage(Number(e.target.dataset.index));
                e.preventDefault();
            });
        });

        next.addEventListener("click", ()=>{
            thumbIndex++;
            if(thumbIndex >= thumbs.length){
                thumbIndex = 0;
            }
            showImage(thumbIndex);
        });

        prev.addEventListener("click", ()=>{
            thumbIndex--;
            if(thumbIndex < 0){
                thumbIndex = thumbs.length - 1;
            }
            showImage(thumbIndex);
        });

        showImage(0);
    });

    // function showImage(num){
    //     thumbIndex = Number(num);
    //     const thumb = thumbs[thumbIndex];
    //     prdImage.src = thumb.dataset.full;
    //     thumbs.forEach((img)=>{
    //         img.classList.remove("active");
    //     });
    //     thumb.classList.add("active");
    // }

    // thumbs.forEach((thumb)=>{
    //     thumb.addEventListener("click", e=>{
    //         showImage(
    //             e.target.dataset.index
    //         );
    //     });
    // });

    function showImage1(num){
        colorIndex = Number(num);
        const thumb = colorThumbs[colorIndex];
        const thumb1 = colorImage[colorIndex];
        // prdImage.src = thumb.dataset.full;
        colorThumbs.forEach((img)=>{
            img.classList.remove("active1");
        });
        thumb.classList.add("active1");
        colorImage.forEach((div)=>{
            div.classList.remove("on");
        });
        thumb1.classList.add("on");
    }

    colorThumbs.forEach((thumb)=>{
        thumb.addEventListener("click", e=>{
            showImage1(Number(e.target.dataset.index));
            e.preventDefault();
        });
    });

    // showImage1(0);
    showImage1(defaultIndex);

    sizeButton.forEach(button => {
        button.addEventListener("click", e=> {
            sizeButton.forEach(btn => btn.classList.remove("on1"));
            button.classList.add("on1");
            e.preventDefault();
        });
    });

    if (params.get('type') === 'sale') {
        document.body.classList.add('sale');
    }

    // window.addEventListener("scroll", ()=>{
    //     const currentScroll = window.scrollY;

    //     if(currentScroll <= 0){
    //         header.classList.remove("hide");
    //         return;
    //     }

    //     if(currentScroll > lastScroll){
    //         header.classList.add("hide");
    //     } else {
    //         header.classList.remove("hide");
    //     }

    //     lastScroll = currentScroll;
    // });
})();