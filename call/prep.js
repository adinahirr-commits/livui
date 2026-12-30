/* שאלון ההכנה לשיחה עם דפני: שיחה עם דפני, שאלה בכל מסך (עדי 30/12, הנוסח מהקנבס "שאלון ההכנה לשיחה עם דפני", אפשרות ב').
   מופיע מיד אחרי השריון בכל הדפים שבהם משריינים אצל דפני, ובדף /call/hachana (הקישור מהמייל יום לפני השיחה).
   התשובות → /livui/api/fit-more → הכרטיס של הליד אצל דפני. מפתחות p_* מוגדרים ב-FIT_Q בפורטל. */
(function(){
  var API='https://academy.mominvest.co.il/livui/api/fit-more';
  var FAM=['נשואה','בזוגיות','גרושה או פרודה','אמא יחידנית','אחר'];
  var WORK=['שכירה','עצמאית','שכירה + עצמאית','בחופשת לידה','לא עובדת כרגע'];
  var HAVE=['קרן השתלמות','קופת גמל להשקעה','חיסכון לכל ילד','תיק השקעות בבנק או בבית השקעות','קרנות סל או מניות שקניתי בעצמי','פוליסת חיסכון','דירה בארץ להשקעה','דירה בחו״ל להשקעה','כסף שיושב בעו״ש או בפיקדון','אחר','עוד אין לי אף אחד מאלה'];
  var NONE='עוד אין לי אף אחד מאלה';
  var MONEY=['יודעת בדיוק לאן כל שקל הולך','בערך, אבל בלי תמונה מסודרת','אין לי באמת תמונה','בעיקר בן הזוג מנהל את זה'];
  var KNOW=['לא מבינה בזה כלום','מבינה קצת, אבל לא נוגעת','יודעת מה יש לי, ובוחרת מסלולים','מנהלת השקעות בעצמי'];
  var STUCK=['לא ידעתי מאיפה מתחילים','פחד לטעות ולהפסיד','עומס, אין לי ראש לזה','בכלל אין כסף פנוי'];
  var LAST=10;

  var CSS=''
  +'.mp2{margin-top:16px;width:100%;box-sizing:border-box;text-align:right;direction:rtl;font-family:inherit;color:#17142E;background:#FFF8F3;border:1px solid #F3E3D6;border-radius:22px;overflow:hidden}'
  +'.mp2 *{box-sizing:border-box}'
  +'.mp2 .hd{display:flex;align-items:center;gap:12px;padding:14px 16px 10px;background:#fff;border-bottom:1px solid #F3E3D6}'
  +'.mp2 .av{width:42px;height:42px;border-radius:50%;background:#E0336F;color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:19px;flex-shrink:0}'
  +'.mp2 .who{display:flex;flex-direction:column;line-height:1.35}.mp2 .who b{font-size:16px}.mp2 .who span{font-size:13.5px;color:#5B5670}'
  +'.mp2 .bar{height:6px;background:#F6E7DE}.mp2 .bar i{display:block;height:6px;background:#E0336F;width:0;transition:width .3s}'
  +'.mp2 .bd{padding:18px 16px 18px;display:flex;flex-direction:column;gap:12px}'
  +'.mp2 .dp{align-self:flex-start;max-width:92%;background:#fff;border-radius:18px 18px 18px 6px;padding:13px 15px;font-size:16.5px;line-height:1.6;box-shadow:0 1px 2px rgba(23,20,46,.08)}'
  +'.mp2 .me{align-self:flex-end;max-width:82%;background:#FFE3EE;border-radius:18px 18px 6px 18px;padding:11px 15px;font-size:15.5px;line-height:1.55;white-space:pre-wrap;word-break:break-word}'
  +'.mp2 .lb{font-size:14.5px;font-weight:700;color:#5B5670;display:block;margin-bottom:6px}'
  +'.mp2 .ch{display:flex;flex-wrap:wrap;gap:8px}.mp2 .col{flex-direction:column;align-items:flex-end}'
  +'.mp2 .ch button{font-family:inherit;font-size:15.5px;font-weight:700;background:#FFF6EE;color:#17142E;border:2px solid #F3E3D6;border-radius:999px;padding:9px 14px;min-height:44px;cursor:pointer;text-align:right;line-height:1.35}'
  +'.mp2 .ch button.on{background:#E0336F;color:#fff;border-color:#E0336F}'
  +'.mp2 textarea,.mp2 input{display:block;width:100%;font-family:inherit;font-size:16px;padding:11px 13px;border:2px solid #F3C8DA;border-radius:14px;background:#fff;color:#17142E;line-height:1.5;font-weight:400}'
  +'.mp2 textarea{resize:none}.mp2 textarea:focus,.mp2 input:focus{outline:none;border-color:#FF5FA2}'
  +'.mp2 input.age{width:130px}'
  +'.mp2 .go{font-family:inherit;font-size:17px;font-weight:800;background:#E0336F;color:#fff;border:0;border-radius:18px;padding:14px 18px;min-height:52px;cursor:pointer;width:100%}'
  +'.mp2 .go:disabled{opacity:.7}'
  +'.mp2 .gh{font-family:inherit;font-size:15.5px;font-weight:700;background:#fff;color:#17142E;border:2px solid #F3C8DA;border-radius:18px;padding:12px 18px;min-height:48px;cursor:pointer;width:100%}'
  +'.mp2 .rate{background:#fff;border-radius:18px;padding:14px 12px;box-shadow:0 1px 2px rgba(23,20,46,.08)}'
  +'.mp2 .rate .n{display:flex;gap:6px;justify-content:space-between}'
  +'.mp2 .rate .n button{font-family:inherit;width:52px;height:52px;border-radius:50%;border:2px solid #F3E3D6;background:#FFF6EE;color:#17142E;font-size:20px;font-weight:800;cursor:pointer;flex-shrink:0}'
  +'.mp2 .rate .lbl{display:flex;justify-content:space-between;font-size:13.5px;color:#5B5670;font-weight:700;margin-top:8px;gap:10px}'
  +'.mp2 .thx{background:#E8FBF4;border-radius:20px;padding:18px;display:flex;flex-direction:column;gap:10px}'
  +'.mp2 .thx b{font-size:20px;line-height:1.4}.mp2 .thx p{margin:0;font-size:16px;line-height:1.75}'
  +'.mp2 .err{color:#B0154B;font-weight:700;font-size:15px;margin:0}';

  function esc(s){ return String(s==null?'':s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c];}); }

  window.miPrep=function(el,o){
    if(!el||el.querySelector('.mp2')) return;
    o=o||{};
    if(!document.getElementById('mp2css')){ var st=document.createElement('style'); st.id='mp2css'; st.textContent=CSS; document.head.appendChild(st); }
    var first=(o.first||o.name||'').trim().split(/\s+/)[0]||'';
    if(!first){ var dn=document.getElementById('doneName')||document.getElementById('dDoneName'); if(dn) first=(dn.textContent||'').replace(/[,،\s]+$/,'').trim(); }
    var A={age:'',fam:'',work:'',have:[],other:'',money:'',know:'',why:'',stuck:'',cost:'',dream:'',ready:'',more:''};
    var step=0, sent=false, sentKeys={};

    var box=document.createElement('div'); box.className='mp2';
    box.innerHTML='<div class="hd"><div class="av">ד</div><div class="who"><b>דפני, מהצוות של אמא משקיעה</b><span>לפני השיחה שלנו</span></div></div><div class="bar"><i></i></div><div class="bd"></div>';
    el.appendChild(box);
    var bd=box.querySelector('.bd'), bar=box.querySelector('.bar i');

    function haveLine(){ return A.have.map(function(t){ return t==='אחר'&&A.other.trim()?A.other.trim():t; }).join(', '); }
    function payload(){
      var p={fid:o.fid||'',phone:o.phone||'',t:o.t||''};
      var h=A.have.map(function(t){ return t==='אחר'?('אחר'+(A.other.trim()?': '+A.other.trim():'')):t; }).join(' · ');
      var m={p_age:A.age,p_fam:A.fam,p_work:A.work,p_have:h,p_money:A.money,p_know:A.know,p_why:A.why.trim(),p_stuck:A.stuck,p_cost:A.cost.trim(),p_dream:A.dream.trim(),p_ready:A.ready,p_more:A.more.trim()};
      var n=0; for(var k in m){ if(m[k]&&!sentKeys[k]){ p[k]=String(m[k]).slice(0,400); n++; } }
      return n?p:null;
    }
    function send(){
      var p=payload(); if(!p) return Promise.resolve({ok:true,status:200});
      for(var k in p) if(k.indexOf('p_')===0) sentKeys[k]=1;
      return fetch(API,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(p),keepalive:true})
        .then(function(r){ if(r.status===404) for(var k in p) if(k.indexOf('p_')===0) delete sentKeys[k]; return r; })
        .catch(function(){ return {ok:true,status:0}; });
    }
    /* יצאה באמצע: שומרים את מה שכבר ענתה */
    function bail(){ if(!sent&&step>0&&step<LAST) send(); }
    document.addEventListener('visibilitychange',function(){ if(document.visibilityState==='hidden') bail(); });
    window.addEventListener('pagehide',bail);

    function next(){ step++; render(true); }
    function me(t){ return t?'<div class="me">'+esc(t)+'</div>':''; }
    function dp(h){ return '<div class="dp">'+h+'</div>'; }
    function chips(list,key,multi,adv){
      return list.map(function(t){ var on=multi?A[key].indexOf(t)>-1:A[key]===t; return '<button type="button" data-k="'+key+'" data-v="'+esc(t)+'"'+(adv?' data-adv="1"':'')+(on?' class="on"':'')+'>'+esc(t)+'</button>'; }).join('');
    }
    function ta(key,ph){ return '<label><span class="lb">במילים שלך</span><textarea rows="3" maxlength="400" data-t="'+key+'" placeholder="'+esc(ph)+'">'+esc(A[key])+'</textarea></label>'; }
    var GO='<button type="button" class="go" data-a="next">המשך</button>';

    function render(scroll){
      bar.style.width=Math.round(100*step/LAST)+'%';
      var h='';
      if(step===0){
        h=dp('היי'+(first?' '+esc(first):'')+', כאן דפני. כל כך שמחה שקבענו!')
         +dp('את כבר עשית את הצעד הכי קשה: שריינת זמן לעצמך ולכסף של המשפחה.<br><br>לפני שאנחנו מדברות, הכנתי לך שאלון קצרצר, כדי שאגיע כמה שיותר מוכנה לפגישה שלנו')
         +'<p class="err" hidden></p><button type="button" class="go" data-a="start">יאללה, בואי נתחיל</button>';
      } else if(step===1){
        h=dp('קודם כמה פרטים קצרים עלייך:')
         +'<label><span class="lb">בת כמה את?</span><input class="age" type="text" inputmode="numeric" maxlength="2" data-t="age" placeholder="למשל 33" value="'+esc(A.age)+'"></label>'
         +'<div><span class="lb">מצב משפחתי</span><div class="ch">'+chips(FAM,'fam')+'</div></div>'
         +'<div><span class="lb">עבודה</span><div class="ch">'+chips(WORK,'work')+'</div></div>'+GO;
      } else if(step===2){
        var dl=[A.age?'בת '+A.age:'',A.fam,A.work].filter(Boolean).join(' · ');
        h=me(dl)+dp('ועכשיו קצת על הכסף. <b>מה כבר יש לך היום?</b> אפשר לסמן כמה.')
         +'<div class="ch">'+chips(HAVE,'have',true)+'</div>'
         +(A.have.indexOf('אחר')>-1?'<input type="text" maxlength="200" data-t="other" placeholder="מה עוד יש לך? כתבי במילים שלך" aria-label="פירוט של אחר" value="'+esc(A.other)+'">':'')+GO;
      } else if(step===3){
        h=me(haveLine())+dp('מעולה. <b>ואיך את מנהלת את הכסף שלך היום?</b>')
         +'<div class="ch">'+chips(MONEY,'money')+'</div>'
         +'<div><span class="lb">ואיך את מרגישה מול עולם ההשקעות?</span><div class="ch">'+chips(KNOW,'know')+'</div></div>'+GO;
      } else if(step===4){
        h=dp('<b>מה גרם לך לשריין את השיחה דווקא עכשיו?</b>')+ta('why','למשל: הקטנה נולדה, ופתאום אני רוצה לדעת שיש לה עתיד מסודר')+GO;
      } else if(step===5){
        h=me(A.why.trim())+dp((A.why.trim()?'תודה ששיתפת. ו':'')+'<b>איפה זה תמיד נתקע עד היום?</b>')
         +'<div class="ch col">'+chips(STUCK,'stuck',false,true)+'</div>';
      } else if(step===6){
        h=me(A.stuck)+dp('את לא לבד, ככה זה אצל כמעט כולן. שאלה קצת יותר עמוקה: <b>אם הכול נשאר בדיוק ככה עוד שנה, מה זה יעלה לך?</b> בשקט, בביטחון, בזוגיות, בתחושת השליטה והאפשרויות שלך.')
         +ta('cost','למשל: עוד שנה של לחץ בסוף כל חודש, ועוד שנה שהכסף לא עובד')+GO;
      } else if(step===7){
        h=me(A.cost.trim())+dp('ועכשיו תעצמי רגע עיניים. <b>עוד שנה מהיום, הכסף כבר מושקע ועובד אוטומטית כל חודש. מה הכי השתנה? מה הכסף הזה עושה בשבילך ובשביל הילדים?</b>')
         +ta('dream','למשל: אני רגועה, ולכל ילד יש קרן שגדלה איתו')+GO;
      } else if(step===8){
        h=me(A.dream.trim())+dp('<b>כמה חשוב לך להתחיל דווקא עכשיו?</b>')
         +'<div class="rate"><div class="n" role="group" aria-label="כמה חשוב, מ-1 עד 5">'
         +[1,2,3,4,5].map(function(i){ return '<button type="button" data-k="ready" data-v="'+i+'" data-adv="1">'+i+'</button>'; }).join('')
         +'</div><div class="lbl"><span>לא דחוף לי</span><span>זה הזמן שלי, אני מוכנה</span></div></div>';
      } else if(step===9){
        h=me(A.ready)+dp('שאלה אחרונה: <b>יש עוד משהו שתרצי שאדע לפני שאנחנו נפגשות?</b>')
         +ta('more','למשל: יש לי כסף מירושה ואני לא יודעת מה לעשות איתו')
         +'<p class="err" hidden></p><button type="button" class="go" data-a="finish">סיימתי</button><button type="button" class="gh" data-a="skip">אין, נתראה בשיחה</button>';
      } else {
        h='<div class="thx"><b>תודה, אני כבר מחכה לשיחה שלנו</b><p>כמעט כל מי שמגיעה אלינו אומרת: "אני יודעת שאני צריכה לעשות את זה כבר שנים". זה לא כי אין לך יכולת להבין בכסף. זה פשוט כי בלי מנגנון ברור, הראש דוחה, ובינתיים הזמן עובר.</p><p style="font-weight:700">בשיחה נראה יחד איך מגיעים למה שכתבת. נתראה!</p></div>';
      }
      bd.innerHTML=h;
      if(scroll) try{ box.scrollIntoView({behavior:'smooth',block:'start'}); }catch(e){}
    }

    function err(msg){ var e=bd.querySelector('.err'); if(e){ e.textContent=msg; e.hidden=false; } }
    function finish(){
      var b=bd.querySelector('[data-a="finish"]'), s=bd.querySelector('[data-a="skip"]');
      if(b){ b.disabled=true; b.textContent='שולחת...'; } if(s) s.disabled=true;
      send().then(function(r){
        if(r&&r.status===404){
          if(b){ b.disabled=false; b.textContent='סיימתי'; } if(s) s.disabled=false;
          err('לא מצאתי את השיחה שלך. אפשר לבדוק את מספר הטלפון למעלה?');
          var ph=document.getElementById('ph'); if(ph) try{ ph.focus(); }catch(e){}
          return;
        }
        sent=true; step=LAST; render(true);
      });
    }

    box.addEventListener('input',function(e){
      var k=e.target.getAttribute('data-t'); if(!k) return;
      if(k==='age'){ e.target.value=e.target.value.replace(/[^0-9]/g,'').slice(0,2); }
      A[k]=e.target.value;
    });
    box.addEventListener('click',function(e){
      var b=e.target.closest('button'); if(!b||!box.contains(b)) return;
      var k=b.getAttribute('data-k'), a=b.getAttribute('data-a');
      if(k){
        var v=b.getAttribute('data-v');
        if(k==='have'){
          var i=A.have.indexOf(v);
          if(i>-1) A.have.splice(i,1); else if(v===NONE) A.have=[NONE]; else { A.have=A.have.filter(function(x){return x!==NONE;}); A.have.push(v); }
          render(false);
          if(v==='אחר'&&A.have.indexOf('אחר')>-1){ var oi=bd.querySelector('[data-t="other"]'); if(oi) try{ oi.focus(); }catch(x){} }
          return;
        }
        if(b.hasAttribute('data-adv')){ A[k]=v; return next(); }
        A[k]=(A[k]===v)?'':v;
        b.parentNode.querySelectorAll('button').forEach(function(x){ x.classList.toggle('on',x.getAttribute('data-v')===A[k]); });
        return;
      }
      if(a==='start'){
        if(o.needPhone&&!/^0\d{8,9}$/.test(o.phone||'')){ err('רגע, מה מספר הטלפון שאיתו קבעת את השיחה? (בשדה למעלה)'); var ph=document.getElementById('ph'); if(ph) try{ ph.focus(); }catch(x){} return; }
        return next();
      }
      if(a==='next') return next();
      if(a==='finish') return finish();
      if(a==='skip'){ A.more=''; return finish(); }
    });

    render(false);
  };
})();
