const scroll = new LocomotiveScroll({
    el: document.querySelector("#main"),
    smooth: true
});

let curser = document.querySelector(".crsr")
 function movecursor(){
   window.addEventListener("mousemove", function(dets){
    gsap.to(curser,{
        x:dets.x,
        y:dets.y,
        duration: 0.5,
        ease: "power4"
    })

});
 };
movecursor();

function firstpageanim(){
    var tl = gsap.timeline();

    tl.from("#navbar",{
        y:-10,
        opacity:0,
        duration:1.5,
        ease: Expo.easeInOut,
    })

     .to(".boundingelem",{
        y: 0,
        duration:2,
        delay:-1,
        stagger:.2,
        ease:Expo.easeInOut,
    })

    .from("#herofooter",{
        y:-10,
        opacity:0,
        ease:Expo.easeInOut,
        duration:1.5,
        delay:-1,
    })
}

firstpageanim();

document.querySelectorAll(".elem").forEach(function (elem) {

    let rotate = 0;
    let diffrot = 0;

    elem.addEventListener("mousemove", function (dets) {

        let bound = elem.getBoundingClientRect();
        diffrot = dets.clientX - rotate;
        rotate = dets.clientX;

        gsap.to(elem.querySelector("img"), {
            opacity: 1,
            ease: "power3.out",
            top: dets.clientY - bound.top,
            left: dets.clientX - bound.left,
            rotate: gsap.utils.clamp(-20,20,diffrot),
        });

    });

    elem.addEventListener("mouseleave", function () {

        gsap.to(elem.querySelector("img"), {
            opacity: 0,
            ease: "power3.out",
        });

    });

});



function time(){
    let crtime = document.querySelector("#currentTime")
    setInterval(()=>{
        let d = new Date();
        crtime.innerHTML = d.toLocaleTimeString();
    },1000)
}

time();


