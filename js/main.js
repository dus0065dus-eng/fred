AOS.init({
    duration: 1000,
});


//banner
const banner_list = new Swiper(".banner_list", {
    loop: true,
    pagination: { //아래쪽 페이지 위치 버튼 생성
        el: ".swiper-pagination",
        type: "progressbar",
    },
})

//menu
const menu_list = new Swiper(".menu_list", {
    slidesPerView: 1.5, //한 줄에 보이는 슬라이드 갯수
    breakpoints: {
        750: {
            slidesPerView: 2.5,
        },
        1200: {
            slidesPerView: 4,
        }
    },
    centeredSlides: true, // false가 기본값
    loop: true,
    autoplay: { //자동 슬라이드 코드
        delay: 2500, //2.5초 대기시간(변경가능)
        disableOnInteraction: false,
    },
})