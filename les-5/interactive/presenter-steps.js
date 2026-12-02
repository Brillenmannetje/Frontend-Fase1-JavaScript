/* One deliberate teaching action per advance. No automatic button guessing.
   O = original example, B = route example. External video is always manual. */
window.PresenterSteps = (() => {
    'use strict';
    const select = (id,value,label) => ({id,value,label});
    const sequences = {
        1: {
            O3: ['missionNext','missionNext','missionNext'],
            B2: ['togglePhoto'],
            B3: ['first','third','len'],
            O7: ['showName','changeStatus'],
            O8: ['target0','target1','target2','target3'],
            O9: ['loopNext','loopNext','loopNext','loopNext'],
            O10: ['escapeTrain','resetMission','nextVago','nextVago','nextVago','nextVago','homeSmoke'],
            B5: ['pick0','pick0'],
            O14: ['showObj'],
            O15: ['pushSpray'],
            B6: ['pick0','pick1'],
            O16: ['paramSpray','paramCamera'],
            O17: ['funcSpray','funcCamera'],
            B7: ['hasSpray','hasCamera','not'],
            B8: ['pick0','pick0','pick1'],
            O18: ['dupAdd','dupAdd'],
            O19: ['searchNext','searchNext',select('searchId','parachute','Zoek nu parachute'),'searchNext','searchNext'],
            O20: ['safeSpray','safeSpray','safeCamera'],
            B9: ['vindSpuitbus','vindSpuitbus']
        },
        2: {
            B1: ['pick0','pick0','pick1'],
            B2: ['select'],
            B3: ['make','text','append'],
            O23: ['nameCamera','nameSpray'],
            O24: ['imgAdd','imgCamera','imgAdd'],
            O25: ['statusAdd'],
            O26: ['makeSpray','makeCamera'],
            B4: ['step','step'],
            O27: ['cardStep','cardStep','cardStep'],
            B5: ['bad','good'],
            B6: ['pick0','pick1','reset'],
            B7: ['add','add','draw'],
            O29: ['drawFind','drawAgain'],
            O30: ['countSpray','countCamera','countReset'],
            B8: ['use','use'],
            O31: ['photoAction','photoRedraw'],
            O32: ['usePhoto','useFire','useMissing'],
            O33: ['removeFirst','removeFirst','removeFirst'],
            O34: ['removeCamera','removeSpray','removeMissing'],
            O35: ['historyFind','historyRemove','historyFind'],
            O36: ['pointsFind','pointsFind','pointsRemove','pointsFind'],
            B9: ['tryDoor','pickKey','tryDoor'],
            O38: ['pakCamera','pakCamera'],
            O39: ['use-camera','add-spuitbus','add-brandblusser','add-camera','add-parachute','use-spuitbus','use-camera','add-camera','redraw','remove-camera','add-camera','state'],
            O40: ['openDoor','look','getKey','openDoor','finishEscape','openDoor'],
            O41: ['runTests']
        }
    };
    function forSlide(moment,slide) {
        const key=slide.extra?'O'+slide.original:'B'+slide.baseNumber;
        return (sequences[moment]?.[key]||[]).map(step=>typeof step==='string'?{id:step}:step);
    }
    return {forSlide};
})();
