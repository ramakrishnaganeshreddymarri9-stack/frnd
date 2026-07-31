const giftBtn = document.getElementById("giftBtn");

giftBtn.addEventListener("click", () => {

    gsap.to("#welcome", {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {

            document.getElementById("welcome").style.display = "none";

            const page = document.getElementById("envelopePage");
            page.style.display = "flex";

            gsap.fromTo(page,
                { opacity: 0 },
                {
                    opacity: 1,
                    duration: 0.6
                }
            );

            startEnvelopeAnimation();

        }
    });

});

function startEnvelopeAnimation() {

    gsap.set("#letterGroup", {
        y: 20
    });

    gsap.set("#flap", {
        rotationX: 0,
        transformOrigin: "150px 70px"
    });

    const tl = gsap.timeline({
        delay: 0.8
    });

    tl.to("#flap", {
        rotationX: -180,
        duration: 1,
        ease: "power2.inOut"
    })

    .to("#letterGroup", {
        y: -35,
        duration: 1,
        ease: "power3.out"
    }, "-=0.25")

    .to("#letterGroup", {
        y: -28,
        duration: 0.18,
        repeat: 1,
        yoyo: true
    })

    .call(() => {

        gsap.to("#envelopePage", {
            opacity: 0,
            duration: 0.5,
            onComplete: () => {

                document.getElementById("envelopePage").style.display = "none";

                const page3 = document.getElementById("page3");

                page3.style.display = "flex";

                gsap.fromTo("#page3",
                    {
                        opacity: 0,
                        y: 40
                    },
                    {
                        opacity: 1,
                        y: 0,
                        duration: 0.8
                    }
                );

            }
        });

    });

}
const next3 = document.getElementById("next3");

next3.addEventListener("click", () => {

    gsap.to("#page3", {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {

            document.getElementById("page3").style.display = "none";

            const page4 = document.getElementById("page4");
            page4.style.display = "flex";

            gsap.fromTo("#page4",
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.8 }
            );

        }
    });

});

const next4 = document.getElementById("next4");

next4.addEventListener("click", () => {

    gsap.to("#page4", {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {

            document.getElementById("page4").style.display = "none";

            const page5 = document.getElementById("page5");
            page5.style.display = "flex";

            gsap.fromTo("#page5",
                { opacity: 0, y: 40 },
                { opacity: 1, y: 0, duration: 0.8 }
            );

        }
    });

});
const next5 = document.getElementById("next5");

next5.addEventListener("click", () => {

    document.getElementById("page5").style.display = "none";

    document.getElementById("page6").style.display = "flex";

});
const next6 = document.getElementById("next6");

next6.addEventListener("click", () => {

    document.getElementById("page6").style.display = "none";

    document.getElementById("page7").style.display = "flex";

});
const next7 = document.getElementById("next7");

next7.addEventListener("click", () => {

    document.getElementById("page7").style.display = "none";

    document.getElementById("page8").style.display = "flex";

});
const next8 = document.getElementById("next8");

next8.addEventListener("click", () => {

    document.getElementById("page8").style.display = "none";

    document.getElementById("page9").style.display = "flex";

});
const next9 = document.getElementById("next9");

next9.addEventListener("click", () => {

    document.getElementById("page9").style.display = "none";

    document.getElementById("page10").style.display = "flex";

});
const next10 = document.getElementById("next10");

next10.addEventListener("click", () => {

    document.getElementById("page10").style.display = "none";

    document.getElementById("page11").style.display = "flex";

});
const next11 = document.getElementById("next11");

next11.addEventListener("click", () => {

    document.getElementById("page11").style.display = "none";

    document.getElementById("page12").style.display = "flex";

});