/* Sell Surplus — countries, languages and translations.
   Keys in DICT are the English text; {name} parts are filled in by the app.
   Translations were written by an AI and should be checked by native speakers. */
window.SS_I18N = (function(){
  const LANGS = {
    en:{name:"English",   locale:"en-GB", ocr:"eng"},
    fr:{name:"Français",  locale:"fr-FR", ocr:"fra"},
    pt:{name:"Português", locale:"pt-PT", ocr:"por"},
    sw:{name:"Kiswahili", locale:"sw-KE", ocr:"eng"},
    ar:{name:"العربية",   locale:"ar-EG", ocr:"eng", rtl:true},
    am:{name:"አማርኛ",     locale:"am-ET", ocr:"eng"}
  };
  // code: [flag, name in its own language, English name, currency, language, phone code, region]
  const C = [
    ["NG","🇳🇬","Nigeria","Nigeria","NGN","en","234","West Africa"],
    ["GH","🇬🇭","Ghana","Ghana","GHS","en","233","West Africa"],
    ["SN","🇸🇳","Sénégal","Senegal","XOF","fr","221","West Africa"],
    ["CI","🇨🇮","Côte d'Ivoire","Ivory Coast","XOF","fr","225","West Africa"],
    ["ML","🇲🇱","Mali","Mali","XOF","fr","223","West Africa"],
    ["BF","🇧🇫","Burkina Faso","Burkina Faso","XOF","fr","226","West Africa"],
    ["BJ","🇧🇯","Bénin","Benin","XOF","fr","229","West Africa"],
    ["TG","🇹🇬","Togo","Togo","XOF","fr","228","West Africa"],
    ["NE","🇳🇪","Niger","Niger","XOF","fr","227","West Africa"],
    ["GN","🇬🇳","Guinée","Guinea","GNF","fr","224","West Africa"],
    ["GW","🇬🇼","Guiné-Bissau","Guinea-Bissau","XOF","pt","245","West Africa"],
    ["SL","🇸🇱","Sierra Leone","Sierra Leone","SLE","en","232","West Africa"],
    ["LR","🇱🇷","Liberia","Liberia","LRD","en","231","West Africa"],
    ["GM","🇬🇲","The Gambia","The Gambia","GMD","en","220","West Africa"],
    ["KE","🇰🇪","Kenya","Kenya","KES","en","254","East Africa"],
    ["TZ","🇹🇿","Tanzania","Tanzania","TZS","sw","255","East Africa"],
    ["UG","🇺🇬","Uganda","Uganda","UGX","en","256","East Africa"],
    ["RW","🇷🇼","Rwanda","Rwanda","RWF","en","250","East Africa"],
    ["BI","🇧🇮","Burundi","Burundi","BIF","fr","257","East Africa"],
    ["ET","🇪🇹","ኢትዮጵያ","Ethiopia","ETB","am","251","East Africa"],
    ["CM","🇨🇲","Cameroun","Cameroon","XAF","fr","237","Central Africa"],
    ["GA","🇬🇦","Gabon","Gabon","XAF","fr","241","Central Africa"],
    ["CG","🇨🇬","Congo","Congo","XAF","fr","242","Central Africa"],
    ["TD","🇹🇩","Tchad","Chad","XAF","fr","235","Central Africa"],
    ["CF","🇨🇫","Centrafrique","Central African Republic","XAF","fr","236","Central Africa"],
    ["CD","🇨🇩","RD Congo","DR Congo","CDF","fr","243","Central Africa"],
    ["AO","🇦🇴","Angola","Angola","AOA","pt","244","Central Africa"],
    ["ZA","🇿🇦","South Africa","South Africa","ZAR","en","27","Southern Africa"],
    ["ZM","🇿🇲","Zambia","Zambia","ZMW","en","260","Southern Africa"],
    ["MW","🇲🇼","Malawi","Malawi","MWK","en","265","Southern Africa"],
    ["MZ","🇲🇿","Moçambique","Mozambique","MZN","pt","258","Southern Africa"],
    ["BW","🇧🇼","Botswana","Botswana","BWP","en","267","Southern Africa"],
    ["NA","🇳🇦","Namibia","Namibia","NAD","en","264","Southern Africa"],
    ["MG","🇲🇬","Madagascar","Madagascar","MGA","fr","261","Southern Africa"],
    ["MU","🇲🇺","Mauritius","Mauritius","MUR","en","230","Southern Africa"],
    ["EG","🇪🇬","مصر","Egypt","EGP","ar","20","North Africa"],
    ["MA","🇲🇦","المغرب","Morocco","MAD","ar","212","North Africa"],
    ["DZ","🇩🇿","الجزائر","Algeria","DZD","ar","213","North Africa"],
    ["TN","🇹🇳","تونس","Tunisia","TND","ar","216","North Africa"]
  ];
  const COUNTRIES = {};
  C.forEach(([code,flag,name,en,cur,lang,dial,region])=>COUNTRIES[code]={code,flag,name,en,cur,lang,dial,region});
  const DICT = {fr:{}, pt:{}, sw:{}, ar:{}, am:{}};
  return {LANGS, COUNTRIES, DICT};
})();
