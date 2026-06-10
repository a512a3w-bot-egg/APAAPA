$(document).ready(function () {
    //語言選單
    $(".lang-select button").click(function () {
        $(".lang-select ul").slideToggle();
    });
    //漢堡選單
    $(".rwd-menu,.rwd-close-icon").click(function () {
        $(".link-list").slideToggle();
    });
    //搜尋表單
    $(".icon-search").click(function () {
        $(".search-form").addClass("show")
    });
    $(".close-icon").click(function () {
        $(".search-form").removeClass("show");

    });
    //選單
    $(".menu a").click(function(){
        $(".link-list").hide();
    });

    //首頁輪播圖
    $('.owl-carousel').owlCarousel({
        loop: true,
        nav: true,
        items: 1,
        autoplay:true
    });
    //進度條
    $('.about-1').LineProgressbar({
        percentage: 100,
        fillBackgroundColor:'#FFCBB3'
    });
    $('.about-2').LineProgressbar({
        percentage: 93,
        fillBackgroundColor:'#FFCBB3'
    });
    $('.about-3').LineProgressbar({
        percentage: 90,
        fillBackgroundColor:'#FFCBB3'
    });
    $('.about-4').LineProgressbar({
        percentage: 97,
        fillBackgroundColor:'#FFCBB3'
    });
    $('.about-5').LineProgressbar({
        percentage: 32,
        fillBackgroundColor:'#FFCBB3'
    });
    //燈箱效果
    Fancybox.bind("[data-fancybox]", {
        hideScrollbar: false,
      });      
    //頁面動態
    new WOW().init();
    //--------------
});