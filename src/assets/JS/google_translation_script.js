window.addEventListener("DOMContentLoaded", (event) => {
    $('#google_translate_element').bind('DOMSubtreeModified', function() {
        var val = $(this);
        var strlang = "" + val[0].innerText + "";
        // console.log(strlang); // print your selected language in console
        var bodyTag = document.getElementsByTagName('body')?.[0];
        if(bodyTag?.style?.top == "40px") {
            bodyTag.style.top = "0px"
            bodyTag.style.position = "unset"
        }            
    });
})

function googleTranslateElementInit() {
    const languageList = "as,bn,bho,doi,en,gu,hi,kn,mai,ml,mr,lus,pa,sa,sd,ta,te,ur,ne,or";
    var width = (window.innerWidth > 0) ? window.innerWidth : screen.width;
    if (width <= 991) { 
        new google.translate.TranslateElement({defaultLanguage: 'en', pageLanguage: 'en',includedLanguages : languageList, autoDisplay: false, layout: google.translate.TranslateElement.InlineLayout.VERTICAL}, 'google_translate_element');
    } else {
        new google.translate.TranslateElement({defaultLanguage: 'en', pageLanguage: 'en',includedLanguages : languageList, autoDisplay: false, layout: google.translate.TranslateElement.InlineLayout.VERTICAL}, 'google_translate_element');
        // new google.translate.TranslateElement({pageLanguage: 'en',includedLanguages : languageList, autoDisplay: 'true', layout: google.translate.TranslateElement.InlineLayout.SIMPLE}, 'google_translate_element');
    }
}

function translateText(selectedLng){
    var trans = jQuery('select.goog-te-combo');
    trans.val(selectedLng)
    trans.change();
}

function onClickLanguageMobile() {  
    document.getElementById(":0.targetLanguage").click();
}