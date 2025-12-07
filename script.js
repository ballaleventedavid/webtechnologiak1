$(document).ready(function () {

    // Ajax hivás
    // betölti a könyveket a JSON-ből
    $("#konyvek-betoltese").click(function () {
        $.ajax({
            url: "adatok.json",
            dataType: "json",
            success: function (adatok) {
                var tablaTorzs = $("#konyvek-tabla tbody");
                tablaTorzs.empty(); // Kitörli ami ott volt

                // Végigmegy a könyveken
                $.each(adatok.konyvek, function (index, konyv) {
                    var sor = "<tr>" +
                        "<td>" + konyv.cim + "</td>" +
                        "<td>" + konyv.szerzo + "</td>" +
                        "<td>" + konyv.ev + "</td>" +
                        "<td>" + konyv.kategoria + "</td>" +
                        "</tr>";
                    tablaTorzs.append(sor);
                });
            },
            error: function () {
                alert("Hiba");
            }
        });
    });

    //Form ellenőrzések
    $("#rendeles-urlap").submit(function (esemeny) {
        var mindenOk = true;
        var nevMezo = $("#nev");
        var uzenetMezo = $("#uzenet");

        // Név ellenőrzés
        if (nevMezo.val().trim() === "") {
            nevMezo.addClass("hiba");
            nevMezo.next(".hiba-uzenet").show().text("Nem lett név megadva");
            mindenOk = false;
        } else {
            nevMezo.removeClass("hiba");
            nevMezo.next(".hiba-uzenet").hide();
        }

        // Üzenet ellenőrzése
        if (uzenetMezo.val().trim() === "") {
            uzenetMezo.addClass("hiba");
            uzenetMezo.next(".hiba-uzenet").show().text("Mit üzenne?");
            mindenOk = false;
        } else {
            uzenetMezo.removeClass("hiba");
            uzenetMezo.next(".hiba-uzenet").hide();
        }

        if (mindenOk == false) {
            esemeny.preventDefault(); // Nem küldi el ha hibás
        } else {
            alert("Rendelés elküldve");
        }
    });

    // Ha rajta van az eger, el fog halványulni
    // Ha rajta van az eger, akkor teljesen lathato es megno
    $(".galeria-kep").hover(function () {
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
    $("#galeria-kapcsolo").click(function () {
        $("#galeria-tarolo").slideToggle("slow");
    });

    // Videó vezérlő gombok eseménykezelői
    $("#lejatszas-gomb").click(function () {
        if (lejatszo && lejatszo.playVideo) lejatszo.playVideo();
    });

    $("#szunet-gomb").click(function () {
        if (lejatszo && lejatszo.pauseVideo) lejatszo.pauseVideo();
    });

    $("#nemit-gomb").click(function () {
        if (lejatszo && lejatszo.isMuted) {
            if (lejatszo.isMuted()) {
                lejatszo.unMute();
                $(this).text("Némítás");
            } else {
                lejatszo.mute();
                $(this).text("Hang");
            }
        }
    });

    // A borító színválasztó megjelenítés
    $("#egyedi-borito").change(function () {
        if (this.checked) {
            $("#szin-valaszto-container").slideDown();
        } else {
            $("#szin-valaszto-container").slideUp();
        }
    });

    // Mindig frissul igy a jelenlegi ev
    var mostaniEv = new Date().getFullYear();
    $("footer p").append(" | " + mostaniEv);
});

// YouTube Videó vezérlés (IFrame API) - GLOBÁLIS HATÓKÖR
var lejatszo;

function onYouTubeIframeAPIReady() {
    lejatszo = new YT.Player('lejatszo', {
        height: '360',
        width: '640',
        videoId: 'PbdM1db3JbY',
        events: {
            'onReady': lejatszoKesz
        }
    });
}

function lejatszoKesz(esemeny) {
    // A videó betöltődött
}

// YouTube API betöltés
var cimke = document.createElement('script');
cimke.src = "https://www.youtube.com/iframe_api";
var elsoScriptCimke = document.getElementsByTagName('script')[0];
elsoScriptCimke.parentNode.insertBefore(cimke, elsoScriptCimke);
