
var player;

$(document).ready(function () {
    // Fade in animacio minden oldalon a containerekre
    $(".container").hide().fadeIn(800);

    // Ajax hivás: betölti a könyveket a JSON-ből
    $("#load-books").click(function () {
        $.ajax({
            url: "adatok.json",
            dataType: "json",
            success: function (data) {
                var tableBody = $("#books-table tbody");
                tableBody.empty(); // Kitörli ami ott volt

                // Végigmegy a könyveken
                $.each(data.books, function (index, book) {
                    var row = "<tr>" +
                        "<td>" + book.title + "</td>" +
                        "<td>" + book.author + "</td>" +
                        "<td>" + book.year + "</td>" +
                        "<td>" + book.category + "</td>" +
                        "</tr>";
                    tableBody.append(row);
                });
            },
            error: function () {
                alert("Hiba");
            }
        });
    });

    // Form ellenőrzések
    $("#order-form").submit(function (event) {
        event.preventDefault(); // mindig megállitja, hogy a modalt mutassa

        var allGood = true;
        var nameField = $("#name");

        // Név ellenőrzés
        if (nameField.val().trim() === "") {
            nameField.addClass("error");
            nameField.next(".error-message").show().text("Nem lett név megadva");
            allGood = false;
        } else {
            nameField.removeClass("error");
            nameField.next(".error-message").hide();
        }


        if (allGood) {
            // Adatokat gyűjti ide
            var name = $("#name").val();
            var email = $("#email").val();
            var date = $("#delivery-date").val();
            var customCover = $("#custom-cover").is(":checked") ? "Igen" : "Nem";
            var color = $("#color").val();
            var message = $("#message").val() || "Nincs megjegyzés";

            // Modal feltöltése
            var summaryHtml =
                "<tr><th>Név:</th><td>" + name + "</td></tr>" +
                "<tr><th>Email:</th><td>" + email + "</td></tr>" +
                "<tr><th>Dátum:</th><td>" + date + "</td></tr>" +
                "<tr><th>Egyedi borító:</th><td>" + customCover + (customCover === "Igen" ? " (" + color + ")" : "") + "</td></tr>" +
                "<tr><th>Megjegyzés:</th><td>" + message + "</td></tr>";

            $("#modal-summary-table").html(summaryHtml);
            $("#modal-overlay").fadeIn();
        }
    });

    // Modal gombok
    $("#modal-cancel").click(function () {
        $("#modal-overlay").fadeOut();
    });

    $("#modal-confirm").click(function () {
        $("#modal-overlay").fadeOut();
        alert("Rendelés megerősítve! Köszönjük.");
        $("#order-form")[0].reset(); // Form resetelése
        $("#color-picker-container").hide();
    });

    // A borító színválasztó megjelenítés
    $("#custom-cover").change(function () {
        if (this.checked) {
            $("#color-picker-container").slideDown();
        } else {
            $("#color-picker-container").slideUp();
        }
    });

    // Ha rajta van az eger, el fog halványulni
    // Ha rajta van az eger, akkor teljesen lathato es megno
    $(".gallery-image").hover(function () {
        $(this).animate({
            opacity: 1,
            width: "310px" // Ettől megnő picit
        }, 300);
    }, function () {
        $(this).animate({
            opacity: 0.7,
            width: "300px" // Visszamegy az eredetibe
        }, 300);
    });

    // Gombnyomásra eltűnik/megjelenik a galéria
    $("#gallery-toggle").click(function () {
        $("#gallery-container").slideToggle("slow");
    });


    // Videó vezérlő gombok eseménykezelői
    $("#play-btn").click(function () {
        if (player && player.playVideo) player.playVideo();
    });

    $("#pause-btn").click(function () {
        if (player && player.pauseVideo) player.pauseVideo();
    });

    $("#mute-btn").click(function () {
        if (player && player.isMuted) {
            if (player.isMuted()) {
                player.unMute();
                $(this).text("Némítás");
            } else {
                player.mute();
                $(this).text("Hang");
            }
        }
    });


    var cartCount = 0;

    $("#load-merch-btn").click(function () {
        $.ajax({
            url: "merch.json",
            dataType: "json",
            success: function (data) {
                var container = $("#merch-container");
                container.empty();

                $.each(data.products, function (index, product) {
                    var card = $(
                        '<div class="merch-card">' +
                        '<img src="' + product.image + '" alt="' + product.name + '">' +
                        '<h4>' + product.name + '</h4>' +
                        '<p class="merch-price">' + product.price + '</p>' +
                        '<button class="buy-btn">Kosárba</button>' +
                        '</div>'
                    );
                    container.append(card);
                    card.hide().fadeIn(400 + (index * 100));
                });
            },
            error: function () {
                alert("Nem sikerült betölteni a termékeket.");
            }
        });
    });

    $(document).on("click", ".buy-btn", function () {
        cartCount++;
        $("#cart-count").text(cartCount);
        // kosár animációja
        $("#cart-info").animate({ fontSize: "1.5rem" }, 100).animate({ fontSize: "1.2rem" }, 100);
    });

    // kupon animáció
    $("#discount-btn").click(function () {
        var resultDiv = $("#discount-result");
        resultDiv.text("Pörgetésss").css("color", "#d35400");

        var discounts = ["5%", "10%", "15%", "Sajnos most nem nyert", "Ingyen Szállítás"];
        var random = Math.floor(Math.random() * discounts.length);

        var cycles = 0;
        var interval = setInterval(function () {
            var tempRandom = Math.floor(Math.random() * discounts.length);
            resultDiv.text(discounts[tempRandom]);
            cycles++;
            if (cycles > 10) {
                clearInterval(interval);
                resultDiv.text("A nyereménye: " + discounts[random]).css("color", "#27ae60");
                //

                if (discounts[random] !== "Sajnos most nem nyert") {
                    alert("Gratulálunk! " + discounts[random] + " kedvezményt kapott!");
                }
            }
        }, 100);
    });

    if ($("#faq-container").length) {
        $.ajax({
            url: "faq.json",
            dataType: "json",
            success: function (data) {
                var container = $("#faq-container");
                var allQuestions = data.questions;
                container.empty();

                function renderFAQ(filterText) {
                    container.empty();
                    $.each(allQuestions, function (index, item) {
                        //filterezés
                        if (filterText === "" || item.question.toLowerCase().includes(filterText.toLowerCase()) || item.answer.toLowerCase().includes(filterText.toLowerCase())) {

                            var itemDiv = $('<div class="faq-item"></div>');
                            var question = $('<div class="faq-question">' + item.question + ' <span class="toggle-icon">+</span></div>');
                            var answer = $('<div class="faq-answer">' + item.answer + '</div>');

                            question.click(function () {
                                var isOpen = answer.is(":visible");


                                if (isOpen) {
                                    answer.slideUp();
                                    $(this).find(".toggle-icon").text("+");
                                    $(this).removeClass("active");
                                } else {
                                    answer.slideDown();
                                    $(this).find(".toggle-icon").text("-");
                                    $(this).addClass("active");
                                }
                            });

                            itemDiv.append(question).append(answer);
                            container.append(itemDiv);
                        }
                    });

                    if (container.is(":empty")) {
                        container.html("<p>Nincs találat.</p>");
                    }
                }
                renderFAQ("");

                $("#faq-search").on("keyup", function () {
                    var text = $(this).val();
                    renderFAQ(text);
                });
            },
            error: function () {
                container.html("<p>Hiba a kérdések betöltésekor.</p>");
            }
        });
    }

});


// YOUTUBE API
function onYouTubeIframeAPIReady() {
    player = new YT.Player('player', {
        height: '360',
        width: '640',
        videoId: 'PbdM1db3JbY',
        events: {
            'onReady': onPlayerReady
        }
    });
}

function onPlayerReady(event) {
    // A videó betöltődött
}

// YouTube API betöltés
var tag = document.createElement('script');
tag.src = "https://www.youtube.com/iframe_api";
var firstScriptTag = document.getElementsByTagName('script')[0];
firstScriptTag.parentNode.insertBefore(tag, firstScriptTag);
