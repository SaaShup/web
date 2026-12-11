var planName = "#iron-btn";


var tblPrices = {"eur":
                        {   "iron":{"fixed":0, "byInstance":5, "memory":0},
                            "bronze":{"fixed":39, "byInstance":1, "memory":0.5},
                            "silver":{"fixed":79, "byInstance":2, "memory":1},
                            "gold":{"fixed":119, "byInstance":3, "memory":1.5}
                        }
                    };
const currencie = "eur";    
const startingMemory = 200;                

const appParams = new URLSearchParams(window.location.search);
var user = null;

if (window.localStorage.getItem('user') !== null) user = JSON.parse(window.localStorage.getItem('user'));

if (window.localStorage.getItem('lang') === null) {
    window.localStorage.setItem('lang', document.documentElement.lang)
}

if (window.localStorage.getItem('lang') !== document.documentElement.lang) {
    // Go to the same page in the remembered language (hreflang links), not only to its homepage
    var wantLang = window.localStorage.getItem('lang');
    var alt = document.querySelector('link[rel="alternate"][hreflang="' + wantLang.split('-')[0] + '"]');
    var target = '/' + wantLang;
    if (alt) {
        try { target = new URL(alt.getAttribute('href'), location.href).pathname; } catch (e) {}
    }
    location.replace(target + location.search + location.hash);
}

function showPrice(_btnPlan)
{
    if (!$("#slide-instance").length) return;

    $("#iron-free-note").prop("hidden", $(_btnPlan).attr("id") !== "iron-btn");
    const instances = Number($("#slide-instance").val());
    const memory = Number($("#slide-memory").val());
    const fixedPrice = Number($(_btnPlan).data('price'));
    const instancePrice = Number($(_btnPlan).data('instanceprice'));
    const memoryPrice = Number($(_btnPlan).data('memoryprice'));
    const billableInstances = $(_btnPlan).attr("id") === "iron-btn" ? Math.max(0, instances - 5) : instances;
    const total = fixedPrice + billableInstances * (instancePrice + (memory - startingMemory) * memoryPrice * 0.01);

    $("#pricing-value").text(total.toFixed(2));
    $("#pricing-unit").text(instances > 0 ? (total / instances).toFixed(2) : '—');
    // The fixed plan fee still applies, but there is no per-instance price at zero.
    $("#pricing-unit").closest('p').prop('hidden', instances === 0);
}

$(document).ready(function () {
    var i = 0;
    if (user && 'picture' in user) $('#avatar').attr('src', user.picture).removeClass("d-none");

    for(let thisPlan of Object.keys(tblPrices[currencie]))
    {
        $("#"+thisPlan+"-btn").attr("data-instanceprice", tblPrices[currencie][thisPlan]["byInstance"]);
        $("#"+thisPlan+"-btn").attr("data-price", tblPrices[currencie][thisPlan]["fixed"]);
        $("#"+thisPlan+"-btn").attr("data-memoryprice", tblPrices[currencie][thisPlan]["memory"]);

     }

    $("#slide-memory, #slide-instance").on('input', function() {
        $("#memory-value").text($("#slide-memory").val());
        $("#instance-value").text($("#slide-instance").val());
        if ($("#iron-btn").hasClass("btn-primary")) {
            $("#slide-memory").val(200);
            $("#memory-value").text($("#slide-memory").val());
            $("#slide-memory").attr("disabled", true)

        } else {
            $("#slide-memory").attr("disabled", false)
       }


        showPrice(planName);
    })

    $("#iron-btn, #bronze-btn, #silver-btn, #gold-btn").on('click', function() {
        $("#iron-btn").removeClass("btn-primary").removeClass("text-white");
        $("#bronze-btn").removeClass("btn-primary").removeClass("text-white");
        $("#silver-btn").removeClass("btn-primary").removeClass("text-white");
        $("#gold-btn").removeClass("btn-primary").removeClass("text-white");
        $(this).addClass("btn-primary").addClass("text-white");
        planName = $(this);
        if ($(this).attr('id') === "iron-btn") {
            $("#slide-memory").val(200);
            $("#memory-value").text($("#slide-memory").val());
            $("#slide-memory").attr("disabled", true)
        } else {
            $("#slide-memory").attr("disabled", false)
        }
        showPrice(this);
    });
    showPrice(planName);
    // Care plan cards: pick the plan in the calculator and scroll to it
    $("[data-plan]").on('click', function() {
        $("#" + $(this).data('plan') + "-btn").trigger('click');
        var calc = document.getElementById('calculator');
        if (calc) calc.scrollIntoView({behavior: 'smooth', block: 'start'});
    });
    $("#help_app_support").on('click', function(event) {
        event.preventDefault()
        $("#modalNotificationTitle").html(findLang("help_app_support_title", myLang));
        $("#modalNotificationContent").html(findLang("help_app_support_text", myLang));
        $("#modalNotification").modal("show");
    })

    $("#help_saas_support").on('click', function(event) {
        event.preventDefault()
        $("#modalNotificationTitle").html(findLang("help_saas_support_title", myLang));
        $("#modalNotificationContent").html(findLang("help_saas_support_text", myLang));
        $("#modalNotification").modal("show");
    })

    $("#help_engine").on('click', function(event) {
        event.preventDefault()
        $("#modalNotificationTitle").html(findLang("help_engine_title", myLang));
        $("#modalNotificationContent").html(findLang("help_engine_text", myLang));
        $("#modalNotification").modal("show");
    })

    $("#help_registry").on('click', function(event) {
        event.preventDefault()
        $("#modalNotificationTitle").html(findLang("help_registry_title", myLang));
        $("#modalNotificationContent").html(findLang("help_registry_text", myLang));
        $("#modalNotification").modal("show");
    })
    
})

function handlePathLang (lang) {
    window.localStorage.setItem('lang', lang)
}
