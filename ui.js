(function(){
  var L = document.documentElement.lang === "ar" ? "ar" : "en";
  var T = {
    en:{err:"Please enter a valid basic salary and start/end dates (end date must not be before start date).",
        total:"Your estimated gratuity",none:"Not eligible: gratuity requires at least 1 year of continuous service.",
        svc:"Counted service",yrs:"years",first:"First 5 years (21 days/yr)",after:"After 5 years (30 days/yr)",
        daily:"Daily wage (basic ÷ 30)",unc:"Amount before cap",capNote:"Capped at 2 years of basic salary (24 months).",days:"days",aed:"AED"},
    ar:{err:"يرجى إدخال راتب أساسي صحيح وتواريخ البداية والنهاية (يجب ألا يسبق تاريخ النهاية تاريخ البداية).",
        total:"مكافأة نهاية الخدمة التقديرية",none:"غير مستحق: تشترط المكافأة إكمال سنة واحدة على الأقل من الخدمة المتصلة.",
        svc:"مدة الخدمة المحتسبة",yrs:"سنة",first:"أول 5 سنوات (21 يومًا عن كل سنة)",after:"بعد 5 سنوات (30 يومًا عن كل سنة)",
        daily:"الأجر اليومي (الأساسي ÷ 30)",unc:"المبلغ قبل السقف",capNote:"تم تطبيق الحد الأقصى وهو أجر سنتين (24 شهرًا) من الراتب الأساسي.",days:"يوم",aed:"درهم"}
  }[L];
  function fmt(n){return n.toLocaleString(L==="ar"?"ar-AE":"en-US",{minimumFractionDigits:2,maximumFractionDigits:2});}
  function num(n){return n.toLocaleString(L==="ar"?"ar-AE":"en-US",{maximumFractionDigits:2});}
  var f=document.getElementById("f"), out=document.getElementById("result"), err=document.getElementById("err");
  f.addEventListener("submit",function(e){
    e.preventDefault();
    var r=calcGratuity(parseFloat(f.basic.value),f.start.value,f.end.value,parseFloat(f.unpaid.value)||0);
    if(!r){err.textContent=T.err;err.style.display="block";out.style.display="none";return;}
    err.style.display="none";
    var h;
    if(!r.eligible){
      h='<p><strong>'+T.none+'</strong></p><p>'+T.svc+': '+num(r.years)+' '+T.yrs+'</p>';
    }else{
      h='<div>'+T.total+'</div><div class="big">'+T.aed+' '+fmt(r.amount)+'</div><table>'+
        '<tr><td>'+T.svc+'</td><td>'+num(r.years)+' '+T.yrs+' ('+r.serviceDays+' '+T.days+')</td></tr>'+
        '<tr><td>'+T.first+'</td><td>'+num(r.daysFirst)+' '+T.days+'</td></tr>'+
        '<tr><td>'+T.after+'</td><td>'+num(r.daysAfter)+' '+T.days+'</td></tr>'+
        '<tr><td>'+T.daily+'</td><td>'+T.aed+' '+fmt(r.daily)+'</td></tr>'+
        '<tr><td>'+T.unc+'</td><td>'+T.aed+' '+fmt(r.uncapped)+'</td></tr></table>'+
        (r.capped?'<p>'+T.capNote+'</p>':'');
    }
    out.innerHTML=h;out.style.display="block";out.scrollIntoView({behavior:"smooth",block:"nearest"});
  });
})();
