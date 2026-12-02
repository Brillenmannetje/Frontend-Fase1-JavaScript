/* Shared presentation tools. Everything runs locally, including syntax highlighting. */
window.LessonTools = (() => {
    'use strict';
    const esc = value => String(value).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;').replace(/'/g,'&#39;');
    const prism = window.Prism;
    if (prism) {
        prism.manual = true;
        // Properties after a dot are distinct from function calls and ordinary names.
        prism.languages.insertBefore('javascript','function', {
            'member-access': {pattern: /(\.\s*)[$A-Z_a-z][$\w]*(?![$\w]|\s*\()/, lookbehind: true, alias: 'property'}
        });
    }
    function language(text) {
        return /^\s*<\/?[a-z][\w-]*(?:\s|>|\/)/i.test(text) ? 'markup' : 'javascript';
    }
    // Tokenize complete blocks and keep original source lines (including whitespace).
    function tokenLines(text, lang) {
        if (!prism || !prism.languages[lang]) return text.split('\n').map(esc);
        const lines=[''];
        function walk(node, classes=[]) {
            if (typeof node === 'string') {
                node.split('\n').forEach((part,i) => {
                    if (i) lines.push('');
                    if (!part) return;
                    let html=esc(part);
                    for(let n=classes.length-1;n>=0;n--) html='<span class="token '+classes[n]+'">'+html+'</span>';
                    lines[lines.length-1]+=html;
                });
            } else if (Array.isArray(node)) {
                node.forEach(child=>walk(child,classes));
            } else {
                const names=[node.type,...(Array.isArray(node.alias)?node.alias:node.alias?[node.alias]:[])].join(' ');
                walk(node.content,[...classes,names]);
            }
        }
        walk(prism.tokenize(text,prism.languages[lang]));
        return lines;
    }
    function renderLines(text,label='') {
        const lang=language(text);
        // One teaching slide mixes commented instructions, HTML and JS.
        if (/HTML\s*\+\s*JavaScript/i.test(label) || (lang==='javascript' && text.split('\n').some(line=>language(line)==='markup'))) {
            return text.split('\n').map(line=>tokenLines(line,language(line))[0]);
        }
        return tokenLines(text,lang);
    }
    function code(text,label='JavaScript',dense=false) {
        text=String(text);
        const rows=renderLines(text,label);
        return `<div class="codebox"><div class="codebar"><span class="code-label">${esc(label)}</span><button class="copy" data-copy="${esc(text)}">Kopieer</button></div><div class="codebody ${dense?'dense':''}" tabindex="0" aria-label="${esc(label)}; scroll voor meer code">${rows.map((row,i)=>`<div class="line" data-line="${i+1}"><span class="ln">${i+1}</span><span class="source-line">${row||' '}</span></div>`).join('')}</div></div>`;
    }
    function updateCodeLine(number,text,box=0) {
        const block=document.querySelectorAll('#stage .codebox')[box];
        if(!block)return;
        const copy=block.querySelector('.copy');
        const lines=copy.dataset.copy.split('\n');
        lines[number-1]=text;
        copy.dataset.copy=lines.join('\n');
        const rendered=renderLines(copy.dataset.copy,block.querySelector('.code-label').textContent);
        block.querySelectorAll('.line .source-line').forEach((row,i)=>{row.innerHTML=rendered[i]||' ';});
        copy.textContent='Kopieer';
    }
    const seen=new WeakMap();
    function highlightInline(root) {
        for (const el of root.querySelectorAll('code, .mini-source, .route-data pre, #loopValue, #loose, #looseElement')) {
            if(el.closest('.codebox') || el.querySelector('code') || el.querySelector('button, a'))continue;
            const text=el.textContent;
            if (seen.get(el)===text)continue;
            seen.set(el,text);
            // Avoid adding colours to ordinary feedback sentences in the DOM demo.
            if (!text.trim() || (/^(Nog |Element |Ronde |Geen |De |Het )/.test(text) && !/[{}\[\]<>]/.test(text)))continue;
            const html=renderLines(text).join('\n');
            if(el.innerHTML!==html)el.innerHTML=html;
        }
    }
    let observer, active=null;
    const makeButton=(label,cls,title)=>{
        const b=document.createElement('button');b.type='button';b.className=cls;b.textContent=label;b.title=title;b.setAttribute('aria-label',title);return b;
    };
    function makeControls(title,inline=true) {
        const group=document.createElement('span');group.className='element-zoom-controls';group.setAttribute('role','group');group.setAttribute('aria-label','Zoom '+title);
        const minus=makeButton('\u2212','zoom-minus','Verklein '+title);
        const value=document.createElement('span');value.className='zoom-percent';value.textContent='100%';value.setAttribute('aria-live','polite');
        const plus=makeButton('+','zoom-plus','Vergroot '+title);
        minus.disabled=inline;group.append(minus,value,plus);return {group,minus,value,plus};
    }
    function closeZoom() {
        if(!active)return;
        const {dialog,target,marker,trigger}=active;
        active=null;
        target.classList.remove('zoomed-element');target.style.removeProperty('--element-scale');
        marker.replaceWith(target);
        if(dialog.open)dialog.close();dialog.remove();
        if(trigger.isConnected)trigger.focus({preventScroll:true});
    }
    function setScale(scale) {
        if(!active)return;
        scale=Math.min(2,Math.max(1,scale));
        if(scale===1){closeZoom();return;}
        active.scale=scale;
        active.target.style.setProperty('--element-scale',scale);
        active.controls.value.textContent=Math.round(scale*100)+'%';
        active.controls.plus.disabled=scale===2;
    }
    function openZoom(target,title,trigger) {
        if(active)return;
        const marker=document.createComment('Original element position');
        const dialog=document.createElement('dialog');dialog.className='lesson-zoom-dialog';dialog.setAttribute('aria-label','Vergrote weergave: '+title);
        const head=document.createElement('div');head.className='zoom-dialog-head';
        const caption=document.createElement('strong');caption.textContent=title;
        const controls=makeControls(title,false);
        const close=makeButton('Sluiten \u00d7','zoom-close','Sluit vergrote weergave');
        head.append(caption,controls.group,close);
        const content=document.createElement('div');content.className='zoom-dialog-content';
        dialog.append(head,content);
        target.before(marker,dialog);content.append(target);
        target.classList.add('zoomed-element');
        active={dialog,target,marker,trigger,controls,scale:1.25};
        controls.minus.onclick=()=>setScale(active.scale-.25);
        controls.plus.onclick=()=>setScale(active.scale+.25);
        close.onclick=closeZoom;
        dialog.addEventListener('cancel',e=>{e.preventDefault();closeZoom();});
        // Start a video from its normal position, so its live iframe is never moved.
        if(target.classList.contains('video-wrap'))dialog.addEventListener('click',e=>{if(e.target.closest('#play'))closeZoom();},true);
        dialog.addEventListener('click',e=>{if(e.target===dialog){const rect=dialog.getBoundingClientRect();if(e.clientX<rect.left||e.clientX>rect.right||e.clientY<rect.top||e.clientY>rect.bottom)closeZoom();}});
        setScale(1.25);
        dialog.showModal();close.focus();
    }
    function attachZoom(root) {
        if(active)return;
        // Each separate code block, demo panel, image and video has its own zoom.
        for (const el of root.querySelectorAll('.codebox, .card, .photo, .video-wrap')) {
            if(el.classList.contains('video-wrap') && el.querySelector('iframe'))continue;
            if(el.dataset.zoomReady && el.querySelector(':scope > .element-zoom-controls, :scope > .codebar .element-zoom-controls, :scope > .panel-heading .element-zoom-controls'))continue;
            el.dataset.zoomReady='true';
            const isCode=el.classList.contains('codebox');
            const isCard=el.classList.contains('card');
            const title=(isCode?el.querySelector('.code-label')?.textContent:isCard?el.querySelector(':scope > h2')?.textContent:el.classList.contains('photo')?'Missiebeeld':'Video')||'Voorbeeld';
            const controls=makeControls(title);
            controls.plus.onclick=()=>openZoom(el,title,controls.plus);
            if(isCode){
                const bar=el.querySelector('.codebar');
                const tools=document.createElement('div');tools.className='codebar-tools';
                tools.append(bar.querySelector('.copy'),controls.group);bar.append(tools);
            }else if(isCard){
                const heading=el.querySelector(':scope > h2');
                if(heading){const bar=document.createElement('div');bar.className='panel-heading';heading.before(bar);bar.append(heading,controls.group);}
                else {const bar=document.createElement('div');bar.className='panel-heading panel-heading-minimal';bar.append(controls.group);el.prepend(bar);}
            }else{
                controls.group.classList.add('media-zoom-controls');el.append(controls.group);
            }
        }
    }
    function prepare(root){
        observer?.disconnect();
        highlightInline(root);attachZoom(root);
        observer=new MutationObserver(()=>{highlightInline(root);attachZoom(root);});
        observer.observe(root,{childList:true,subtree:true,characterData:true});
    }
    return {code,updateCodeLine,prepare,closeZoom,isZoomed:()=>Boolean(active)};
})();
