function numberOnly(e) {
    e.target.value = e.target.value.replace(/[^\d]/g, "");
    return false;
}

function letterOnly(e) {
    e.target.value = e.target.value.replace(/[^a-zA-Z \.]/g, "");
    return false;
}

function alphanumericOnly(e) {
    e.target.value = e.target.value.replace(/[^a-zA-Z0-9 \.]/g, "");
    return false;
}

function addressOnly(e) {
    e.target.value = e.target.value.replace(/[^a-zA-Z0-9\ &,'-\.]/g, "");
    return false;
}

function isIOSDevice() {
    return (
        [
            "iPad Simulator",
            "iPhone Simulator",
            "iPod Simulator",
            "iPad",
            "iPhone",
            "iPod",
        ].includes(navigator.platform) ||
        // iPad on iOS 13 detection
        (navigator.userAgent.includes("Mac") && "ontouchend" in document)
    );
}

function onDateFocus() {
    if (isIOSDevice()) {
        $("input.mobile").on("click", function () {
            $(this).attr("type", "date");
            setTimeout(function () {
                document.getElementsByClassName("mobile")[0].showPicker();
                document.getElementsByClassName("mobile")[0].showPicker();
            }, 1000);
        });
        $("input.mobile").on("touchstart", function () {
            $(this).click();
        });
    } else {
        $("input.mobile").on("focus", function () {
            $(this).attr("type", "date");
            const id = $(this).attr("id");
            document.getElementById(id).showPicker();
            document.getElementById(id).showPicker();
        });
    }
}

function bannerSlider() {
    // $(document).ready(function(){
    console.log("inside slick");
    $(".slider-box-1").slick({
        dots: true,
        arrows: true,
        autoplay: true,
        autoplaySpeed: 5000,
        infinite: false,
        speed: 300,
        slidesToShow: 1,
        adaptiveHeight: true,
    });
    // })
}

$(document).ready(function () {
    commaSeprator();
    numberOnly();
    onDateFocus();

    // $("#txtdate").datepicker({
    //   changeMonth: true,
    //   changeYear: true,
    //   minDate: "-1Y",
    //   maxDate: "2Y",
    //   yearRange: "c-42:c+42",
    //   dateFormat: "dd/mm/yy",
    // });

    //   $("#txtdate2").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     minDate: "-1Y",
    //     maxDate: "2Y",
    //     yearRange: "c-42:c+42",
    //     dateFormat: "dd/mm/yy",
    //   });
    //   $("#txtdate3").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     minDate: "-1Y",
    //     maxDate: "2Y",
    //     yearRange: "c-42:c+42",
    //     dateFormat: "dd/mm/yy",
    //   });

    //   $("#dob").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   // $("#premCalcDOB").datepicker({
    //   //     changeMonth: true,
    //   //     changeYear: true,
    //   //     yearRange: "-100:+0",
    //   //     dateFormat: "dd-mm-yy",
    //   // })

    //   $("#dob1").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#dob2").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#dob3").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#txtdateDDMMYY").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#propDOBId").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#proposer_dob").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#backDateId").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });
    //   $("#child_dob").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });
    //   $("#spouse_dob").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });
    //   $("#txtPrimaryBorrowerDOB").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#parentdob").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#txtSecondaryBorrowerDOB").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#txtMembershipDate").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd/mm/yy",
    //   });

    //   $("#disbursementDate").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd/mm/yy",
    //   });

    //   $("#txtThirdBorrowerDOB").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   // $("#unitStateDateImg").datepicker({
    //   //     changeMonth: true,
    //   //     changeYear: true,
    //   //     showOn: "button",
    //   //     yearRange: "-100:+0",
    //   //     dateFormat: "dd-MM-yy",
    //   //     buttonImageOnly: true,
    //   //     buttonText: "Select date",
    //   //     buttonImage: "../images/svgicons/icon-dob.png"
    //   // });
    //   $("#fromDateddMonyy").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //     maxDate: "+0D",
    //   });
    //   $("#toDateddMonyy").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //     maxDate: "+0D",
    //   });
    //   $("#fromDate").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });
    //   $("#toDate").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });
    //   $("#returnDate").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#futureFromDate").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#futureToDate").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#futureReturnDate").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-100:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#firstAnnuitantDob").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-80:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#secondAnnuitantDob").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-80:+0",
    //     dateFormat: "dd-MM-yy",
    //   });

    //   $("#appointmentDateId").datepicker({
    //     changeMonth: true,
    //     changeYear: true,
    //     yearRange: "-0:+01",
    //     dateFormat: "dd-MM-yy",
    //     minDate: "+1D",
    //     maxDate: "+15D",
    //   });
    // });

    function commaSeprator() {
        $(".ComaSep").each(function (index, element) {
            var Num = $(this).val().replace(/,/g, "");
            var desimal = "";
            if (Num.includes(".")) {
                var newVal = Num.split(".");
                Num = newVal[0];
                desimal = "." + newVal[1];
            }
            var x = Num.toString();
            x = x.replace(/,/g, "");

            var lastThree = x.substring(x.length - 3);
            var otherNumbers = x.substring(0, x.length - 3);

            if (otherNumbers != "") {
                lastThree = "," + lastThree;
            }
            var res =
                otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + lastThree;
            res = res + desimal;
            $(this).val(res);
        });
    }

    //  =======================  Number Only Start =========================  //
    function numberOnly() {
        $(".NumberOnly").keyup(function () {
            this.value = this.value.replace(/[^0-9\.]/g, "");
        });
    }
    //  ======================= Number Only End =========================  //

    // $(".slider-range").slider({
    //   range: true,
    //   min: 5000000,
    //   max: 100000000,
    //   values: [10000000, 50000000],
    //   slide: function (event, ui) {
    //     $("#amount").val("$" + ui.values[0] + " - $" + ui.values[1]);
    //   },
    // });

    // $(".MonthlyIncomeSlider").slider({
    //   range: "min",
    //   min: 0,
    //   max: 2500000000,
    //   value: 500000000,
    //   slide: function (event, ui) {
    //     $(".MonthlyIncomeAmount").val(ui.value);
    //     commaSeprator();
    //   },
    // });
    // $(".MonthlyIncomeAmount").val($(".MonthlyIncomeSlider").slider("value"));

    // $(".HouseholdExpenseSlider").slider({
    //   range: "min",
    //   min: 0,
    //   max: 2500000000,
    //   value: 1100000000,
    //   slide: function (event, ui) {
    //     $(".HouseholdExpensesAmount").val(ui.value);
    //     commaSeprator();
    //   },
    // });
    // $(".HouseholdExpensesAmount").val(
    //   $(".HouseholdExpenseSlider").slider("value")
    // );

    // $(".CurrentLiabilitiesSlider").slider({
    //   range: "min",
    //   min: 0,
    //   max: 2500000000,
    //   value: 900000000,
    //   slide: function (event, ui) {
    //     $(".CurrentLiabilitiesAmount").val(ui.value);
    //     commaSeprator();
    //   },
    // });
    // $(".CurrentLiabilitiesAmount").val(
    //   $(".CurrentLiabilitiesSlider").slider("value")
    // );

    // $(".SpuseIncomesSlider").slider({
    //   range: "min",
    //   min: 0,
    //   max: 2500000000,
    //   value: 900000000,
    //   slide: function (event, ui) {
    //     $(".SpuseIncomesAmount").val(ui.value);
    //     commaSeprator();
    //   },
    // });
    // $(".SpuseIncomesAmount").val($(".SpuseIncomesSlider").slider("value"));

    // $(".CurrentLICSlider").slider({
    //   range: "min",
    //   min: 0,
    //   max: 2500000000,
    //   value: 2000000000,
    //   slide: function (event, ui) {
    //     $(".CurrentLICAmount").val(ui.value);
    //     commaSeprator();
    //   },
    // });
    // $(".CurrentLICAmount").val($(".CurrentLICSlider").slider("value"));

    // var acc = document.getElementsByClassName("accordion");
    // var i;

    // for (i = 0; i < acc.length; i++) {
    //   acc[i].addEventListener("click", function () {
    //     this.classList.toggle("active");
    //     var panel = this.nextElementSibling;
    //     if (panel.style.maxHeight) {
    //       panel.style.maxHeight = null;
    //     } else {
    //       panel.style.maxHeight = panel.scrollHeight + "px";
    //     }
    //   });
    // }

    function showdocumenthide() {
        var div = document.getElementById("popup");
        if (div.style.display !== "none") {
            div.style.display = "none";
        } else {
            div.style.display = "block";
        }
    }

    function closehide() {
        var div = document.getElementById("popup");
        if (div.style.display !== "none") {
            div.style.display = "none";
        }
    }

    /*const captureVideoButton =
    document.querySelector('#screenshot .capture-button');
  const screenshotButton = document.querySelector('#screenshot-button');
  const img = document.querySelector('#screenshot img');
  const video = document.querySelector('#screenshot video');
  
  const canvas = document.createElement('canvas');
  
  captureVideoButton.onclick = function() {
    navigator.mediaDevices.getUserMedia(constraints).
      then(handleSuccess).catch(handleError);
  };
  
  screenshotButton.onclick = video.onclick = function() {
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    canvas.getContext('2d').drawImage(video, 0, 0);
    // Other browsers will fall back to image/png
    img.src = canvas.toDataURL('image/webp');
  };
  
  function handleSuccess(stream) {
    screenshotButton.disabled = false;
    video.srcObject = stream;
  }*/
});
