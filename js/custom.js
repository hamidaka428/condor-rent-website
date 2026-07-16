// Get Current Year
function getCurrentYear() {
    var d = new Date();
    var year = d.getFullYear();
    document.querySelector("#displayDateYear").innerText = year;
}
getCurrentYear()

//client section owl carousel
$(".owl-carousel").owlCarousel({
    loop: true,
    margin: 10,
    nav: true,
    dots: false,
    navText: [
        '<i class="fa fa-long-arrow-left" aria-hidden="true"></i>',
        '<i class="fa fa-long-arrow-right" aria-hidden="true"></i>'
    ],
    autoplay: true,
    autoplayHoverPause: true,
    responsive: {
        0: {
            items: 1
        },
        768: {
            items: 2
        },
        1000: {
            items: 2
        }
    }
});

/** google_map js – only runs if page has #googleMap (contact uses iframe embed, so this is unused) **/
function myMap() {
    var el = document.getElementById("googleMap");
    if (!el || typeof google === "undefined" || !google.maps) return;
    var mapProp = {
        center: new google.maps.LatLng(43.19981, 27.90997),
        zoom: 18,
    };
    new google.maps.Map(el, mapProp);
}