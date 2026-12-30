let mode_value = 'deadcell';

/* ===== 多语言：<html lang="en"> 时用英文文案 ===== */
var LANG = (typeof document !== 'undefined' && document.documentElement && /^en\b/i.test(document.documentElement.lang || '')) ? 'en' : 'zh';
var I18N = {
    zh: {
        close: '关闭',
        fox_result: '宗长结果',
        fixed_done: '固定点完成',
        fixed_err: '固定位错误,请仔细核对',
        no_fox_here: '这个位置不可能出现宗长',
        no_undo: '没有可以退回的步骤',
        not_fixed: '这个位置不可能是固定位',
        more_cands: '还有 {n} 种可能，再标 1 个固定位就能确定',
        sword_shape: '双剑不可能摆成这样：已标的格子凑不出 3×2 或 2×3 的形状',
        miss_blocks_sword: '空格不可能出现在这些位置：标了之后双剑就摆不下了',
        sword_no_fit: '按现在的标记，双剑已经摆不下了，请核对固定位和宝箱',
        box_shape: '宝箱不可能摆成这样：已标的格子凑不出 2×2 的形状',
        miss_blocks_box: '空格不可能出现在这些位置：标了之后宝箱就摆不下了',
        box_no_fit: '按现在的标记，宝箱已经摆不下了，请核对固定位和双剑',
        fixed_max: '固定位最多有5个',
        no_moves: '已经用完所有次数',
        sword_max: '双剑位最多有6个',
        box_max: '宝箱位最多有4个',
        fox_max: '宗长最多有1个',
        pick_fixed: '建议先选固定位',
        miss_warn: '已标空格：剩余步数不够同时标完双剑和宝箱，会少一个',
        pip_open: '浮窗',
        pip_close: '关闭浮窗',
        app_title: '幻巧拼图计算器',
        pip_fail: '画中画打开失败：'
    },
    en: {
        close: 'Close',
        fox_result: 'Fox result',
        fixed_done: 'Blocked panels done',
        fixed_err: 'That is not a valid blocked panel, please double-check',
        no_fox_here: 'The fox cannot be at this panel',
        no_undo: 'Nothing to undo',
        not_fixed: 'A blocked panel cannot be here',
        more_cands: 'Still {n} patterns possible — mark one more blocked panel to pin it down',
        sword_shape: 'The swords cannot be placed like this: the marked panels do not form a 3×2 or 2×3 shape',
        miss_blocks_sword: 'Empty panels cannot be at these positions: the swords would no longer fit',
        sword_no_fit: 'The swords no longer fit with the current marks, check the blocked panels and the chest',
        box_shape: 'The chest cannot be placed like this: the marked panels do not form a 2×2 shape',
        miss_blocks_box: 'Empty panels cannot be at these positions: the chest would no longer fit',
        box_no_fit: 'The chest no longer fits with the current marks, check the blocked panels and the swords',
        fixed_max: 'There are at most 5 blocked panels',
        no_moves: 'All attempts are used up',
        sword_max: 'There are at most 6 sword panels',
        box_max: 'There are at most 4 chest panels',
        fox_max: 'There is at most 1 fox',
        pick_fixed: 'Mark the blocked panels first',
        miss_warn: 'Empty panel marked: not enough attempts left to finish both the swords and the chest, you will be one short',
        pip_open: 'Float',
        pip_close: 'Close float',
        app_title: 'Faux Hollows Calculator',
        pip_fail: 'Could not open the floating window: '
    }
};
function tr(key) { return (I18N[LANG] && I18N[LANG][key]) || I18N.zh[key]; }
let step = 0;
let deadcell_num = 0;
let miss_num = 0;
let sword_num = 0;
let box_num = 0;
let fox_num = 0;
let now_list = '';
let now_dirc = '';
let now_mod = '';
let step_list = [];
let deadcell_list = [];
let sword_condition = [];
let box_condition = [];
let art_cells = { sword: [], box: [] };
let art_key = { sword: '', box: '' };
let A_u = ['32', '23', '53', '25', '66'];
let A_r = ['32', '24', '35', '55', '61'];
let A_d = ['11', '24', '45', '54', '52'];
let A_l = ['16', '22', '42', '45', '53'];
let B_u = ['14', '32', '35', '44', '63'];
let B_r = ['24', '31', '43', '54', '46'];
let B_d = ['14', '33', '42', '45', '63'];
let B_l = ['23', '31', '34', '46', '53'];
let C_u = ['15', '22', '34', '52', '64'];
let C_r = ['22', '25', '41', '44', '56'];
let C_d = ['13', '25', '43', '55', '62'];
let C_l = ['21', '33', '36', '52', '55'];
let D_u = ['22', '35', '41', '54', '63'];
let D_r = ['13', '25', '31', '42', '54'];
let D_d = ['14', '23', '36', '42', '55'];
let D_l = ['23', '35', '46', '52', '64'];
let matrix = {
    '11': '', '12': '', '13': '', '14': '', '15': '', '16': '',
    '21': '', '22': '', '23': '', '24': '', '25': '', '26': '',
    '31': '', '32': '', '33': '', '34': '', '35': '', '36': '',
    '41': '', '42': '', '43': '', '44': '', '45': '', '46': '',
    '51': '', '52': '', '53': '', '54': '', '55': '', '56': '',
    '61': '', '62': '', '63': '', '64': '', '65': '', '66': '',
}
function sw_u(id) {
    if (id == 'A1') { return '11' }
    if (id == 'A2') { return '12' }
    if (id == 'A3') { return '13' }
    if (id == 'A4') { return '14' }
    if (id == 'A5') { return '15' }
    if (id == 'A6') { return '16' }
    if (id == 'B1') { return '21' }
    if (id == 'B2') { return '22' }
    if (id == 'B3') { return '23' }
    if (id == 'B4') { return '24' }
    if (id == 'B5') { return '25' }
    if (id == 'B6') { return '26' }
    if (id == 'C1') { return '31' }
    if (id == 'C2') { return '32' }
    if (id == 'C3') { return '33' }
    if (id == 'C4') { return '34' }
    if (id == 'C5') { return '35' }
    if (id == 'C6') { return '36' }
    if (id == 'D1') { return '41' }
    if (id == 'D2') { return '42' }
    if (id == 'D3') { return '43' }
    if (id == 'D4') { return '44' }
    if (id == 'D5') { return '45' }
    if (id == 'D6') { return '46' }
    if (id == 'E1') { return '51' }
    if (id == 'E2') { return '52' }
    if (id == 'E3') { return '53' }
    if (id == 'E4') { return '54' }
    if (id == 'E5') { return '55' }
    if (id == 'E6') { return '56' }
    if (id == 'F1') { return '61' }
    if (id == 'F2') { return '62' }
    if (id == 'F3') { return '63' }
    if (id == 'F4') { return '64' }
    if (id == 'F5') { return '65' }
    if (id == 'F6') { return '66' }
}
function sw_r(id) {
    if (id == 'F1') { return '11' }
    if (id == 'E1') { return '12' }
    if (id == 'D1') { return '13' }
    if (id == 'C1') { return '14' }
    if (id == 'B1') { return '15' }
    if (id == 'A1') { return '16' }
    if (id == 'F2') { return '21' }
    if (id == 'E2') { return '22' }
    if (id == 'D2') { return '23' }
    if (id == 'C2') { return '24' }
    if (id == 'B2') { return '25' }
    if (id == 'A2') { return '26' }
    if (id == 'F3') { return '31' }
    if (id == 'E3') { return '32' }
    if (id == 'D3') { return '33' }
    if (id == 'C3') { return '34' }
    if (id == 'B3') { return '35' }
    if (id == 'A3') { return '36' }
    if (id == 'F4') { return '41' }
    if (id == 'E4') { return '42' }
    if (id == 'D4') { return '43' }
    if (id == 'C4') { return '44' }
    if (id == 'B4') { return '45' }
    if (id == 'A4') { return '46' }
    if (id == 'F5') { return '51' }
    if (id == 'E5') { return '52' }
    if (id == 'D5') { return '53' }
    if (id == 'C5') { return '54' }
    if (id == 'B5') { return '55' }
    if (id == 'A5') { return '56' }
    if (id == 'F6') { return '61' }
    if (id == 'E6') { return '62' }
    if (id == 'D6') { return '63' }
    if (id == 'C6') { return '64' }
    if (id == 'B6') { return '65' }
    if (id == 'A6') { return '66' }
}
function sw_d(id) {
    if (id == 'F6') { return '11' }
    if (id == 'F5') { return '12' }
    if (id == 'F4') { return '13' }
    if (id == 'F3') { return '14' }
    if (id == 'F2') { return '15' }
    if (id == 'F1') { return '16' }
    if (id == 'E6') { return '21' }
    if (id == 'E5') { return '22' }
    if (id == 'E4') { return '23' }
    if (id == 'E3') { return '24' }
    if (id == 'E2') { return '25' }
    if (id == 'E1') { return '26' }
    if (id == 'D6') { return '31' }
    if (id == 'D5') { return '32' }
    if (id == 'D4') { return '33' }
    if (id == 'D3') { return '34' }
    if (id == 'D2') { return '35' }
    if (id == 'D1') { return '36' }
    if (id == 'C6') { return '41' }
    if (id == 'C5') { return '42' }
    if (id == 'C4') { return '43' }
    if (id == 'C3') { return '44' }
    if (id == 'C2') { return '45' }
    if (id == 'C1') { return '46' }
    if (id == 'B6') { return '51' }
    if (id == 'B5') { return '52' }
    if (id == 'B4') { return '53' }
    if (id == 'B3') { return '54' }
    if (id == 'B2') { return '55' }
    if (id == 'B1') { return '56' }
    if (id == 'A6') { return '61' }
    if (id == 'A5') { return '62' }
    if (id == 'A4') { return '63' }
    if (id == 'A3') { return '64' }
    if (id == 'A2') { return '65' }
    if (id == 'A1') { return '66' }
}
function sw_l(id) {
    if (id == 'A6') { return '11' }
    if (id == 'B6') { return '12' }
    if (id == 'C6') { return '13' }
    if (id == 'D6') { return '14' }
    if (id == 'E6') { return '15' }
    if (id == 'F6') { return '16' }
    if (id == 'A5') { return '21' }
    if (id == 'B5') { return '22' }
    if (id == 'C5') { return '23' }
    if (id == 'D5') { return '24' }
    if (id == 'E5') { return '25' }
    if (id == 'F5') { return '26' }
    if (id == 'A4') { return '31' }
    if (id == 'B4') { return '32' }
    if (id == 'C4') { return '33' }
    if (id == 'D4') { return '34' }
    if (id == 'E4') { return '35' }
    if (id == 'F4') { return '36' }
    if (id == 'A3') { return '41' }
    if (id == 'B3') { return '42' }
    if (id == 'C3') { return '43' }
    if (id == 'D3') { return '44' }
    if (id == 'E3') { return '45' }
    if (id == 'F3') { return '46' }
    if (id == 'A2') { return '51' }
    if (id == 'B2') { return '52' }
    if (id == 'C2') { return '53' }
    if (id == 'D2') { return '54' }
    if (id == 'E2') { return '55' }
    if (id == 'F2') { return '56' }
    if (id == 'A1') { return '61' }
    if (id == 'B1') { return '62' }
    if (id == 'C1') { return '63' }
    if (id == 'D1') { return '64' }
    if (id == 'E1') { return '65' }
    if (id == 'F1') { return '66' }
}
function dirc(num) {
    if (now_dirc == 'u') { return sw_u(num); }
    if (now_dirc == 'r') { return sw_r(num); }
    if (now_dirc == 'd') { return sw_d(num); }
    if (now_dirc == 'l') { return sw_l(num); }
}
const rgbToHex = (str) => {
    let result = '';
    if (str.indexOf("#") === 0) {
        result = str;
    } else if (str.indexOf("rgb(") === 0) {
        const colors = str.replace(/rgb\(/g, "").replace(/\)/g, "").split(",");
        const r = parseInt(colors[0]).toString(16).length === 1 ? "0" + parseInt(colors[0]).toString(16) : parseInt(colors[0]).toString(16);
        const g = parseInt(colors[1]).toString(16).length === 1 ? "0" + parseInt(colors[1]).toString(16) : parseInt(colors[1]).toString(16);
        const b = parseInt(colors[2]).toString(16).length === 1 ? "0" + parseInt(colors[2]).toString(16) : parseInt(colors[2]).toString(16);
        result = `#${r}${g}${b}`;
    }
    return result
}
var commonUtil = {
    MAX: 6,
    STACK_FROM: 3,
    box: function () {
        var doc = (window.__pipDoc && window.__pipDoc.body) ? window.__pipDoc : document;
        var box = doc.getElementById('msgbox');
        if (!box) {
            box = doc.createElement('div');
            box.id = 'msgbox';
            doc.body.appendChild(box);
        }
        return box;
    },
    sync: function () {
        var box = commonUtil.box();
        box.classList.toggle('stack', box.children.length > commonUtil.STACK_FROM);
    },
    drop: function (el) {
        if (el && el.parentNode) { el.parentNode.removeChild(el); }
        commonUtil.sync();
    },
    restart: function (el) {
        clearTimeout(el.__timer);
        el.__timer = setTimeout(function () {
            el.classList.add('msg-out');
            setTimeout(function () { commonUtil.drop(el); }, 240);
        }, 4000);
    },
    alert: function (msg, type) {
        if (typeof (type) == "undefined") {
            type = "success";
        }
        var box = commonUtil.box();
        var key = type + '|' + msg;
        for (var i = 0; i < box.children.length; i++) {
            var kid = box.children[i];
            if (kid.__key === key) {
                kid.__n = (kid.__n || 1) + 1;
                var badge = kid.querySelector('.msg-count');
                if (!badge) {
                    badge = document.createElement('span');
                    badge.className = 'msg-count';
                    kid.insertBefore(badge, kid.querySelector('.msg-close'));
                }
                badge.textContent = '×' + kid.__n;
                commonUtil.restart(kid);
                return kid;
            }
        }
        while (box.children.length >= commonUtil.MAX) { commonUtil.drop(box.firstElementChild); }
        var el = document.createElement('div');
        el.className = 'msg msg-' + type;
        el.__key = key;
        el.__n = 1;
        var icon = document.createElement('span');
        icon.className = 'msg-icon';
        icon.textContent = type == 'success' ? '✓' : (type == 'warning' ? '!' : (type == 'danger' ? '✕' : 'i'));
        var text = document.createElement('span');
        text.className = 'msg-text';
        text.textContent = msg;
        var close = document.createElement('button');
        close.type = 'button';
        close.className = 'msg-close';
        close.setAttribute('aria-label', tr('close'));
        close.textContent = '×';
        close.onclick = function () { commonUtil.drop(el); };
        el.appendChild(icon);
        el.appendChild(text);
        el.appendChild(close);
        box.appendChild(el);
        commonUtil.sync();
        return el;
    },
    message: function (msg, type) {
        if (msg_quiet) { return null; }
        var el = commonUtil.alert(msg, type);
        if (el.__bound) { return el; }
        el.__bound = true;
        el.addEventListener('mouseenter', function () { clearTimeout(el.__timer); });
        el.addEventListener('mouseleave', function () { commonUtil.restart(el); });
        commonUtil.restart(el);
        return el;
    }
}
function mode_update(radio) {
    mode_value = document.getElementsByName("optradio").value = radio
    var ids = ['deadcell_col', 'sword_col', 'box_col', 'miss_col', 'fox_col'];
    var inputIds = { deadcell: 'menuitemdeadcell', sword: 'menuitesword', box: 'menuitebox', miss: 'menuitemmiss', fox: 'menuitefox' };
    var radioInput = document.getElementById(inputIds[radio]);
    if (radioInput && !radioInput.checked) { radioInput.checked = true; }
    for (var i = 0; i < ids.length; i++) {
        document.getElementById(ids[i]).classList.toggle('on', ids[i] == radio + '_col');
    }
    ring_repaint();
}
var fox_possible = null;   // 收窄后的联合可行集合 { sword: {格: true}, box: {格: true} }
function fox_possible_update(keep) {
    var rp = fox_pairs();
    if (!rp) { fox_possible = null; return; }
    if (!keep) { fox_possible = { sword: rp.sword, box: rp.box }; return; }
    var sw = {}, bx = {}, i, j;
    for (i = 0; i < keep.length; i++) {
        for (j = 0; j < keep[i].sword.length; j++) { if (rp.sword[keep[i].sword[j]]) { sw[keep[i].sword[j]] = true; } }
        for (j = 0; j < keep[i].box.length; j++) { if (rp.box[keep[i].box[j]]) { bx[keep[i].box[j]] = true; } }
    }
    fox_possible = { sword: sw, box: bx };
}
function box_cells() {
    return fox_possible ? Object.keys(fox_possible.box) : [];
}
function box_settled() {
    // 宝箱位置真的确定：联合可行集合（再经宗长收窄）只剩 4 格
    return box_cells().length == 4;
}
function fox_ready() {
    return sword_condition.length == 6 && box_settled();
}
function increment() {
    var bar_step = document.getElementById('progress-step');
    var box_known = box_settled() ? 4 : box_num;   // 宝箱位置已确定就按 4 格算（图案已经画出来了）
    var done = Math.min(sword_num + box_known, 10);   // 已标的双剑 + 宝箱格数（含自动补全）
    bar_step.style.width = done * 10 + '%';
    bar_step.parentElement.parentElement.setAttribute('data-text', fox_ready() ? tr('fox_result') : done + '/10');
    var bar_dead = document.getElementById('progress-deadcell');
    bar_dead.style.width = deadcell_num * 20 + '%';
    bar_dead.parentElement.parentElement.setAttribute('data-text', deadcell_num == 5 ? tr('fixed_done') : deadcell_num + '/5');
}
function which_list() {
    if (deadcell_list.length == 5) {
        if (A_u.includes(deadcell_list[0]) && A_u.includes(deadcell_list[1]) && A_u.includes(deadcell_list[2]) && A_u.includes(deadcell_list[3]) && A_u.includes(deadcell_list[4])) {
            now_list = 'A_u'; now_dirc = 'u'; now_mod = 'A';
        }
        else if (A_r.includes(deadcell_list[0]) && A_r.includes(deadcell_list[1]) && A_r.includes(deadcell_list[2]) && A_r.includes(deadcell_list[3]) && A_r.includes(deadcell_list[4])) {
            now_list = 'A_r'; now_dirc = 'r'; now_mod = 'A';
        }
        else if (A_d.includes(deadcell_list[0]) && A_d.includes(deadcell_list[1]) && A_d.includes(deadcell_list[2]) && A_d.includes(deadcell_list[3]) && A_d.includes(deadcell_list[4])) {
            now_list = 'A_d'; now_dirc = 'd'; now_mod = 'A';
        }
        else if (A_l.includes(deadcell_list[0]) && A_l.includes(deadcell_list[1]) && A_l.includes(deadcell_list[2]) && A_l.includes(deadcell_list[3]) && A_l.includes(deadcell_list[4])) {
            now_list = 'A_l'; now_dirc = 'l'; now_mod = 'A';
        }
        if (B_u.includes(deadcell_list[0]) && B_u.includes(deadcell_list[1]) && B_u.includes(deadcell_list[2]) && B_u.includes(deadcell_list[3]) && B_u.includes(deadcell_list[4])) {
            now_list = 'B_u'; now_dirc = 'u'; now_mod = 'B';
        }
        else if (B_r.includes(deadcell_list[0]) && B_r.includes(deadcell_list[1]) && B_r.includes(deadcell_list[2]) && B_r.includes(deadcell_list[3]) && B_r.includes(deadcell_list[4])) {
            now_list = 'B_r'; now_dirc = 'r'; now_mod = 'B';
        }
        else if (B_d.includes(deadcell_list[0]) && B_d.includes(deadcell_list[1]) && B_d.includes(deadcell_list[2]) && B_d.includes(deadcell_list[3]) && B_d.includes(deadcell_list[4])) {
            now_list = 'B_d'; now_dirc = 'd'; now_mod = 'B';
        }
        else if (B_l.includes(deadcell_list[0]) && B_l.includes(deadcell_list[1]) && B_l.includes(deadcell_list[2]) && B_l.includes(deadcell_list[3]) && B_l.includes(deadcell_list[4])) {
            now_list = 'B_l'; now_dirc = 'l'; now_mod = 'B';
        }
        if (C_u.includes(deadcell_list[0]) && C_u.includes(deadcell_list[1]) && C_u.includes(deadcell_list[2]) && C_u.includes(deadcell_list[3]) && C_u.includes(deadcell_list[4])) {
            now_list = 'C_u'; now_dirc = 'u'; now_mod = 'C';
        }
        else if (C_r.includes(deadcell_list[0]) && C_r.includes(deadcell_list[1]) && C_r.includes(deadcell_list[2]) && C_r.includes(deadcell_list[3]) && C_r.includes(deadcell_list[4])) {
            now_list = 'C_r'; now_dirc = 'r'; now_mod = 'C';
        }
        else if (C_d.includes(deadcell_list[0]) && C_d.includes(deadcell_list[1]) && C_d.includes(deadcell_list[2]) && C_d.includes(deadcell_list[3]) && C_d.includes(deadcell_list[4])) {
            now_list = 'C_d'; now_dirc = 'd'; now_mod = 'C';
        }
        else if (C_l.includes(deadcell_list[0]) && C_l.includes(deadcell_list[1]) && C_l.includes(deadcell_list[2]) && C_l.includes(deadcell_list[3]) && C_l.includes(deadcell_list[4])) {
            now_list = 'C_l'; now_dirc = 'l'; now_mod = 'C';
        }
        if (D_u.includes(deadcell_list[0]) && D_u.includes(deadcell_list[1]) && D_u.includes(deadcell_list[2]) && D_u.includes(deadcell_list[3]) && D_u.includes(deadcell_list[4])) {
            now_list = 'D_u'; now_dirc = 'u'; now_mod = 'D';
        }
        else if (D_r.includes(deadcell_list[0]) && D_r.includes(deadcell_list[1]) && D_r.includes(deadcell_list[2]) && D_r.includes(deadcell_list[3]) && D_r.includes(deadcell_list[4])) {
            now_list = 'D_r'; now_dirc = 'r'; now_mod = 'D';
        }
        else if (D_d.includes(deadcell_list[0]) && D_d.includes(deadcell_list[1]) && D_d.includes(deadcell_list[2]) && D_d.includes(deadcell_list[3]) && D_d.includes(deadcell_list[4])) {
            now_list = 'D_d'; now_dirc = 'd'; now_mod = 'D';
        }
        else if (D_l.includes(deadcell_list[0]) && D_l.includes(deadcell_list[1]) && D_l.includes(deadcell_list[2]) && D_l.includes(deadcell_list[3]) && D_l.includes(deadcell_list[4])) {
            now_list = 'D_l'; now_dirc = 'l'; now_mod = 'D';
        }
    }
}
function A_general() {
    if (matrix[dirc('C5')] == 'sword' && matrix[dirc('C6')] == 'sword' &&
        matrix[dirc('D5')] == 'sword' && matrix[dirc('D6')] == 'sword' &&
        matrix[dirc('E5')] == 'sword' && matrix[dirc('E6')] == 'sword') {
        if (matrix[dirc('A1')] == 'box' && matrix[dirc('A2')] == 'box' &&
            matrix[dirc('B1')] == 'box' && matrix[dirc('B2')] == 'box') {
            document.getElementById(dirc('A4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F1')).style.backgroundColor = "#ff00ff";
        }//A-1-1
        if (matrix[dirc('C3')] == 'box' && matrix[dirc('C4')] == 'box' &&
            matrix[dirc('D3')] == 'box' && matrix[dirc('D4')] == 'box') {
            document.getElementById(dirc('A4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F1')).style.backgroundColor = "#ff00ff";
        }//A-1-2
    } if (matrix[dirc('C4')] == 'sword' && matrix[dirc('C5')] == 'sword' &&
        matrix[dirc('D4')] == 'sword' && matrix[dirc('D5')] == 'sword' &&
        matrix[dirc('E4')] == 'sword' && matrix[dirc('E5')] == 'sword') {
        if (matrix[dirc('A1')] == 'box' && matrix[dirc('A2')] == 'box' &&
            matrix[dirc('B1')] == 'box' && matrix[dirc('B2')] == 'box') {
            document.getElementById(dirc('B4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F5')).style.backgroundColor = "#ff00ff";
        }//A-2-1
        if (matrix[dirc('D1')] == 'box' && matrix[dirc('D2')] == 'box' &&
            matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box') {
            document.getElementById(dirc('B4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F5')).style.backgroundColor = "#ff00ff";
        }//A-2-2
    } if (matrix[dirc('D4')] == 'sword' && matrix[dirc('D5')] == 'sword' &&
        matrix[dirc('E4')] == 'sword' && matrix[dirc('E5')] == 'sword' &&
        matrix[dirc('F4')] == 'sword' && matrix[dirc('F5')] == 'sword') {
        if ((matrix[dirc('A1')] == 'box' && matrix[dirc('A2')] == 'box' &&
            matrix[dirc('B1')] == 'box' && matrix[dirc('B2')] == 'box') || (
                matrix[dirc('D1')] == 'box' && matrix[dirc('D2')] == 'box' &&
                matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box')) {
            document.getElementById(dirc('A6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D3')).style.backgroundColor = "#ff00ff";
        }//A-3-1 A-3-2
    } if (matrix[dirc('C4')] == 'sword' && matrix[dirc('C5')] == 'sword' && matrix[dirc('C6')] == 'sword' &&
        matrix[dirc('D4')] == 'sword' && matrix[dirc('D5')] == 'sword' && matrix[dirc('D6')] == 'sword') {
        if ((matrix[dirc('D1')] == 'box' && matrix[dirc('D2')] == 'box' &&
            matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box') || (
                matrix[dirc('E4')] == 'box' && matrix[dirc('E5')] == 'box' &&
                matrix[dirc('F4')] == 'box' && matrix[dirc('F5')] == 'box')) {
            document.getElementById(dirc('A4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F1')).style.backgroundColor = "#ff00ff";
        }//A-4-1 A-4-2
    } if (matrix[dirc('D4')] == 'sword' && matrix[dirc('D5')] == 'sword' && matrix[dirc('D6')] == 'sword' &&
        matrix[dirc('E4')] == 'sword' && matrix[dirc('E5')] == 'sword' && matrix[dirc('E6')] == 'sword') {
        if ((matrix[dirc('A1')] == 'box' && matrix[dirc('A2')] == 'box' &&
            matrix[dirc('B1')] == 'box' && matrix[dirc('B2')] == 'box') || (
                matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box' &&
                matrix[dirc('F1')] == 'box' && matrix[dirc('F2')] == 'box')) {
            document.getElementById(dirc('A6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D3')).style.backgroundColor = "#ff00ff";
        }//A-5-1 A-5-2
    } if (matrix[dirc('C3')] == 'sword' && matrix[dirc('C4')] == 'sword' && matrix[dirc('C5')] == 'sword' &&
        matrix[dirc('D3')] == 'sword' && matrix[dirc('D4')] == 'sword' && matrix[dirc('D5')] == 'sword') {
        if ((matrix[dirc('A1')] == 'box' && matrix[dirc('A2')] == 'box' &&
            matrix[dirc('B1')] == 'box' && matrix[dirc('B2')] == 'box') || (
                matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box' &&
                matrix[dirc('F1')] == 'box' && matrix[dirc('F2')] == 'box')) {
            document.getElementById(dirc('A3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('B6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F3')).style.backgroundColor = "#ff00ff";
        }//A-6-1 A-6-2
    } if (matrix[dirc('D1')] == 'sword' && matrix[dirc('D2')] == 'sword' &&
        matrix[dirc('E1')] == 'sword' && matrix[dirc('E2')] == 'sword' &&
        matrix[dirc('F1')] == 'sword' && matrix[dirc('F2')] == 'sword') {
        if (matrix[dirc('E4')] == 'box' && matrix[dirc('E5')] == 'box' &&
            matrix[dirc('F4')] == 'box' && matrix[dirc('F5')] == 'box') {
            document.getElementById(dirc('A3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('B6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F3')).style.backgroundColor = "#ff00ff";
        }//A-7-1
        if (matrix[dirc('C5')] == 'box' && matrix[dirc('C6')] == 'box' &&
            matrix[dirc('D5')] == 'box' && matrix[dirc('D6')] == 'box') {
            document.getElementById(dirc('A3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('B6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F4')).style.backgroundColor = "#ff00ff";
        }//A-7-2
        if ((matrix[dirc('D5')] == 'box' && matrix[dirc('D6')] == 'box' &&
            matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box') || (
                matrix[dirc('C3')] == 'box' && matrix[dirc('C4')] == 'box' &&
                matrix[dirc('D3')] == 'box' && matrix[dirc('D4')] == 'box')) {
            document.getElementById(dirc('B4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F5')).style.backgroundColor = "#ff00ff";
        }//A-7-3 A-7-4
    }
}
function B_general() {
    if (matrix[dirc('A1')] == 'sword' && matrix[dirc('A2')] == 'sword' && matrix[dirc('A3')] == 'sword' &&
        matrix[dirc('B1')] == 'sword' && matrix[dirc('B2')] == 'sword' && matrix[dirc('B3')] == 'sword') {
        if ((matrix[dirc('A5')] == 'box' && matrix[dirc('A6')] == 'box' &&
            matrix[dirc('B5')] == 'box' && matrix[dirc('B6')] == 'box') || (
                matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box' &&
                matrix[dirc('F5')] == 'box' && matrix[dirc('F6')] == 'box')) {
            document.getElementById(dirc('C4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F4')).style.backgroundColor = "#ff00ff";
        }//B-1-1 B-1-2
        if ((matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box' &&
            matrix[dirc('F1')] == 'box' && matrix[dirc('F2')] == 'box') || (
                matrix[dirc('E4')] == 'box' && matrix[dirc('E5')] == 'box' &&
                matrix[dirc('F4')] == 'box' && matrix[dirc('F5')] == 'box')) {
            document.getElementById(dirc('B5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D5')).style.backgroundColor = "#ff00ff";
        }//B-1-3 B-1-4
    } if (matrix[dirc('D5')] == 'sword' && matrix[dirc('D6')] == 'sword' &&
        matrix[dirc('E5')] == 'sword' && matrix[dirc('E6')] == 'sword' &&
        matrix[dirc('F5')] == 'sword' && matrix[dirc('F6')] == 'sword') {
        if ((matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box' &&
            matrix[dirc('F1')] == 'box' && matrix[dirc('F2')] == 'box') || (
                matrix[dirc('A2')] == 'box' && matrix[dirc('A3')] == 'box' &&
                matrix[dirc('B2')] == 'box' && matrix[dirc('B3')] == 'box')) {
            document.getElementById(dirc('C4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F4')).style.backgroundColor = "#ff00ff";
        }//B-2-1 B-2-2
        if ((matrix[dirc('D2')] == 'box' && matrix[dirc('D3')] == 'box' &&
            matrix[dirc('E2')] == 'box' && matrix[dirc('E3')] == 'box') || (
                matrix[dirc('A5')] == 'box' && matrix[dirc('A6')] == 'box' &&
                matrix[dirc('B5')] == 'box' && matrix[dirc('B6')] == 'box')) {
            document.getElementById(dirc('A2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('B1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('B3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C6')).style.backgroundColor = "#ff00ff";
        }//B-2-3 B-2-4
    } if (matrix[dirc('E4')] == 'sword' && matrix[dirc('E5')] == 'sword' && matrix[dirc('E6')] == 'sword' &&
        matrix[dirc('F4')] == 'sword' && matrix[dirc('F5')] == 'sword' && matrix[dirc('F6')] == 'sword') {
        if ((matrix[dirc('A5')] == 'box' && matrix[dirc('A6')] == 'box' &&
            matrix[dirc('B5')] == 'box' && matrix[dirc('B6')] == 'box') || (
                matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box' &&
                matrix[dirc('F1')] == 'box' && matrix[dirc('F2')] == 'box')) {
            document.getElementById(dirc('A2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('B1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('B3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C6')).style.backgroundColor = "#ff00ff";
        }//B-3-1 B-3-2
    } if (matrix[dirc('D1')] == 'sword' && matrix[dirc('D2')] == 'sword' &&
        matrix[dirc('E1')] == 'sword' && matrix[dirc('E2')] == 'sword' &&
        matrix[dirc('F1')] == 'sword' && matrix[dirc('F2')] == 'sword') {
        if ((matrix[dirc('A1')] == 'box' && matrix[dirc('A2')] == 'box' &&
            matrix[dirc('B1')] == 'box' && matrix[dirc('B2')] == 'box') || (
                matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box' &&
                matrix[dirc('F5')] == 'box' && matrix[dirc('F6')] == 'box')) {
            document.getElementById(dirc('B5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D5')).style.backgroundColor = "#ff00ff";
        }//B-4-1 B-4-2
        if ((matrix[dirc('B3')] == 'box' && matrix[dirc('B4')] == 'box' &&
            matrix[dirc('C3')] == 'box' && matrix[dirc('C4')] == 'box') || (
                matrix[dirc('D5')] == 'box' && matrix[dirc('D6')] == 'box' &&
                matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box')) {
            document.getElementById(dirc('A3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F6')).style.backgroundColor = "#ff00ff";
        }//B-4-3 B-4-4
    } if (matrix[dirc('D1')] == 'sword' && matrix[dirc('D2')] == 'sword' && matrix[dirc('D3')] == 'sword' &&
        matrix[dirc('E1')] == 'sword' && matrix[dirc('E2')] == 'sword' && matrix[dirc('E3')] == 'sword') {
        if ((matrix[dirc('A1')] == 'box' && matrix[dirc('A2')] == 'box' &&
            matrix[dirc('B1')] == 'box' && matrix[dirc('B2')] == 'box') || (
                matrix[dirc('E4')] == 'box' && matrix[dirc('E5')] == 'box' &&
                matrix[dirc('F4')] == 'box' && matrix[dirc('F5')] == 'box')) {
            document.getElementById(dirc('A3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F6')).style.backgroundColor = "#ff00ff";
        }//B-5-1 B-5-2
    }
}
function C_general() {
    if (matrix[dirc('B5')] == 'sword' && matrix[dirc('B6')] == 'sword' &&
        matrix[dirc('C5')] == 'sword' && matrix[dirc('C6')] == 'sword' &&
        matrix[dirc('D5')] == 'sword' && matrix[dirc('D6')] == 'sword') {
        if ((matrix[dirc('C1')] == 'box' && matrix[dirc('C2')] == 'box' &&
            matrix[dirc('D1')] == 'box' && matrix[dirc('D2')] == 'box') || (
                matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box' &&
                matrix[dirc('F5')] == 'box' && matrix[dirc('F6')] == 'box')) {
            document.getElementById(dirc('A1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F2')).style.backgroundColor = "#ff00ff";
        }//C-1-1 C-1-2
    } if (matrix[dirc('C5')] == 'sword' && matrix[dirc('C6')] == 'sword' &&
        matrix[dirc('D5')] == 'sword' && matrix[dirc('D6')] == 'sword' &&
        matrix[dirc('E5')] == 'sword' && matrix[dirc('E6')] == 'sword') {
        if ((matrix[dirc('C1')] == 'box' && matrix[dirc('C2')] == 'box' &&
            matrix[dirc('D1')] == 'box' && matrix[dirc('D2')] == 'box') || (
                matrix[dirc('D3')] == 'box' && matrix[dirc('D4')] == 'box' &&
                matrix[dirc('E3')] == 'box' && matrix[dirc('E4')] == 'box')) {
            document.getElementById(dirc('B3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F6')).style.backgroundColor = "#ff00ff";
        }//C-2-1 C-2-2
    } if (matrix[dirc('D5')] == 'sword' && matrix[dirc('D6')] == 'sword' &&
        matrix[dirc('E5')] == 'sword' && matrix[dirc('E6')] == 'sword' &&
        matrix[dirc('F5')] == 'sword' && matrix[dirc('F6')] == 'sword') {
        if ((matrix[dirc('A3')] == 'box' && matrix[dirc('A4')] == 'box' &&
            matrix[dirc('B3')] == 'box' && matrix[dirc('B4')] == 'box') || (
                matrix[dirc('C2')] == 'box' && matrix[dirc('C3')] == 'box' &&
                matrix[dirc('D2')] == 'box' && matrix[dirc('D3')] == 'box')) {
            document.getElementById(dirc('B1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('B5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E3')).style.backgroundColor = "#ff00ff";
        }//C-3-1 C-3-2
        if ((matrix[dirc('D3')] == 'box' && matrix[dirc('D4')] == 'box' &&
            matrix[dirc('E3')] == 'box' && matrix[dirc('E4')] == 'box') || (
                matrix[dirc('C1')] == 'box' && matrix[dirc('C2')] == 'box' &&
                matrix[dirc('D1')] == 'box' && matrix[dirc('D2')] == 'box')) {
            document.getElementById(dirc('A2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F1')).style.backgroundColor = "#ff00ff";
        }//C-3-4 C-3-4
    } if (matrix[dirc('D4')] == 'sword' && matrix[dirc('D5')] == 'sword' && matrix[dirc('D6')] == 'sword' &&
        matrix[dirc('E4')] == 'sword' && matrix[dirc('E5')] == 'sword' && matrix[dirc('E6')] == 'sword') {
        if ((matrix[dirc('A3')] == 'box' && matrix[dirc('A4')] == 'box' &&
            matrix[dirc('B3')] == 'box' && matrix[dirc('B4')] == 'box') || (
                matrix[dirc('C1')] == 'box' && matrix[dirc('C2')] == 'box' &&
                matrix[dirc('D1')] == 'box' && matrix[dirc('D2')] == 'box')) {
            document.getElementById(dirc('B1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('B5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E3')).style.backgroundColor = "#ff00ff";
        }//C-4-1 C-4-2
        if ((matrix[dirc('C2')] == 'box' && matrix[dirc('C3')] == 'box' &&
            matrix[dirc('D2')] == 'box' && matrix[dirc('D3')] == 'box') || (
                matrix[dirc('B5')] == 'box' && matrix[dirc('B6')] == 'box' &&
                matrix[dirc('C5')] == 'box' && matrix[dirc('C6')] == 'box')) {
            document.getElementById(dirc('B3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F5')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F6')).style.backgroundColor = "#ff00ff";
        }//C-4-3 C-4-4
    } if (matrix[dirc('D3')] == 'sword' && matrix[dirc('D4')] == 'sword' && matrix[dirc('D5')] == 'sword' &&
        matrix[dirc('E3')] == 'sword' && matrix[dirc('E4')] == 'sword' && matrix[dirc('E5')] == 'sword') {
        if ((matrix[dirc('A3')] == 'box' && matrix[dirc('A4')] == 'box' &&
            matrix[dirc('B3')] == 'box' && matrix[dirc('B4')] == 'box') || (
                matrix[dirc('B5')] == 'box' && matrix[dirc('B6')] == 'box' &&
                matrix[dirc('C5')] == 'box' && matrix[dirc('C6')] == 'box')) {
            document.getElementById(dirc('A2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F1')).style.backgroundColor = "#ff00ff";
        }//C-5-1 C-5-2
    } if (matrix[dirc('C1')] == 'sword' && matrix[dirc('C2')] == 'sword' && matrix[dirc('C3')] == 'sword' &&
        matrix[dirc('D1')] == 'sword' && matrix[dirc('D2')] == 'sword' && matrix[dirc('D3')] == 'sword') {
        if ((matrix[dirc('A3')] == 'box' && matrix[dirc('A4')] == 'box' &&
            matrix[dirc('B3')] == 'box' && matrix[dirc('B4')] == 'box')) {
            document.getElementById(dirc('A1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F2')).style.backgroundColor = "#ff00ff";
        }//C-6-1 C-6-2
    }
}
function D_general() {
    if (matrix[dirc('A3')] == 'sword' && matrix[dirc('A4')] == 'sword' && matrix[dirc('A5')] == 'sword' &&
        matrix[dirc('B3')] == 'sword' && matrix[dirc('B4')] == 'sword' && matrix[dirc('B5')] == 'sword') {
        if ((matrix[dirc('C3')] == 'box' && matrix[dirc('C4')] == 'box' &&
            matrix[dirc('D3')] == 'box' && matrix[dirc('D4')] == 'box') || (
                matrix[dirc('D2')] == 'box' && matrix[dirc('D3')] == 'box' &&
                matrix[dirc('E2')] == 'box' && matrix[dirc('E3')] == 'box')) {
            document.getElementById(dirc('B6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F5')).style.backgroundColor = "#ff00ff";
        }//D-1-1 D-1-2
    } if (matrix[dirc('A4')] == 'sword' && matrix[dirc('A5')] == 'sword' && matrix[dirc('A6')] == 'sword' &&
        matrix[dirc('B4')] == 'sword' && matrix[dirc('B5')] == 'sword' && matrix[dirc('B6')] == 'sword') {
        if ((matrix[dirc('D5')] == 'box' && matrix[dirc('D6')] == 'box' &&
            matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box') || (
                matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box' &&
                matrix[dirc('F1')] == 'box' && matrix[dirc('F2')] == 'box')) {
            document.getElementById(dirc('A1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F6')).style.backgroundColor = "#ff00ff";
        }//D-2-1 D-2-2
    } if (matrix[dirc('A3')] == 'sword' && matrix[dirc('A4')] == 'sword' &&
        matrix[dirc('B3')] == 'sword' && matrix[dirc('B4')] == 'sword' &&
        matrix[dirc('C3')] == 'sword' && matrix[dirc('C4')] == 'sword') {
        if ((matrix[dirc('A5')] == 'box' && matrix[dirc('A6')] == 'box' &&
            matrix[dirc('B5')] == 'box' && matrix[dirc('B6')] == 'box') || (
                matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box' &&
                matrix[dirc('F1')] == 'box' && matrix[dirc('F2')] == 'box')) {
            document.getElementById(dirc('A2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E3')).style.backgroundColor = "#ff00ff";
        }//D-3-1 D-3-2
    } if (matrix[dirc('B3')] == 'sword' && matrix[dirc('B4')] == 'sword' &&
        matrix[dirc('C3')] == 'sword' && matrix[dirc('C4')] == 'sword' &&
        matrix[dirc('D3')] == 'sword' && matrix[dirc('D4')] == 'sword') {
        if (matrix[dirc('E1')] == 'box' && matrix[dirc('E2')] == 'box' &&
            matrix[dirc('F1')] == 'box' && matrix[dirc('F2')] == 'box' || (
                matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box' &&
                matrix[dirc('F5')] == 'box' && matrix[dirc('F6')] == 'box')) {
            document.getElementById(dirc('A3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F4')).style.backgroundColor = "#ff00ff";
        }//D-4-1 D-4-2
    } if (matrix[dirc('D5')] == 'sword' && matrix[dirc('D6')] == 'sword' &&
        matrix[dirc('E5')] == 'sword' && matrix[dirc('E6')] == 'sword' &&
        matrix[dirc('F5')] == 'sword' && matrix[dirc('F6')] == 'sword') {
        if ((matrix[dirc('A3')] == 'box' && matrix[dirc('A4')] == 'box' &&
            matrix[dirc('B3')] == 'box' && matrix[dirc('B4')] == 'box') || (
                matrix[dirc('A5')] == 'box' && matrix[dirc('A6')] == 'box' &&
                matrix[dirc('B5')] == 'box' && matrix[dirc('B6')] == 'box')) {
            document.getElementById(dirc('A2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E3')).style.backgroundColor = "#ff00ff";
        }//D-5-1 D-5-2
    } if (matrix[dirc('C2')] == 'sword' && matrix[dirc('C3')] == 'sword' &&
        matrix[dirc('D2')] == 'sword' && matrix[dirc('D3')] == 'sword' &&
        matrix[dirc('E2')] == 'sword' && matrix[dirc('E3')] == 'sword') {
        if ((matrix[dirc('A3')] == 'box' && matrix[dirc('A4')] == 'box' &&
            matrix[dirc('B3')] == 'box' && matrix[dirc('B4')] == 'box') || (
                matrix[dirc('D5')] == 'box' && matrix[dirc('D6')] == 'box' &&
                matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box')) {
            document.getElementById(dirc('A1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('C4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F6')).style.backgroundColor = "#ff00ff";
        }//D-6-1 D-6-2
    } if (matrix[dirc('C2')] == 'sword' && matrix[dirc('C3')] == 'sword' && matrix[dirc('C4')] == 'sword' &&
        matrix[dirc('D2')] == 'sword' && matrix[dirc('D3')] == 'sword' && matrix[dirc('D4')] == 'sword') {
        if ((matrix[dirc('A3')] == 'box' && matrix[dirc('A4')] == 'box' &&
            matrix[dirc('B3')] == 'box' && matrix[dirc('B4')] == 'box') || (
                matrix[dirc('D5')] == 'box' && matrix[dirc('D6')] == 'box' &&
                matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box')) {
            document.getElementById(dirc('B6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('E1')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F2')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F5')).style.backgroundColor = "#ff00ff";
        }//D-7-1 D-7-2
        if ((matrix[dirc('A5')] == 'box' && matrix[dirc('A6')] == 'box' &&
            matrix[dirc('B5')] == 'box' && matrix[dirc('B6')] == 'box') || (
                matrix[dirc('E5')] == 'box' && matrix[dirc('E6')] == 'box' &&
                matrix[dirc('F5')] == 'box' && matrix[dirc('F6')] == 'box')) {
            document.getElementById(dirc('A3')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('A4')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('D6')).style.backgroundColor = "#ff00ff";
            document.getElementById(dirc('F4')).style.backgroundColor = "#ff00ff";
        }//D-7-3 D-2-4
    }
}
function updata_matrix_increment() {
    step = 0;
    deadcell_num = 0;
    miss_num = 0;
    sword_num = 0;
    box_num = 0;
    fox_num = 0;
    auto_num = 0;
    step_list = [];
    deadcell_list = [];
    var sword_min = 100;
    var box_min = 100;
    var sword_sum = 0;
    var box_sum = 0;
    for (i = 1; i <= 6; i++) {
        for (j = 1; j <= 6; j++) {
            var __auto = !!auto_marks[i * 10 + j];
            if (rgbToHex(document.getElementById(i * 10 + j).style.backgroundColor) == '#9fc5e8') {
                matrix[i * 10 + j] = 'sword';
                sword_num++;
                if (!__auto) { step++; step_list.push((i * 10 + j).toString()); }
                if (i * 10 + j < sword_min) {
                    sword_min = i * 10 + j;
                }
                sword_sum += i * 10 + j;
                document.getElementById(i * 10 + j).style.borderColor = "black";
                document.getElementById(i * 10 + j).style.borderWidth = '1px';
            } else if (rgbToHex(document.getElementById(i * 10 + j).style.backgroundColor) == '#ea9999') {
                matrix[i * 10 + j] = 'box';
                box_num++;
                if (!__auto) { step++; step_list.push((i * 10 + j).toString()); }
                if (i * 10 + j < box_min) {
                    box_min = i * 10 + j;
                }
                box_sum += i * 10 + j;
                document.getElementById(i * 10 + j).style.borderColor = "black";
                document.getElementById(i * 10 + j).style.borderWidth = '1px';
            } else if (document.getElementById(i * 10 + j).style.backgroundColor == 'white') {
                matrix[i * 10 + j] = 'miss';
                if (!__auto) { step++; miss_num++; step_list.push((i * 10 + j).toString()); }
            } else if (rgbToHex(document.getElementById(i * 10 + j).style.backgroundColor) == '#ff00ff') {
                matrix[i * 10 + j] = 'fox';
                if (fox_manual[i * 10 + j]) { fox_num++; }
            } else if (rgbToHex(document.getElementById(i * 10 + j).style.backgroundColor) == '#999999') {
                matrix[i * 10 + j] = 'deadcell';
                deadcell_num++;
                deadcell_list.push((i * 10 + j).toString());
            } else {
                matrix[i * 10 + j] = '';
            }
            if (matrix[i * 10 + j] == '') { delete auto_marks[i * 10 + j]; }
            else if (__auto) { auto_num++; }
            if (matrix[i * 10 + j] != 'fox' && fox_manual[i * 10 + j]) { delete fox_manual[i * 10 + j]; }
            if (auto_marks[i * 10 + j] && matrix[i * 10 + j] != 'sword' && matrix[i * 10 + j] != 'box' && matrix[i * 10 + j] != 'miss') { delete auto_marks[i * 10 + j]; }
        }
    }
    if (deadcell_num == 5) {
        which_list();
        if (now_list == '') {
            commonUtil.message(tr('fixed_err'), 'danger');
        }
    } else {
        now_list = '';
        now_dirc = '';
        now_mod = '';
    }
    increment();
}
/* ===== 宗长反向推：已标的宗长格 → 收窄双剑/宝箱的可能位置 ===== */
var fox_manual = {};       // 玩家手动标的宗长格（目击宗长）
var fox_combo_cache = {};  // 图案名 -> 该图案下规则表里的「双剑 + 宝箱 → 宗长格」组合

function fox_hit(a, b) {
    for (var i = 0; i < a.length; i++) {
        if (b.indexOf(a[i]) >= 0) { return true; }
    }
    return false;
}

function fox_combo_table() {
    if (now_list == '') { return null; }
    var fixed = pattern_map[now_list];
    if (!fixed || deadcell_list.length != 5) { return null; }
    for (var n = 0; n < 5; n++) {
        if (fixed.indexOf(deadcell_list[n]) < 0) { return null; }
    }
    if (fox_combo_cache[now_list]) { return fox_combo_cache[now_list]; }
    var swords = [], boxes = [];
    var h, w, i, j, k, r, c, m, painted, key;
    for (h = 1; h <= 5; h++) {
        for (w = 1; w <= 4; w++) {
            swords.push([h * 10 + w, h * 10 + w + 1, h * 10 + w + 2, h * 10 + w + 10, h * 10 + w + 11, h * 10 + w + 12].map(String));
        }
    }
    for (h = 1; h <= 4; h++) {
        for (w = 1; w <= 5; w++) {
            swords.push([h * 10 + w, h * 10 + w + 1, h * 10 + w + 10, h * 10 + w + 11, h * 10 + w + 20, h * 10 + w + 21].map(String));
        }
    }
    for (h = 1; h <= 5; h++) {
        for (w = 1; w <= 5; w++) {
            boxes.push([h * 10 + w, h * 10 + w + 1, h * 10 + w + 10, h * 10 + w + 11].map(String));
        }
    }
    var saved_matrix = matrix;
    var saved_get = document.getElementById;
    var stubs = {};
    var list = [];
    document.getElementById = function (id) {
        var s = stubs[id];
        if (!s) { s = stubs[id] = { style: { backgroundColor: '' } }; }
        return s;
    };
    try {
        for (i = 0; i < swords.length; i++) {
            for (j = 0; j < boxes.length; j++) {
                if (fox_hit(swords[i], fixed) || fox_hit(boxes[j], fixed) || fox_hit(swords[i], boxes[j])) { continue; }
                m = {};
                for (r = 1; r <= 6; r++) {
                    for (c = 1; c <= 6; c++) { m[(r * 10 + c).toString()] = ''; }
                }
                for (k = 0; k < fixed.length; k++) { m[fixed[k]] = 'deadcell'; }
                for (k = 0; k < swords[i].length; k++) { m[swords[i][k]] = 'sword'; }
                for (k = 0; k < boxes[j].length; k++) { m[boxes[j][k]] = 'box'; }
                matrix = m;
                for (key in stubs) { stubs[key].style.backgroundColor = ''; }
                if (now_mod == 'A') { A_general(); }
                else if (now_mod == 'B') { B_general(); }
                else if (now_mod == 'C') { C_general(); }
                else if (now_mod == 'D') { D_general(); }
                painted = [];
                for (key in stubs) {
                    if (stubs[key].style.backgroundColor == '#ff00ff') { painted.push(key); }
                }
                if (painted.length) {
                    list.push({ sword: swords[i], box: boxes[j], fox: painted });
                }
            }
        }
    } finally {
        document.getElementById = saved_get;
        matrix = saved_matrix;
    }
    fox_combo_cache[now_list] = list;
    return list;
}

function fox_combo_fits(combo) {
    var n = 0, i, m;
    for (i = 0; i < combo.sword.length; i++) {
        m = matrix[combo.sword[i]];
        if (m == 'deadcell' || m == 'miss' || m == 'box' || m == 'fox') { return false; }
        if (m == 'sword') { n++; }
    }
    if (n != sword_num) { return false; }
    n = 0;
    for (i = 0; i < combo.box.length; i++) {
        m = matrix[combo.box[i]];
        if (m == 'deadcell' || m == 'miss' || m == 'sword' || m == 'fox') { return false; }
        if (m == 'box') { n++; }
    }
    return n == box_num;
}

var fox_marks = [];      // 当前生效的手动宗长格

function fox_narrow() {
    fox_marks = [];
    var r, c, i, j, id;
    for (r = 1; r <= 6; r++) {
        for (c = 1; c <= 6; c++) {
            id = (r * 10 + c).toString();
            if (fox_manual[id] && matrix[id] == 'fox') { fox_marks.push(id); }
        }
    }
    if (fox_marks.length == 0) { fox_possible_update(null); return; }
    var table = fox_combo_table();
    if (!table) { fox_possible_update(null); return; }
    var hit_list = [];
    for (i = 0; i < table.length; i++) {
        var ok = true;
        for (j = 0; j < fox_marks.length; j++) {
            if (table[i].fox.indexOf(fox_marks[j]) < 0) { ok = false; break; }
        }
        if (ok) { hit_list.push(table[i]); }
    }
    if (hit_list.length == 0) {
        commonUtil.message(tr('no_fox_here'), 'danger');
        fox_possible_update(null);
        return;
    }
    var keep = [];
    for (i = 0; i < hit_list.length; i++) {
        if (fox_combo_fits(hit_list[i])) { keep.push(hit_list[i]); }
    }
    if (keep.length == 0) { fox_possible_update(null); return; }
    var sw = [], bx = [];
    for (i = 0; i < keep.length; i++) {
        for (j = 0; j < keep[i].sword.length; j++) {
            if (sw.indexOf(keep[i].sword[j]) < 0) { sw.push(keep[i].sword[j]); }
        }
        for (j = 0; j < keep[i].box.length; j++) {
            if (bx.indexOf(keep[i].box[j]) < 0) { bx.push(keep[i].box[j]); }
        }
    }
    sword_condition = sword_condition.filter(function (x) { return sw.indexOf(x) >= 0; });
    box_condition = box_condition.filter(function (x) { return bx.indexOf(x) >= 0; });
    fox_possible_update(keep);
}
/* ===== 自动翻开必定空白的格子（工具推出来的格子不占步数） ===== */
var msg_quiet = false;  // 内部重算候选时静默，避免同一次点击重复提示
var auto_marks = {};   // 工具自动标的格子（自动补全 / 自动翻开），不占步数
var auto_num = 0;      // 当前自动标的格子数

var fox_overlay = {};   // 可能是空格也可能是宗长的格子（只改显示，不进 matrix）

function fox_pairs() {
    var i, j, k, h, w;
    var swords = [], boxes = [];
    for (h = 1; h <= 5; h++) {
        for (w = 1; w <= 4; w++) {
            var st = [h * 10 + w, h * 10 + w + 1, h * 10 + w + 2, h * 10 + w + 10, h * 10 + w + 11, h * 10 + w + 12];
            if (shape_valid(st, 'sword', false)) { swords.push(st); }
        }
    }
    for (h = 1; h <= 4; h++) {
        for (w = 1; w <= 5; w++) {
            var sv = [h * 10 + w, h * 10 + w + 1, h * 10 + w + 10, h * 10 + w + 11, h * 10 + w + 20, h * 10 + w + 21];
            if (shape_valid(sv, 'sword', false)) { swords.push(sv); }
        }
    }
    for (h = 1; h <= 5; h++) {
        for (w = 1; w <= 5; w++) {
            var bl = [h * 10 + w, h * 10 + w + 1, h * 10 + w + 10, h * 10 + w + 11];
            if (shape_valid(bl, 'box', false)) { boxes.push(bl); }
        }
    }
    // 双剑 / 宝箱可能位置：至少参与一组互不重叠的摆法
    var possible = {}, possibleSword = {}, possibleBox = {};
    var pairs = 0;
    for (i = 0; i < swords.length; i++) {
        for (j = 0; j < boxes.length; j++) {
            var overlap = false;
            for (k = 0; k < swords[i].length; k++) {
                if (boxes[j].indexOf(swords[i][k]) >= 0) { overlap = true; break; }
            }
            if (overlap) { continue; }
            pairs++;
            for (k = 0; k < swords[i].length; k++) {
                var sc = swords[i][k].toString();
                possible[sc] = true; possibleSword[sc] = true;
            }
            for (k = 0; k < boxes[j].length; k++) {
                var bc = boxes[j][k].toString();
                possible[bc] = true; possibleBox[bc] = true;
            }
        }
    }
    if (pairs == 0) { return null; }
    return { possible: possible, sword: possibleSword, box: possibleBox };
}

function fox_scan() {
    if (now_list == '') { return null; }
    var table = fox_combo_table();
    if (!table) { return null; }
    var pairs = fox_pairs();
    if (!pairs) { return null; }
    // 宗长可能位置：只认和当前标记对得上的规则组合
    var fox_cells = {};
    var fit = 0;
    for (var i = 0; i < table.length; i++) {
        if (fox_combo_fits(table[i])) {
            fit++;
            for (var j = 0; j < table[i].fox.length; j++) { fox_cells[table[i].fox[j]] = true; }
        }
    }
    // 没有命中的组合 = 当前摆法没有宗长数据（这局不会有宗长）：仍要返回扫描结果（宗长集合为空），否则必定空白算不出来、已翻开的空格还会被撤回
    if (fit == 0) { return { possible: pairs.possible, sword: pairs.sword, box: pairs.box, fox: {} }; }
    return { possible: pairs.possible, sword: pairs.sword, box: pairs.box, fox: fox_cells };
}

function fox_must_empty() {
    var scan = fox_scan();
    if (!scan) { return []; }
    var must = [], r, c, id;
    for (r = 1; r <= 6; r++) {
        for (c = 1; c <= 6; c++) {
            id = (r * 10 + c).toString();
            if (matrix[id] != '') { continue; }
            if (scan.possible[id] || scan.fox[id]) { continue; }
            must.push(id);
        }
    }
    return must;
}

function fox_overlay_update() {
    fox_overlay = {};
    var scan = fox_scan();
    if (!scan) { return; }
    var r, c, id;
    for (r = 1; r <= 6; r++) {
        for (c = 1; c <= 6; c++) {
            id = (r * 10 + c).toString();
            if (matrix[id] != '') { continue; }
            if (scan.possible[id]) { continue; }
            if (!scan.fox[id]) { continue; }
            fox_overlay[id] = true;
        }
    }
}

function fox_auto_flip() {
    var flipped = false;
    for (var round = 0; round < 36; round++) {
        var must = fox_must_empty();
        if (must.length == 0) { break; }
        for (var i = 0; i < must.length; i++) {
            document.getElementById(must[i]).style.backgroundColor = 'white';
            auto_marks[must[i]] = true;
        }
        flipped = true;
        updata_matrix_increment();
    }
    return flipped;
}
function find_condition() {
    updata_matrix_increment();
    var validation = true;
    var sword_all = [];
    var sword_tran = [];
    var sword_vert = [];
    var sword_count = 0;
    sword_condition = [];
    box_condition = [];
    for (h = 1; h <= 5; h++) {
        for (w = 1; w <= 4; w++) {
            sword_tran.push(h * 10 + w + 0);
            sword_tran.push(h * 10 + w + 1);
            sword_tran.push(h * 10 + w + 2);
            sword_tran.push(h * 10 + w + 10);
            sword_tran.push(h * 10 + w + 11);
            sword_tran.push(h * 10 + w + 12);
            for (i = 0; i < sword_tran.length; i++) {
                if (matrix[sword_tran[i]] == 'deadcell' || matrix[sword_tran[i]] == 'miss' || matrix[sword_tran[i]] == 'box' || matrix[sword_tran[i]] == 'fox') {
                    validation = false;
                }
                if (matrix[sword_tran[i]] == 'sword') {
                    sword_count++;
                }
            } if (sword_count != sword_num) {
                validation = false;
            }
            if (validation) {
                sword_all.push(sword_tran);
            } validation = true; sword_tran = []; sword_count = 0;
        }
    }
    for (h = 1; h <= 4; h++) {
        for (w = 1; w <= 5; w++) {
            sword_vert.push(h * 10 + w + 0);
            sword_vert.push(h * 10 + w + 1);
            sword_vert.push(h * 10 + w + 10);
            sword_vert.push(h * 10 + w + 11);
            sword_vert.push(h * 10 + w + 20);
            sword_vert.push(h * 10 + w + 21);
            for (i = 0; i < sword_vert.length; i++) {
                if (matrix[sword_vert[i]] == 'deadcell' || matrix[sword_vert[i]] == 'miss' || matrix[sword_vert[i]] == 'box' || matrix[sword_vert[i]] == 'fox') {
                    validation = false;
                }
                if (matrix[sword_vert[i]] == 'sword') {
                    sword_count++;
                }
            } if (sword_count != sword_num) {
                validation = false;
            }
            if (validation) {
                sword_all.push(sword_vert);
            } validation = true; sword_vert = []; sword_count = 0;
        }
    }
    for (i = 0; i < sword_all.length; i++) {
        for (j = 0; j < sword_all[i].length; j++) {
            sword_condition.push(sword_all[i][j].toString());
        }
    }
    for (var i = 0; i < sword_condition.length; i++) {
        for (var j = i + 1; j < sword_condition.length; j++) {
            if (sword_condition[i] == sword_condition[j]) {
                sword_condition.splice(j, 1);
                j--;
            }
        }
    }
    var box_all = [];
    var box_li = [];
    var box_count = 0;
    for (h = 1; h <= 5; h++) {
        for (w = 1; w <= 5; w++) {
            box_li.push(h * 10 + w + 0);
            box_li.push(h * 10 + w + 1);
            box_li.push(h * 10 + w + 10);
            box_li.push(h * 10 + w + 11);
            for (i = 0; i < box_li.length; i++) {
                if (matrix[box_li[i]] == 'deadcell' || matrix[box_li[i]] == 'miss' || matrix[box_li[i]] == 'sword' || matrix[box_li[i]] == 'fox') {
                    validation = false;
                }
                if (sword_condition.includes(box_li[i].toString())) {
                    validation = false;
                }
                if (matrix[box_li[i]] == 'box') {
                    box_count++;
                }
            } if (box_count != box_num) {
                validation = false;
            }
            if (validation) {
                box_all.push(box_li);
            } validation = true; box_li = []; box_count = 0;
        }
    }
    for (i = 0; i < box_all.length; i++) {
        for (j = 0; j < box_all[i].length; j++) {
            box_condition.push(box_all[i][j].toString());
        }
    }
    for (var i = 0; i < box_condition.length; i++) {
        for (var j = i + 1; j < box_condition.length; j++) {
            if (box_condition[i] == box_condition[j]) {
                box_condition.splice(j, 1);
                j--;
            }
        }
    }
    fox_narrow();
}
function art_clear(kind) {
    var cells = art_cells[kind];
    if (cells.length == 0) { return; }
    var els = [];
    for (var i = 0; i < cells.length; i++) {
        var el = document.getElementById(cells[i]);
        el.classList.add('noanim');
        el.classList.remove('art');
        el.style.removeProperty('--art');
        el.style.removeProperty('--art-size');
        el.style.removeProperty('--art-pos');
        el.style.removeProperty('--d');
        els.push(el);
    }
    cells.length = 0;
    art_key[kind] = '';
    requestAnimationFrame(function () {
        for (var i = 0; i < els.length; i++) { els[i].classList.remove('noanim'); }
    });
}
function art_apply(kind, ids) {
    var key = kind + ids.slice().sort().join(',');
    if (key == art_key[kind]) { return; }
    art_clear(kind);
    art_key[kind] = key;
    var r0 = 9, c0 = 9, r1 = 0, c1 = 0, i;
    for (i = 0; i < ids.length; i++) {
        var r = +ids[i].charAt(0), c = +ids[i].charAt(1);
        if (r < r0) { r0 = r; }
        if (r > r1) { r1 = r; }
        if (c < c0) { c0 = c; }
        if (c > c1) { c1 = c; }
    }
    var w = c1 - c0 + 1;
    var prefix = kind == 'box' ? 'box' : (w == 3 ? 'sh' : 'sv');
    var order = [];
    for (i = 0; i < ids.length; i++) {
        order.push({ id: ids[i], idx: (+ids[i].charAt(0) - r0) * w + (+ids[i].charAt(1) - c0) + 1 });
    }
    order.sort(function (a, b) { return a.idx - b.idx; });
    for (i = 0; i < order.length; i++) {
        var el = document.getElementById(order[i].id);
        el.classList.remove('noanim');
        el.style.setProperty('--art', 'url(img/' + prefix + order[i].idx + '.webp)');
        el.style.setProperty('--d', (i * 40) + 'ms');
        el.classList.add('art');
        art_cells[kind].push(order[i].id);
    }
}
function art_sync() {
    var sword_done = sword_condition.length == 6;
    var box_done = box_settled() && (box_num > 0 || sword_done);
    for (var i = 1; i <= 6; i++) {
        for (var j = 1; j <= 6; j++) {
            var id = (i * 10 + j).toString();
            var el = document.getElementById(id);
            var bg = el.style.backgroundColor;
            var hex = rgbToHex(bg);
            var st = hex == '#9fc5e8' ? 'sword' : (hex == '#ea9999' ? 'box' : (bg == 'white' ? 'miss' : (hex == '#ff00ff' ? 'fox' : (hex == '#999999' ? 'deadcell' : ''))));
            if (st != '' && fox_overlay[id]) { delete fox_overlay[id]; }
            var tile = st == 'deadcell' ? 'stone' : (st == 'miss' ? 'empty' : (st == 'fox' ? 'fox' : 'cover'));
            if (st == '' && fox_overlay[id]) { tile = 'foxempty'; }
            var tint = 'transparent';
            if (st == 'sword' && !sword_done) { tint = 'rgba(159,197,232,.55)'; }
            else if (st == 'box' && !box_done) { tint = 'rgba(234,153,153,.55)'; }
            var t = 'url(img/' + tile + '.webp)';
            if (el.style.getPropertyValue('--tile') != t) { el.style.setProperty('--tile', t); }
            if (el.style.getPropertyValue('--tint') != tint) { el.style.setProperty('--tint', tint); }
            var is_fox = st == 'fox';
            if (is_fox != el.classList.contains('is-fox')) { el.classList.toggle('is-fox', is_fox); }
        }
    }
}
function tip_sync() {
    for (var i = 1; i <= 6; i++) {
        for (var j = 1; j <= 6; j++) {
            var el = document.getElementById(i * 10 + j);
            var c = el.style.borderColor || '';
            var gl = 'transparent', b = '0', s = '0', both = false;
            if (c.indexOf('0, 123, 255') >= 0) { gl = 'rgba(0,123,255,.9)'; b = '0.8'; s = '0.2'; }
            else if (c.indexOf('224, 106, 106') >= 0) { gl = 'rgba(224,106,106,.9)'; b = '0.8'; s = '0.2'; }
            else if (c.indexOf('105, 95, 235') >= 0) { both = true; }   // 粉蓝渐变圈：整圈（外沿实、向内淡出的半透明晕）都交给 .is-both::after
            else if (c.indexOf('255, 255, 0') >= 0) { gl = 'rgba(74,222,128,1)'; b = '0.8'; s = '0.2'; }   // 推荐格：标记色仍是黄色（边框色被 !important 盖掉），视觉上用绿色
            if (el.style.getPropertyValue('--gl') != gl) { el.style.setProperty('--gl', gl); }
            if (both != el.classList.contains('is-both')) { el.classList.toggle('is-both', both); }
            if (el.style.getPropertyValue('--gl-b') != b) { el.style.setProperty('--gl-b', b); }
            if (el.style.getPropertyValue('--gl-s') != s) { el.style.setProperty('--gl-s', s); }
        }
    }
}
function tip_ok(id) {
    return matrix[id] == '' && !fox_overlay[id];
}
function tip_yellow(id) {
    if (matrix[id] != '' || fox_overlay[id]) { return; }   // 已标过、或叠加态（空格或宗长）不推荐去赌
    var el = document.getElementById(id);
    el.style.borderColor = '#ffff00';
    el.style.borderWidth = '2px';
}
function ring_paint() {
    var rp = fox_possible;
    if (!rp) { return; }
    var placing_box = mode_value == 'box' && box_num > 0 && box_num < 4 && !box_settled();   // 正在摆宝箱（位置还没确定）：先不画双剑圈，皆可的格子只画粉圈
    var useSword = sword_condition.length != 6 && !placing_box;
    var boxPainted = box_settled() && sword_condition.length == 6;
    var useBox = !boxPainted && !(box_settled() && box_num > 0);
    if (!useSword && !useBox) { return; }
    for (var i = 1; i <= 6; i++) {
        for (var j = 1; j <= 6; j++) {
            var id = (i * 10 + j).toString();
            var sw = useSword && !!rp.sword[id];
            var bx = useBox && !!rp.box[id];
            if (!sw && !bx) { continue; }
            if (matrix[id] != '') { continue; }   // 已标过的格子不画光圈
            var el = document.getElementById(id);
            var bc = (el.style.borderColor || '').replace(/\s+/g, '');
            if (bc.indexOf('255,255,0') >= 0 || bc.indexOf('#ffff00') >= 0) { continue; }   // 黄色推荐格不让光圈盖掉
            el.style.borderColor = (sw && bx) ? 'rgba(105,95,235,.6)' : (sw ? 'rgba(0,123,255,.55)' : 'rgba(224,106,106,.55)');
            el.style.borderWidth = '1px';
        }
    }
}
function is_ring_color(c) {
    // 浏览器把边框色归一成带空格的 rgba()，测试桩里是原始写法，两种都认
    c = (c || '').replace(/\s+/g, '');
    return c.indexOf('0,123,255') >= 0 || c.indexOf('224,106,106') >= 0 || c.indexOf('105,95,235') >= 0;
}
function ring_repaint() {
    // 模式切换会改光圈口径（摆宝箱时不画双剑圈）：只重画光圈，不动黄色推荐
    var any = false, i, j, el;
    for (i = 1; i <= 6; i++) {
        for (j = 1; j <= 6; j++) {
            if (is_ring_color(document.getElementById(i * 10 + j).style.borderColor)) { any = true; }
        }
    }
    if (!any) { return; }
    if (!fox_possible || !(step > 0 || fox_marks.length > 0)) { return; }   // 重画不了就保持现状，别把光圈清掉
    for (i = 1; i <= 6; i++) {
        for (j = 1; j <= 6; j++) {
            el = document.getElementById(i * 10 + j);
            if (is_ring_color(el.style.borderColor)) {
                el.style.borderColor = 'black';
                el.style.borderWidth = '1px';
            }
        }
    }
    ring_paint();
    if (step > 0 && step_list[step - 1]) {
        document.getElementById(step_list[step - 1]).style.borderColor = 'black';
        document.getElementById(step_list[step - 1]).style.borderWidth = '1px';
    }
    tip_sync();
}
function fox_paint_safe(fn) {
    // 规则画出的宗长格不盖掉玩家已标的固定位 / 双剑 / 宝箱；手动标的空格允许被宗长结果覆盖
    var saved = [];
    for (var i = 1; i <= 6; i++) {
        for (var j = 1; j <= 6; j++) {
            var id = (i * 10 + j).toString();
            var manual_miss = matrix[id] == 'miss' && !auto_marks[id];
            if (matrix[id] != '' && matrix[id] != 'fox' && !manual_miss) {
                saved.push({ id: id, bg: document.getElementById(id).style.backgroundColor });
            }
        }
    }
    fn();
    for (var k = 0; k < saved.length; k++) {
        document.getElementById(saved[k].id).style.backgroundColor = saved[k].bg;
    }
}
function auto_fill() {
    // 双剑 / 宝箱位置确定时直接标上，返回这次有没有新标格子
    var painted = false;
    var i, el;
    if (sword_condition.length == 6) {
        for (i = 0; i < sword_condition.length; i++) {
            el = document.getElementById(sword_condition[i]);
            if (rgbToHex(el.style.backgroundColor) != '#9fc5e8') { auto_marks[sword_condition[i]] = true; painted = true; }
            el.style.backgroundColor = '#9fc5e8';
        }
    }
    if (box_settled() && sword_condition.length == 6) {
        var bc = box_cells();
        for (i = 0; i < bc.length; i++) {
            el = document.getElementById(bc[i]);
            if (rgbToHex(el.style.backgroundColor) != '#ea9999') { auto_marks[bc[i]] = true; painted = true; }
            el.style.backgroundColor = '#ea9999';
        }
    }
    return painted;
}
function auto_reconcile() {
    // 自动标的格子如果已经不成立就撤回：翻开的空格不再是必定空白、补全的双剑/宝箱位置不再确定
    var ids = Object.keys(auto_marks);
    var i, id, changed = false, opened = {};
    // 临时把自动翻开的空格当成未标，算一遍「如果没翻开」时哪些格子仍不可能是双剑 / 宝箱 / 宗长
    for (i = 0; i < ids.length; i++) {
        id = ids[i];
        if (matrix[id] == 'miss') { opened[id] = true; matrix[id] = ''; }
    }
    var scan = fox_scan();
    for (i = 0; i < ids.length; i++) {
        id = ids[i];
        if (opened[id]) { matrix[id] = 'miss'; }
    }
    for (i = 0; i < ids.length; i++) {
        id = ids[i];
        if (matrix[id] != 'miss') { continue; }
        if (!scan || scan.possible[id] || scan.fox[id]) {
            document.getElementById(id).style.backgroundColor = 'black';
            delete auto_marks[id];
            changed = true;
        }
    }
    if (sword_condition.length != 6) {
        for (i = 0; i < ids.length; i++) {
            id = ids[i];
            if (auto_marks[id] && matrix[id] == 'sword') {
                document.getElementById(id).style.backgroundColor = 'black';
                delete auto_marks[id];
                changed = true;
            }
        }
    }
    if (!box_settled()) {
        for (i = 0; i < ids.length; i++) {
            id = ids[i];
            if (auto_marks[id] && matrix[id] == 'box') {
                document.getElementById(id).style.backgroundColor = 'black';
                delete auto_marks[id];
                changed = true;
            }
        }
    }
    if (changed) { updata_matrix_increment(); }
    return changed;
}
function find_condition_quiet() {
    var saved = msg_quiet;
    msg_quiet = true;
    find_condition();
    msg_quiet = saved;
}
function speculate() {
    find_condition();
    // 翻开 / 撤回要循环到稳定：撤回之后可能又有格子变成必定空白（之前被别的自动空格挡着）
    for (var pre = 0; pre < 8; pre++) {
        var pre_changed = false;
        if (fox_auto_flip()) { find_condition_quiet(); pre_changed = true; }
        if (auto_reconcile()) { find_condition_quiet(); pre_changed = true; }
        if (!pre_changed) { break; }
    }
    fox_overlay_update();
    validate_marks();
    if (sword_condition.length == 6) { art_apply('sword', sword_condition); } else { art_clear('sword'); }
    if (box_settled() && (box_num > 0 || sword_condition.length == 6)) { art_apply('box', box_cells()); } else { art_clear('box'); }
    var show_rings = step > 0 || fox_marks.length > 0;   // 刚选完固定点、还没有任何标记时不显示蓝/粉光圈
    if (step > 0 || auto_num > 0 || (fox_marks.length > 0 && now_list != '')) {
        clear_all_tip();
        auto_fill();
        updata_matrix_increment();
        // 补全和翻开互相影响（补全让更多格子变成必定空白，翻开又可能让位置确定），循环到收敛
        for (var pass = 0; pass < 8; pass++) {
            var changed = false;
            if (fox_auto_flip()) { find_condition_quiet(); changed = true; }
            if (auto_reconcile()) { find_condition_quiet(); changed = true; }
            if (auto_fill()) { updata_matrix_increment(); find_condition_quiet(); changed = true; }
            if (!changed) { break; }
        }
        if (sword_condition.length == 6) { art_apply('sword', sword_condition); } else { art_clear('sword'); }
        if (box_settled() && (box_num > 0 || sword_condition.length == 6)) { art_apply('box', box_cells()); } else { art_clear('box'); }
        fox_overlay_update();
        if (show_rings) { ring_paint(); }
        if (step > 0) {
            document.getElementById(step_list[step - 1]).style.borderColor = "black";
            document.getElementById(step_list[step - 1]).style.borderWidth = '1px';
        }
        
        // 自动填充后的模式切换（宗长结果显示后不切换）
        if (step < 10) {
            if (mode_value == 'sword' && sword_num == 6) {
                mode_update('box');
            } else if (mode_value == 'box' && box_num == 4) {
                mode_update('sword');
            }
        }
    }
    if (now_mod == 'A') {
        if (fox_ready()) { fox_paint_safe(A_general); }
        else {
            if (tip_ok(dirc('D5'))) {
                tip_yellow(dirc('D5'));
            }
            else if (tip_ok(dirc('E1')) && tip_ok(dirc('E2'))) {
                tip_yellow(dirc('E1'));
                tip_yellow(dirc('E2'));
            }
        }

    }
    else if (now_mod == 'B') {
        if (fox_ready()) { fox_paint_safe(B_general); }
        else {
            if (tip_ok(dirc('E2'))) { tip_yellow(dirc('E2')); }
            if (tip_ok(dirc('E5'))) { tip_yellow(dirc('E5')); }
        }
    }
    else if (now_mod == 'C') {
        if (fox_ready()) { fox_paint_safe(C_general); }
        else {
            if (tip_ok(dirc('D5'))) { tip_yellow(dirc('D5')); }
            else if (tip_ok(dirc('B3'))) { tip_yellow(dirc('B3')); }
        }
    }
    else if (now_mod == 'D') {
        if (fox_ready()) { fox_paint_safe(D_general); }
        else {
            if (tip_ok(dirc('B4'))) { tip_yellow(dirc('B4')); }
            else if (matrix[dirc('B4')] == 'box') { tip_yellow(dirc('C2')); }
            else if (matrix[dirc('B4')] == 'miss') { tip_yellow(dirc('D3')); }
            else if (tip_ok(dirc('E5')) && tip_ok(dirc('E6'))) {
                tip_yellow(dirc('E5'));
                tip_yellow(dirc('E6'));
            }
        }
    }
    updata_matrix_increment();
    art_sync();
    tip_sync();
}
function clear_all_tip() {
    for (i = 1; i <= 6; i++) {
        for (j = 1; j <= 6; j++) {
            document.getElementById(i * 10 + j).style.borderColor = "black";
            document.getElementById(i * 10 + j).style.borderWidth = '1px';
        }
    }
}
function clear_fox() {
    for (i = 1; i < 7; i++) {
        for (j = 1; j < 7; j++) {
            if (rgbToHex(document.getElementById(i * 10 + j).style.backgroundColor) == '#ff00ff') {
                document.getElementById(i * 10 + j).style.backgroundColor = "black";
            }
        }
    }
}
function reset() {
    var __snap = state_snapshot();
    art_clear('sword');
    art_clear('box');
    mode_value = 'deadcell';
    step = 0;
    deadcell_num = 0;
    miss_num = 0;
    sword_num = 0;
    box_num = 0;
    fox_num = 0;
    auto_num = 0;
    fox_manual = {};
    auto_marks = {};
    fox_overlay = {};
    now_list = '';
    now_dirc = '';
    now_mod = '';
    deadcell_list = [];
    step_list = [];
    sword_condition = [];
    box_condition = [];
    matrix = {
        '11': '', '12': '', '13': '', '14': '', '15': '', '16': '',
        '21': '', '22': '', '23': '', '24': '', '25': '', '26': '',
        '31': '', '32': '', '33': '', '34': '', '35': '', '36': '',
        '41': '', '42': '', '43': '', '44': '', '45': '', '46': '',
        '51': '', '52': '', '53': '', '54': '', '55': '', '56': '',
        '61': '', '62': '', '63': '', '64': '', '65': '', '66': '',
    }
    for (i = 1; i < 7; i++) {
        for (j = 1; j < 7; j++) {
            document.getElementById(i * 10 + j).style.backgroundColor = "black";
            document.getElementById(i * 10 + j).style.borderColor = "black";
            document.getElementById(i * 10 + j).style.borderWidth = '1px';
        }
    }
    var progressBar_step = document.getElementById('progress-step');
    progressBar_step.style.width = 0 + '%';
    progressBar_step.innerText = '';
    var progressBar_deadcell = document.getElementById('progress-deadcell');
    progressBar_deadcell.style.width = 0 + '%';
    progressBar_deadcell.innerText = '';
    find_condition();   // 重置后把候选重算一遍，避免候选停在空数组
    increment();        // 进度要读重算后的候选，顺序不能反
    mode_update(mode_value);
    art_sync();
    tip_sync();
    if (!state_same(__snap)) { push_history(__snap); }
}
/* ===== 重做（退回上一步）/ 固定位补全 / 标记合法性校验 ===== */
var pattern_map = {
    'A_u': A_u, 'A_r': A_r, 'A_d': A_d, 'A_l': A_l,
    'B_u': B_u, 'B_r': B_r, 'B_d': B_d, 'B_l': B_l,
    'C_u': C_u, 'C_r': C_r, 'C_d': C_d, 'C_l': C_l,
    'D_u': D_u, 'D_r': D_r, 'D_d': D_d, 'D_l': D_l
};
var history_stack = [];

function state_snapshot() {
    var snap = { mode: mode_value, cells: {}, fox: {}, auto: {} };
    for (var i = 1; i <= 6; i++) {
        for (var j = 1; j <= 6; j++) {
            var el = document.getElementById(i * 10 + j);
            snap.cells[i * 10 + j] = { bg: el.style.backgroundColor, bc: el.style.borderColor, bw: el.style.borderWidth };
        }
    }
    for (var k in fox_manual) { snap.fox[k] = true; }
    for (var k2 in auto_marks) { snap.auto[k2] = true; }
    return snap;
}

function state_same(snap) {
    if (snap.mode != mode_value) { return false; }
    for (var id in snap.cells) {
        if (document.getElementById(id).style.backgroundColor != snap.cells[id].bg) { return false; }
    }
    for (var k1 in snap.auto) { if (!auto_marks[k1]) { return false; } }
    for (var k2 in auto_marks) { if (!snap.auto[k2]) { return false; } }
    for (var k3 in snap.fox) { if (!fox_manual[k3]) { return false; } }
    for (var k4 in fox_manual) { if (!snap.fox[k4]) { return false; } }
    return true;
}

function push_history(snap) {
    history_stack.push(snap);
    if (history_stack.length > 200) { history_stack.shift(); }
}

function undo_step() {
    if (history_stack.length == 0) { commonUtil.message(tr('no_undo'), 'warning'); return; }
    var snap = history_stack.pop();
    var m = snap.mode;
    for (var id in snap.cells) {
        var el = document.getElementById(id);
        el.style.backgroundColor = snap.cells[id].bg;
        el.style.borderColor = snap.cells[id].bc;
        el.style.borderWidth = snap.cells[id].bw;
    }
    mode_value = m;
    fox_manual = {};
    for (var k in snap.fox) { fox_manual[k] = true; }
    auto_marks = {};
    for (var k2 in snap.auto) { auto_marks[k2] = true; }
    clear_all_tip();
    speculate();
    mode_update(m);
}

function Livelistening(id) {
    var snap = state_snapshot();
    Livelistening_core(id);
    if (!state_same(snap)) { push_history(snap); }
}

function fixed_candidates(marks) {
    var res = [];
    for (var key in pattern_map) {
        var list = pattern_map[key];
        var ok = true;
        for (var i = 0; i < marks.length; i++) {
            if (list.indexOf(marks[i]) < 0) { ok = false; break; }
        }
        if (ok) { res.push(key); }
    }
    return res;
}

function try_complete_fixed(extra) {
    var marks = deadcell_list.slice();
    if (extra && marks.indexOf(extra) < 0) { marks.push(extra); }
    var cands = fixed_candidates(marks);
    if (cands.length == 0) {
        commonUtil.message(tr('not_fixed'), 'danger');
        return;
    }
    if (cands.length > 1) {
        commonUtil.message(tr('more_cands').replace('{n}', cands.length), 'warning');
        return;
    }
    var list = pattern_map[cands[0]];
    var filled = 0;
    for (var i = 0; i < list.length; i++) {
        var el = document.getElementById(list[i]);
        if (rgbToHex(el.style.backgroundColor) != '#999999') {
            el.style.backgroundColor = '#999999';
            filled++;
        }
    }
    if (filled > 0) {
        mode_update('sword');
    }
}

function shape_valid(cells, kind, skipMiss) {
    var count = 0;
    for (var i = 0; i < cells.length; i++) {
        var m = matrix[cells[i]];
        if (m == 'deadcell' || m == 'fox') { return false; }
        if (m == 'miss' && !skipMiss) { return false; }
        if (kind == 'sword' && m == 'box') { return false; }
        if (kind == 'box' && m == 'sword') { return false; }
        if (m == kind) { count++; }
    }
    return count == (kind == 'sword' ? sword_num : box_num);
}

function sword_possible(skipMiss) {
    var st = [];
    for (var h = 1; h <= 5; h++) {
        for (var w = 1; w <= 4; w++) {
            st = [h * 10 + w, h * 10 + w + 1, h * 10 + w + 2, h * 10 + w + 10, h * 10 + w + 11, h * 10 + w + 12];
            if (shape_valid(st, 'sword', skipMiss)) { return true; }
        }
    }
    for (var h2 = 1; h2 <= 4; h2++) {
        for (var w2 = 1; w2 <= 5; w2++) {
            st = [h2 * 10 + w2, h2 * 10 + w2 + 1, h2 * 10 + w2 + 10, h2 * 10 + w2 + 11, h2 * 10 + w2 + 20, h2 * 10 + w2 + 21];
            if (shape_valid(st, 'sword', skipMiss)) { return true; }
        }
    }
    return false;
}

function box_possible(skipMiss) {
    var bl = [];
    for (var h = 1; h <= 5; h++) {
        for (var w = 1; w <= 5; w++) {
            bl = [h * 10 + w, h * 10 + w + 1, h * 10 + w + 10, h * 10 + w + 11];
            if (shape_valid(bl, 'box', skipMiss)) { return true; }
        }
    }
    return false;
}

function validate_marks() {
    if (!sword_possible(false)) {
        if (sword_num > 0) {
            commonUtil.message(tr('sword_shape'), 'danger');
        } else if (miss_num > 0 && sword_possible(true)) {
            commonUtil.message(tr('miss_blocks_sword'), 'danger');
        } else {
            commonUtil.message(tr('sword_no_fit'), 'danger');
        }
        return;
    }
    if (!box_possible(false)) {
        if (box_num > 0) {
            commonUtil.message(tr('box_shape'), 'danger');
        } else if (miss_num > 0 && box_possible(true)) {
            commonUtil.message(tr('miss_blocks_box'), 'danger');
        } else {
            commonUtil.message(tr('box_no_fit'), 'danger');
        }
    }
}

function Livelistening_core(id) {
    updata_matrix_increment();
    // 如果点击的格子已经有颜色（非空），直接清除这个格子
    if (matrix[id] !== '') {
        let cleared_type = matrix[id];
        document.getElementById(id).style.backgroundColor = "black";
        delete auto_marks[id];
        if (cleared_type == 'deadcell') {
            mode_update('deadcell');
        } else if (cleared_type == 'sword') {
            mode_update('sword');
        } else if (cleared_type == 'box') {
            mode_update('box');
        } else if (cleared_type == 'miss') {
            mode_update('miss');
        } else if (cleared_type == 'fox') {
            delete fox_manual[id];
            mode_update('fox');
        }
        clear_all_tip();
        speculate();
        return;
    }
    if (mode_value == 'deadcell') {
        if (deadcell_num < 5) {
            document.getElementById(id).style.backgroundColor = "#999999";
            if (deadcell_num + 1 == 5) {
                mode_update('sword');
            } else {
                try_complete_fixed(id);
            }
        } else { commonUtil.message(tr('fixed_max'), 'danger'); }
    }
    else if (mode_value == 'sword') {
        if (step < 10 && sword_num < 6) {
            document.getElementById(id).style.backgroundColor = "#9fc5e8";
            if (sword_num + 1 == 6) {
                mode_update('box');
            }
        } else {
            if (step == 10) { commonUtil.message(tr('no_moves'), 'danger'); }
            else { commonUtil.message(tr('sword_max'), 'danger'); }
        } if (deadcell_num < 5) { commonUtil.message(tr('pick_fixed'), 'warning'); }
    }
    else if (mode_value == 'box') {
        if (step < 10 && box_num < 4) {
            document.getElementById(id).style.backgroundColor = "#ea9999";
            if (box_num + 1 == 4) {
                mode_update('sword');
            }
        } else {
            if (step == 10) { commonUtil.message(tr('no_moves'), 'danger'); }
            else { commonUtil.message(tr('box_max'), 'danger'); }
        } if (deadcell_num < 5) { commonUtil.message(tr('pick_fixed'), 'warning'); }
    }
    else if (mode_value == 'miss') {
        if (step < 10) {
            document.getElementById(id).style.backgroundColor = "white";
            // 10 步正好够标完双剑 6 格 + 宝箱 4 格；标了空格就凑不齐
            // 位置已确定的部分不用玩家再标（和进度条同一口径）
            var sword_need = sword_condition.length == 6 ? 0 : 6 - sword_num;
            var box_need = box_settled() ? 0 : 4 - box_num;
            if (10 - (step + 1) < sword_need + box_need) {
                commonUtil.message(tr('miss_warn'), 'warning');
            }
        } else { commonUtil.message(tr('no_moves'), 'danger'); }
        if (deadcell_num < 5) { commonUtil.message(tr('pick_fixed'), 'warning'); }
    } else if (mode_value == 'fox') {
        if (step < 10 && fox_num < 1) {
            document.getElementById(id).style.backgroundColor = "#ff00ff";
            fox_manual[id] = true;
        } else {
            if (step == 10) { commonUtil.message(tr('no_moves'), 'danger'); }
            else { commonUtil.message(tr('fox_max'), 'danger'); }
        } if (deadcell_num < 5) { commonUtil.message(tr('pick_fixed'), 'warning'); }
    }
    clear_all_tip();
    speculate();
}
['stone', 'cover', 'empty', 'fox', 'foxempty', 'box1', 'box2', 'box3', 'box4', 'sh1', 'sh2', 'sh3', 'sh4', 'sh5', 'sh6', 'sv1', 'sv2', 'sv3', 'sv4', 'sv5', 'sv6'].forEach(function (n) { new Image().src = 'img/' + n + '.webp'; });
document.addEventListener('DOMContentLoaded', function () {
    art_sync();
    mode_update('deadcell');
    increment();
    var row = document.getElementById('modespacer').parentElement;
    var group = document.createElement('div');
    group.id = 'modegroup';
    row.insertBefore(group, document.getElementById('deadcell_col'));
    ['deadcell_col', 'sword_col', 'box_col', 'miss_col', 'fox_col'].forEach(function (id) {
        group.appendChild(document.getElementById(id));
    });
    var wrap = document.getElementById('resetwrap');
    if (wrap) { row.appendChild(wrap); }
});

/* ===== 画中画（Document Picture-in-Picture）：把棋盘列搬进置顶小窗 ===== */
var pip_doc = null, pip_col = null, pip_home = null, pip_next = null;

function pip_supported() {
    return !!(window.documentPictureInPicture && window.isSecureContext);
}

function pip_lookup_patch() {
    if (document.__pipLookup) { return; }
    var orig = document.getElementById.bind(document);
    document.getElementById = function (id) {
        return orig(id) || (pip_doc ? pip_doc.getElementById(id) : null);
    };
    document.__pipLookup = true;
}

function pip_bind(el) {
    var code = el.getAttribute('onclick');
    el.removeAttribute('onclick');
    if (code == 'Livelistening(id)') {
        el.addEventListener('click', function () { Livelistening(el.id); });
    } else if (code == 'mode_update(this.value)') {
        el.addEventListener('click', function () { mode_update(el.value); });
    } else if (code == 'reset()') {
        el.addEventListener('click', function () { reset(); });
    } else if (code == 'undo_step()') {
        el.addEventListener('click', function () { undo_step(); });
    } else {
        el.setAttribute('onclick', code);
    }
}

function pip_btn_sync() {
    var b = document.getElementById('pipbtn');
    if (b) { b.textContent = documentPictureInPicture.window ? tr('pip_close') : tr('pip_open'); }
}

function pip_close() {
    if (pip_col && pip_home) { pip_home.insertBefore(pip_col, pip_next); }
    pip_col = null; pip_home = null; pip_next = null; pip_doc = null;
    window.__pipDoc = null;
    art_sync();
    tip_sync();
    var __pipBtn = document.getElementById('pipbtn');
    if (__pipBtn) { __pipBtn.textContent = tr('pip_open'); }
}

function pip_toggle() {
    if (!pip_supported()) { return; }
    if (documentPictureInPicture.window) { documentPictureInPicture.window.close(); return; }
    var col = document.querySelector('.col-lg.g-1');
    if (!col) { return; }
    documentPictureInPicture.requestWindow({ width: 400, height: 540 }).then(function (win) {
        var d = win.document;
        d.title = tr('app_title');
        var base = d.createElement('base');
        base.href = document.baseURI;
        d.head.appendChild(base);
        Array.prototype.forEach.call(document.querySelectorAll('head link[rel="stylesheet"]'), function (l) {
            var c = d.createElement('link');
            c.rel = 'stylesheet';
            c.href = l.href;
            d.head.appendChild(c);
        });
        var st = d.createElement('style');
        st.textContent = ':root{--board:max(320px,min(calc(100vw - 16px),calc(100vh - 176px),640px))}body{margin:0;padding:8px;min-width:336px;min-height:440px;background:#000;overflow:auto}.col-lg.g-1{width:var(--board);max-width:none;margin:0 auto}.pip-bar{height:66px;line-height:66px;padding:0 14px;margin:-8px -8px 8px;background:#111114;border-bottom:1px solid #232329;color:#ececf1;font-size:15px;font-weight:600;letter-spacing:.04em;white-space:nowrap;overflow:hidden}#msgbox{top:4px;right:8px;width:min(360px,calc(100vw - 16px))}.msg{padding:9px 12px;font-size:13px}';
        d.head.appendChild(st);
        var bar = d.createElement('div');
        bar.className = 'pip-bar';
        bar.textContent = tr('app_title');
        d.body.insertBefore(bar, d.body.firstChild);
        col.querySelectorAll('[onclick]').forEach(pip_bind);
        pip_doc = d;
        window.__pipDoc = d;
        pip_lookup_patch();
        pip_home = col.parentNode;
        pip_next = col.nextSibling;
        pip_col = col;
        d.body.appendChild(col);
        win.addEventListener('pagehide', pip_close);
        pip_btn_sync();
    }).catch(function (e) {
        commonUtil.message(tr('pip_fail') + e.name, 'danger');
    });
}

document.addEventListener('DOMContentLoaded', function () {
    var b = document.getElementById('pipbtn');
    if (!b) { return; }
    if (!pip_supported()) { b.hidden = true; return; }
    b.hidden = false;
    b.addEventListener('click', pip_toggle);
    pip_btn_sync();
});