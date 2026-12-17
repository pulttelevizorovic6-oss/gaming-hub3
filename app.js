const articles = [
 {id:1,game:"CS2",date:"ДЕМО · МАТЕРИАЛ",title:"CS2: как выстроить стабильную разминку перед матчем",desc:"Пример обучающей публикации о тренировке аима, контроле отдачи и подготовке к командной игре.",visual:"visual-cs",mark:"CS2",body:"Начни с короткой разминки: разогрей руку, потренируй перевод прицела между целями, затем удели время контролю отдачи нескольких основных видов оружия. Важно не просто проводить много времени на тренировке, а заниматься регулярно и отслеживать собственный прогресс."},
 {id:2,game:"Dota 2",date:"ДЕМО · МАТЕРИАЛ",title:"Dota 2: почему обзор карты решает исход игры",desc:"Разбираемся, как варды, мини-карта и информация о соперниках помогают принимать решения.",visual:"visual-dota",mark:"DOTA 2",body:"Информация на карте помогает оценивать риски и выбирать момент для драки, фарма или перемещения. Старайся смотреть на мини-карту регулярно, учитывать пропавших с линий героев и заранее обсуждать с командой важные цели."},
 {id:3,game:"Deadlock",date:"ДЕМО · МАТЕРИАЛ",title:"Deadlock: знакомство с ролями и командным взаимодействием",desc:"Что важно понять новичку: способности героев, линии, экономика и совместные действия.",visual:"visual-dead",mark:"DEADLOCK",body:"Чтобы освоиться в Deadlock, начни с одного героя и изучи его способности. Следи за экономикой, не забывай о командных целях и обращай внимание на перемещения союзников. Слаженная команда часто получает преимущество благодаря хорошей координации."},
 {id:4,game:"CS2",date:"ДЕМО · МАТЕРИАЛ",title:"Командная коммуникация: короткие и полезные коллы",desc:"Как передавать информацию быстро, понятно и без лишнего шума во время раунда.",visual:"visual-cs",mark:"CS2",body:"Хороший колл отвечает на три вопроса: где соперник, сколько их и что они делают. Говори коротко, используй общепринятые названия позиций и не перекрывай важные сообщения союзников."},
 {id:5,game:"Dota 2",date:"ДЕМО · МАТЕРИАЛ",title:"План на игру: цели важнее случайных сражений",desc:"Учимся связывать линии, объекты и командные перемещения в единый план.",visual:"visual-dota",mark:"DOTA 2",body:"Перед каждым перемещением подумай, какую цель команда может получить после успешной драки. Иногда выгоднее забрать башню, Рошана или пространство на карте, чем преследовать противника без конкретного результата."},
 {id:6,game:"Deadlock",date:"ДЕМО · МАТЕРИАЛ",title:"Как быстрее освоить нового героя в Deadlock",desc:"Простой план изучения персонажа: способности, предметы и первые игровые решения.",visual:"visual-dead",mark:"DEADLOCK",body:"Сначала прочитай описания способностей и попробуй их в спокойном режиме. Затем выбери несколько понятных предметов, следи за тем, как меняется эффективность героя, и постепенно усложняй собственные игровые задачи."}
];
const grid=document.getElementById('newsGrid'), empty=document.getElementById('emptyState'), search=document.getElementById('searchInput');
let activeFilter='Все', query='';
let saved=JSON.parse(localStorage.getItem('gh-saved')||'[]');
function render(){
 const list=articles.filter(a=>(activeFilter==='Все'||a.game===activeFilter)&&(`${a.title} ${a.desc} ${a.game}`).toLowerCase().includes(query.toLowerCase()));
 grid.innerHTML=list.map(a=>`<article class="news-card"><div class="news-visual ${a.visual}"><span>${a.mark}</span></div><div class="news-content"><div class="news-meta"><span class="news-tag">${a.game.toUpperCase()}</span><span>${a.date}</span></div><h3>${a.title}</h3><p>${a.desc}</p><div class="news-card-bottom"><button class="read-more" data-read="${a.id}">Читать материал ↗</button><button class="save-button ${saved.includes(a.id)?'saved':''}" data-save="${a.id}" aria-label="Добавить в избранное">${saved.includes(a.id)?'♥':'♡'}</button></div></div></article>`).join('');
 empty.hidden=list.length!==0;
 document.querySelectorAll('[data-read]').forEach(b=>b.addEventListener('click',()=>openArticle(+b.dataset.read)));
 document.querySelectorAll('[data-save]').forEach(b=>b.addEventListener('click',()=>toggleSave(+b.dataset.save)));
 renderSaved();
}
function openArticle(id){const a=articles.find(x=>x.id===id);if(!a)return;document.getElementById('modalGame').textContent=a.game.toUpperCase()+' / GAMING HUB';document.getElementById('modalTitle').textContent=a.title;document.getElementById('modalText').textContent=a.body;const m=document.getElementById('articleModal');m.classList.add('open');m.setAttribute('aria-hidden','false');}
function toggleSave(id){saved=saved.includes(id)?saved.filter(x=>x!==id):[...saved,id];localStorage.setItem('gh-saved',JSON.stringify(saved));render();}
function renderSaved(){document.getElementById('savedCount').textContent=saved.length;const el=document.getElementById('savedItems');if(!saved.length){el.innerHTML='<span class="saved-empty">Пока ничего нет — нажми ♡ на карточке материала.</span>';return;}el.innerHTML=saved.map(id=>{const a=articles.find(x=>x.id===id);return a?`<div class="saved-item"><span>${a.title}</span><button data-remove="${id}" aria-label="Удалить из избранного">×</button></div>`:''}).join('');el.querySelectorAll('[data-remove]').forEach(b=>b.addEventListener('click',()=>toggleSave(+b.dataset.remove)));}
document.getElementById('filterTabs').addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(!b)return;activeFilter=b.dataset.filter;document.querySelectorAll('.filter-tab').forEach(x=>x.classList.toggle('active',x===b));render();});
search.addEventListener('input',e=>{query=e.target.value;render();});
document.querySelectorAll('.game-filter').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.filter;document.querySelectorAll('.filter-tab').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));document.getElementById('news').scrollIntoView({behavior:'smooth'});render();}));
document.querySelectorAll('[data-guide-filter]').forEach(b=>b.addEventListener('click',()=>{activeFilter=b.dataset.guideFilter;document.querySelectorAll('.filter-tab').forEach(x=>x.classList.toggle('active',x.dataset.filter===activeFilter));render();}));
document.querySelectorAll('[data-close]').forEach(b=>b.addEventListener('click',()=>{const m=document.getElementById('articleModal');m.classList.remove('open');m.setAttribute('aria-hidden','true');}));
document.addEventListener('keydown',e=>{if(e.key==='Escape'){const m=document.getElementById('articleModal');m.classList.remove('open');m.setAttribute('aria-hidden','true');}});
document.getElementById('searchToggle').addEventListener('click',()=>{document.getElementById('news').scrollIntoView({behavior:'smooth'});setTimeout(()=>search.focus(),450);});
document.getElementById('menuToggle').addEventListener('click',()=>document.querySelector('.desktop-nav').classList.toggle('open'));
document.querySelectorAll('.nav-link').forEach(a=>a.addEventListener('click',()=>document.querySelector('.desktop-nav').classList.remove('open')));
render();


// GAMING HUB v2: curated beginner-friendly content (not live patch data).
const arsenalData = {
 'CS2': [
  {tag:'MIRAGE · T-SIDE',title:'Mirage: базовый смок на CT',desc:'Учебный разбор назначения смока: закрыть обзор защитника при выходе на плент. Перед использованием проверь точку прицеливания и траекторию в текущей версии карты.',body:'Задача: временно перекрыть обзор с ключевой защитной позиции. Тренируй бросок на пустом сервере, используй одинаковую точку старта и проверяй результат после обновлений карты. В этой версии сайта точные пиксельные lineup-координаты и видео не приложены — не считай этот материал готовой соревновательной раскидкой.'},
  {tag:'DUST 2 · T-SIDE',title:'Dust2: контроль Long',desc:'Командный план занятия Long: распределение ролей, проверка углов и последовательный выход.',body:'Перед выходом распределите роли: игрок с флешкой помогает команде, второй проверяет ближние углы, остальные поддерживают трейд. Не бросайте гранаты одновременно: согласуйте тайминг и заранее договоритесь, кто занимает пространство.'},
  {tag:'INFERNO · CT-SIDE',title:'Inferno: удержание Banana',desc:'Как комбинировать раннюю информацию, замедляющие гранаты и безопасный отход.',body:'Цель — получить информацию и замедлить атаку, не отдавая игроков по одному. Согласуйте молотов и HE, сохраняйте возможность отойти и не повторяйте один и тот же тайминг каждый раунд.'},
  {tag:'NUKE · ОБЩЕЕ',title:'Nuke: гранаты для командного выхода',desc:'Планирование дыма и флешек для синхронного занятия пространства.',body:'Сначала договоритесь о точке сбора и порядке гранат. Дым должен закрывать конкретную линию обзора, а флешка — помогать союзникам безопасно занять позицию. Проверяйте актуальность бросков после обновлений.'},
  {tag:'ТРЕНИРОВКА',title:'Как тренировать раскидки',desc:'Создай личный список из 3–5 гранат на карту и повторяй их в одинаковых условиях.',body:'Выбирай по несколько полезных гранат на карту, записывай точку старта, ориентир прицела и назначение. Сначала добейся стабильного результата, затем тренируй применение в командном раунде.'},
  {tag:'UTILITY',title:'Флешки: правило безопасного тайминга',desc:'Флешка полезна, когда союзники готовы использовать ослепление для занятия позиции.',body:'Предупреди команду о броске, избегай ослепления союзников и связывай флешку с конкретным действием: пик, выход или смена позиции. Не используй гранату без плана продолжения.'}
 ],
 'Dota 2': [
  {tag:'CARRY · ОБУЧЕНИЕ',title:'Juggernaut: базовый план предметов',desc:'Пример гибкого билда: предметы на фарм и выживаемость выбираются по составам команд.',body:'Это учебный пример, а не рекомендация текущего патча. На Juggernaut оценивай необходимость ускорения фарма, защиты от контроля и урона по героям. Не собирай один и тот же набор автоматически: смотри на угрозы соперника и темп игры.'},
  {tag:'MID · ОБУЧЕНИЕ',title:'Queen of Pain: темп и мобильность',desc:'Подход к выбору предметов через давление на линии, ротации и выживаемость.',body:'На Queen of Pain важно оценивать, можешь ли ты безопасно перемещаться и начинать драки. Выбирай предметы под контроль, мобильность или защиту в зависимости от угроз. Порядок прокачки и сборка зависят от матчапа и версии игры.'},
  {tag:'SUPPORT · ОБУЧЕНИЕ',title:'Lion: полезность саппорта',desc:'Варды, детект, сейв союзников и предметы под контроль противника.',body:'Саппорт должен покупать расходники и обзор, следить за опасными перемещениями и выбирать предметы под нужды команды. Не откладывай командные предметы ради личного урона, если команде не хватает сейва или контроля.'},
  {tag:'OFFLANE · ОБУЧЕНИЕ',title:'Axe: инициирование и выживаемость',desc:'Как выбирать момент входа в драку и адаптировать предметы к вражескому урону.',body:'Axe хочет находить выгодную цель и начинать бой тогда, когда союзники могут поддержать. Предметы выбирай по типу входящего урона и необходимости быстро добраться до ключевого героя.'},
  {tag:'МЕТА · КАК ЧИТАТЬ',title:'Как самостоятельно оценивать мету',desc:'Смотри на винрейт вместе с частотой выбора, ролью, рангом и датой патча.',body:'Одна цифра винрейта не описывает героя полностью. Сравнивай выборку, роль, ранг, частоту пиков и недавние изменения патча. Не называй героя сильнейшим только по нескольким матчам.'},
  {tag:'ПРЕДМЕТЫ',title:'Как адаптировать сборку',desc:'Сначала определи главную угрозу: контроль, магический урон, физический урон или нехватка темпа.',body:'Перед покупкой спроси себя, какую проблему решает предмет. Сборка должна отвечать на состав соперника и состояние матча, а не просто копировать популярный набор.'}
 ],
 'Deadlock': [
  {tag:'НОВИЧКАМ',title:'План первых минут на линии',desc:'Контроль душ, безопасный фарм, использование укрытий и своевременная помощь команде.',body:'Сосредоточься на сборе душ и безопасном положении на линии. Не теряй ресурсы ради сомнительной перестрелки, следи за мини-картой и сообщай союзникам о пропавших противниках.'},
  {tag:'БИЛД · ПРИНЦИПЫ',title:'Как собирать предметы под героя',desc:'Разделяй предметы на урон, выживаемость, мобильность и командную пользу.',body:'Сначала пойми сильную сторону героя и способ нанесения урона. Затем закрой слабые места: мобильность, выживаемость или контроль. Конкретные предметы и цены меняются с обновлениями, поэтому проверяй актуальную версию игры.'},
  {tag:'КОМАНДА',title:'Когда объединяться для целей',desc:'Сравнивай численность, здоровье, ресурсы и расположение команды перед началом драки.',body:'Не начинай командную драку без понимания, где находятся союзники. Выбирай момент, когда команда может быстро поддержать, а после победы превращай преимущество в объект или пространство.'},
  {tag:'МЕХАНИКИ',title:'Изучение способностей героя',desc:'Проверь дальность, перезарядку, взаимодействия и способы прервать умения.',body:'Выбери одного героя и последовательно изучи каждую способность. Запомни дальность и перезарядку, потренируй комбинации и проверь, какие действия противника могут прервать твой план.'},
  {tag:'ЭКОНОМИКА',title:'Не теряй темп фарма',desc:'Сочетай сбор душ, безопасное давление и своевременные перемещения.',body:'Планируй маршрут между ресурсами и линией, не задерживайся в опасной зоне без информации. После получения преимущества помогай команде, а не продолжай фармить без цели.'},
  {tag:'МЕТА · КАК ЧИТАТЬ',title:'Как следить за изменениями Deadlock',desc:'Сравнивай обновления, изменения героев и собственные результаты, а не только чужие билды.',body:'Deadlock развивается и баланс может быстро меняться. Проверяй дату гайда, читай описание обновлений и тестируй изменения в нескольких матчах. Не воспринимай старый билд как универсальный.'}
 ]
};
const arsenalGrid=document.getElementById('arsenalGrid');
const arsenalSearch=document.getElementById('arsenalSearch');
let arsenalGame='CS2';
function renderArsenal(){
 const q=(arsenalSearch?.value||'').toLowerCase();
 const rows=(arsenalData[arsenalGame]||[]).filter(x=>(x.title+' '+x.desc+' '+x.tag).toLowerCase().includes(q));
 document.getElementById('arsenalCount').textContent=`Материалов: ${rows.length}`;
 arsenalGrid.innerHTML=rows.map((x,i)=>`<article class="arsenal-card"><div class="arsenal-meta"><span>${x.tag}</span><span>ГАЙД</span></div><h3>${x.title}</h3><p>${x.desc}</p><button class="arsenal-detail" data-arsenal-detail="${i}">Открыть разбор ↗</button></article>`).join('')||'<div class="empty-state">По запросу ничего не найдено.</div>';
 arsenalGrid.querySelectorAll('[data-arsenal-detail]').forEach(b=>b.addEventListener('click',()=>{const item=rows[+b.dataset.arsenalDetail];document.getElementById('modalGame').textContent=arsenalGame.toUpperCase()+' / GAMING HUB';document.getElementById('modalTitle').textContent=item.title;document.getElementById('modalText').textContent=item.body;const m=document.getElementById('articleModal');m.classList.add('open');m.setAttribute('aria-hidden','false');}));
}
document.getElementById('arsenalTabs').addEventListener('click',e=>{const b=e.target.closest('[data-arsenal]');if(!b)return;arsenalGame=b.dataset.arsenal;document.querySelectorAll('.arsenal-tab').forEach(x=>x.classList.toggle('active',x===b));renderArsenal();});
arsenalSearch.addEventListener('input',renderArsenal);renderArsenal();

// Steam OpenID login is handled by the Cloudflare Worker in /cloudflare-worker.
const apiBase=(window.GH_CONFIG?.API_BASE||'').replace(/\/$/,'');
const steamModal=document.getElementById('steamModal');
const steamStatus=document.getElementById('steamStatus');
const steamContinue=document.getElementById('steamContinue');
const steamLogout=document.getElementById('steamLogout');
function openSteamModal(){steamModal.classList.add('open');steamModal.setAttribute('aria-hidden','false');refreshSteamStatus();}
function closeSteamModal(){steamModal.classList.remove('open');steamModal.setAttribute('aria-hidden','true');}
function refreshSteamStatus(){const id=localStorage.getItem('gh-steamid');if(id){steamStatus.textContent=`Ты вошёл через Steam. Твой SteamID: ${id}. Пароль Steam не передавался GAMING HUB.`;steamContinue.hidden=true;steamLogout.hidden=false;}else{steamStatus.textContent=apiBase?'Войди через официальный сайт Steam. GAMING HUB не запрашивает и не хранит твой пароль.':'Steam-вход подготовлен, но ещё не подключён. Сначала разверни бесплатный Worker по инструкции и укажи его адрес в config.js.';steamContinue.hidden=false;steamLogout.hidden=true;}}
document.getElementById('steamLogin').addEventListener('click',openSteamModal);
document.querySelectorAll('[data-steam-close]').forEach(x=>x.addEventListener('click',closeSteamModal));
steamContinue.addEventListener('click',()=>{if(!apiBase){refreshSteamStatus();return;}location.href=apiBase+'/auth/steam';});
steamLogout.addEventListener('click',()=>{localStorage.removeItem('gh-steamid');localStorage.removeItem('gh-steam-token');refreshSteamStatus();});
const hashParams=new URLSearchParams(location.hash.slice(1));
if(hashParams.has('steam_token')){const token=hashParams.get('steam_token');localStorage.setItem('gh-steam-token',token);history.replaceState(null,'',location.pathname+location.search);if(apiBase){fetch(apiBase+'/api/me',{headers:{Authorization:'Bearer '+token}}).then(r=>r.ok?r.json():Promise.reject()).then(data=>{localStorage.setItem('gh-steamid',data.steamid);}).catch(()=>localStorage.removeItem('gh-steam-token'));}}
if(hashParams.has('steam_error')){openSteamModal();steamStatus.textContent='Не удалось завершить вход через Steam. Попробуй ещё раз.';}
