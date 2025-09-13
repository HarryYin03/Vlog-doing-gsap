const intro = gsap.timeline({
    defaults: {duration: 1, ease: "power2.out"}
})

intro
    .from(".title", {y: 40, opacity: 0})
    .from(".subtitle", {y: 20, opacity: 0}, "-=0.5")
    .fromTo("#cta", {y:30, opacity:0, scale: 0.82},
        {y: 0, opacity:1, scale: 1, ease: "black.out(1.6)"}, "-=0.3"
    )
    .from(".card", {
        opacity: 0,
        y: 40, 
        rotate: gsap.utils.wrap([-3, 3]),
        scale: 0.95,
        ease: "power4.out",
        stagger:{
            each: 0.08,
            grid: "auto",
            from: "center"
        }
    }, "<")

    gsap.to(".loader .dot", {
        x: () => {
            const track = document.querySelector(".loader");
            const dot = document.querySelector(".loader .dot");
            if(!track || !dot) return 0;
            return track.clientWidth - dot.clientWidth;
        },
        duration: 1.1,
        ease: "power1.inOut",
        repeat: -1,
        yoyo: true,
        repeatDelay: 0.2
    })

    const cta = document.getElementById("cta");
    let hoverTween;

    if(cta){
        cta.addEventListener("mouseenter", () => {
            hoverTween && hoverTween.kill();
            hoverTween = gsap.to(cta, {scale: 1.06, duration: 0.25, ease: "power1.out"});
        })     

        cta.addEventListener("mouseleave", () => {
            hoverTween && hoverTween.kill();
            hoverTween = gsap.to(cta, {scale: 1, duration: 0.3, ease: "power2.out"});
        })
    }
    
    const replay = document.getElementById('replay');
    if(replay){
        replay.addEventListener("click", () => intro.restart());
    }

    document.querySelectorAll('.card').forEach(card => {
        card.addEventListener("click", () => {
            gsap.fromTo(card,
                {scale: 1},
                {scale: 1.08, duration: 0.45, ease: "elastic.out(1, 0.45)"}
            )
        })
    })