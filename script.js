$(document).ready(function () {
    $("nav a").hover(function () {
        $(this).animate({ fontSize: "20px" }, 300);
    }, function () {
        $(this).animate({ fontSize: "16px" }, 300);
    });

    alert("Welcome to my website!");
});
