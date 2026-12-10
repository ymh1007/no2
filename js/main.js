(() => {

    let yOffset = 0;
    let prevScrollHeight = 0;
    let currentScene = 0;
    let enterNewScene = false;
    let lastScroll = 0;

    const sceneInfo = [
        {
            type: 'sticky',
            heightNum: 4,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-0'),
                wall_wrap: document.querySelector('.wall-wrap'),
                wall: document.querySelector('.wall-wrap2'),
            },
            values: {
                wall_translateZ: [-490, -50, { start: 0.1, end: 0.8 }],
            }
        },
        {
            type: 'normal',
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-1'),
            }
        },
        {
            type: 'sticky',
            heightNum: 3,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-2'),
                canvas_wrap: document.querySelector(".canvas-wrap"),
                canvas_wrap_m: document.querySelector(".canvas-wrap-m"),
                canvas: document.querySelector("#video-canvas"),
                context: document.querySelector("#video-canvas").getContext('2d'),
                videoImages: [],
                videoImages_m: [],
                canvas_m: document.querySelector("#video-canvas-m"),
                context_m: document.querySelector("#video-canvas-m").getContext('2d'),
                canvas_text: document.querySelector(".canvas-text"),
            },
            values: {
                videoImageCount: 90,
                imageSequence: [0, 89],
            }
        },
        {
            type: 'sticky',
            heightNum: 2,
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-3'),
                sport_wrap: document.querySelector('.sport-wrap-pc'),
                sport_contents: document.querySelector('.sport-wrap-pc ul'),
            },
            values: {
                sport_contents_translateX: [ 0, -38, { start: 0.2, end: 0.6 } ],
            }
        },
        {
            type: 'normal',
            scrollHeight: 0,
            objs: {
                container: document.querySelector('#scroll-section-4'),
            }
        },
    ];

    function setCanvasImages(){
        let imgElem;
        for(let i = 0; i < sceneInfo[2].values.videoImageCount; i++){
            imgElem = new Image();
            imgElem.src = `./images/video/nike/frame_${1 + i}.jpg`;
            sceneInfo[2].objs.videoImages.push(imgElem);
        }

        let imgElem_m;
        for(let i = 0; i < sceneInfo[2].values.videoImageCount; i++){
            imgElem_m = new Image();
            imgElem_m.src = `./images/video/nikem/frame_${1 + i}.jpg`;
            sceneInfo[2].objs.videoImages_m.push(imgElem_m);
        }
        
    }
    setCanvasImages();

    function setLayout(){
        for (let i = 0; i < sceneInfo.length; i++){
            if (sceneInfo[i].type === 'sticky') {
				sceneInfo[i].scrollHeight = sceneInfo[i].heightNum * window.innerHeight;
			} else if (sceneInfo[i].type === 'normal') {
				sceneInfo[i].scrollHeight = sceneInfo[i].objs.container.offsetHeight;
			}
            sceneInfo[i].objs.container.style.height = `${sceneInfo[i].scrollHeight}px`;
        }

        yOffset = window.pageYOffset;
        let totalScrollHeight = 0;
		for (let i = 0; i < sceneInfo.length; i++) {
			totalScrollHeight += sceneInfo[i].scrollHeight;
			if (totalScrollHeight >= yOffset) {
				currentScene = i;
				break;
			}
		}
        document.body.setAttribute('id', `show-scene-${currentScene}`);

        const widthRatio = window.innerWidth / 1920;
        sceneInfo[2].objs.canvas.style.transform = `translate3d(-50%, -50%, 0) scale(${widthRatio})`;
        const heightRatio = window.innerHeight / 1080;
        sceneInfo[2].objs.canvas_m.style.transform = `translate3d(-50%, -50%, 0) scale(${heightRatio})`;
    }

    function calcValues(values, currentYOffset){
        let rv;

        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        if(values.length === 3){
            const partScrollStart = values[2].start * scrollHeight;
			const partScrollEnd = values[2].end * scrollHeight;
			const partScrollHeight = partScrollEnd - partScrollStart;

            if (currentYOffset >= partScrollStart && currentYOffset <= partScrollEnd) {
				rv = (currentYOffset - partScrollStart) / partScrollHeight * (values[1] - values[0]) + values[0];
			} else if (currentYOffset < partScrollStart) {
				rv = values[0];
			} else if (currentYOffset > partScrollEnd) {
				rv = values[1];
			}
        } else {
            rv = scrollRatio * (values[1] - values[0]) + values[0];
        }

        return rv;
    }

    function playAnimation(){
        const objs = sceneInfo[currentScene].objs;
		const values = sceneInfo[currentScene].values;
        const currentYOffset = yOffset - prevScrollHeight;
        const scrollHeight = sceneInfo[currentScene].scrollHeight;
        const scrollRatio = currentYOffset / scrollHeight;

        switch (currentScene){
            case 0:
                objs.wall_wrap.classList.add('sticky');
                objs.wall.style.transform = `translateZ(${calcValues(values.wall_translateZ, currentYOffset)}vw)`;
                sceneInfo[2].objs.canvas_wrap_m.classList.remove('sticky-m');

                if (scrollRatio >= 0.9){
                    objs.wall_wrap.classList.remove('sticky');
                    objs.wall_wrap.style.marginTop = `${scrollHeight * 0.9}px`;
                    objs.container.style.marginBottom = `-${scrollHeight * 0.74}px`;
                } else {
                    objs.wall_wrap.style.marginTop = 0;
                    objs.container.style.marginBottom = 0;
                }

            break;
            case 2:
                let sequence = Math.round(calcValues(values.imageSequence, currentYOffset));
                objs.context.drawImage(objs.videoImages[sequence], 0, 0);
                let sequence_m = Math.round(calcValues(values.imageSequence, currentYOffset));
                objs.context_m.drawImage(objs.videoImages_m[sequence_m], 0, 0);
                sceneInfo[3].objs.sport_wrap.classList.remove('sticky');

                if (0.28 < scrollRatio && scrollRatio < 0.9) {
                    objs.canvas_wrap.classList.add('sticky');
                    objs.canvas_wrap_m.classList.add('sticky-m');
                    objs.canvas_text.classList.remove('text-pos');
                } else {
                    objs.canvas_wrap.classList.remove('sticky');
                    objs.canvas_wrap_m.classList.remove('sticky-m');
                    objs.canvas_text.classList.add('text-pos');
                }

                if (scrollRatio >= 0.9) {
                    objs.canvas_wrap.style.marginTop = `${scrollHeight * 0.68}px`;
                    objs.container.style.marginBottom = `-${scrollHeight * 0.64}px`;
                    objs.canvas_wrap_m.style.marginTop = `${scrollHeight * 0.68}px`;
                } else {
                    objs.canvas_wrap.style.marginTop = 0;
                    objs.container.style.marginBottom = 0;
                    objs.canvas_wrap_m.style.marginTop = 0;
                }
            break;
            case 3:
                objs.sport_contents.style.transform = `translate(${calcValues(values.sport_contents_translateX, currentYOffset)}%)`;
                if (0.4 <= scrollRatio && scrollRatio < 0.8) {
                    objs.sport_wrap.classList.add('sticky');
                } else {
                    objs.sport_wrap.classList.remove('sticky');
                }
                if (scrollRatio >= 0.8) {
                    objs.sport_wrap.classList.remove('sticky');
                    objs.sport_wrap.style.marginTop = `${scrollHeight * 0.45}px`;
                    objs.container.style.marginBottom = `-${scrollHeight * 0.45}px`;
                } else {
                    objs.sport_wrap.style.marginTop = 0;
                    objs.container.style.marginBottom = 0;
                }
            break;
        }
    }

    function scrollLoop(){
        enterNewScene = false;
        prevScrollHeight = 0;
        for (let i = 0; i < currentScene; i++) {
			prevScrollHeight += sceneInfo[i].scrollHeight;
		}

        if (yOffset < prevScrollHeight + sceneInfo[currentScene].scrollHeight) {
			document.body.classList.remove('scroll-effect-end');
		}

        if (yOffset > prevScrollHeight + sceneInfo[currentScene].scrollHeight){
            enterNewScene = true;
            if (currentScene === sceneInfo.length -1) {
                document.body.classList.add('scroll-effect-end');
            }
            if (currentScene < sceneInfo.length -1) {
                currentScene++;
            }
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (yOffset < prevScrollHeight){
            enterNewScene = true;
            if (currentScene === 0) return;
            currentScene--;
            document.body.setAttribute('id', `show-scene-${currentScene}`);
        }

        if (enterNewScene) return;

        playAnimation();
    }

    const mainVideo1 = document.querySelector('.main-video1');
    const mainVideo2 = document.querySelector('.main-video2');
    const mainVideo3 = document.querySelector('.main-video3');

    if (window.innerWidth <= 480) {
        mainVideo1.src = 'images/video/nikem1.mp4';
        mainVideo2.src = 'images/video/nikem3.mp4';
        mainVideo3.src = 'images/video/nikem4.mp4';
    } else {
        mainVideo1.src = 'images/video/nike1.mp4';
        mainVideo2.src = 'images/video/nike3.mp4';
        mainVideo3.src = 'images/video/nike4.mp4';
    }

    const slide = document.querySelector(".prd-contents");
    let slideItems = document.querySelectorAll(".prd-slide");
    const startSlide = slideItems[0];
    const endSlide = slideItems[slideItems.length - 1];
    const maxSlide = slideItems.length;
    let currSlide = 1;
    const prevBtn = document.querySelector(".slide-prev");
    const nextBtn = document.querySelector(".slide-next");

    let firstclone = startSlide.cloneNode(true);
    let lastclone = endSlide.cloneNode(true);

    slide.appendChild(firstclone);
    slide.prepend(lastclone);

    let slideWidth;

    nextBtn.addEventListener("click", () => {
        nextMove();
    });

    prevBtn.addEventListener("click", () => {
        prevMove();
    });

    function nextMove() {
        currSlide++;

        if (currSlide <= maxSlide) {
            slide.style.left = `-${slideWidth * currSlide}px`;
        } else {
            currSlide = 0;
            slide.style = `transition: ${0}s; left: -${slideWidth * currSlide}px`;
            slide.offsetHeight;
            currSlide++;
            setTimeout(() => {
            slide.style = `transition: ${1}s; left: -${slideWidth * currSlide}px`;
            }, 0);
        }
    }

    function prevMove() {
        currSlide--;

        if (currSlide > 0) {
            slide.style.left = `-${slideWidth * currSlide}px`;
        } else {
            currSlide = maxSlide + 1;
            slide.style = `transition: ${0}s; left: -${slideWidth * currSlide}px`;
            currSlide--;
            setTimeout(() => {
            slide.style = `transition: ${1}s; left: -${slideWidth * currSlide}px`;
            }, 0);
        }
    }

    let startPoint = 0;
    let endPoint = 0;

    slide.addEventListener("mousedown", (e) => {
        startPoint = e.pageX;
    });

    slide.addEventListener("mouseup", (e) => {
        endPoint = e.pageX;
        if (startPoint < endPoint) {
            prevMove();
        } else if (startPoint > endPoint) {
            nextMove();
        }
    });

    slide.addEventListener("touchstart", (e) => {
        startPoint = e.touches[0].pageX;
    });

    slide.addEventListener("touchend", (e) => {
        endPoint = e.changedTouches[0].pageX;
        if (startPoint < endPoint) {
            prevMove();
        } else if (startPoint > endPoint) {
            nextMove();
        }
    });

    window.addEventListener('load', () => {
        document.body.classList.remove('before-load');

        setLayout();

        slideWidth = slide.clientWidth / 5;
    
        let offset = slideWidth * currSlide;
        slide.style.left = `${-offset}px`;

        sceneInfo[2].objs.context.drawImage(sceneInfo[2].objs.videoImages[0], 0, 0);        
        sceneInfo[2].objs.context_m.drawImage(sceneInfo[2].objs.videoImages_m[0], 0, 0);        

        let tempYOffset = yOffset;
		let tempScrollCount = 0;
		if (yOffset > 0) {
			let siId = setInterval(() => {
				window.scrollTo(0, tempYOffset);
				tempYOffset -= 5;
	
				if (tempScrollCount > 20) {
					clearInterval(siId);
				}
				tempScrollCount++;
			}, 20);
		}

        const header = document.querySelector(".header");

        window.addEventListener('scroll', () => {
            yOffset = window.pageYOffset;
            scrollLoop();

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

        window.addEventListener('resize', () => {
            if (window.innerWidth > 900) {
                window.location.reload();
            }
        });

        window.addEventListener('orientationchange', () => {
            scrollTo(0, 0);
            setTimeout(() => {
                window.location.reload();
            }, 500);
        });
    });
})();