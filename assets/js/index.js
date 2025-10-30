const splitTextElement=document.querySelector(".split-text")
const titleText = splitTextElement.innerText;
let newElement = "";
titleText.split("").forEach((char)=>{
    newElement += `<span>${char}</span>`
})
console.log(newElement);
splitTextElement.innerHTML = newElement;
const splitTextTl = gsap.timeline();
splitTextTl.from(".split-text span",{
    opacity:0,
    yPercent:100,
    duration:0.6,
    stagger:0.09
})
.from(".content p",{
    opacity:0,
    x:-100,
    duration:0.3
})
.from(".content button",{
    opacity:0,
    x:-100,
    duration:0.3
})
const tl1 = gsap.timeline({
});
const tl2 =gsap.timeline({
    repeat:-1,
    repeatDelay:1,
    defaults:{
        duration:1.2,
    }
});

tl1.to(".preloader",{
    xPercent:100,
    duration:2,

    ease:"power4.out"
}).from("header",{
    yPercent:-100,
    ease:"back.out"
})

tl2.from(".shape",{
    opacity:0,
    scale:0,
    duration:1,
    ease:"back.out"
})

tl2.to('.quarter1,.quarter3',{
    xPercent:100,
})
.to('.quarter2,.quarter4',{
    xPercent:-100,
},"<")
.to(".quarter1,.quarter3",{
    yPercent:-50
})
.to(".quarter2,.quarter4",{
    yPercent:50
},"<")
.to(".quarter1,.quarter3",{
    scaleX:-1
})
.to(".quarter2,.quarter4",{
    scaleX:-1
},"<")
.to(".quarter1",{
    scaleX:1
})
.to(".quarter4",{
    scaleX:1
},"<")
.to(".quarter1,.quarter3",{
    yPercent:0
})
.to(".quarter2,.quarter4",{
    yPercent:0
},"<")
.to(".quarter1",{
    scaleX:-1
})
.to(".quarter4",{
    scaleX:-1
},"<")
.to(".shape",{
    scale:0,
    opacity:0,
    delay:1,
    ease:"back.in"
})
const master = gsap.timeline();
master.add(tl1)
.add(splitTextTl)
.add(tl2,"<"); // يبدأ tl2 بعد ما tl1 يخلص