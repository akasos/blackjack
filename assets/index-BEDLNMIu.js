(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))f(n);new MutationObserver(n=>{for(const i of n)if(i.type==="childList")for(const r of i.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&f(r)}).observe(document,{childList:!0,subtree:!0});function a(n){const i={};return n.integrity&&(i.integrity=n.integrity),n.referrerPolicy&&(i.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?i.credentials="include":n.crossOrigin==="anonymous"?i.credentials="omit":i.credentials="same-origin",i}function f(n){if(n.ep)return;n.ep=!0;const i=a(n);fetch(n.href,i)}})();const E=["♠","♥","♦","♣"],L=["A","2","3","4","5","6","7","8","9","10","J","Q","K"],N=6,k=1e3,S="blackjack-bankroll",A=[5,25,100,500];let y=[],o=[],u=[],l="bet",c=Number(localStorage.getItem(S))||k,s=0,j=0,$=!1,d="Place your bet";function B(){const e=[];for(let t=0;t<N;t++)for(const a of E)for(const f of L)e.push({rank:f,suit:a});for(let t=e.length-1;t>0;t--){const a=Math.floor(Math.random()*(t+1));[e[t],e[a]]=[e[a],e[t]]}return e}function p(){return y.length<52&&(y=B()),y.pop()}function b(e){let t=0,a=0;for(const f of e)f.rank==="A"?(a++,t+=11):"JQK".includes(f.rank)?t+=10:t+=Number(f.rank);for(;t>21&&a>0;)t-=10,a--;return t}const m=e=>e.length===2&&b(e)===21;function P(){localStorage.setItem(S,String(c))}function H(e){l!=="bet"||s+e>c||(s+=e,h())}function I(){l==="bet"&&(s=0,h())}function K(){l!=="bet"||s<=0||(j=s,c-=s,o=[p(),p()],u=[p(),p()],$=!1,l="player",d="Hit, stand or double?",m(o)||m(u)?w():h())}function O(){l==="player"&&(o.push(p()),b(o)>=21?v():h())}function v(){if(l==="player"){for(;b(u)<17;)u.push(p());w()}}function M(){l!=="player"||o.length!==2||c<s||(c-=s,s*=2,$=!0,o.push(p()),v())}function w(){const e=b(o),t=b(u);let a=0;m(o)&&m(u)?(a=s,d="Both blackjack — push"):m(o)?(a=s*2.5,d="Blackjack! Pays 3:2"):m(u)?d="Dealer has blackjack":e>21?d="Bust — you lose":t>21?(a=s*2,d="Dealer busts — you win!"):e>t?(a=s*2,d="You win!"):e<t?d="Dealer wins":(a=s,d="Push"),c+=a,$&&(d+=" (doubled)"),l="done",P(),h()}function C(){c<=0&&(c=k,P()),s=Math.min(j,c),o=[],u=[],l="bet",d="Place your bet",h()}function g(e,t=!1){return t?'<div class="card back"></div>':`<div class="card${e.suit==="♥"||e.suit==="♦"?" red":""}"><span class="tl">${e.rank}<br>${e.suit}</span><span class="mid">${e.suit}</span><span class="br">${e.rank}<br>${e.suit}</span></div>`}function h(){const e=l==="player",t=u.length?e?"":b(u):"",a=o.length?b(o):"",f=l==="player"&&o.length===2&&c>=s,n=document.getElementById("app");n.innerHTML=`
    <main>
      <header><h1>♠ Blackjack ♥</h1><div class="bank">Bankroll: $${c}</div></header>
      <section class="table">
        <div class="hand"><h2>Dealer <span class="score">${t}</span></h2>
          <div class="cards">${u.map((r,D)=>g(r,e&&D===1)).join("")}</div></div>
        <div class="msg">${d}</div>
        <div class="hand"><h2>You <span class="score">${a}</span></h2>
          <div class="cards">${o.map(r=>g(r)).join("")}</div></div>
        <div class="bet">Bet: $${s}</div>
      </section>
      <section class="controls">
        ${l==="bet"?`
          <div class="chips">${A.map(r=>`<button class="chip c${r}" data-chip="${r}" ${s+r>c?"disabled":""}>${r}</button>`).join("")}</div>
          <button data-act="clear" ${s?"":"disabled"}>Clear</button>
          <button class="primary" data-act="deal" ${s?"":"disabled"}>Deal</button>`:""}
        ${l==="player"?`
          <button class="primary" data-act="hit">Hit</button>
          <button data-act="stand">Stand</button>
          <button data-act="double" ${f?"":"disabled"}>Double</button>`:""}
        ${l==="done"?`<button class="primary" data-act="again">${c<=0?"Reset bankroll":"Next hand"}</button>`:""}
      </section>
    </main>`,n.querySelectorAll("[data-chip]").forEach(r=>r.addEventListener("click",()=>H(Number(r.dataset.chip))));const i={clear:I,deal:K,hit:O,stand:v,double:M,again:C};n.querySelectorAll("[data-act]").forEach(r=>r.addEventListener("click",i[r.dataset.act]))}y=B();h();
