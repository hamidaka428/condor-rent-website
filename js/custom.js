// Get Current Year
function getCurrentYear() {
    var d = new Date();
    var year = d.getFullYear();
    var els = document.querySelectorAll("#displayDateYear");
    els.forEach(function(el) {
        el.innerText = year;
    });
}
document.addEventListener("DOMContentLoaded", getCurrentYear);

// client section owl carousel (if element exists and owlCarousel is loaded)
$(document).ready(function() {
    if ($(".owl-carousel").length && typeof $.fn.owlCarousel === "function") {
        $(".owl-carousel").owlCarousel({
            loop: true,
            margin: 20,
            nav: true,
            dots: false,
            navText: [
                '<i class="fa fa-long-arrow-left" aria-hidden="true"></i>',
                '<i class="fa fa-long-arrow-right" aria-hidden="true"></i>'
            ],
            autoplay: true,
            autoplayTimeout: 6000,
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
    }
});

/** google_map js – fallback only if element exists **/
function myMap() {
    var el = document.getElementById("googleMap");
    if (!el || typeof google === "undefined" || !google.maps) return;
    var mapProp = {
        center: new google.maps.LatLng(43.19981, 27.90997),
        zoom: 18,
    };
    new google.maps.Map(el, mapProp);
}