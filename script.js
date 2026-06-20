
        (function() {
          'use strict';
          (()=>{document.querySelectorAll('a[target=_top]').forEach(function(a)
            {var h=a.getAttribute('href');
            if(h&&!/^https?:\/\//.test(h)&&!/^mailto:/.test(h)&&!/^#/.test(h)&&!/^\//.test(h))
                {a.setAttribute('href','https://'+h);}});const parseSkills=()=>
            {const tray=document.querySelector('.tray-inner');
            if(!tray)return;const chips=tray.querySelectorAll('.tray-chip');
            const all=[];chips.forEach(c=>{const t=c.textContent.trim();
            if(t.includes(',')){t.split(',').forEach(s=>{const sk=s.trim();
            if(sk)all.push(sk)});
        }
        else if(t){all.push(t);

          }
        });
          if(all.length>0){tray.innerHTML='';
            all.forEach(skill=>{const c=document.createElement('span');
            c.className='tray-chip reveal';
            c.textContent=skill;
            tray.appendChild(c);

          });
        }};
          parseSkills();
          
          const revealObs=new IntersectionObserver((entries)=>{entries.forEach((entry,idx)=>
            {if(entry.isIntersecting)
                {const delay=(idx%8)*0.06;entry.target.style.transitionDelay=delay+'s';
                entry.target.classList.add('in');
            
            revealObs.unobserve(entry.target);}});},
            {threshold:0.05,rootMargin:'0px 0px -40px 0px'});
          
          document.querySelectorAll('.reveal,.reveal-section').forEach(el=>revealObs.observe(el));
          
          const nav=document.getElementById('chapterNav');

          if(nav){window.addEventListener('scroll',()=>
            {nav.classList.toggle('scrolled',window.scrollY>100);},
          {passive:true});
        }
          
          const sections=document.querySelectorAll('section[id]');
          const navLinks=document.querySelectorAll('.ch-link');

          const spyObs=new IntersectionObserver((entries)=>{entries.forEach(entry=>
            {if(entry.isIntersecting){navLinks.forEach(l=>l.classList.remove('active'));

            const a=document.querySelector('.ch-link[data-target="'+entry.target.id+'"]');
            if(a)a.classList.add('active');}});},

          {threshold:0.2,rootMargin:'-80px 0px -55% 0px'});

          sections.forEach(s=>spyObs.observe(s));
          document.querySelectorAll('a[href^="#"]').forEach(a=>{a.addEventListener('click',e=>{const id=a.getAttribute('href');
            if(id==='#')return;
            const t=document.querySelector(id);
            if(!t)return;
            e.preventDefault();const navH=nav?nav.offsetHeight:0;
            window.scrollTo({top:t.getBoundingClientRect().top+window.pageYOffset-navH-10,behavior:'smooth'});
              });
           });
        })()
        })();
      