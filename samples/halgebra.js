//const nerdamer = require("../tools/nerdamer/nerdamer.core");

function HideColumnIndex0() {
    var $el = $(this);
    var $cell = $el.closest('th,td');
    var $table = $cell.closest('table');

    if ($el.hasClass('hide-col0')) {
        var colIndex = $cell[0].cellIndex + 1;
        $table.find("tbody tr, thead tr")
            .children(":nth-child(" + colIndex + ")")
            .removeClass('hide-col0')
    } else {
        var colIndex = $cell[0].cellIndex + 1;
        $table.find("tbody tr, thead tr")
            .children(":nth-child(" + colIndex + ")")
            .addClass('hide-col0');
    };
};

$(document).on('click', '.hide-column0', HideColumnIndex0);

var curr_v = [];
var curr_txt = "0";
var store_sign = 1;
var wfejlec = "";
var nofejlec = false;
var storefej = "";
var tempstoreback = "";
var wertekkel = false;
var ansmode = false;
var windx = 1;
var colorvar = 0;


function toggleTableRow_det2() {
    const next = $('#detTable tr:nth(1)');
    next.toggle("blind", 200);
};

function closeTableRow_det2() {
    const next = $('#detTable tr:nth(1)');
    next.hide("blind", 150);
};

/* const shouth2zetabtn = "<table width='100%' id='detTable' style='cursor:pointer;background-color:transparent;width: fit-content;'><tr class='parent'><td style='padding:0 50px 0 10px;border: 1px solid #999;border-radius: 10px;display: inline-block;' onclick='toggleTableRow_det2()'>...<span id='ddcimke' style='margin-left:20px;'></span></td></tr><tr class='child' style='display: none;'><td><div style='border-top: 1px solid #c4c4c4;padding:3px 0 5px 0;width: 100%;'><button id='shouth2zetabtn'  onclick='shouth2zeta();'> &rightarrow;&nbsp;&zeta;(...)</button><div class='setregtok'><label for='onlyPari'>Pari</label><input type='checkbox' name='onlyPari' id='onlyPari' style='height:20px;width:20px;vertical-align:middle;margin-right:10px;'><label for='tdern' style='vertical-align:middle;margin-right:3px;'>t(sec)</label><input type='number' id='tdern' value='4' min='0' step='0.1' name='tdern' style='width:50px;margin-right:10px;vertical-align: middle;'></div></div><div class='setregtok' style='border-top: 1px solid #c4c4c4;padding-top: 3px;width: 100%;padding-bottom: 3px;'><button id='shouthregbtn' onclick='shouthReg();'>reg( )</button><label>reg<sup>10</sup><sub><span class='shstlabel'>⧢</span></sub></label><label class='switch' style='bottom:2px;margin:0 6px 0 4px;'><input id='zetaregsht' type='checkbox'><span class='slider round'></span></label><label style='margin-right:20px;'>reg<sup>10</sup><sub><span class='shstlabel'>∗</span></sub></label></div><div style='border-top: 1px solid #c4c4c4;padding-top: 3px;padding-bottom:3px;width: 100%'><button id='shouth2vecbtn' onclick='shouth2vec();'> &rightarrow;&nbsp;(3,2...)</button><button id='kimutatasbtn' onclick='shouthKimutatas();'>&#x25A4;</button><button id='shouthbtnreg' onclick='shouth2reg();' style='padding: 1px 3px 6px 4px;'>( )<sup>reg</sup></button></div></td></tr></table>" */


var zetareg = false;
var reghely = "stuffle";

var Store = {};
Store.v1 = [];
Store.v2 = [];
Store.txt1 = "";
Store.txt2 = "";
Store.fej1 = "";
Store.fej2 = "";
Store.state1 = {};
Store.state2 = {};
Store.L = 2;
Store.n = 0;

function resetStore() {
    const n = document.getElementById("nstore").value * 1;
    Store = {};
    for (var i = 1; i <= n; i++) {
        Store["v" + i] = [];
        Store["txt" + i] = "";
        Store["fej" + i] = "";
        Store["state" + i] = {};
    };
    Store.L = n;
    Store.n = 0;
    updLstore();
    if ($("#shoutstore").css("display") == "block") {
        closeStore();
        $('#storetglbtn').trigger('click');
    };
};

function trimStore() {
    const N = Store.n * 1;
    const n = document.getElementById("nstore").value * 1;
    if (n < N) {
        for (var i = n + 1; i < N + 1; i++) {
            delete Store["v" + i];
            delete Store["txt" + i];
            delete Store["fej" + i];
            delete Store["state" + i];
        }
        Store.n = n;
    } else if (n > N) {
        for (var i = N + 1; i < n + 1; i++) {
            Store["v" + i] = [];
            Store["txt" + i] = "";
            Store["fej" + i] = "";
            Store["state" + i] = {};
        }
    }
    Store.L = n;
    if (n > 2)
        $("#setsign").removeClass("dumb");
    else
        $("#setsign").addClass("dumb");
    updLstore();
    const opened = $("#shoutstore").css("display") == "block";
    closeStore();
    if (opened)
        $('#storetglbtn').trigger('click');
};

function updLstore() {
    const n = Store.n;
    const L = Store.L;
    document.getElementById("lstore").innerHTML = n + " / " + L;
    if (n == 0) {
        $('#storebackbtn').addClass('dumb');
        $('#storeinbtn').removeClass('dumb');
    } else if (n == L && L > 2) {
        $('#storeinbtn').addClass('dumb');
    } else if (n > 0) {
        $('#storeinbtn,#storebackbtn').removeClass('dumb');
    };
};

function undoStore() {
    const n = Store.n * 1;
    Store["v" + n] = [];
    Store["txt" + n] = "";
    Store["fej" + n] = "";
    Store["state" + n] = {};
    updOpenedStore();
    if (n > 0)
        Store.n--;
    updLstore();
    $('.lastviewer[data-view=' + n + ']').html('').addClass('dumb');
    $('.storeback[data-back=' + n + ']').addClass('dumb');
};

function storeUpdindx(indx) {
    $('#pzoutr,#tarnyil').remove();
    $('#shoutstore .lastviewer.lastbe').removeClass('lastbe');
    $('#shoutstore .lastprebtn.lastbe').removeClass('lastbe');
    //shtuffleW();
    Store["v" + indx] = [...curr_v];
    Store["txt" + indx] = curr_txt;
    Store["fej" + indx] = storefej;
    Store["state" + indx] = makeParamObj();

    $('.lastviewer[data-view=' + indx + ']').html(Store["txt" + indx]);
    $('.lastprebtn:nth(' + (indx - 1) + ')').html((Store["fej" + indx] + "<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button><input type='checkbox' class='tarcheckbox' onchange='settarcel(this);'/>") || "&#x2205;");
    $('.lastprebtn:nth(' + (indx - 1) + ')').after('<span id="tarnyil">◀</span>');
    $('#shoutstore .lastviewer:nth(' + (indx - 1) + ')').addClass('lastbe');
    var w = []
    var txt = "";
    for (var j = 1; j <= Store.n; j++)
        w.push(Store["v" + j])
    w = strList_Ov(_.flatten(w));
    if (document.getElementById("xymonom").checked)
        txt += formazxyMonom(w);
    else
        txt += formazxyV(w, true, true);
    $('#lastprev').html(txt);
    $('button.store2w1,button.store2w2').on('click', function(e) { e.stopPropagation(); });
    $('input.tarcheckbox').on('click input', function(e) { e.stopPropagation(); });
    lasttarcel = tarcel;
    tarcel = 0;
    $('#tarcelkij').removeClass('shown').html(tarcel);
    $('#shouth').addClass('villbgdark');
    setTimeout(() => { $('#shouth').removeClass('villbgdark') }, 500);
    const kij = $('.lastviewer[data-view=' + indx + ']');
    kij.addClass('villbgdark');
    setTimeout(() => { kij.removeClass('villbgdark'); }, 500);
    if (lasttarcel > 0) {
        setTimeout(() => { $('#shoutstore .lastprebtn:nth(' + (lasttarcel - 1) + ')').addClass('lastbe'); }, 20);
    };
    updLstore();
};

function updOpenedStore() {
    if ($("#shoutstore").css("display") == "block") {
        var n = Store.n * 1;
        var L = Store.L * 1;
        const stxt = Store["txt" + n];
        if (stxt.length > 0) {
            $('.lastviewer[data-view=' + n + ']').html(stxt).removeClass('dumb');
            $('.storeback[data-back=' + n + ']').removeClass('dumb');
        };
        if (L == 2) {
            $('.lastviewer[data-view="2"]').html(Store.txt2);
            $('.lastviewer[data-view="1"]').html(Store.txt1);
            $('.lastprebtn:nth(1)').html((Store.fej2 + "<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button><input type='checkbox' class='tarcheckbox' onchange='settarcel(this);'/>") || "&#x2205;");
            $('.lastprebtn:nth(0)').html((Store.fej1 + "<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button><input type='checkbox' class='tarcheckbox' onchange='settarcel(this);'/>") || "&#x2205;");
            var w = strList_Ov(_.flatten([Store.v1, Store.v2.map(y => [Fraction(y[0]).mul(Fraction(-1)), y[1]])]));
            if (document.getElementById("xymonom").checked)
                txt += formazxyMonom(w);
            else
                txt += formazxyV(w, true, true);
            txt = txt.replace("undefined", "")
            $('#lastprev').html(txt);
        } else {
            $('.lastprebtn:nth(' + (n - 1) + ')').html((Store["fej" + n] + "<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button><input type='checkbox' class='tarcheckbox' onchange='settarcel(this);'/>") || "&#x2205;");
            var w = []
            var txt = "";
            for (var j = 1; j <= n; j++)
                w.push(Store["v" + j])
            w = strList_Ov(_.flatten(w));
            if (document.getElementById("xymonom").checked)
                txt += formazxyMonom(w);
            else
                txt += formazxyV(w, true, true);
            $('#lastprev').html(txt);
        };
        $('button.store2w1,button.store2w2').on('click', function(e) { e.stopPropagation(); });
        $('input.tarcheckbox').on('click input', function(e) { e.stopPropagation(); });
    };
};

var tarcel = 0;
var lasttarcel = 0;

function settarcel(e) {
    $('input.tarcheckbox.act').attr('checked', false);
    $('input.tarcheckbox.act').removeClass('act');
    if (e.checked) {
        $(e).addClass('act');
        tarcel = $(e).parent().prev().attr('data-back');
        $('#tarcelkij').addClass('shown').html(tarcel);
        $("#storeinbtn").removeClass('dumb');
    } else {
        $(e).removeClass('act');
        tarcel = 0;
        $('#tarcelkij').removeClass('shown').html(tarcel);
    }
};

function shiftStore() {
    //$(btn).removeClass('dumb');
    $('#shoutstore .clickedw').removeClass('clickedw');
    if (tarcel == 0) {
        const L = Store.L * 1;
        const n = Store.n * 1;
        if (L == 2) {
            /* Store.v1 = [...Store.v2];
            Store.v2 = [...curr_v];
            Store.txt1 = Store.txt2;
            Store.txt2 = curr_txt;
            Store.fej1 = Store.fej2;
            Store.fej2 = storefej; */
            Store.v2 = [...Store.v1];
            Store.v1 = [...curr_v];
            Store.txt2 = Store.txt1;
            Store.txt1 = curr_txt;
            Store.fej2 = Store.fej1;
            Store.fej1 = storefej;
            Store.state2 = {...Store.state1 };
            Store.state1 = makeParamObj();
            if (n < L)
                Store.n++;
            updOpenedStore();
            $('#shouth').addClass('villbgdark');
            setTimeout(() => {
                $('#shouth').removeClass('villbgdark');
            }, 300);
        } else if (n == L) {
            return;
        } else if (n < L) {
            Store["v" + (n + 1)] = [...curr_v];
            Store["txt" + (n + 1)] = curr_txt;
            Store["fej" + (n + 1)] = storefej;
            Store["state" + (n + 1)] = makeParamObj();
            Store.n++;
            updOpenedStore();
            $('#shouth').addClass('villbgdark');
            setTimeout(() => { $('#shouth').removeClass('villbgdark') }, 300);
        };
        $('#pzoutr,#tarnyil').remove();
        $('#shoutstore .lastviewer.lastbe').removeClass('lastbe');
        $('#shoutstore .lastprebtn.lastbe').removeClass('lastbe');
        lasttarcel = n + 1;
        tarcel = 0;
        if (lasttarcel > 0) {
            $('.lastprebtn:nth(' + (lasttarcel - 1) + ')').after('<span id="tarnyil">◀</span>');
            $('#shoutstore .lastviewer:nth(' + lasttarcel + ')').addClass('lastbe');
        }
        updLstore();
    } else
        storeUpdindx(tarcel);
};

function inStore(v, txt) {
    if (Store.L == 2 || store_sign == 1) {
        curr_v = [...v];
        curr_txt = txt;
    } else {
        curr_v = [...v.map(y => [Fraction(y[0]).mul(Fraction(-1)), y[1]])];
        curr_txt = "<span class='negstore'> − (</span>" + txt + "<span class='negstore'>)</span>";
    }
};

function storeSign(e) {
    store_sign = -1 * store_sign;
    if (store_sign == -1) {
        e.innerHTML = "-";
        e.style.backgroundColor = "#f2b9b9";
    } else {
        e.innerHTML = "+";
        e.style.backgroundColor = "";
    }
};

function storeTglAll(elem) {
    const state = elem.innerText == 'Hide All';
    if (state) {
        $('#shoutstore .lastviewer.shown').removeClass('shown');
        $('#lastprev.shown').removeClass('shown');
        elem.innerText = "Show All";
    } else {
        $('#shoutstore .lastviewer').addClass('shown');
        $('#lastprev.shown').addClass('shown');
        elem.innerText = "Hide All";
    };
};

function tglStore(e) {
    const sto = $("#shoutstore");
    const L = Store.L;
    const opened = sto.css("display");
    var txt = "";
    if (opened == "block") {
        sto.html("").css("display", "none");
        $(e).html("&#128448;");
        return;
    } else if (L == 2) {
        $(e).html("&#128449;");
        var stxt1 = Store.txt1;
        var stxt2 = Store.txt2;
        var dumb1 = " dumb";
        var dumb2 = " dumb";
        if (stxt1.length > 0)
            dumb1 = "";
        if (stxt2.length > 0)
            dumb2 = "";
        txt += "<span class='storeback" + dumb1 + "' onclick='storeBack(this);' data-back='1'>A legutóbbi (<b>1</b>)</span> <span class='lastprebtn' onclick='tglLast(" + 1 + ");'>" + (Store.fej1 || "&#x2205;") + "<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button><input type='checkbox' class='tarcheckbox' onchange='settarcel(this);'/></span><br/><div class='lastviewer shown' data-view='1'>" + (stxt1 || "()") + "</div><span class='storeback" + dumb2 + "' onclick='storeBack(this);' data-back='2'>és az azt megelöző (<b>2</b>)</span><span class='lastprebtn' onclick='tglLast(" + 2 + ");'>" + (Store.fej2 || "&#x2205;") + "<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button><input type='checkbox' class='tarcheckbox' onchange='settarcel(this);'/></span><br/><div class='lastviewer shown' data-view='2'>" + (stxt2 || "()") + "</div><br/> két kimenet különbsége: <span class='lastprebtn' style='background-color: #ffcbcb;' onclick='tglLastPrev();'>(<b>1</b>) - (<b>2</b>)<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button></span><div id='lastprev' class='shown'>";
        var w = strList_Ov(_.flatten([Store.v1, Store.v2.map(y => [Fraction(y[0]).mul(Fraction(-1)), y[1]])]));
    } else if (L > 2) {
        $(e).html("&#128449;");
        txt += "A legutóbbi " + L + " kimenet<button  class='showpre1' style='margin-left:20px;margin-bottom:10px;background-color:#ae8404;' onclick='storeTglAll(this);'>Hide All</button><br/>"
        for (var i = 1; i <= L; i++) {
            var stxt = Store["txt" + i];
            var dumb = " dumb";
            if (stxt.length > 0)
                dumb = "";
            txt += "<span class='storeback" + dumb + "' onclick='storeBack(this);' data-back=" + i + ">Kimenet (" + (i - 1 - L) + ")</span><span class='lastprebtn' onclick='tglLast(" + i + ");'>" + (Store["fej" + i] || "&#x2205;") + "<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button><input type='checkbox' class='tarcheckbox' onchange='settarcel(this);'/></span><br/><div class='lastviewer shown " + dumb + "' data-view='" + i + "'>" + (stxt || "()") + "</div>";
        };
        txt += "összege: <span class='lastprebtn' style='background-color: #ffcbcb;' onclick='tglLastPrev();'>&sum;<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button></span><div id='lastprev' class='shown'>"
        var w = []
        for (var j = 1; j <= L; j++)
            w.push(Store["v" + j])
        w = strList_Ov(_.flatten(w));
    };
    if (document.getElementById("xymonom").checked)
        txt += formazxyMonom(w);
    else
        txt += formazxyV(w, true, true);
    txt += "<div>";
    sto.css("display", "block");
    sto.html(txt);
    $('button.store2w1,button.store2w2').on('click', function(e) { e.stopPropagation(); });
    $('input.tarcheckbox').on('click input', function(e) { e.stopPropagation(); });
    if (lasttarcel > 0) {
        $('.lastprebtn:nth(' + (lasttarcel - 1) + ')').after('<span id="tarnyil">◀</span>');
        $('#shoutstore .lastviewer:nth(' + lasttarcel + ')').addClass('lastbe');
    }
};

function closeStore() {
    $("#shoutstore").html("").css("display", "none");
    $("#storetglbtn").html("&#128448;");
};

function tglLast(i) {
    $('.lastviewer[data-view=' + i + ']').toggleClass('shown');
};

function tglLastPrev() {
    $('#lastprev').toggleClass('shown');
};

function setFejlec(elem) {
    nofejlec = elem.checked;
};

function setOutputFontH(v) {
    var elem = document.getElementById("shouth");
    var elem1 = document.getElementById("shoutstore");
    elem.style.fontSize = v + 'px';
    elem1.style.fontSize = v + 'px';
};

function setResetForm(v) {
    resetWithForm = v;
};

function settblw(v) {
    $('#regtbl tr:first-child td').css('min-width', v + 'em');
};

function setpenttblw(v) {
    $('#setpenttbl  td:not(.fixw)').css({ 'min-width': (40 * v) + 'px', 'height': (28 * v) + 'px' });
};

// algebra of Q(x,y) = h
var regw = "w1";
var regvalt = "alap";
var derivkell = false;
var resetWithForm = true;

var w1conj = false;
var w1inv = false;
var dw1fok = 0;
var dw1conj = false;
var dw1inv = false;
var dw1fakt = false;
var dw1fakte = false;
var w1coeff = Fraction(1);

var w2conj = false;
var w2inv = false;
var dw2fok = 0;
var dw2conj = false;
var dw2inv = false;
var dw2fakt = false;
var dw2fakte = false;
var w2coeff = Fraction(1);

var outconj = false;
var outinv = false;
var doutfok = 0;
var doutconj = false;
var doutinv = false;
var doutfakt = false;
var doutfakte = false;
var woutcoeff = Fraction(1);

function kiszamitfp(id) { //fparse alapon
    const fObj = new Formula(document.getElementById(id).value);
    return Fraction(fObj.evaluate());
};

function setWform(b) {
    wertekkel = b;
    changeParam();
};

function derivSet(e) {
    diffact = e.value;
    document.getElementById("dern").value = "1";
    document.getElementById("derc").value = "0";
}

function derivSelect(e, n, c) {
    difffok = n;
    diffc = c;
    $("#derntok").addClass("dumb");
    $("#derctok").addClass("dumb");
    if (e == "dn") {
        var diff = "dn";
        diffact = "dn";
    } else if (e == "dcn") {
        var diff = "dcn";
        diffact = "dcn";
    } else if (e == "Dn") {
        var diff = "Dn";
        diffact = "Dn";
    } else if (e == "den") {
        var diff = "den";
        diffact = "den";
    } else {
        var diff = e.value;
        diffbzj = "";
        diffjzj = "";
    }

    if (diff == "none") {
        $("#setdX").val("1").trigger("change");
        $("#setdY").val("1").trigger("change");
        diffact = "user";
        diffused = "&Delta;"
    } else if (diff == "mienk") {
        diffact = "mienk";
        $("#setdX").val("xx").trigger("change");
        $("#setdY").val("xy").trigger("change");
        diffused = "&part;"
    } else if (diff == "d") {
        diffact = "d";
        $("#setdX").val("xy").trigger("change");
        $("#setdY").val("yy").trigger("change");
        diffused = "d"
    } else if (diff == "dh") {
        diffact = "dh";
        $("#setdX").val("0").trigger("change");
        $("#setdY").val("xy+yy").trigger("change");
        diffused = "&delta;<sub>h</sub>";
        diffbzj = "(";
        diffjzj = ")";
    } else if (diff == "D") {
        diffact = "D";
        $("#setdX").val("xx").trigger("change");
        $("#setdY").val("0").trigger("change");
        diffused = "D";
    } else if (diff == "Dn") {
        diffused = "D<sub>" + n + "</sub>";
        diffbzj = "(";
        diffjzj = ")";
        $("#derntok").removeClass("dumb");
        const dxy = xyDn(n);
        $("#setdX").val("0").trigger("change");
        $("#setdY").val(dxy).trigger("change");
    } else if (diff == "den") {
        diffused = "&delta;<sub>" + n + "</sub>";
        diffbzj = "(";
        diffjzj = ")";
        $("#derntok").removeClass("dumb");
        const dxy = xyden(n);
        $("#setdX").val("0").trigger("change");
        $("#setdY").val(dxy).trigger("change");
    } else if (diff == "dn") {
        diffused = "&part;<sub>" + n + "</sub>";
        diffbzj = "(";
        diffjzj = ")";
        $("#derntok").removeClass("dumb");
        const dxy = xydn(n);
        $("#setdX").val(dxy).trigger("change");
        $("#setdY").val("-" + dxy.replaceAll("+", "-")).trigger("change");
    } else if (diff == "dcn") {
        diffused = "&part;<sub style='vertical-align: -0.4em;'>" + n + "</sub><sup style='margin-left:-0.4em;vertical-align: 0.6em;'>(" + c + ")</sup>";
        diffbzj = "(";
        diffjzj = ")";
        $("#derntok").removeClass("dumb");
        $("#derctok").removeClass("dumb");
        const dxy = xydn(1);
        $("#setdX").val(dxy).trigger("change");
        $("#setdY").val("-" + dxy.replaceAll("+", "-")).trigger("change");
    }
    $('.diffkijelzo').html(diffused);
    $('.diffbzj').html(diffbzj);
    $('.diffjzj').html(diffjzj);
};

function tglshouth(elem) {
    $('#shouth').toggleClass('hide');
    if (elem.innerText == "Show")
        elem.innerText = "Hide";
    else
        elem.innerText = "Show";
};

function par2tort(id) { //fparse alapon
    var elem = document.getElementById(id);
    var expr = elem.value;
    expr = expr.replace(/(\d+)C(\d+)/g, "combinations($1,$2)");
    var ertek = math.evaluate(expr);
    if (ertek != 1)
        $(elem).parent().addClass('notone');
    else
        $(elem).parent().removeClass('notone');
    return Fraction(ertek);
};

function setMuvelet(indx) {
    $('#shH #cshstselecttarto .jtoggler-btn-wrapper').removeClass('is-active');
    $('#shH #cshstselecttarto .jtoggler-control').removeClass('is-fully-active');
    if (indx * 1 != 1)
        $('#shH #cshstselecttarto .jtoggler-control').addClass('is-fully-active');
    $('#shH #cshstselecttarto .jtoggler-btn-wrapper:nth(' + indx + ')').addClass('is-active');
    //$('#shH #cshstselecttarto .jtoggler-btn-wrapper:nth(' + indx + ') input.jtoggler-radio').trigger('change');
};


function setParams() {
    w1conj = document.getElementById("w1conj").checked;
    w1inv = document.getElementById("w1inv").checked;
    dw1 = document.getElementById("dw1fok");
    dw1fok = dw1.value * 1;
    dw1conj = document.getElementById("dw1conj").checked;
    dw1inv = document.getElementById("dw1inv").checked;
    dw1fakt = document.getElementById("dw1fakt").checked;
    dw1fakte = document.getElementById("dw1fakte").checked;
    w1coeff = par2tort("w1coeff");

    w2conj = document.getElementById("w2conj").checked;
    w2inv = document.getElementById("w2inv").checked;
    dw2 = document.getElementById("dw2fok");
    dw2fok = dw2.value * 1;
    dw2conj = document.getElementById("dw2conj").checked;
    dw2inv = document.getElementById("dw2inv").checked;
    dw2fakt = document.getElementById("dw2fakt").checked;
    dw2fakte = document.getElementById("dw2fakte").checked;
    w2coeff = par2tort("w2coeff");

    outconj = document.getElementById("outconj").checked;
    outinv = document.getElementById("outinv").checked;
    dwout = document.getElementById("doutfok");
    doutfok = dwout.value * 1;
    doutconj = document.getElementById("doutconj").checked;
    doutinv = document.getElementById("doutinv").checked;
    doutfakt = document.getElementById("doutfakt").checked;
    doutfakte = document.getElementById("doutfakte").checked;
    woutcoeff = par2tort("woutcoeff");

    if (dw1fok != 0)
        $(dw1).parent().addClass('notone');
    else
        $(dw1).parent().removeClass('notone');

    if (dw2fok != 0)
        $(dw2).parent().addClass('notone');
    else
        $(dw2).parent().removeClass('notone');

    if (doutfok != 0)
        $(dwout).parent().addClass('notone');
    else
        $(dwout).parent().removeClass('notone');
};

function coeffalarm() {

}

function changeParam() {
    setParams();
    if (!ansmode)
        shtuffleW();
    else {
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        document.getElementById("wform").outerHTML = wfejlec;
        $("#storeinbtn").addClass('dumb');
        $('#wform').nextAll().css("opacity", "0.3");
        const txt = $('#wform').html().split("→")[0].slice(0, -40).replace("w1tok", "").replace("w2tok", "").replace("w1w2tok", "");
        $('#answ1').html(txt);
    };
};

function makeParamObj() {
    var pobj = {};
    pobj.w1conj = w1conj;
    pobj.w1inv = w1inv;
    pobj.dw1fok = dw1fok;
    pobj.dw1conj = dw1conj;
    pobj.dw1inv = dw1inv;
    pobj.dw1fakt = dw1fakt;
    pobj.dw1fakte = dw1fakte;
    pobj.w1coeff = w1coeff;

    pobj.w2conj = w2conj;
    pobj.w2inv = w2inv;
    pobj.dw2fok = dw2fok;
    pobj.dw2conj = dw2conj;
    pobj.dw2inv = dw2inv;
    pobj.dw2fakt = dw2fakt;
    pobj.dw2fakte = dw2fakte;
    pobj.w2coeff = w2coeff;

    pobj.outconj = outconj;
    pobj.outinv = outinv;
    pobj.doutfok = doutfok;
    pobj.doutconj = doutconj;
    pobj.doutinv = doutinv;
    pobj.doutfakt = doutfakt;
    pobj.doutfakte = doutfakte;
    pobj.woutcoeff = woutcoeff;

    pobj.w1 = w2xysor(document.getElementById("w1").value);
    pobj.w2 = w2xysor(document.getElementById("w2").value);
    pobj.muvelet = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
    pobj.sign = store_sign;
    pobj.diff = diffact;
    pobj.difffok = difffok * 1;
    pobj.diffc = diffc * 1;
    pobj.diffused = diffused;

    return pobj;
};

function stateBack(obj) {
    //document.getElementById("selectdiff") = pobj.diff;
    $("#selectdiff").val(obj.diff).trigger("change");
    $("#dern").val(obj.difffok).trigger("change");
    $("#derc").val(obj.diffc).trigger("change");

    document.getElementById("w1conj").checked = obj.w1conj;
    document.getElementById("w1inv").checked = obj.w1inv;
    document.getElementById("dw1fok").value = obj.dw1fok;
    document.getElementById("dw1conj").checked = obj.dw1conj;
    document.getElementById("dw1inv").checked = obj.dw1inv;
    document.getElementById("dw1fakt").checked = obj.dw1fakt;
    document.getElementById("dw1fakte").checked = obj.dw1fakte;
    document.getElementById("w1coeff").value = obj.w1coeff.toFraction();

    document.getElementById("w2conj").checked = obj.w2conj;
    document.getElementById("w2inv").checked = obj.w2inv;
    document.getElementById("dw2fok").value = obj.dw2fok;
    document.getElementById("dw2conj").checked = obj.dw2conj;
    document.getElementById("dw2inv").checked = obj.dw2inv;
    document.getElementById("dw2fakt").checked = obj.dw2fakt;
    document.getElementById("dw2fakte").checked = obj.dw2fakte;
    document.getElementById("w2coeff").value = obj.w2coeff.toFraction();

    document.getElementById("outconj").checked = obj.outconj;
    document.getElementById("outinv").checked = obj.outinv;
    document.getElementById("doutfok").value = obj.doutfok;
    document.getElementById("doutconj").checked = obj.doutconj;
    document.getElementById("doutinv").checked = obj.doutinv;
    document.getElementById("doutfakt").checked = obj.doutfakt;
    document.getElementById("doutfakte").checked = obj.doutfakte;
    document.getElementById("woutcoeff").value = obj.woutcoeff.toFraction();

    document.getElementById("w1").value = obj.w1;
    document.getElementById("w2").value = obj.w2;
    setMuvelet(obj.muvelet);
    store_sign = obj.sign;
    const signbtn = document.getElementById("setsign");
    if (store_sign == -1)
        signbtn.innerHTML = "-";
    else
        signbtn.innerHTML = "+";
    $("#w1coeff").trigger('change');
};

function resetLap() {
    setOutput2w(false)
    document.getElementById("w1conj").checked = false;
    document.getElementById("w1inv").checked = false;
    document.getElementById("dw1fok").value = '0';
    document.getElementById("dw1conj").checked = false;
    document.getElementById("dw1inv").checked = false;
    document.getElementById("dw1fakt").checked = false;
    document.getElementById("dw1fakte").checked = false;
    document.getElementById("w1coeff").value = "1";

    document.getElementById("w2conj").checked = false;
    document.getElementById("w2inv").checked = false;
    document.getElementById("dw2fok").value = '0';
    document.getElementById("dw2conj").checked = false;
    document.getElementById("dw2inv").checked = false;
    document.getElementById("dw2fakt").checked = false;
    document.getElementById("dw2fakte").checked = false;
    document.getElementById("w2coeff").value = "1";

    document.getElementById("outconj").checked = false;
    document.getElementById("outinv").checked = false;
    document.getElementById("doutfok").value = '0';
    document.getElementById("doutconj").checked = false;
    document.getElementById("doutinv").checked = false;
    document.getElementById("doutfakt").checked = false;
    document.getElementById("doutfakte").checked = false;
    document.getElementById("woutcoeff").value = "1";

    document.getElementById("w1").value = "xy";
    document.getElementById("w2").value = "yy";

    $('#regvtarto div.jtoggler-wrapper.jtoggler-wrapper-multistate div.jtoggler-control label.jtoggler-btn-wrapper input.jtoggler-radio:nth(1)').click()
    $('#cshstselecttarto div.jtoggler-wrapper.jtoggler-wrapper-multistate div.jtoggler-control label.jtoggler-btn-wrapper input.jtoggler-radio:nth(1)').click();

    if (regw == "w2")
        document.getElementById("calcw1").click();

    const tblf = $('table#regtbl.table-hideable tbody tr td.hide-column0')[0]
    const zarva = $(tblf).hasClass("hide-col0")
    if (zarva)
        $(tblf).trigger("click");

    store_sign = 1;
    const signbtn = document.getElementById("setsign");
    signbtn.innerHTML = "+";

    document.getElementById("nstore").value = '2';
    trimStore();
    resetStore();
    closeStore();

    const hbtn = document.getElementById("hideoutbtn");
    if (hbtn.innerText == "Show")
        tglshouth(hbtn);
    if (document.getElementById("hsetting").style.display = "block")
        sbTgl('hsetting')

    $("#setdX").val("xx").trigger("change");
    $("#setdY").val("xy").trigger("change");

    if (resetWithForm) {
        document.getElementById("setwform").checked = false;
        document.getElementById("xX").checked = false;
        document.getElementById("setfejlec").checked = false;
        const setm = document.getElementById("xymonom");
        setm.checked = false;
        set2monom(setm);
        document.getElementById("setX").value = '';
        document.getElementById("setY").value = '';
    }
    colorvar = 0;
    answ1 = "";
    answ2 = "";
    ansfix = false;
    $("#selectdiff").val("mienk").trigger("change");
    document.getElementById("dern").value = 1;
    $("#w1coeff").trigger('change');
};

function resettbl() {
    document.getElementById("w1conj").checked = false;
    document.getElementById("w1inv").checked = false;
    document.getElementById("dw1fok").value = '0';
    document.getElementById("dw1conj").checked = false;
    document.getElementById("dw1inv").checked = false;
    document.getElementById("dw1fakt").checked = false;
    document.getElementById("dw1fakte").checked = false;
    document.getElementById("w1coeff").value = "1";

    document.getElementById("w2conj").checked = false;
    document.getElementById("w2inv").checked = false;
    document.getElementById("dw2fok").value = "0";
    document.getElementById("dw2conj").checked = false;
    document.getElementById("dw2inv").checked = false;
    document.getElementById("dw2fakt").checked = false;
    document.getElementById("dw2fakte").checked = false;
    document.getElementById("w2coeff").value = "1";

    document.getElementById("outconj").checked = false;
    document.getElementById("outinv").checked = false;
    document.getElementById("doutfok").value = "0";
    document.getElementById("doutconj").checked = false;
    document.getElementById("doutinv").checked = false;
    document.getElementById("doutfakt").checked = false;
    document.getElementById("doutfakte").checked = false;
    document.getElementById("woutcoeff").value = "1";
    setParams();
};

function cancelBack() {
    const cel = $('#shoutstore .storeback.active');
    const cel1 = $('#shoutstore .storeback.atiro');
    if (cel1.length > 0) {
        cel1.html(cel1.html().replace("Átírás?", tempstoreback));
        cel1.removeClass('atiro');
        $('.derivtok').removeClass('dumb');
        $('#shoutstore .storeback.tempdumb').removeClass('tempdumb');
    };
    if (cel.length > 0) {
        //cel.html(cel.html().replace("Visszaállás?", tempstoreback));
        cel.html(cel.html().replace("Visszaállás?", "Átírás?"));
        cel.removeClass('active').addClass("atiro");
        //$('.derivtok').removeClass('dumb');
    };
};

function storeBack(elem) {
    const $e = $(elem);
    const act = $e.hasClass('active');
    const atiro = $e.hasClass('atiro');
    const panel = $('.derivtok');
    if (!act && !atiro) {
        const indx = "state" + $e.attr('data-back');
        let st = Store[indx];
        if (st != undefined && st.hasOwnProperty("w1")) {
            $('#shoutstore .storeback.active').removeClass('active');
            $('#shoutstore .storeback.atiro').removeClass('atiro');;

            $e.addClass('active');
            tempstoreback = elem.innerHTML;
            elem.innerHTML = "Visszaállás?";
            panel.addClass('dumb');
            $('#shoutstore .storeback:not(.active)').addClass('tempdumb');
        } else {
            $e.addClass('dumb');
        };
    } else if (atiro) {
        $('#shoutstore .storeback.active').removeClass('active');
        $('#shoutstore .storeback.atiro').removeClass('atiro');
        const indx = $e.attr('data-back');

        shtuffleW();
        Store["v" + indx] = [...curr_v];
        Store["txt" + indx] = curr_txt;
        Store["fej" + indx] = storefej;
        Store["state" + indx] = makeParamObj();

        $('.lastviewer[data-view=' + indx + ']').html(Store["txt" + indx]);
        $('.lastprebtn:nth(' + (indx - 1) + ')').html((Store["fej" + indx] + "<button class='store2w1' onclick='tar2w(this,1);'>w1</button><button class='store2w2' onclick='tar2w(this,2);'>w2</button><input type='checkbox' class='tarcheckbox' onchange='settarcel(this);'/>") || "&#x2205;");
        var w = []
        var txt = "";
        for (var j = 1; j <= Store.n; j++)
            w.push(Store["v" + j])
        w = strList_Ov(_.flatten(w));
        if (document.getElementById("xymonom").checked)
            txt += formazxyMonom(w);
        else
            txt += formazxyV(w, true, true);
        $('#lastprev').html(txt);

        $('button.store2w1,button.store2w2').on('click', function(e) { e.stopPropagation(); });
        $('input.tarcheckbox').on('click input', function(e) { e.stopPropagation(); });
        const kij = $('.lastviewer[data-view=' + indx + ']');
        kij.addClass('villbgdark');
        setTimeout(() => { kij.removeClass('villbgdark'); }, 500);
        elem.innerHTML = elem.innerHTML.replace("Átírás?", tempstoreback);
        $('#shoutstore .storeback.tempdumb').removeClass('tempdumb');
        $e.removeClass('atiro');
        panel.removeClass('dumb');
    } else {
        const indx = "state" + $e.attr('data-back');
        let st = Store[indx];
        if (st != undefined && st.hasOwnProperty("w1")) {
            stateBack(st);
            $e.removeClass('active').addClass('atiro');
            elem.innerHTML = elem.innerHTML.replace("Visszaállás?", "Átírás?");
            panel.addClass('dumb');
            $('#shoutstore .storeback:not(.atiro)').addClass('tempdumb');
        } else {
            alert("A kiválasztott cimkéhez még nem tartozik bejegyzés a tárolóban.");
            $e.removeClass('active');
            elem.innerHTML = elem.innerHTML.replace("Visszaállás?", "Kimenet");
        };
    };
};

function w1forma() {
    const w1ertek = document.getElementById("w1").value.trim();
    var coeff = w1coeff
    var txt = "";
    if (ansmode && windx == 1) {
        const bbzj = "<span class='wouttokzjbig  left' style='border-color:" + COLORS[colorvar] + ";'></span>";
        const bjzj = "<span class='wouttokzjbig  right' style='border-color:" + COLORS[colorvar] + ";'></span>";
        if (!ansfix)
            answ1 = $('#wform').html().split("→")[0].slice(0, -40).replace("w1tok", "").replace("w2tok", "").replace("w1w2tok", "");
        ansfix = true;
        var txt = bbzj + answ1 + bjzj;
        colorvar++;
    } else if (wertekkel)
        txt = xy2XYmonom(w2xysor(document.getElementById("w1").value).trim()) // || "( )";
    else if (w1ertek != "") {
        txt = "w<sub>1</sub>";
    };

    if (w1conj && w1inv)
        if (wertekkel)
            txt = "&#x27E8;" + txt.replace("( )", " ") + "&#x27E9;<sup>&dagger;</sup>";
        else
            txt += "<sup>&dagger;</sup>";
    else if (w1inv)
        if (wertekkel)
            txt = "&#x27E8;" + txt.replace("( )", " ") + "&#x27E9;<sup>−</sup>";
        else
            txt += "<sup class='invsign'>−</sup>";
    else if (w1conj)
        if (wertekkel)
            txt = "&#x27E8;" + txt.replace("( )", " ") + "&#x27E9;*";
        else
            txt += "*";
    if (dw1fok > 0) {
        const derivjel = "<span class='diffbzj'>" + diffbzj + "</span><span class='diffkijelzo'>" + diffused + "</span><span class='diffjzj'>" + diffjzj + "</span>";
        if (dw1fok == 1) {
            if (dw1inv && dw1conj)
                txt = derivjel + "<sub class='dersub'>&dagger;</sub>(" + txt + ")";
            else if (dw1inv)
                txt = derivjel + "_(" + txt + ")";
            else if (dw1conj)
                txt = derivjel + "<sub  class='dersub'>&lowast;</sub>(" + txt + ")";
            else
                txt = derivjel + "(" + txt + ")";
        } else if (dw1fok > 1) {
            if (dw1inv && dw1conj)
                txt = derivjel + "<sub class='dersub'>&dagger;</sub><sup class='derkitevo'>" + dw1fok + "</sup>(" + txt + ")";
            else if (dw1inv)
                txt = derivjel + "_<sup class='derkitevo'>" + dw1fok + "</sup>(" + txt + ")";
            else if (dw1conj)
                txt = derivjel + "<sub  class='dersub'>&lowast;</sub><sup class='derkitevo'>" + dw1fok + "</sup>(" + txt + ")";
            else
                txt = derivjel + "<sup>" + dw1fok + "</sup>(" + txt + ")";
        };

        if (dw1fakt) {
            coeff = Fraction(1 / factorial(dw1fok)).mul(coeff);
            var eloj = ""
            if (coeff.s == -1)
                eloj = "−"
            if (coeff == 1 || coeff == -1)
                txt = eloj + txt;
            else
                txt = eloj + formazottTortHTML(coeff.n, coeff.d) + "&nbsp;" + txt;
        };
        if (dw1fakte) {
            coeff = Fraction(Math.pow(-1, dw1fok) / factorial(dw1fok)).mul(coeff);
            var eloj = ""
            if (coeff.s == -1)
                eloj = "−"
            if (coeff == 1 || coeff == -1)
                txt = eloj + txt;
            else
                txt = eloj + formazottTortHTML(coeff.n, coeff.d) + "&nbsp;" + txt;
        };
    }
    if (w1coeff != 1 && !(dw1fok > 0 && (dw1fakt || dw1fakte))) {
        var eloj = ""
        if (coeff.s == -1)
            eloj = "−"
        if (coeff.n == 1 && coeff.d == 1)
            txt = eloj + txt;
        else if (coeff.d != 1)
            txt = eloj + formazottTortHTML(coeff.n, coeff.d) + "&nbsp;" + txt;
        else
            txt = eloj + coeff.n + "&nbsp;" + txt;
    };
    if (txt.startsWith("−"))
        txt = "<span id='w1tok'><span class='wtokzj left'></span>" + txt + "<span class='wtokzj right'></span></span>";
    else
        txt = "<span id='w1tok'>" + txt + "</span>";
    return txt;
};

function w2forma() {
    const w2ertek = document.getElementById("w2").value.trim();
    var coeff = w2coeff;
    var txt = "";
    if (ansmode && windx == 2) {
        const bbzj = "<span class='wouttokzjbig  left' style='border-color:" + COLORS[colorvar] + ";'></span>";
        const bjzj = "<span class='wouttokzjbig  right' style='border-color:" + COLORS[colorvar] + ";'></span>";
        if (!ansfix)
            answ2 = $('#wform').html().split("→")[0].slice(0, -40).replace("w1tok", "").replace("w2tok", "").replace("w1w2tok", "") || "";
        ansfix = true;
        var txt = bbzj + answ2 + bjzj;
        colorvar++;
    } else if (wertekkel)
        txt = xy2XYmonom(w2xysor(document.getElementById("w2").value).trim()) //|| "( )";
    else if (w2ertek != "") {
        txt = "w<sub>2</sub>";
    }

    if (w2conj && w2inv)
        if (wertekkel)
            txt = "&#x27E8;" + txt.replace("( )", " ") + "&#x27E9;<sup>&dagger;</sup>";
        else
            txt += "<sup>&dagger;</sup>";
    else if (w2inv)
        if (wertekkel)
            txt = "&#x27E8;" + txt.replace("( )", " ") + "&#x27E9;<sup>−</sup>";
        else
            txt += "<sup class='invsign'>−</sup>";
    else if (w2conj)
        if (wertekkel)
            txt = "&#x27E8;" + txt.replace("( )", " ") + "&#x27E9;*";
        else
            txt += "*";
    if (dw2fok > 0) {
        const derivjel = "<span class='diffbzj'>" + diffbzj + "</span><span class='diffkijelzo'>" + diffused + "</span><span class='diffjzj'>" + diffjzj + "</span>";
        if (dw2fok == 1) {
            if (dw2inv && dw2conj)
                txt = derivjel + "<sub class='dersub'>&dagger;</sub>(" + txt + ")";
            else if (dw2inv)
                txt = derivjel + "_(" + txt + ")";
            else if (dw2conj)
                txt = derivjel + "<sub  class='dersub'>&lowast;</sub>(" + txt + ")";
            else
                txt = derivjel + "(" + txt + ")";
        } else if (dw2fok > 1) {
            if (dw2inv && dw2conj)
                txt = derivjel + "<sub class='dersub'>&dagger;</sub><sup class='derkitevo'>" + dw2fok + "</sup>(" + txt + ")";
            else if (dw2inv)
                txt = derivjel + "_<sup class='derkitevo'>" + dw2fok + "</sup>(" + txt + ")";
            else if (dw2conj)
                txt = derivjel + "<sub  class='dersub'>&lowast;</sub><sup class='derkitevo'>" + dw2fok + "</sup>(" + txt + ")";
            else
                txt = derivjel + "<sup>" + dw2fok + "</sup>(" + txt + ")";
        };

        if (dw2fakt) {
            coeff = Fraction(1 / factorial(dw2fok)).mul(coeff);
            var eloj = ""
            if (coeff.s == -1)
                eloj = "−"
            if (coeff == 1 || coeff == -1)
                txt = eloj + txt;
            else
                txt = eloj + formazottTortHTML(coeff.n, coeff.d) + "&nbsp;" + txt;
        };
        if (dw2fakte) {
            coeff = Fraction(Math.pow(-1, dw2fok) / factorial(dw2fok)).mul(coeff);
            var eloj = ""
            if (coeff.s == -1)
                eloj = "−"
            if (coeff == 1 || coeff == -1)
                txt = eloj + txt;
            else
                txt = eloj + formazottTortHTML(coeff.n, coeff.d) + "&nbsp;" + txt;
        };
    }
    if (w2coeff != 1 && !(dw2fok > 0 && (dw2fakt || dw2fakte))) {
        var eloj = ""
        if (coeff.s == -1)
            eloj = "−"
        if (coeff.n == 1 && coeff.d == 1)
            txt = eloj + txt;
        else if (coeff.d != 1)
            txt = eloj + formazottTortHTML(coeff.n, coeff.d) + "&nbsp;" + txt;
        else
            txt = eloj + coeff.n + "&nbsp;" + txt;
    };
    if (txt.startsWith("−"))
        txt = "<span id='w2tok'><span class='wtokzj left'></span>" + txt + "<span class='wtokzj right'></span></span>";
    else
        txt = "<span id='w2tok'>" + txt + "</span>";
    return txt;
};

function w1w2forma(allas) {
    //const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index() * 1;
    const bzj = "<span class='wouttokzj left'></span>";
    const jzj = "<span class='wouttokzj right'></span>";
    const bbzj = "<span class='wouttokzjbig  left'></span>";
    const bjzj = "<span class='wouttokzjbig  right'></span>";
    var muvelet = "&bullet;"
    var w1f = "";
    if ($("#w1").val() != "")
        w1f = w1forma();
    var w2f = "";
    if ($("#w2").val() != "")
        w2f = w2forma();
    const vanures = $("#w1").val() == "" || $("#w2").val() == "";
    if (vanures)
        muvelet = "";
    else {
        if (allas * 1 < 1)
            muvelet = "<span style='font-size:130%;'>⧢</span>";
        if (allas * 1 > 1)
            muvelet = "<span style='font-size:120%;'>&lowast;</span>";
    }
    var zjvan = false;
    var coeff = woutcoeff;
    if (outconj || outinv) {
        var txt = "<span id='w1w2tok'>" + bzj + w1f + muvelet + w2f + jzj + "</span>";
        zjvan = true;
    } else
        var txt = "<span id='w1w2tok'>" + w1f + muvelet + w2f + "</span>";

    if (outconj && outinv)
        txt += "<sup class='outsup'>&dagger;</sup>";
    else if (outinv)
        txt += "<sup class='outsup'>−</sup>";
    else if (outconj)
        txt += "<span class='outsuplow'>&lowast;</span>";

    if (doutfok > 0) {
        const derivjel = "<span class='diffbzj'>" + diffbzj + "</span><span class='diffkijelzo'>" + diffused + "</span><span class='diffjzj'>" + diffjzj + "</span>";
        if (!zjvan)
            txt = bzj + txt + jzj;
        else
            txt = bbzj + txt + bjzj;
        if (doutfok == 1) {
            if (doutinv && doutconj)
                txt = "<span class='outbig'>" + derivjel + "<sub class='dersub'>&dagger;</sub></span>" + txt;
            else if (doutinv)
                txt = "<span class='outbig'>" + derivjel + "_</span>" + txt;
            else if (doutconj)
                txt = "<span class='outbig'>" + derivjel + "<sub  class='dersub'>&lowast;</sub></span>" + txt;
            else
                txt = "<span class='outbig'>" + derivjel + "</span>" + txt;
        } else if (doutfok > 1) {
            if (doutinv && doutconj)
                txt = "<span class='outbig'>" + derivjel + "<sub class='dersub'>&dagger;</sub><sup class='derkitevo'>" + doutfok + "</sup></span>" + txt;
            else if (doutinv)
                txt = "<span class='outbig'>" + derivjel + "_<sup class='derkitevo'>" + doutfok + "</sup></span>" + txt;
            else if (doutconj)
                txt = "<span class='outbig'>" + derivjel + "<sub  class='dersub'>&lowast;</sub><sup class='derkitevo'>" + doutfok + "</sup></span>" + txt;
            else
                txt = "<span class='outbig'>" + derivjel + "<sup>" + doutfok + "</sup></span>" + txt;
        };

        if (doutfakt) {
            coeff = Fraction(1 / factorial(doutfok)).mul(coeff);
            var eloj = ""
            if (coeff.s == -1)
                eloj = "−"
            if (coeff == 1 || coeff == -1)
                txt = eloj + txt;
            else
                txt = "<span class='outbig'>" + eloj + formazottTortHTML(coeff.n, coeff.d) + "&nbsp;</span>" + txt;
        }
        if (doutfakte) {
            coeff = Fraction(Math.pow(-1, doutfok) / factorial(doutfok)).mul(coeff);
            var eloj = ""
            if (coeff.s == -1)
                eloj = "−"
            if (coeff == 1 || coeff == -1)
                txt = eloj + txt;
            else
                txt = "<span class='outbig'>" + eloj + formazottTortHTML(coeff.n, coeff.d) + "&nbsp;</span>" + txt;
        }
    } else {
        var eloj = ""
        if (coeff.s == -1)
            eloj = "−"
        if (coeff == 1 || coeff == -1)
            txt = eloj + txt;
        else
            txt = "<span class='outbig'>" + eloj + formazottTortHTML(coeff.n, coeff.d) + "&nbsp;</span>" + txt;
    };

    var signinfo = '';
    if (store_sign == -1)
        signinfo = '<span class="storeneg">&#x25ac;</span>';
    txt = signinfo + txt;
    storefej = "<span class='storefej'>" + txt.replaceAll("diffkijelzo", "") + "</span>";
    var ch = "";
    var wclass = "";
    if (ansmode) {
        ch = "checked";
        wclass = "class='ans'";
    }
    txt = "<div id='wform' " + wclass + ">" + txt + "<span class='ansbtn'><label for='out2w'>&rightarrow; w<sub id='windxsub'>" + windx + "</sub></label><input type='checkbox'  " + ch + " onchange='setOutput2w(this.checked);' name='out2w' id='out2w' style='height:20px;width:20px;vertical-align:middle;margin-right:20px;'></span></div>";
    if (!nofejlec)
        wfejlec = txt.replaceAll("diffkijelzo", "");
    else
        wfejlec = "";
};

function w2xysor(str) {
    if (/tar(\d+|sum)/.test(str))
        return str;
    else if (/\d/.test(str))
    //str = str.replace(/(\d)/g, "^$1").match(/(x(\^\d)?)|(y(\^\d)?)|\+(\d)?|\-(\d)?|^[\+\-]?(\d)?/g).map(y => pow2xysor(y)).join('');
        str = str.replace(/(\-?\d)/g, "^$1").match(/(x(\^\-?\d)?)|(y(\^\-?\d)?)|\+(\-?\d)?|\-(\-?\d)?|^[\+\-]?(\-?\d)?/g).map(y => pow2xysor(y)).join('');
    return str
};

function in1_ci(str) {
    if (w1conj)
        str = conjstr(str);
    if (w1inv)
        str = invstr(str);
    return str;
};

function in2_ci(str) {
    if (w2conj)
        str = conjstr(str);
    if (w2inv)
        str = invstr(str);
    return str;
};

function out_ci(str) {
    if (outconj)
        str = conjstr(str);
    if (outinv)
        str = invstr(str);
    return str;
};

function vLout_ci(out) {
    if (outconj)
        out = out.map(y => [y[0], conjstr(y[1])]);
    if (outinv)
        out = out.map(y => [y[0], invstr(y[1])]);
    return out;
};

function yvec2xy(v) {
    str = "";
    for (let i of v) {
        for (var j = 0; j < i - 1; j++) {
            str += "x";
        }
        str += "y";
    }
    return str;
};

function xy2vec(xy) {
    var v = xy.split("y");
    var t = "y";
    const la = _.last(v);
    if (la != "")
        t = "x";
    v = v.slice(0, -1).map(function(z) {
        if (z == "")
            return 1;
        else if (z == "x")
            return 2;
        else
            return z.split("").length + 1
    });
    if (t == "x")
        if (la == "x")
            v.push(1)
        else
            v.push(la.split("").length);
    return [v, t];
};

/**
 * Computes the shuffle product of two arrays.
 * Returns an array of all possible interleaved sequences.
 */
function shuffleProduct(arr1, arr2) {
    // Base Case: If one array is empty, return the other as the only possible shuffle
    if (arr1.length === 0) return [arr2];
    if (arr2.length === 0) return [arr1];

    const result = [];

    // Inductive Step:
    // 1. Take the first element of arr1 and shuffle it with the rest
    const shuffles1 = shuffleProduct(arr1.slice(1), arr2);
    shuffles1.forEach(s => result.push([arr1[0], ...s]));

    // 2. Take the first element of arr2 and shuffle it with the rest
    const shuffles2 = shuffleProduct(arr1, arr2.slice(1));
    shuffles2.forEach(s => result.push([arr2[0], ...s]));

    return result;
};

function polyShuffle(strL1, strL2) {
    if (document.getElementById('xX').checked) {
        strL1 = strL1.map(y => [y[0], XY2xy(y[1])]);
        strL2 = strL2.map(y => [y[0], XY2xy(y[1])]);
    };
    var sh = []
    for (let u of strL1) {
        for (let v of strL2) {
            sh.push([u[0] * v[0], shuffleProduct(u[1], v[1])]);
        }
    };
    sh = _.flatten(sh.map(y => y[1].map(z => [y[0], z])));
    sh = _.groupBy(sh, y => y[1]);
    var shobj = [];
    _.forEach(sh, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            shobj.push([s, xy2XY(key.replaceAll(",", ""))]);
        };
    });
    return shobj;
};

function xyShuffleList(strL) {
    var out = [
        [1, ""]
    ];
    for (let w of strL)
        out = polyShuffle(out, [w]);
    return out;
};

function elojelCsere(str) {
    if (str.startsWith(" −")) {
        str = " +" + str.slice(2);
    } else if (str.startsWith(" +")) {
        str = " −" + str.slice(2);
    }
    return str;
};

function regHighlight(elem) {
    const tartotarto = elem.parentElement.parentElement.id;
    const tarto = elem.parentElement.id;
    if (tarto == "shouthcontainer")
        return;
    else if (tartotarto == "shoutstore") {
        $("#shoutstore span.hreg.hl").removeClass('hl');
        const dat = elem.getAttribute('data-reg');
        $("#shoutstore span.hreg[data-reg='" + dat + "']").addClass('hl');
        var fltxt = ""
        $(".lastviewer .hreg.hl").each(function() {
            var str = this.innerHTML;
            if ($($(this).parent().children()[0]).hasClass('negstore'))
                str = elojelCsere(str);
            fltxt += str;
        });
        $("#floatkijelzo").css("display", "block").html((fltxt));
    } else if (tartotarto == "wnmkijelzo") {
        if ($("#wnmkijelzo #preg").html() != "" && tarto != "preg")
            return;
        else {
            $("#wnmkijelzo span.hreg.hl").removeClass('hl');
            $(elem).addClass('hl');
            const c = document.getElementById("rankc").value.replace("/", "d");
            const n = document.getElementById("rankn").value;
            const m = document.getElementById("rankm").value;
            const w = document.getElementById("rankw").value;
            const xy = elem.getAttribute("data-reg");
            const indx = xy2num(xy)
            var dat = n + "-" + m + "-" + w;
            if (quasid)
                dat = c + "-" + dat;
            $('#ranktbl.table-hideable tbody tr.active').removeClass('active');
            $('#ranktbl.table-hideable tbody tr td.hl').removeClass('hl');
            $('#ranktbl.table-hideable tbody tr th[data-reg=' + dat + ']').parent('tr').addClass('active');
            const cel = $('#ranktbl.table-hideable tbody tr.active td:nth(' + (indx + 2) + ')');
            cel.addClass('hl');
            if (cel[0] != undefined)
                cel[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        }
    } else {
        $("#shouth span.hreg.hl").removeClass('hl');
        const dat = elem.getAttribute('data-reg');
        $("#shouth span.hreg[data-reg='" + dat + "']").addClass('hl');
        if (regvalt == "Ainvsh0") {
            if ($(elem).parent('.reg0veg').length > 0) {
                var fltxt = ""
                $(".reg0veg .hreg.hl").each(function() {
                    fltxt += this.innerHTML;
                });
                $("#floatkijelzo").css("display", "block").html((fltxt));
            } else if ($(elem).parent('.kashx').length > 0) {
                const sor = $(".kashx .hreg.hl");
                var txt = "";
                sor.each(function(e) {
                    var tx = $(this).parent('.kashx').text().slice(0, 2).trim() + $(this).html().trim();
                    tx = tx.replaceAll("−−", " + ");
                    tx = tx.replaceAll("−+", " − ");
                    tx = tx.replaceAll("+−", " − ");
                    tx = tx.replaceAll("++", " + ");
                    txt += tx;
                })
                txt = txt.replace(/(\>)( \+ | − )(\<\/)/g, "$1( )$3");
                $("#floatkijelzo").css("display", "block").html(txt);
            } else
                $("#floatkijelzo").css("display", "none");
        } else {
            if ($(elem).parent('.kashx').length > 0) {
                const sor = $(".kashx .hreg.hl");
                var txt = "";
                sor.each(function(e) {
                    var tx = $(this).parent('.kashx').text().slice(0, 2).trim() + $(this).html().trim();
                    tx = tx.replaceAll("−−", " +");
                    tx = tx.replaceAll("−+", " −");
                    tx = tx.replaceAll("+−", "−");
                    tx = tx.replaceAll("++", " +");
                    txt += tx;
                })
                txt = txt.replace(/(\>)( \+ | − )(\<\/)/g, "$1( )$3");
                $("#floatkijelzo").css("display", "block").html(txt);
            } else
                $("#floatkijelzo").css("display", "none");
        }
    };
};

function formazShuffle(v, blokk, withid) {
    const Y = xy2XY('y');
    v = _.groupBy(v);
    var txt = ""
    var ob = [];
    var szamlalo = 1;
    _.forEach(v, function(val, key) {
        var c = val.length;
        var xy = out_ci(key.replaceAll(',', ''));
        ob.push([c, xy]);
        var eloj = "+ "
        if (szamlalo == 1)
            eloj = "";
        if (withid) {
            if (c > 1)
                c = eloj + c + "&middot;";
            else
                c = eloj;
            xy = " <span class='hreg' data-reg=" + xy + " onclick='regHighlight(this)'>" + c.toString() + xy2XYmonom(xy) + "</span>"
            txt += xy;
            szamlalo++;
        } else {
            if (c > 1)
                c = " + " + c + "&middot;";
            else
                c = " + ";
            if (xy2mon)
                txt += c + xy2monom(xy2XY(xy));
            else
                txt += c + xy;
        }
    });
    txt = txt.replace(/(\>)( \+ | − )(\<\/)/g, "$1( )$3");
    if (blokk && !xy2mon)
        txt = txt.replaceAll('y', 'y|');
    txt = xy2XY(txt);

    return [txt, ob];
};

function shufflexy(str1, str2) {
    const w1 = str1.split("");
    const w2 = str2.split("");
    const sh = shuffleProduct(w1, w2);
    const txt = formazShuffle(sh, false, true)[0];
    return txt;
};

function shuffleW() {
    const v1 = document.getElementById("w1").value;
    const v2 = document.getElementById("w2").value;
    if ((v1.length > 1 && "tar".startsWith(v1)) || (v2.length > 1 && "tar".startsWith(v2)) || v1.startsWith("tar") || v2.startsWith("tar")) {
        genTar(polyShuffle);
    } else {
        const w1 = in1_ci(w2xysor(v1)).split("");
        const w2 = in2_ci(w2xysor(v2)).split("");
        var sh = shuffleProduct(w1, w2);
        var txt = "";

        txt = formazShuffle(sh, true, false)[0];

        sh = formazShuffle(sh, true, false)[1];
        if (doutfok > 0 && diffact == "dcn") {
            document.getElementById("shouth").innerHTML = "quasiDeriv(⧢): Még nem implementált!";
            return;
        } else
            sh = derivOutHn(sh, doutfok);
        const coeff = w1coeff.mul(w2coeff);
        sh = sh.map(y => [Fraction(y[0]).mul(coeff), xy2XY(y[1])]);
        if (document.getElementById("xymonom").checked)
            txt = formazxyMonom(sh);
        else
            txt = formazxyV(sh, true, true);

        document.getElementById("shouth").innerHTML = wfejlec + txt /*+  shouth2zetabtn */ ;

        txt = txt.replaceAll("clearOv();setOvelem(this);", "");
        inStore(sh, txt);
    }
};

function derivGen(muv) {
    const v1 = document.getElementById("w1").value;
    const v2 = document.getElementById("w2").value;
    if ((v1.length > 1 && "tar".startsWith(v1)) || (v2.length > 1 && "tar".startsWith(v2)) || v1.startsWith("tar") || v2.startsWith("tar")) {
        derivTar(muv);
    } else {
        const w1 = in1_ci(w2xysor(v1));
        const w2 = in2_ci(w2xysor(v2));
        const Y = xy2XY('y');
        const n1 = dw1fok;
        const n2 = dw2fok;
        var cw1 = w1coeff;
        var cw2 = w2coeff;
        var cw12 = woutcoeff;

        var coeff = cw1.mul(cw2).mul(cw12);
        if (diffact == "dcn") {
            const c = Fraction(diffc);
            const n = difffok * 1;
            var sh = muv(quasiDerivk_ci(c, n, n1, w1, dw1conj, dw1inv), quasiDerivk_ci(c, n, n2, w2, dw2conj, dw2inv));
        } else
            var sh = muv(derivHn(w1, n1, dw1conj, dw1inv), derivHn(w2, n2, dw2conj, dw2inv));
        var fakt = 1;
        if (dw1fakt)
            fakt *= factorial(n1);
        if (dw1fakte)
            fakt *= Math.pow(-1, n1) * factorial(n1);
        if (dw2fakt)
            fakt *= factorial(n2);
        if (dw2fakte)
            fakt *= Math.pow(-1, n2) * factorial(n2);

        if (coeff != 1 || fakt != 1)
            sh = sh.map(y => [Fraction(y[0]).mul(coeff).div(Fraction(fakt)), y[1]]);

        sh = vLout_ci(sh);
        if (doutfok > 0) {
            if (diffact == "dcn") {
                document.getElementById("shouth").innerHTML = "quasiDeriv(gen): Még nem implementált!)";
                return;
            } else
                sh = derivOutHn(sh, doutfok);
        };
        if (document.getElementById("xymonom").checked)
            var txt = formazxyMonom(sh);
        else {
            var txt = formazxyV(sh, true, true)
        }

        document.getElementById("shouth").innerHTML = wfejlec + txt /* + shouth2zetabtn */ ;

        txt = txt.replaceAll("clearOv();setOvelem(this);", "");
        inStore(sh, txt);
    }
};

// Az ANS gomb implementációja

var answ1 = "";
var answ2 = "";
var ansfix = true;

function setOutput2w(b) {
    if (!wertekkel) {
        document.getElementById("setwform").checked = true;
        setWform(true);
    }
    ansmode = b;
    $("#w1.dumb,#w2.dumb,#storeinbtn.dumb").removeClass('dumb');
    if (b) {
        $('#wform').nextAll().css("opacity", "0.3");
        //$('.wbtn:not(.kiur)').parent().next('input').addClass('dumb');
        $('#w1').addClass('dumb');
        const txt = $('#wform').html().split("→")[0].slice(0, -40).replace("w1tok", "").replace("w2tok", "").replace("w1w2tok", "");
        $('#answ1').addClass('shown').html(txt);
        $("#storeinbtn").addClass('dumb');
        $("#regtbl,#calcbtn,#wform").addClass('ans');
        $('#calcbtn').html('w<sub>1</sub> = &#x2713;');
        $('#calcbtn').html('OK');
        ansfix = false;
    } else {
        //$('.wbtn:not(.kiur)').parent().next('input').removeClass('dumb');
        $('#w1').removeClass('dumb')
        $('#answ1').removeClass('shown');
        $("#regtbl.ans,#calcbtn.ans,#wform.ans").removeClass('ans');
        $('#calcbtn').html('Calculate');
        colorvar = 0;
        ansfix = true;
    }
    changeParam();
};

function shouth2w() {
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        vL.push([c, xy])
    });
    return vL;
};

function kiszedWOut() {
    var out = shouth2w();
    if (windx == 1) {
        var w = [
            [1, in2_ci(w2xysor(document.getElementById("w2").value)).toLowerCase()]
        ];
        out = out.map(y => [y[0], in1_ci(y[1])])
        return [out, w]
    } else {
        var w = [
            [1, in1_ci(w2xysor(document.getElementById("w1").value)).toLowerCase()]
        ];
        out = out.map(y => [y[0], in2_ci(y[1])])
        return [w, out]
    }
};

function storeSum2w() {
    var vL = [];
    /*  $("#lastprev .hreg").each(function() {
         var xy = this.getAttribute('data-reg');
         var c = this.getAttribute('data-c') * 1;
         vL.push([c, xy])
     }); */

    for (var j = 1; j <= Store.L; j++)
        vL.push(Store["v" + j])
    vL = strList_Ov(_.flatten(vL));

    return vL;
};

function store2Formula() {
    var out = "";
    for (var i = 1; i <= Store.n; i++)
        out += " + " + Store["fej" + i];
    out = out.slice(3);
    $("#wform").html(out);
    return out;
};

function genOutW(muv) {
    const wout = kiszedWOut();
    const s1 = wout[0];
    const s2 = wout[1];
    const st = muv(s1, s2);
    const n = doutfok;
    var fakt = 1;
    if (doutfakt)
        fakt *= factorial(n);
    if (doutfakte)
        fakt *= Math.pow(-1, n) * factorial(n);
    //var dst = xyList_Ov(_.flatten(st.map(y => derivHn(y[1], doutfok, doutconj, doutinv).map(z => [z[0] * y[0], z[1]]))));
    var dst = polyDerivHn(st, doutfok, doutconj, doutinv);
    const coeff = woutcoeff.mul(w1coeff).mul(w2coeff).div(Fraction(fakt))
    dst = dst.map(y => [Fraction(y[0]).mul(coeff), xy2XY(y[1])]);
    if (document.getElementById("xymonom").checked)
        var txt = formazxyMonom(dst);
    else
        var txt = formazxyV(dst, true, true);
    txt = txt.replace(/(\>)( \+ | − )(\<\/)/g, "$1( )$3");

    document.getElementById("shouth").innerHTML = wfejlec + txt /* + shouth2zetabtn */ ;

    txt = txt.replaceAll("clearOv();setOvelem(this);", "");
    inStore(dst, txt);
};

function derivGenOutW(muv) {
    const wout = kiszedWOut();
    const w1 = wout[0];
    const w2 = wout[1];
    const Y = xy2XY('y');
    const n1 = dw1fok;
    const n2 = dw2fok;
    var cw1 = w1coeff;
    var cw2 = w2coeff;
    var cw12 = woutcoeff;

    var coeff = cw1.mul(cw2).mul(cw12);
    var sh = muv(polyDerivHn(w1, n1, dw1conj, dw1inv), polyDerivHn(w2, n2, dw2conj, dw2inv));
    var fakt = 1;
    if (dw1fakt)
        fakt *= factorial(n1);
    if (dw1fakte)
        fakt *= Math.pow(-1, n1) * factorial(n1);
    if (dw2fakt)
        fakt *= factorial(n2);
    if (dw2fakte)
        fakt *= Math.pow(-1, n2) * factorial(n2);

    if (coeff != 1 || fakt != 1)
        sh = sh.map(y => [Fraction(y[0]).mul(coeff).div(Fraction(fakt)), y[1]]);

    sh = vLout_ci(sh);
    if (doutfok > 0) {
        sh = derivOutHn(sh, doutfok);
    };
    if (document.getElementById("xymonom").checked)
        var txt = formazxyMonom(sh);
    else {
        var txt = formazxyV(sh, true, true)
    }
    document.getElementById("shouth").innerHTML = wfejlec + txt /* + shouth2zetabtn */ ;

    txt = txt.replaceAll("clearOv();setOvelem(this);", "");
    inStore(sh, txt);
};


/// Tárazás

function tar2w(elem, num) {
    if (num == "1") {
        $('#shoutstore .store2w1.clickedw').removeClass('clickedw');
    } else
        $('#shoutstore .store2w2.clickedw').removeClass('clickedw');
    var indx = $(elem).parent().prev().attr('data-back');
    if (indx)
        document.getElementById("w" + num).value = "tar" + indx;
    else
        document.getElementById("w" + num).value = "tarsum";
    if (num == "1") {
        $(elem).addClass('clickedw');
    } else
        $(elem).addClass('clickedw');
    changeParam();
};

function kiszedTar() {
    const e1 = document.getElementById("w1");
    const e2 = document.getElementById("w2");
    const w1v = e1.value;
    const w2v = e2.value;
    var out1 = [
        [1, ""]
    ];
    var out2 = undefined;

    if (w1v == "" || w1v == "1" || w1v == "t" || w1v == "ta") {
        out1 = [
            [1, ""]
        ];
        e1.style.color = "red";
    } else if (w1v == "tarsum") {
        out1 = storeSum2w().map(y => [y[0], in1_ci(y[1])]);
    } else if (w1v.startsWith("tar")) {
        var indx1 = "v" + w1v.slice(3);
        if (Store[indx1] && Store[indx1].length > 0) {
            var out1 = Store[indx1];
            out1 = out1.map(y => [y[0], in1_ci(y[1])]);
        } else
            e1.style.color = "red";
    } else {
        out1 = [
            [1, in1_ci(w2xysor(w1v)).toLowerCase()]
        ];
    }

    if (w2v == "" || w2v == "1" || w2v == "t" || w2v == "ta") {
        out2 = [
            [1, ""]
        ];
        e2.style.color = "red";
    } else if (w2v == "tarsum") {
        out2 = storeSum2w().map(y => [y[0], in2_ci(y[1])]);
    } else if (w2v.startsWith("tar")) {
        var indx2 = "v" + w2v.slice(3);
        if (Store[indx2] && Store[indx2].length > 0) {
            out2 = Store[indx2];
            out2 = out2.map(y => [y[0], in2_ci(y[1])]);
        } else
            e2.style.color = "red";
    } else {
        out2 = [
            [1, in2_ci(w2xysor(w2v)).toLowerCase()]
        ];
    }
    return [out1, out2];
};

function genTar(muv) {
    const wout = kiszedTar();
    const s1 = wout[0];
    const s2 = wout[1];
    const st = muv(s1, s2);
    const n = doutfok;
    var fakt = 1;
    if (doutfakt)
        fakt *= factorial(n);
    if (doutfakte)
        fakt *= Math.pow(-1, n) * factorial(n);
    //var dst = xyList_Ov(_.flatten(st.map(y => derivHn(y[1], doutfok, doutconj, doutinv).map(z => [z[0] * y[0], z[1]]))));
    var dst = polyDerivHn(st, doutfok, doutconj, doutinv);
    const coeff = woutcoeff.mul(w1coeff).mul(w2coeff).div(Fraction(fakt));
    dst = dst.map(y => [Fraction(y[0]).mul(coeff), xy2XY(y[1])]);
    if (document.getElementById("xymonom").checked)
        var txt = formazxyMonom(dst);
    else
        var txt = formazxyV(dst, true, true);
    txt = txt.replace(/(\>)( \+ | − )(\<\/)/g, "$1( )$3");

    document.getElementById("shouth").innerHTML = wfejlec + txt /* + shouth2zetabtn */ ;

    txt = txt.replaceAll("clearOv();setOvelem(this);", "");
    inStore(dst, txt);
};

function derivTar(muv) {
    const wout = kiszedTar();
    const w1 = wout[0];
    const w2 = wout[1];
    const Y = xy2XY('y');
    const n1 = dw1fok;
    const n2 = dw2fok;
    var cw1 = w1coeff;
    var cw2 = w2coeff;
    var cw12 = woutcoeff;

    var coeff = cw1.mul(cw2).mul(cw12);
    var sh = muv(polyDerivHn(w1, n1, dw1conj, dw1inv), polyDerivHn(w2, n2, dw2conj, dw2inv));
    var fakt = 1;
    if (dw1fakt)
        fakt *= factorial(n1);
    if (dw1fakte)
        fakt *= Math.pow(-1, n1) * factorial(n1);
    if (dw2fakt)
        fakt *= factorial(n2);
    if (dw2fakte)
        fakt *= Math.pow(-1, n2) * factorial(n2);

    if (coeff != 1 || fakt != 1)
        sh = sh.map(y => [Fraction(y[0]).mul(coeff).div(Fraction(fakt)), y[1]]);

    sh = vLout_ci(sh);
    if (doutfok > 0) {
        sh = derivOutHn(sh, doutfok);
    };
    if (document.getElementById("xymonom").checked)
        var txt = formazxyMonom(sh);
    else {
        var txt = formazxyV(sh, true, true)
    }
    document.getElementById("shouth").innerHTML = wfejlec + txt /* + shouth2zetabtn */ ;

    txt = txt.replaceAll("clearOv();setOvelem(this);", "");
    inStore(sh, txt);
};
/** 
 * EZT MÉG ÁT KELL ÍRNI
 * 
 * Computes the stuffle (quasi-shuffle) product of two arrays.
 * Elements are interleaved, and matching indices may be summed.
 */
function stuffleProduct(arr1, arr2) {
    // Base Case: If one array is empty, return the other as the only result
    if (arr1.length === 0) return [arr2];
    if (arr2.length === 0) return [arr1];

    const result = [];
    const a = arr1[0];
    const b = arr2[0];
    const rest1 = arr1.slice(1);
    const rest2 = arr2.slice(1);

    // 1. Take first of arr1, stuffle remaining
    stuffleProduct(rest1, arr2).forEach(s => {
        result.push([a, ...s]);
    });

    // 2. Take first of arr2, stuffle remaining
    stuffleProduct(arr1, rest2).forEach(s => {
        result.push([b, ...s]);
    });

    // 3. Combine (stuff) first elements of both, then stuffle remaining
    const combined = a + b; // "a + b" for numbers; adjust for other types
    stuffleProduct(rest1, rest2).forEach(s => {
        result.push([combined, ...s]);
    });

    return result;
};

function xy2XY(str) {
    if (!regvalt.startsWith('hom') && document.getElementById('xX').checked) {
        var X = "X";
        var Y = "Y";
        const toX = document.getElementById("setX").value;
        const toY = document.getElementById("setY").value;
        if (toX.length > 0)
            X = toX;
        if (toY.length > 0)
            Y = toY;
        return str.replaceAll('x', X).replaceAll('y', Y);
    } else
        return str;
};

function XY2xy(str) {
    if (document.getElementById('xX').checked) {
        var X = "X";
        var Y = "Y";
        const toX = document.getElementById("setX").value;
        const toY = document.getElementById("setY").value;
        if (toX.length > 0)
            X = toX;
        if (toY.length > 0)
            Y = toY;
        return str.replaceAll(X, 'x').replaceAll(Y, 'y');
    } else
        return str;
};

function ybontas(str) {
    const pos = str.lastIndexOf("y");
    return str.slice(0, pos + 1);
};

function xystuffle(s1, s2) {
    var result = [];
    if (s1 == "")
        result = [
            [1, s2]
        ];
    else if (s2 == "")
        result = [
            [1, s1]
        ];
    else if (s1.search("y") < 0)
        result = [
            [1, s2 + s1]
        ];
    else if (s2.search("y") < 0)
        result = [
            [1, s1 + s2]
        ];
    else {
        const b1 = ybontas(s1);
        const b2 = ybontas(s2);
        const n = countEndingX(s1);
        const m = countEndingX(s2);
        const xveg = "x".repeat(n + m);
        const v1 = xy2vec(b1)[0];
        const v2 = xy2vec(b2)[0];
        const v = vecList_Ov(stuffleProduct(v1, v2));
        result = v.map(z => [z[0], yvec2xy(z[1]) + xveg]);
    };
    return result;
};

function levagElolrol(str, ch, k) {
    if (k <= 0) return str;
    const regex = new RegExp(`^${ch}{1,${k}}`);
    const regexe = new RegExp(`^${ch}{${k}}`);
    if (regexe.test(str))
        return str.replace(regex, "");
    else
        return "";
};

function levagVegrol(str, ch, k) {
    if (k <= 0) return str;
    const regex = new RegExp(`${ch}{1,${k}}$`);
    const regexv = new RegExp(`${ch}{${k}}$`);
    if (regexv.test(str))
        return str.replace(regex, "");
    else
        return "";
};

function finomConc(s1, s2) {
    if (/\w\^-\d/.test(s1)) {
        var ss1 = s1.split("^");
        st = levagElolrol(s2, ss1[0], Math.abs(ss1[1] * 1));
    } else if (/\w\^-\d/.test(s2)) {
        var ss2 = s2.split("^");
        st = levagVegrol(s1, ss2[0], Math.abs(ss2[1] * 1));
    } else
        st = s1 + s2;
    return st;
};

function concW() {
    const v1 = document.getElementById("w1").value;
    const v2 = document.getElementById("w2").value;
    if ((v1.length > 1 && "tar".startsWith(v1)) || (v2.length > 1 && "tar".startsWith(v2)) || v1.startsWith("tar") || v2.startsWith("tar")) {
        genTar(polyConc);
    } else {
        const s1 = in1_ci(w2xysor(v1)).toLowerCase();
        const s2 = in2_ci(w2xysor(v2)).toLowerCase();
        var st = out_ci(finomConc(s1, s2)) || "";
        const n = doutfok;
        var fakt = 1;
        if (doutfakt)
            fakt *= factorial(n);
        if (doutfakte)
            fakt *= Math.pow(-1, n) * factorial(n);
        if (doutfok > 0 && diffact == "dcn") {
            document.getElementById("shouth").innerHTML = "quasiDeriv(&bullet;): Még nem implementált!";
            return;
        } else
            var dst = derivHn(st, doutfok, doutconj, doutinv);

        const coeff = woutcoeff.mul(w1coeff).mul(w2coeff).div(Fraction(fakt))
        dst = dst.map(y => [Fraction(y[0]).mul(coeff), xy2XY(y[1])]);
        if (document.getElementById("xymonom").checked)
            var txt = formazxyMonom(dst);
        else
            var txt = formazxyV(dst, true, true);

        txt = txt.replace(/(\>)( \+ | − )(\<\/)/g, "$1( )$3");

        document.getElementById("shouth").innerHTML = wfejlec + txt /* + shouth2zetabtn */ ;

        txt = txt.replaceAll("clearOv();setOvelem(this);", "");
        inStore(dst, txt);
    }
};

function polyConc(m1, m2) {
    var out = [];
    if (m2 == undefined)
        m2 = [
            [1, "", [0, "x"]]
        ];
    for (let x of m1) {
        for (let y of m2) {
            //out.push([x[0] * y[0], x[1] + y[1]]);
            out.push([x[0] * y[0], finomConc(x[1], y[1])]);
        }
    };
    var out1 = _.groupBy(out, y => y[1]);
    out1 = _.mapValues(out1, y => _.sum(y.map(z => z[0])));
    out = [];
    _.forEach(out1, function(value, key) {
        out.push([value * 1, key, key[1]]);
    });
    return out;
};

function xyStuffleList(strL) {
    var out = [
        [1, ""]
    ];
    for (let w of strL)
        out = polyStuffle(out, [w]);
    return out;
};

function polyStuffle(strL1, strL2) {
    if (document.getElementById('xX').checked) {
        strL1 = strL1.map(y => [y[0], XY2xy(y[1])]);
        strL2 = strL2.map(y => [y[0], XY2xy(y[1])]);
    };
    var st = []
    for (let u of strL1) {
        for (let v of strL2) {
            st.push([u[0] * v[0], xystuffle(u[1], v[1])]);
        }
    };
    st = _.flatten(st.map(y => y[1].map(z => [y[0] * z[0], z[1]])));
    st = _.groupBy(st, y => y[1]);
    var stobj = [];
    _.forEach(st, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            stobj.push([s, xy2XY(key)]);
        };
    });
    return stobj;
};

function xyList_Ov(st) {
    st = _.groupBy(st, y => y[1]);
    var stobj = [];
    _.forEach(st, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            stobj.push([s, xy2XY(key)]);
        };
    });
    return stobj;
};

function xystuffleW(s1, s2, jelent) {
    var result = [];
    var jelentes = "";
    var st = [];
    if (s1 == "") {
        st = [
            [1, s2]
        ];
        if (jelent) {
            jelentes = "Ha w<sub>1</sub> az üres szó, akkor w<sub>1</sub>&nbsp;&lowast;&nbsp;w<sub>2</sub> = w<sub>2</sub>"
        }
    } else if (s2 == "") {
        st = [
            [1, s1]
        ];
        if (jelent) {
            jelentes = "Ha w<sub>2</sub> az üres szó, akkor w<sub>1</sub>&nbsp;&lowast;&nbsp;w<sub>2</sub> = w<sub>1</sub>"
        }
    } else if (s1.search("y") < 0) {
        st = [
            [1, s2 + s1]
        ];
        if (jelent) {
            jelentes = "Ha w<sub>1</sub>  szó csak x-et tartalmaz, akkor w<sub>1</sub>&nbsp;&lowast;&nbsp;w<sub>2</sub> = w<sub>2</sub>&nbsp;&bullet;&nbsp;w<sub>1</sub>"
        }
    } else if (s2.search("y") < 0) {
        st = [
            [1, s1 + s2]
        ];
        if (jelent) {
            jelentes = "Ha w<sub>2</sub>  szó csak x-et tartalmaz, akkor w<sub>1</sub>&nbsp;&lowast;&nbsp;w<sub>2</sub> = w<sub>1</sub>&nbsp;&bullet;&nbsp;w<sub>2</sub>"
        }
    } else {
        const b1 = ybontas(s1);
        const b2 = ybontas(s2);
        const n = countEndingX(s1);
        const m = countEndingX(s2);
        const xveg = "x".repeat(n + m);
        const v1 = xy2vec(b1)[0];
        const v2 = xy2vec(b2)[0];
        const v = vecList_Ov(stuffleProduct(v1, v2));
        var conjinv = "";
        if (outconj)
            conjinv += "<br/>Konjugálás"
        if (outinv)
            conjinv += "<br/>Invertálás"
        st = v.map(z => [z[0], yvec2xy(z[1]) + xveg]);
        if (jelent) {
            jelentes = "1. A w<sub>1</sub> = " + xy2XYmonom(s1) + " szó végéről levágjuk a(z) <b>" + n + "</b> darab " + xy2XYmonom('x') + " karaktert így a(z) " + xy2XY('y') + " karakterre végzödő <b>" + xy2XYmonom(b1) + "</b>  szót kapjuk, amit átalakítunk <b>v<sub>1</sub></b> = (" + v1 + ") vektorrá.<br/>2. A w<sub>2</sub> = " + xy2XYmonom(s2) + " szó végéről levágjuk a(z) <b>" + m + "</b> darab " + xy2XY('x') + " karaktert  így a(z)  " + xy2XY('y') + " karakterre végzödő <b>" + xy2XYmonom(b2) + "</b> szót kapjuk, amit átalakítunk <b>v<sub>2</sub></b> = (" + v2 + ") vektorrá.<br/>3. Kiszámítjuk a(z) (" + v1 + ")&nbsp;&lowast;&nbsp;(" + v2 + ") stuffle-szorzatot:<br/>";
            jelentes += ms2HTML(v);
            jelentes += "<br>4. Végül minden vektort visszaalakítunk xy-szóvá, és mindegyik végéhez " + n + " + " + m + " = <b>" + (n + m) + "</b> darab " + xy2XY('x') + " karaktert írunk." + conjinv
        };
    };

    if (jelent)
        result = [st, jelentes];
    else
        result = st;
    return result;
};

function stuffleW() {
    const v1 = document.getElementById("w1").value;
    const v2 = document.getElementById("w2").value;
    if ((v1.length > 1 && "tar".startsWith(v1)) || (v2.length > 1 && "tar".startsWith(v2)) || v1.startsWith("tar") || v2.startsWith("tar")) {
        genTar(polyStuffle);
    } else {
        const s1 = in1_ci(w2xysor(v1)).toLowerCase();
        const s2 = in2_ci(w2xysor(v2)).toLowerCase();
        var txt = "";
        const st = xystuffleW(s1, s2, true);
        var txt1 = "";
        if (doutfok > 0 && diffact == "dcn") {
            document.getElementById("shouth").innerHTML = "quasiDeriv(&lowast;): Még nem implementált!";
            return;
        } else
            var dst = derivOutHn(st[0], doutfok);
        const coeff = w1coeff.mul(w2coeff);
        dst = vLout_ci(dst).map(y => [Fraction(y[0]).mul(coeff), xy2XY(y[1])]);
        txt1 = formazxyV(dst, true, true);
        if (txt1.startsWith(" + "))
            txt1 = txt1.slice(3);
        txt1 = xy2XY(txt1)
        var jelentes = "";
        if (doutfok < 1)
            jelentes = "<hr/><span style='font-size:70%;color:#3e3e3e;'>" + st[1] + "</span>";
        txt = txt1 + jelentes;
        document.getElementById("shouth").innerHTML = wfejlec + txt /* + shouth2zetabtn */ ;

        txt = txt.replaceAll("clearOv();setOvelem(this);", "");
        inStore(dst, txt1);
    }
};

function stValasz1(det) {
    const elem = document.getElementById("sthomertek");
    const t = 100000;
    $('#mycellst1 .sagecell_editor textarea.sagecell_commands').val(det);
    $('#mycellst1 .sagecell_input button.sagecell_evalButton').click();
    var ra = setInterval(() => {
        valasz = $('#ideoutst1 .sagecell_sessionOutput pre').text();
        if (valasz != "") {
            clearInterval(ra);
            clearInterval(to);
            elem.innerHTML = " = " + valasz + "<-" + det;
        }
    }, 50);
    var to = setTimeout(() => {
        clearInterval(ra);
        elem.innerHTML = " &rightarrow;A válasz " + t / 1000 + " sec alatt nem érkezett meg.";
    }, t)
};

function stValasz2(det) {
    const elem = document.getElementById("stprodertek");
    const t = 100000;
    $('#mycellst2 .sagecell_editor textarea.sagecell_commands').val(det);
    $('#mycellst2 .sagecell_input button.sagecell_evalButton').click();
    var ra = setInterval(() => {
        valasz = $('#ideoutst2 .sagecell_sessionOutput pre').text();
        if (valasz != "") {
            clearInterval(ra);
            clearInterval(to);
            elem.innerHTML = " = " + valasz + "<-" + det;
        }
    }, 50);
    var to = setTimeout(() => {
        clearInterval(ra);
        elem.innerHTML = " &rightarrow;A válasz " + t / 1000 + " sec alatt nem érkezett meg.";
    }, t)
};

function make2ms(vl) {
    if (vl == undefined)
        return [];
    if (is_ms(vl))
        return vl;
    else
        return [vl];
};

function shHom10() {
    $('#xXsetting').addClass('dumb');
    const s1 = w2xysor(document.getElementById("w1").value).toLowerCase();
    const s2 = w2xysor(document.getElementById("w2").value).toLowerCase();
    const ms1 = xy2XYmonom(s1);
    const ms2 = xy2XYmonom(s2);

    var txt = "<i>A </i>w<sub>1</sub>&nbsp;<span style='font-size:larger;'>&#x29E2;</span>&nbsp;w<sub>2</sub> = " + ms1 + "&nbsp;<span style='font-size:larger;'>&#x29E2;</span>&nbsp;" + ms2 + " = <br/>";
    const st = polyShuffle([
        [1, s1]
    ], [
        [1, s2]
    ]);

    var txt1 = formazxyV(st, false, false);
    txt += txt1 + "<br/> <i>shuffle szorzatban minden szót helyettesítünk a shuffle-regularizáltjával</i><br/>"
    const na = st.length;
    for (var j = 0; j < na; j++) {
        var str = reg10(st[j][1]);
        txt += "<span style='text-decoration: underline;text-underline-offset: 10px;'>(<b>" + (j + 1) + "</b>) reg<sup>10</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -10px;'>&#x29E2;</sub>(" + xy2XYmonom(st[j][1]) + ")</span> = " + formazxyV(str) + "<br/>";
    }
    const regst = _.flatten(st.map(y => reg10(y[1]).map(z => [y[0] * z[0], z[1]])));
    const regstov = xyList_Ov(regst);
    var formregst = formazxyV(regst)
    if (regst.length != regstov.length)
        formregst += " = <span style='background-color:#ffaeae;'>" + formazxyV(regstov) + "</span>";

    const stvec = regstov.map(z => [z[0], xy2vec(z[1])[0]]);
    var stPari = "gp(\"1\")";
    if (stvec.length > 0)
        stPari = vecList2Pari(stvec);

    txt += "<i>A megfelelő behelyettesítés és összevonás után a</i><br/>reg<sup>10</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -10px;'>&#x29E2;</sub>(" + ms1 + "&nbsp;&#x29E2;&nbsp;" + ms2 + ") = <span style='background-color:#ffd0c6;'>" + formregst + "</span> ~ " + ms2HTML(stvec) + "<br/> <i>összeget kapjuk.</i><br/> ";
    const r1 = reg10(s1);
    const r2 = reg10(s2);
    const r1vec = r1.map(y => [y[0], xy2vec(y[1])[0]]);
    const r2vec = r2.map(y => [y[0], xy2vec(y[1])[0]]);

    txt += "<i>A </i>w<sub>1</sub> = " + ms1 + "<i> és a </i>w<sub>2</sub> = " + ms2 + "<i> szavak  shuffle-regularizáltja pedig</i><br/>";
    txt += "reg<sup>10</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -10px;'>&#x29E2;</sub>(" + ms1 + ") = <span style='background-color:#cad2ff;'>" + formazxyV(r1) + "</span> ~ " + ms2HTML(r1vec) + "<br/>" + "reg<sup>10</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -10px;'>&#x29E2;</sub>(" + ms2 + ") = <span style='background-color:#cad2ff;'>" + formazxyV(r2) + "</span> ~ " + ms2HTML(r2vec) + "<br/>";
    var pari1 = "1"
    if (r1vec.length > 0)
        pari1 = vecList2Pari(r1vec).slice(4, -2);
    var pari2 = "1"
    if (r2vec.length > 0)
        pari2 = vecList2Pari(r2vec).slice(4, -2);
    st12Pari = "gp(\"(" + pari1 + ")*(" + pari2 + ")\")";
    txt += "<i> A homomorfizmus teljesülése:</i><br/>&zeta;&hairsp;[reg<sup>10</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -10px;'>&#x29E2;</sub>(w<sub>1</sub>&nbsp;&#x29E2;&nbsp;w<sub>2</sub>)] <span id='sthomertek' style='color:blue;'></span><br/>";
    txt += "<span>&zeta;&hairsp;[reg<sup>10</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -10px;'>&#x29E2;</sub>(w<sub>1</sub>)]&nbsp;&middot;&nbsp;&zeta;&hairsp;[reg<sup>10</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -10px;'>&#x29E2;</sub>(w<sub>2</sub>)] <span id='stprodertek' style='color:blue;'></span>";

    document.getElementById("shouth").innerHTML = txt;
    stValasz1(stPari);
    stValasz2(st12Pari);
    //setTimeout(() => { stValasz2(st12Pari); }, 3000)

};

function stHom0() {
    $('#xXsetting').addClass('dumb');
    const s1 = w2xysor(document.getElementById("w1").value).toLowerCase();
    const s2 = w2xysor(document.getElementById("w2").value).toLowerCase();
    const ms1 = xy2XYmonom(s1);
    const ms2 = xy2XYmonom(s2);

    var txt = "<i>A </i>w<sub>1</sub>&nbsp;&lowast;&nbsp;w<sub>2</sub> = " + ms1 + "&nbsp;&lowast;&nbsp;" + ms2 + " = <br/>";
    const st = xystuffleW(s1, s2, true);
    var nreg = st[0].filter(y => y[1].startsWith('y'));
    var txt1 = formazxyV(st[0], false, false);
    txt1 = txt1.slice(3);
    txt += txt1 + "<br/> <i>stuffle szorzatban a non-asmissible </i>"
    txt += nreg.map(z => " <b>" + xy2XYmonom(z[1]) + "</b>") + " <i>szavakat helyettesítjük a stuffle-regularizáltjukkal</i>.<br/>";
    const na = nreg.length;
    for (var j = 0; j < na; j++)
        txt += "<span style='text-decoration: underline;text-underline-offset: 10px;'>(<b>" + (j + 1) + "</b>) reg<sup>0</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -5px;'>&lowast;</sub>(" + xy2XYmonom(nreg[j][1]) + ")</span> = " + formazxyV(reghar(nreg[j][1])) + "<br/>";

    const regst = _.flatten(st[0].map(y => reghar(y[1]).map(z => [y[0] * z[0], z[1]])));
    const regstov = xyList_Ov(regst);
    var formregst = formazxyV(regst)
    if (regst.length != regstov.length)
        formregst += " = <span style='background-color:#ffaeae;'>" + formazxyV(regstov) + "</span>";

    const stvec = regstov.map(z => [z[0], xy2vec(z[1])[0]]);
    const stPari = vecList2Pari(stvec);

    txt += "<i>A megfelelő behelyettesítés és összevonás után a</i><br/>reg<sup>0</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -5px;'>&lowast;</sub>(" + s1 + "&nbsp;&lowast;&nbsp;" + s2 + ") = <span style='background-color:#ffd0c6;'>" + formregst + "</span> ~ " + ms2HTML(stvec) + "<br/> <i>összeget kapjuk.</i><br/> ";
    const r1 = reghar(s1);
    const r2 = reghar(s2);
    const r1vec = r1.map(y => [y[0], xy2vec(y[1])[0]]);
    const r2vec = r2.map(y => [y[0], xy2vec(y[1])[0]]);
    txt += "<i>A </i>w<sub>1</sub> = " + ms1 + "<i> és a </i>w<sub>2</sub> = " + ms2 + "<i> szavak  stuffle-regularizáltja pedig</i><br/>";
    txt += "reg<sup>0</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -5px;'>&lowast;</sub>(" + ms1 + ") = <span style='background-color:#cad2ff;'>" + formazxyV(r1) + "</span> ~ " + ms2HTML(r1vec) + "<br/>" + "reg<sup>0</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -5px;'>&lowast;</sub>(" + ms2 + ") = <span style='background-color:#cad2ff;'>" + formazxyV(r2) + "</span> ~ " + ms2HTML(r2vec) + "<br/>";
    var pari1 = "1"
    if (r1vec.length > 0)
        pari1 = vecList2Pari(r1vec).slice(4, -2);
    var pari2 = "1"
    if (r2vec.length > 0)
        pari2 = vecList2Pari(r2vec).slice(4, -2);
    st12Pari = "gp(\"(" + pari1 + ")*(" + pari2 + ")\")";

    txt += "<i> A homomorfizmus teljesülése:</i><br/>&zeta;&hairsp;[reg<sup>0</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -5px;'>&lowast;</sub>(w<sub>1</sub>&nbsp;&lowast;&nbsp;w<sub>2</sub>)] <span id='sthomertek' style='color:blue;'></span><br/>";
    txt += "&zeta;&hairsp;[reg<sup>0</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -5px;'>&lowast;</sub>(w<sub>1</sub>)]&nbsp;&middot;&nbsp;&zeta;&hairsp;[reg<sup>0</sup><sub style='font-size: unset;vertical-align: -8px;margin-left: -5px;'>&lowast;</sub>(w<sub>2</sub>)] <span id='stprodertek' style='color:blue;'></span>";
    //txt = xy2XY(txt)

    document.getElementById("shouth").innerHTML = txt;
    stValasz1(stPari);
    stValasz2(st12Pari);
};

function reghar(str) {
    const m = countLeadingY(str);
    const u = xy2XY(str.slice(m));
    var sh = [];
    const Y = xy2XY('y');
    for (var i = 0; i <= m; i++) {
        let yst = [
            [Fraction(Math.pow(-1, i), factorial(i)), ""]
        ];
        if (i > 0)
            for (var j = 1; j <= i; j++)
                yst.push([1, Y]);
        let my = Y.repeat(m - i);
        let yu = my + u;
        let sij = polyStuffle(xyStuffleList(yst), [
            [1, yu]
        ]);
        sh = [...sh, ...sij];
    }
    sh = _.groupBy(sh, y => y[1]);
    var shobj = [];
    _.forEach(sh, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            shobj.push([s, xy2XY(key)]);
        };
    });
    return shobj;
};

function formazreghar(id) {
    var str = w2xysor(document.getElementById(id).value).toLowerCase();
    var txt = formazxyV(reghar(str), false, true);
    document.getElementById("shouth").innerHTML = txt;
    inStore(str, txt);
};

function invreghar(str) {
    const m = countLeadingY(str);
    const u = xy2XY(str.slice(m));
    var sh = [];
    const Y = xy2XY('y');
    for (var i = 0; i <= m; i++) {
        let yst = [
            [1 / factorial(i), ""]
        ];
        if (i > 0)
            for (var j = 1; j <= i; j++)
                yst.push([1, Y]);
        let my = Y.repeat(m - i);
        let yu = reghar(my + u);
        let sij = polyStuffle(yu, xyStuffleList(yst));
        sh = [...sh, ...sij];
    }
    sh = _.groupBy(sh, y => y[1]);
    var shobj = [];
    _.forEach(sh, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            shobj.push([s, xy2XY(key)]);
        };
    });
    return shobj;
};

function formazinvreghar(id) {
    var str = w2xysor(document.getElementById(id).value).toLowerCase();
    var txt = formazxyV(invreghar(str));
    document.getElementById("shouth").innerHTML = txt;
};

function reghar10(str) {
    const m = countLeadingY(str);
    const n = countEndingX(str);
    const u = xy2XY(str.slice(m, str.length - n));
    var sh = [];
    const X = xy2XY('x');
    const Y = xy2XY('y');
    for (var i = 0; i <= m; i++) {
        let y = [
            [Math.pow(-1, i) / factorial(i), ""]
        ];
        if (i > 0)
            for (var k = 1; k <= i; k++)
                y.push([1, Y]);
        for (var j = 0; j <= n; j++) {
            let x = X.repeat(j) || "";
            let my = Y.repeat(m - i);
            let nx = X.repeat(n - j);
            let yux = my + u + nx;
            let sij = polyStuffle(polyStuffle(xyStuffleList(y), [
                [1, yux]
            ]), [
                [Math.pow(-1, j) / factorial(j), x]
            ]);
            sh = [...sh, ...sij];
        };
    }
    sh = _.groupBy(sh, y => y[1]);
    var shobj = [];
    _.forEach(sh, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            shobj.push([s, xy2XY(key.replaceAll(",", ""))]);
        };
    });
    //shobj = shobj.map(y => [Fraction(y[0]).toFraction(), y[1]]).filter(z => z[0] != "0");
    return shobj;
};

function formazreghar10(id) {
    var str = w2xysor(document.getElementById(id).value).toLowerCase();
    var txt = formazxyV(reghar10(str));
    document.getElementById("shouth").innerHTML = txt;
};

function invreghar10(str) {
    const m = countLeadingY(str);
    const n = countEndingX(str);
    const u = xy2XY(str.slice(m, str.length - n));
    var sh = [];
    const X = xy2XY('x');
    const Y = xy2XY('y');
    for (var i = 0; i <= m; i++) {
        let y = [
            [1 / factorial(i), ""]
        ];
        if (i > 0)
            for (var k = 1; k <= i; k++)
                y.push([1, Y]);
        for (var j = 0; j <= n; j++) {
            let x = X.repeat(j) || "";
            let my = Y.repeat(m - i);
            let nx = X.repeat(n - j);
            let yux = reghar10(my + u + nx);
            let sij = polyStuffle(polyStuffle(xyStuffleList(y),
                yux
            ), [
                [1 / factorial(j), x]
            ]);
            sh = [...sh, ...sij];
        };
    }
    sh = _.groupBy(sh, y => y[1]);
    var shobj = [];
    _.forEach(sh, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            shobj.push([s, xy2XY(key.replaceAll(",", ""))]);
        };
    });
    //shobj = shobj.map(y => [Fraction(y[0]).toFraction(), y[1]]).filter(z => z[0] != "0");
    return shobj;
};

function formazinvreghar10(id) {
    var str = w2xysor(document.getElementById(id).value).toLowerCase();
    var txt = formazxyV(invreghar10(str));
    document.getElementById("shouth").innerHTML = txt;
};

function shtuffleW() {
    //closeStore();
    document.getElementById("w1").style.color = "black";
    document.getElementById("w2").style.color = "black";
    $('#xXsetting').removeClass('dumb');
    const elem = document.getElementById("shouth");
    const actel = $('#k1 .keplet.active .kepletvalaszto.selected');
    const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
    w1w2forma(allas);
    const w = regw;
    regvalt = "alap";
    if (actel.length > 0)
        regvalt = actel.attr('data-reg');
    $('.derivtok').addClass('dumb');
    $('#regtbl tr td input.forderiv').addClass('dumb');

    if (regvalt == "alap") {
        $('#regtbl tr td input.forderiv').removeClass('dumb');
        const cel = $('#shoutstore .storeback.active');
        const cel1 = $('#shoutstore .storeback.atiro');
        if (cel.length + cel1.length == 0)
            $('.derivtok').removeClass('dumb');
        if ((dw1fok + dw2fok) != 0) {
            if (allas == 2) {
                if (!ansmode)
                    derivGen(polyStuffle);
                else
                    derivGenOutW(polyStuffle);
            } else if (allas == 0) {
                if (!ansmode)
                    derivGen(polyShuffle);
                else
                    derivGenOutW(polyShuffle);
            } else if (allas == 1) {
                if (!ansmode) {
                    derivGen(polyConc);
                } else
                    derivGenOutW(polyConc);
            }
        } else {
            if (allas == 2) {
                if (!ansmode)
                    stuffleW();
                else
                    genOutW(polyStuffle);
            } else if (allas == 0) {
                if (!ansmode)
                    shuffleW();
                else
                    genOutW(polyShuffle);
            } else if (allas == 1) {
                if (!ansmode) {
                    concW();
                } else
                    genOutW(polyConc);
            }
        }
    } else if (regvalt == "Ash0")
        formazS0reg(w, "");
    else if (regvalt == "Ainvsh0")
        formazinvS0reg(w);
    else if (regvalt == "homsh10")
        shHom10();
    else if (regvalt == "Ash10")
        formazS10reg(w, "");
    else if (regvalt == "Ainvsh10")
        formazinvS10reg(w);
    else if (regvalt == "homst0")
        stHom0();
    else if (regvalt == "Ast0") {
        $('.derivtok').removeClass('dumb');
        formazreghar(w);
    } else if (regvalt == "Ainvst0")
        formazinvreghar(w);
    else if (regvalt == "Ast10")
        formazreghar10(w);
    else if (regvalt == "Ainvst10")
        formazinvreghar10(w);
    else
        elem.innerHTML = regvalt;
    ansfix = false;
    if (ansmode) {
        const txt = $('#wform').html().split("→")[0].slice(0, -40).replace("w1tok", "").replace("w2tok", "").replace("w1w2tok", "");
        $('#answ1').html(txt);
    }
    $("#storeinbtn.dumb").removeClass('dumb');
    $("#wform").removeClass('ans');
    $('#wform').append('<span class="szamlalo">' + curr_v.length + ' tag</span>');
};

function shtuffleWans() {
    if (!ansmode)
        shtuffleW();
    else {
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        document.getElementById("wform").outerHTML = wfejlec;
        $("#storeinbtn").addClass('dumb');
        $('#wform').nextAll().css("opacity", "0.3");
    }
};

function pickKeplet(e) {
    if (!$(e).hasClass("selected")) {
        $(e).parent().find(".selected").removeClass("selected");
        $(e).addClass("selected");
    } else {
        $(e).removeClass("selected");
    }
    shtuffleW();
};

function w1w2Csere() {
    const w1 = document.getElementById("w1");
    const w2 = document.getElementById("w2");
    const t1 = w1.value;
    const t2 = w2.value;
    w1.value = t2;
    w2.value = t1;
    setTimeout(() => { $('#w1,#w2').addClass('villbg'); }, 200)
    setTimeout(() => { $('#w1,#w2').removeClass('villbg') }, 500)
};

function setCalcw(e) {
    if ($(e).hasClass("kiur")) {
        w1w2Csere();
        changeParam();
    } else {
        const id = e.id;
        if (id == "calcw1") {
            document.getElementById("calcw2").classList.remove("kiur");
            document.getElementById("calcw1").classList.add("kiur");
            regw = "w1";
        } else {
            document.getElementById("calcw1").classList.remove("kiur");
            document.getElementById("calcw2").classList.add("kiur");
            regw = "w2";
        }
        setOutput2w(ansmode);
        if (ansmode)
            ansfix = true;
        changeParam();
    }
    windx = 1;
    //windx = $('.wbtn:not(.kiur)').attr('id').slice(-1) * 1;
    $('#windxsub').html(windx);
};

$(document).on('jt:toggled:multi', function(event, target) {
    const id = $(target).parent().parent().parent().parent()[0].id;
    const regvelem = document.getElementById("regv");
    regvelem.parentElement.parentElement.classList.remove('dumb');
    $('.keplet.active').removeClass('active');
    if (id == "cshstselecttarto") {
        var allas = $(target).parent().index();
        var regvallas = $('#shH #regvtarto .jtoggler-btn-wrapper.is-active').index();
        if (allas == 2) {
            $(".shstlabel").html("&lowast;");
            if (regvallas == 0) {
                $('#reghar0_keplet.keplet').addClass('active');
            } else if (regvallas == 2) {
                $('#reghar10_keplet.keplet').addClass('active');
            } else if (regvallas == 1) {
                $('#alap_keplet.keplet').addClass('active');
                $('#alap_keplet.keplet #muveletjel').html("&lowast;");
            }
        } else if (allas == 0) {
            $(".shstlabel").html("&#x29E2;");
            if (regvallas == 0) {
                $('#reg0_keplet.keplet').addClass('active');
            } else if (regvallas == 2) {
                $('#reg10_keplet.keplet').addClass('active');
            } else if (regvallas == 1) {
                $('#alap_keplet.keplet').addClass('active');
                $('#alap_keplet.keplet #muveletjel').html("&#x29E2;");
            }
        } else {
            regvelem.parentElement.parentElement.classList.add("dumb");
            $('.keplet').removeClass('active');
            $('#alap_keplet.keplet').addClass('active');
            $('#alap_keplet.keplet #muveletjel').html("&bullet;");
            //if (!ansmode)
            shtuffleWans();
        }
    } else if (id == "regvtarto") {
        var allas = $(target).parent().index();
        var shallas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        if (allas == 1) {
            $('#alap_keplet.keplet').addClass('active');
        } else if (allas == 0) {
            if (shallas == 0)
                $('#reg0_keplet.keplet').addClass('active');
            else if (shallas == 2)
                $('#reghar0_keplet.keplet').addClass('active');
            else if (shallas == 1)
                $('#alap_keplet.keplet').addClass('active');
            closeStore();
        } else if (allas == 2) {
            if (shallas == 0)
                $('#reg10_keplet.keplet').addClass('active');
            else if (shallas == 2)
                $('#reghar10_keplet.keplet').addClass('active');
            else if (shallas == 1)
                $('#alap_keplet.keplet').addClass('active');
            closeStore();
        }
    }
    //if (!ansmode)
    shtuffleWans();
});

function regValtas() {
    const old = $("#k1 .keplet.active")
    const oid = old[0].id;
    var newid = "";
    if (oid == "reg0_keplet")
        newid = "reg10_keplet";
    else if (oid == "reg10_keplet")
        newid = "reg0_keplet";
    else if (oid == "reghar0_keplet")
        newid = "reghar10_keplet";
    else if (oid == "reghar10_keplet")
        newid = "reghar0_keplet";
    document.getElementById(oid).classList.remove("active");
    document.getElementById(newid).classList.add("active");
};

function shstValtas(e) {
    const st = e.checked;
    if (st) {
        $(".shstlabel").html("&lowast;")
        if ($('#reg0_keplet.keplet').hasClass('active')) {
            $('#reg0_keplet.keplet').removeClass('active');
            $('#reghar0_keplet.keplet').addClass('active');
        } else {
            $('#reg10_keplet.keplet').removeClass('active');
            $('#reghar10_keplet.keplet').addClass('active');
        }
    } else {
        $(".shstlabel").html("&#x29E2;")
        if ($('#reghar0_keplet.keplet').hasClass('active')) {
            $('#reghar0_keplet.keplet').removeClass('active');
            $('#reg0_keplet.keplet').addClass('active');
        } else {
            $('#reghar10_keplet.keplet').removeClass('active');
            $('#reg10_keplet.keplet').addClass('active');
        }
    }
    shtuffleW();
};

function countEndingX(str) {
    // Matches one or more 'x' at the end of string ($)
    str = XY2xy(str);
    const match = str.match(/x+$/);
    return match ? match[0].length : 0;
};

function countLeadingY(str) {
    str = XY2xy(str);
    // Regex to match one or more 'x' characters at the start of the string
    const regex = /^y+/;

    // Use the match() method to find the matching portion
    const match = str.match(regex);

    // If a match is found, return the length of the matched substring
    if (match) {
        return match[0].length;
    } else {
        // If no match (string doesn't start with 'x'), return 0
        return 0;
    }
}

function hlh(e, j) {
    $("#shouth span.hreg.hl").removeClass('hl');
    $('#shouth .ashx,#shouth .kashx').removeClass('hl');
    $(e).addClass('hl');
    $('#shouth .kashx[data-h=' + j + ']').addClass('hl');

};

function khlh(e, j) {
    $('#shouth .ashx,#shouth .kashx:not(.hreg)').removeClass('hl');
    $(e).addClass('hl');
    $('#shouth .ashx[data-h=' + j + ']').addClass('hl');

};

function formazS0reg(id, str0) {
    if (id == "")
        var str = str0;
    else
        str = w2xysor(document.getElementById(id).value).toLowerCase();
    const n = countEndingX(str);
    const a = str.slice(0, str.length - n);
    var ob = [
        [1, [str.split("")]]
    ];
    var txt = "<span style='display:block;background-color:#bfbfbf4f;;margin-bottom:10px;padding-left:5px;'>(A)-ban: u = " + xy2XYmonom(a) + "&in;&nbsp;&#x1d525;y;&nbsp;n = " + n;
    txt += '</span>reg<sup>0</sup><sub><span style="font-size:larger;margin-left:-0.2em;">&#x29E2;</span></sub>(' + xy2XYmonom(str) + ') = <span class="block" style="transform: scale(1.5);">∑</span><sub style="vertical-align:-1.6em;margin-left:-2em;">0&leq;j&leq;' + n + '</sub>  (-1)<sup>j</sup> ' + xy2XYmonom(a) + xy2XYmonom("x") + '<sup>' + n + ' - j</sup><span style="margin:0 3px;">&#x29E2;</span>' + xy2XYmonom("x") + '<sup>j</sup> = ';
    txt += ' <span class="ashx" onclick="hlh(this,0)" data-h="0">' + xy2XYmonom(a) + '<span style="font-weight:600;color:red;">' + xy2XYmonom("x".repeat(n)) + '</span><span style="margin:0 3px;">&#x29E2;</span>( )</span>';
    var txt2 = " <hr/><span class='kashx' data-h='0' onclick='khlh(this,0);'>   <span onclick='regHighlight(this);' class='hreg' data-reg='" + xy2XY(str) + "'>" + xy2XYmonom(str) + '</span></span>';
    if (str.endsWith("y")) {
        document.getElementById("shouth").innerHTML = txt + txt2;
        return;
    };
    var v = "x",
        e = "x".repeat(n - 1);
    for (var j = 1; j < n; j++) {
        var eloj = "+ "
        if (j % 2 == 1)
            var eloj = " − "
        txt += ' <span class="ashx" onclick="hlh(this,' + j + ')" data-h="' + j + '">' + eloj + xy2XYmonom(a) + '<span style="font-weight:600;color:red;">' + xy2XYmonom(e) + '</span>' + '<span style="margin:0 3px;">&#x29E2;</span><span style="font-weight:600;color:blue;">' + xy2XYmonom(v) + '</span></span>';
        ob.push([Math.pow(-1, j), shuffleProduct((a + e).split(""), v.split(""))]);
        txt2 += " <span onclick='khlh(this," + j + ")' class='kashx' data-h='" + j + "'>" + eloj + "<span class='paren'>(</span>" + shufflexy(a + e, v) + "<span class='paren'>)</span></span>";
        v += "x";
        e = e.slice(0, -1);
    }
    var eloj = " + "
    if (n % 2 == 1)
        var eloj = "− "
    txt += ' <span class="ashx" onclick="hlh(this,' + n + ')" data-h="' + n + '">' + eloj + xy2XYmonom(a + e) + '<span style="margin:0 3px;">&#x29E2;</span><span style="font-weight:600;color:blue;">' + xy2XYmonom(v) + '</span></span>';
    txt2 += " <span onclick='khlh(this," + n + ");' class='kashx' data-h='" + n + "'>" + eloj + "<span class='paren'>(</span>" + xy2XY(shufflexy(a + e, v)) + "<span class='paren'>)</span></span>";
    ob.push([Math.pow(-1, n), shuffleProduct((a + e).split(""), v.split(""))]);

    ob = ob.map(y => y[1].map(z => [y[0], z.join('')]));
    ob = _.groupBy(_.flatten(ob), y => y[1]);
    var ovtxt = "";
    var adm = "";
    var szamlalo = 0;
    _.forEach(ob, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        var pl = "+ ";
        if (szamlalo == 0)
            pl = "";
        if (s != 0) {
            if (s == 1) {
                ovtxt += " <span class='hreg' data-reg=" + xy2XY(key) + " onclick='regHighlight(this)'>" + pl + xy2XYmonom(key.replaceAll("y", "y|")) + "</span>";
                adm += " <span class='hreg' data-reg=" + xy2XY(key) + " onclick='regHighlight(this)'>" + pl + "(" + xy2vec(key)[0] + ")" + "</span>";
            } else if (s == -1) {
                ovtxt += " <span class='hreg' data-reg=" + xy2XY(key) + " onclick='regHighlight(this)'>" + "− " + xy2XYmonom(key.replaceAll("y", "y|")) + "</span>";
                adm += " <span class='hreg' data-reg=" + xy2XY(key) + " onclick='regHighlight(this)'>" + " − (" + xy2vec(key)[0] + ")" + "</span>";
            } else if (s > 1) {
                ovtxt += " <span class='hreg' data-reg=" + xy2XY(key) + " onclick='regHighlight(this)'>" + pl + s + "&middot;" + xy2XYmonom(key.replaceAll("y", "y|")) + "</span>";
                adm += " <span class='hreg' data-reg=" + xy2XY(key) + " onclick='regHighlight(this)'>" + pl + s + "&lowast;(" + xy2vec(key)[0] + ")" + "</span>";
            } else if (s < 1) {
                ovtxt += " <span class='hreg' data-reg=" + xy2XY(key) + " onclick='regHighlight(this)'>" + "− " + Math.abs(s) + "&middot;" + xy2XYmonom(key.replaceAll("y", "y|")) + "</span>";
                adm += " <span class='hreg' data-reg=" + xy2XY(key) + " onclick='regHighlight(this)'>" + " − " + Math.abs(s) + "&lowast;(" + xy2vec(key)[0] + ")" + "</span>";
            }
            szamlalo++;
        };
    });
    if (id == "")
        return txt + " = " + txt2 + " = " + "<hr/>" + ovtxt + " = " + "<hr/>" + adm;
    else
        document.getElementById("shouth").innerHTML = txt + " = " + txt2 + " = " + "<hr/>" + ovtxt + " = " + "<hr/>" + adm;
};

function reg0(str) {
    const n = countEndingX(str);
    if (n == 0)
        if (xy2mon)
            return [
                [1, str], xy2XYmonom(str)
            ];
        else
            return [
                [1, str], xy2XY(str.replaceAll("y", "y|"))
            ];
    const a = str.slice(0, str.length - n);
    var ob = [
        [1, [str.split("")]]
    ];
    var v = "x",
        e = "x".repeat(n - 1);
    for (var j = 1; j < n; j++) {
        ob.push([Math.pow(-1, j), shuffleProduct((a + e).split(""), v.split(""))]);
        v += "x";
        e = e.slice(0, -1);
    };
    ob.push([Math.pow(-1, n), shuffleProduct((a + e).split(""), v.split(""))]);

    ob = ob.map(y => y[1].map(z => [y[0], z.join('')]));
    ob = _.groupBy(_.flatten(ob), y => y[1]);
    var ovtxt = "";
    var shobj = [];
    var szamlalo = 0;
    _.forEach(ob, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        var pl = " + ";
        if (szamlalo == 0)
            pl = "";
        if (s != 0) {
            shobj.push([s, key]);
            if (s == 1 || s == -1) {
                ovtxt += pl + xy2XYmonom(key);
            } else {
                ovtxt += pl + Math.abs(s) + "&middot;" + xy2XYmonom(key);
            }
            szamlalo++;
        };
    });
    if (shobj[0][0] < 0)
        ovtxt = ' − <span class="paren">(</span>' + ovtxt + '<span class="paren">)</span>';
    else
        ovtxt = '<span class="paren">(</span>' + ovtxt + '<span class="paren">)</span>';
    //document.getElementById("shouth").innerHTML = ovtxt;
    return [shobj, ovtxt];
};

function formazPoly2Reg0(vL) {
    var txt = "";
    var szamlalo = 0;
    for (let v of vL) {
        var s = v[0];
        var xy = v[1];
        var pl = "+ ";
        if (szamlalo == 0)
            pl = "";
        if (s == 1) {
            if (xy2mon)
                txt += " <span class='hreg' data-reg=" + xy2XY(xy) + " onclick='regHighlight(this)'>" + pl + xy2XYmonom(xy) + "</span>";
            else
                txt += " <span class='hreg' data-reg=" + xy2XY(xy) + " onclick='regHighlight(this)'>" + pl + xy2XY(xy.replaceAll("y", "y|")) + "</span>";
        } else if (s == -1) {
            if (xy2mon)
                txt += " <span class='hreg' data-reg=" + xy2XY(xy) + " onclick='regHighlight(this)'>" + "− " + xy2XYmonom(xy) + "</span>";
            else
                txt += " <span class='hreg' data-reg=" + xy2XY(xy) + " onclick='regHighlight(this)'>" + "− " + xy2XY(xy.replaceAll("y", "y|")) + "</span>";
        } else if (s > 1) {
            if (xy2mon)
                txt += " <span class='hreg' data-reg=" + xy2XY(xy) + " onclick='regHighlight(this)'>" + pl + s + "&middot;" + xy2XYmonom(xy) + "</span>";
            else
                txt += " <span class='hreg' data-reg=" + xy2XY(xy) + " onclick='regHighlight(this)'>" + pl + s + "&middot;" + xy2XY(xy.replaceAll("y", "y|")) + "</span>";
        } else if (s < 1) {
            if (xy2mon)
                txt += " <span class='hreg' data-reg=" + xy2XY(xy) + " onclick='regHighlight(this)'>" + "− " + Math.abs(s) + "&middot;" + xy2XYmonom(xy) + "</span>";
            else
                txt += " <span class='hreg' data-reg=" + xy2XY(xy) + " onclick='regHighlight(this)'>" + "− " + Math.abs(s) + "&middot;" + xy2XY(xy.replaceAll("y", "y|")) + "</span>";
        }
        szamlalo++;
    };
    return txt;
};

function reg0pl(e, str) {
    if ($(e).hasClass('active')) {
        $('#shouth span.reg0kijelzo[data-xy=' + str + ']').removeClass('active');
        $(e).removeClass('active');
        return;
    } else {
        $('#shouth span.reg0pl.active').removeClass('active');
        $('#shouth span.reg0kijelzo.active').removeClass('active');
        $(e).addClass('active');
        const kij = $('#shouth span.reg0kijelzo[data-xy=' + str + ']');
        if (!str.endsWith('y')) {
            var strki = formazS0reg("", str);
            kij.addClass('active');
            kij[0].innerHTML = strki;
        } else {
            kij.addClass('active');
            kij[0].innerHTML = str;
        }
    };
};

function masodiktgl(j) {
    var elem = $('.masodik[data-id=' + j + ']')[0];
    $(elem).toggle();
};

function formazinvS0reg(id) {
    const str = w2xysor(document.getElementById(id).value).toLowerCase();
    const n = countEndingX(str);
    const a = str.slice(0, str.length - n);
    var txt = "<span style='display:block;background-color:#bfbfbf4f;margin-bottom:10px;padding-left:5px;'>(A')-ben: u = " + xy2XYmonom(a) + "&in;&nbsp;&#x1d525;y;&nbsp;n = " + n;
    if (n == 0) {
        txt += '</span><div class="reg0sor"><b style="background-color:#bfbfbf54;padding:0 5px;outline:1px solid #aaa;margin-right: 10px;">j = 0</b><span class="reg0pl" onclick="reg0pl(this,\'' + str + '\');">reg<sup>0</sup><sub><span style="font-size:larger;margin-left:-0.2em;">&#x29E2;</span></sub>(' + xy2XYmonom(a) + '<span style="font-weight:600;color:red;">' + xy2XYmonom("x".repeat(n)) + '</span>)</span>' + '<span style="margin:0 3px;">&#x29E2;</span><span style="font-weight:600;color:blue;">( )</span> =<br/><span class="reg0kijelzo" data-xy="' + str + '"></span><span class="reg0veg">' + str + '<span></div>';
        document.getElementById("shouth").innerHTML = txt;
        return;
    }
    const r0 = reg0(str);
    const r00 = polyShuffle(r0[0], [
        [1, ""]
    ]);
    txt += '</span><div class="reg0sor"><b style="background-color:#bfbfbf54;padding:0 5px;outline:1px solid #aaa;margin-right: 10px;">j = 0</b><span class="reg0pl" onclick="reg0pl(this,\'' + str + '\');">reg<sup>0</sup><sub><span style="font-size:larger;margin-left:-0.2em;">&#x29E2;</span></sub>(' + xy2XYmonom(a) + '<span style="font-weight:600;color:red;">' + xy2XYmonom("x".repeat(n)) + '</span>)</span>' + '<span style="margin:0 3px;">&#x29E2;</span><span style="font-weight:600;color:blue;">( )</span><span style="display:inline;border:1px solid #eac2c2;padding:2px 10px;margin:0 10px;vertical-align: middle;cursor:pointer;background-color:#fffd9f;border-radius: 4px;" onclick="masodiktgl(&quot;0&quot;);">=</span><br/><span class="reg0kijelzo" data-xy="' + str + '"></span><span class="masodik" data-id="0">' + r0[1] + '<span style="margin:0 3px;">&#x29E2;</span><span style="font-weight:600;color:blue;">( )</span> =</span><span class="reg0veg">' + formazPoly2Reg0(r00) + '<span></div>';
    var v = "x",
        e = "x".repeat(n - 1);
    for (var j = 1; j <= n; j++) {
        var r = reg0(a + e);
        if (j == n)
            var er = polyShuffle([r[0]], [
                [1, v]
            ]);
        else
            var er = polyShuffle(r[0], [
                [1, v]
            ]);
        txt += '<div class="reg0sor"><b style="background-color:#bfbfbf54;padding:0 5px;outline:1px solid #aaa;margin-right: 10px;">j = ' + j + '</b><span class="reg0pl" onclick="reg0pl(this,\'' + (a + e).toString().trim() + '\');">reg<sup>0</sup><sub><span style="font-size:larger;margin-left:-0.2em;">&#x29E2;</span></sub>(' + xy2XYmonom(a) + '<span style="font-weight:600;color:red;">' + xy2XYmonom(e) + '</span>)</span>' + '<span style="margin:0 3px;">&#x29E2;</span><span style="font-weight:600;color:blue;">' + xy2XYmonom(v) + '</span></span> <span style="display:inline;border:1px solid #eac2c2;padding:2px 10px;margin:0 10px;vertical-align: middle;cursor:pointer;background-color:#fffd9f;border-radius: 4px;" onclick="masodiktgl(&quot;' + j + '&quot;);">=</span><span class="reg0kijelzo" data-xy="' + (a + e) + '"></span><span class="masodik" data-id="' + j + '">' + r[1] + '<span style="margin:0 3px;">&#x29E2;</span><span style="font-weight:600;color:blue;">' + xy2XYmonom(v) + '</span> =</span><span class="reg0veg">' + formazPoly2Reg0(er) + '<span></div>';
        v += "x";
        e = e.slice(0, -1);
    }
    document.getElementById("shouth").innerHTML = txt;
};

function helpTglafh1(id) {
    var elem = document.getElementById(id);
    var open = elem.style.display;
    var doc = elem.childNodes[1].src;
    if (open == "none" || !doc.endsWith("base_of_halgebra_1.pdf")) {
        elem.childNodes[1].src = "../docs/base_of_halgebra_1.pdf";
        elem.style.display = "block";
    } else
        elem.style.display = "none";
};

function formazxyV(vL, blokk, withid) {
    const Y = xy2XY('y');
    if (vL.length == 0)
        return "( )";
    var txt = ""
    for (let v of vL) {
        var c = v[0];
        if (c == 1)
            c = " + ";
        else if (c > 0) {
            var cc = Fraction(1 * c).toFraction();
            if (cc != "0")
                c = " + " + cc + "&middot;";
            else
                c = 0;
        } else if (c == -1)
            c = " − ";
        else if (c < 0) {
            var cc = Fraction(-1 * c).toFraction();
            if (cc != "0")
                c = " − " + cc + "&middot;";
            else
                c = 0;
        }
        var xy = v[1];
        const xyid = xy || "''";
        if (blokk && !xy2mon) {
            xy = xy.replaceAll('y', 'y|');
        }
        if (withid) {
            if (c != 0) {
                var xystr = xy;
                if (Y != "y")
                    xystr = xy.replaceAll(Y, Y + '|')
                xy = " <span class='hreg' data-reg=" + xyid + " data-c='" + v[0] + "' onclick='regHighlight(this);clearOv();setOvelem(this);'>" + (c + xy2XYmonom(xystr)) + "</span>"
                txt += xy;
            }
        } else {
            if (c != 0)
                if (xy2mon)
                    txt += c + xy2monom(xy2XY(xy));
                else
                    txt += c + xy;
        }
    };
    txt = txt.replace(/(\>)( \+ | − )(\<\/)/g, "$1( )$3");
    txt = xy2XY(txt);
    return txt;
};

var ovosszeg = 0;

function reg10hl(e) {
    const $e = $(e);
    $('#shouth table td.hl').removeClass('hl');
    $e.addClass('hl');
    const rs = formazxyV(JSON.parse($e.attr('data-reg')), true, true);
    const elem = $('#shouth #reg10r');
    elem.addClass('active').html(rs);

    if ($e.find('.ov').length == 0) {
        const fixelem = $('#shouth #reg10ov .hreg.hl');
        const fixreg = fixelem.attr('data-reg');
        fixelem.addClass('szamlalva');
        if (fixreg != undefined) {
            setOvjelj();
        } else if (ovelem != "") {
            document.getElementById("ovjelentes").classList.add('active');
            document.getElementById("ovjelentesj").innerHTML = '<span class="oveleje">0</span>' + xy2XYmonom(ovelem);
            document.getElementById("ovjelentesb").innerHTML = "0";
        } else
            return;
        let parja = $('#shouth #reg10r .hreg[data-reg=' + ovelem + ']');
        let c = 0;
        if (parja.length > 0) {
            c = parja.attr('data-c');
            ovosszeg += 1 * c;
            document.getElementById("ovjelentesb").innerHTML = ovosszeg.toString();
            parja.addClass('hl');
        };
        if (c == 0)
            $e.append('<span class="ov halvany">' + c + '</span>');
        else
            $e.append('<span class="ov">' + c + '</span>');
    } else {
        if (ovelem != "") {
            let parja = $('#shouth #reg10r .hreg[data-reg=' + ovelem + ']');
            parja.addClass('hl');
        }
    };
};

var ovelem = "";

function setOvelem(e) {
    ovelem = $(e).attr('data-reg');
};

function setOvjelj() {
    document.getElementById("ovjelentes").classList.add('active');
    const txt = $('#shouth #reg10ov .hreg.hl.szamlalva').html().trim().replace("+", "").replace("−", "-") || ovelem;
    const pat = new RegExp(`[(${xy2XY('x')}${xy2XY('y')})]`);
    const indx = txt.search(pat);
    var eleje = txt.slice(0, indx - 1).replace('·', '');
    if (eleje == "")
        eleje = "1";
    else if (eleje == "-")
        eleje = "-1";
    eleje = "<span class='oveleje'>" + eleje + "</span>";
    const vege = txt.slice(indx);

    document.getElementById("ovjelentesj").innerHTML = eleje + vege;
};

function clearOv() {
    clearInterval(ra);
    ovosszeg = 0;
    $("#shouth .hreg.hl.szamlalva").removeClass("szamlalva");
    $('#shouth table td .ov').remove();
    $("#ovjelentes").removeClass('active');
    $("#ovjelentesj").html("");
    $("#ovjelentesb").html(ovosszeg);
};

function ovAnimate() {
    ovosszeg = 0;
    document.getElementById("ovjelentesb").innerHTML = ovosszeg;
    $('#shouth table td .ov').remove();
    $('#reg10tbl td.hl').removeClass('hl');
    const N = $('#reg10tbl td:not(.matrixzj)').length;
    const t = document.getElementById("animt").value * 1;
    if (N > 0) {
        var i = 0;
        ra = setInterval(() => {
            $('#reg10tbl td:not(.matrixzj):nth(' + i + ')').click();
            i++;
            if (i == N) {
                clearInterval(ra);
            }
        }, t);
    } else
        return;
};

function reg10(str) {
    const m = countLeadingY(str);
    const n = countEndingX(str);
    const u = xy2XY(str.slice(m, str.length - n));
    var sh = [];
    const X = xy2XY('x');
    const Y = xy2XY('y');
    for (var i = 0; i <= m; i++) {
        let y = Y.repeat(i) || "";
        for (var j = 0; j <= n; j++) {
            let x = X.repeat(j) || "";
            let my = Y.repeat(m - i);
            let nx = X.repeat(n - j);
            let yux = my + u + nx;
            let sij = polyShuffle(polyShuffle([
                [Math.pow(-1, i), y]
            ], [
                [1, yux]
            ]), [
                [Math.pow(-1, j), x]
            ]);
            sh = [...sh, ...sij];
        };
    }
    sh = _.groupBy(sh, y => y[1]);
    var shobj = [];
    _.forEach(sh, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            shobj.push([s, xy2XY(key.replaceAll(",", ""))]);
        };
    });
    return shobj;
};

function polyreg10(strL) {
    if (document.getElementById('xX').checked)
        strL = strL.map(y => [y[0], XY2xy(y[1])]);
    var sh = []
    for (let u of strL)
        sh.push(reg10(u[1]).map(y => [u[0] * y[0], y[1]]));
    sh = _.flatten(sh);
    sh = _.groupBy(sh, y => y[1]);
    var shobj = [];
    _.forEach(sh, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            shobj.push([s, xy2XY(key.replaceAll(",", ""))]);
        };
    });
    document.getElementById("shouth").innerHTML = JSON.stringify(shobj);
    return shobj;
};

function reg10With(str) {
    //str = XY2xy(str);
    const m = countLeadingY(str);
    const n = countEndingX(str);
    const u = xy2XY(str.slice(m, str.length - n));
    /* if (u.length == 0 && n * m == 0) {
        let fej = "<span style='display:block;background-color:#bfbfbf4f;;margin-bottom:10px;padding-left:5px;'>(B)-ben: u = ( ) " + "&notin;&nbsp;&#x1d525;y;&nbsp;m = " + m + ";&nbsp;n = " + n + "</span>";
        let tbl = "";
        let txt = "Ezen speciális paraméterekkel az implementáció nem működik.";
        shobj = [];
        return [fej, tbl, txt, shobj];
    } */

    var sh = [];
    var sc = 2 * m + 1.2;
    var scx = 2.5;
    if (m == 0)
        scx = 1;
    var tbl = "<table id='reg10tbl' class='table-hideable'><tr><td class='matrixzj' rowspan=" + (m + 1) + "><span style='transform: scaleY(" + sc + ") scaleX(" + scx + ");display: inline-block;'>(</span></td>";
    var tbly = "<table id='regytbl' class='table-hideable'>";
    var tblx = "<table  id='regxtbl' class='table-hideable'>";
    const X = xy2XY('x');
    const Y = xy2XY('y');
    for (var j = 0; j <= n; j++) {
        let x = X.repeat(j) || "";
        var scy = 2 * n + 1.2;
        var scxx = 2.3;
        if (n == 0)
            scx = 1;
        if (j == 0)
            tblx += "<tr><td class='matrixzj' rowspan=" + (n + 1) + "><span style='transform: scaleY(" + scy + ") scaleX(" + scx + ");display: inline-block;'>(</span><td style='font-weight:800;'>1</td><td class='matrixzj' rowspan=" + (n + 1) + "><span style='transform: scaleY(" + scy + ") scaleX(" + scx + ");display: inline-block;'>)</span></td><td rowspan=" + (n + 1) + "><span id='ovjelentes'><span id='ovjelentesb'></span><span class='lepteto' onclick='ovAnimate();' style='display:inline-block;padding:5px 5px 5px 7px;margin:4px 5px 4px 5px;border:1px solid #a1a1a1;border-radius:50%;width:20px;height:20px;text-align: center;vertical-align:baseline;cursor:pointer;font-size:20px;line-height: 20px;user-select: none;box-shadow: 0 0 10px 3px #bdbdbd;'>▶</span><span id='ovjelentesj'></span><span class='ovclose' onclick='clearOv();'>&times;</span></span></td></tr>";
        else
            tblx += "<tr><td>" + xy2XYmonom(x) + "</td></tr>";
    };
    tblx += "</table>";
    var vesszo = ","
    for (var i = 0; i <= m; i++) {
        if (i > 0)
            tbl += "<tr>";
        let y = Y.repeat(i) || "";
        for (var j = 0; j <= n; j++) {
            let x = X.repeat(j) || "";
            let my = Y.repeat(m - i);
            let nx = X.repeat(n - j);
            let yux = my + u + nx;
            let sij = polyShuffle(polyShuffle([
                [Math.pow(-1, i), y]
            ], [
                [1, yux]
            ]), [
                [Math.pow(-1, j), x]
            ]);
            sh = [...sh, ...sij];

            vesszo = "";
            if (m == 0 && j != n)
                vesszo = ","
            let eloj = "";
            if ((i + j) % 2 == 1)
                eloj = "−";
            var ustr = u;
            if (i == m && j == n && u == "")
                ustr = "1";
            tbl += "<td data-reg='" + JSON.stringify(sij) + "' onclick='reg10hl(this);'>" + eloj + "<span class='yux y'>" + xy2XYmonom(my) + "</span><span class='yux u'>" + xy2XYmonom(ustr) + "</span><span class='yux x'>" + xy2XYmonom(nx) + "</span>" + vesszo + "</td>";

            if (j == 0) {
                vesszo = ",";
                if (i == m)
                    vesszo = "";
                if (i == 0)
                    tbly += "<tr><td class='matrixzj'><span style='transform: scaleX(1.2);display: inline-block;'>(</span><td style='font-weight:800;'>1" + vesszo + "</td>";
                else
                    tbly += "<td>" + xy2XYmonom(y) + vesszo + "</td>";
                if (i == m)
                    tbly += "<td class='matrixzj'><span style='transform: scaleX(1.2);display: inline-block;'>)</span></td></tr>";
            }
        };
        if (i == 0)
            tbl += "<td class='matrixzj' rowspan=" + (m + 1) + "><span style='transform: scaleY(" + sc + ") scaleX(" + scxx + ");display: inline-block;'>)</span></td>"
        tbl += "</tr>";
    }
    tbl += "</table>";
    tbly += "</table>";
    tbl = "<div class='reg10tarto'>" + tbly + "<span style='margin:0 3px;'>⧢</span>" + tbl + "<span style='margin:0 3px;'>⧢</span>" + tblx + "</div>";
    sh = _.groupBy(sh, y => y[1]);
    var shobj = [];
    var txt = "";
    _.forEach(sh, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            shobj.push([s, xy2XY(key.replaceAll(",", ""))]);
            if (s == 1)
                s = " + ";
            else if (s > 1)
                s = " + " + s + "&middot;"
            else if (s == -1)
                s = " − ";
            else if (s < -1)
                s = " − " + (-1 * s) + "&middot;";
            var xy = key.replaceAll(',', '');
            if (xy2mon)
                xy = " <span class='hreg' data-reg=" + xy + " onclick='regHighlight(this);clearOv();setOvelem(this);'>" + s + xy2monom(xy) + "</span>";
            else
                xy = " <span class='hreg' data-reg=" + xy + " onclick='regHighlight(this);clearOv();setOvelem(this);'>" + s + xy.replaceAll('y', 'y|') + "</span>";
            txt += xy;
        };
    });
    txt = txt.replace(/(\>)( \+ | − )(\<\/)/g, "$1( )$3");
    txt = "<div id='reg10ov'>" + txt + "</div>"
    let fej = "<span style='display:block;background-color:#bfbfbf4f;;margin-bottom:10px;padding-left:5px;'>(B)-ben: u = " + xy2XYmonom(u) + "&in;&nbsp;&#x1d525;y;&nbsp;m = " + m + ";&nbsp;n = " + n + "</span>";
    return [fej, tbl, txt, shobj];
};

function formazS10reg(id, str0) {
    if (id == "")
        var str = str0;
    else
        str = w2xysor(document.getElementById(id).value).toLowerCase();
    const reg = reg10With(str);
    const fej = reg[0];
    const tbl = reg[1];
    const txt = reg[2];
    const kij = "<div id='reg10r'></div>";
    document.getElementById("shouth").innerHTML = fej + tbl + kij + txt;
};

function invreg10With(str) {
    //str = XY2xy(str);
    const m = countLeadingY(str);
    const n = countEndingX(str);
    const u = xy2XY(str.slice(m, str.length - n));
    var sh = [];
    var sc = 2 * m + 1.2;
    var scx = 2.5;
    if (m == 0)
        scx = 1;
    var tbl = "<table id='reg10tbl' class='table-hideable'><tr><td class='matrixzj' rowspan=" + (m + 1) + "><span style='transform: scaleY(" + sc + ") scaleX(" + scx + ");display: inline-block;'>(</span></td>";
    var tbly = "<table id='regytbl' class='table-hideable'>";
    var tblx = "<table  id='regxtbl' class='table-hideable'>";
    const X = xy2XY('x');
    const Y = xy2XY('y');
    for (var j = 0; j <= n; j++) {
        let x = X.repeat(j) || "";
        var scy = 2 * n + 1.2;
        var scxx = 2.3;
        if (n == 0)
            scx = 1;
        if (j == 0)
            tblx += "<tr><td class='matrixzj' rowspan=" + (n + 1) + "><span style='transform: scaleY(" + scy + ") scaleX(" + scx + ");display: inline-block;'>(</span><td style='font-weight:800;'>1</td><td class='matrixzj' rowspan=" + (n + 1) + "><span style='transform: scaleY(" + scy + ") scaleX(" + scx + ");display: inline-block;'>)</span></td><td rowspan=" + (n + 1) + "><span id='ovjelentes'><span id='ovjelentesb'></span><span class='lepteto' onclick='ovAnimate();' style='display:inline-block;padding:5px 5px 5px 7px;margin:4px 5px 4px 5px;border:1px solid #a1a1a1;border-radius:50%;width:20px;height:20px;text-align: center;vertical-align:baseline;cursor:pointer;font-size:20px;line-height: 20px;user-select: none;box-shadow: 0 0 10px 3px #bdbdbd;'>▶</span><span id='ovjelentesj'></span><span class='ovclose' onclick='clearOv();'>&times;</span></span></td></tr>";
        else
            tblx += "<tr><td>" + xy2XYmonom(x) + "</td></tr>";
    };
    tblx += "</table>";
    var vesszo = ","
    for (var i = 0; i <= m; i++) {
        if (i > 0)
            tbl += "<tr>";
        let y = Y.repeat(i) || "";
        for (var j = 0; j <= n; j++) {
            let x = X.repeat(j) || "";
            let my = Y.repeat(m - i);
            let nx = X.repeat(n - j);
            let yux = reg10(my + u + nx);
            let sij = polyShuffle(polyShuffle([
                [1, y]
            ], yux), [
                [1, x]
            ]);
            sh = [...sh, ...sij];

            vesszo = "";
            if (m == 0 && j != n)
                vesszo = ","
            var ustr = u;
            if (i == m && j == n && u == "")
                ustr = "1";
            tbl += "<td data-reg='" + JSON.stringify(sij) + "' onclick='reg10hl(this);'>" + "<span class='yux y'>" + xy2XYmonom(my) + "</span><span class='yux u'>" + xy2XYmonom(ustr) + "</span><span class='yux x'>" + xy2XYmonom(nx) + "</span>" + vesszo + "</td>";

            if (j == 0) {
                vesszo = ",";
                if (i == m)
                    vesszo = "";
                if (i == 0)
                    tbly += "<tr><td class='matrixzj'><span style='transform: scaleX(1.2);display: inline-block;'>(</span><td style='font-weight:800;'>1" + vesszo + "</td>";
                else
                    tbly += "<td>" + xy2XYmonom(y) + vesszo + "</td>";
                if (i == m)
                    tbly += "<td class='matrixzj'><span style='transform: scaleX(1.2);display: inline-block;'>)</span></td></tr>";
            }
        };
        if (i == 0)
            tbl += "<td class='matrixzj' rowspan=" + (m + 1) + "><span style='transform: scaleY(" + sc + ") scaleX(" + scxx + ");display: inline-block;'>)</span></td>"
        tbl += "</tr>";
    }
    tbl += "</table>";
    tbly += "</table>";
    tbl = "<div class='reg10tarto'>" + tbly + "<span style='margin:0 3px;'>⧢</span>" + tbl + "<span style='margin:0 3px;'>⧢</span>" + tblx + "</div>";
    sh = _.groupBy(sh, y => y[1]);
    var shobj = [];
    var txt = "";
    _.forEach(sh, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            shobj.push([s, xy2XY(key.replaceAll(",", ""))]);
            if (s == 1)
                s = " + ";
            else if (s > 1)
                s = " + " + s + "&middot;"
            else if (s == -1)
                s = " − ";
            else if (s < -1)
                s = " − " + (-1 * s) + "&middot;";
            var xy = key.replaceAll(',', '');
            if (xy2mon)
                xy = " <span class='hreg' data-reg=" + xy + " onclick='regHighlight(this);clearOv();setOvelem(this);'>" + s + xy2monom(xy) + "</span>";
            else
                xy = " <span class='hreg' data-reg=" + xy + " onclick='regHighlight(this);clearOv();setOvelem(this);'>" + s + xy.replaceAll('y', 'y|') + "</span>";
            txt += xy;
        };
    });
    if (txt.startsWith("+ "))
        txt = txt.slice(2);
    txt = "<div id='reg10ov'>" + txt + "</div>"
    let fej = "<span style='display:block;background-color:#bfbfbf4f;;margin-bottom:10px;padding-left:5px;'>(B)-ben: u = " + xy2XY(u) + "&in;&nbsp;&#x1d525;y;&nbsp;m = " + m + ";&nbsp;n = " + n + "</span>";
    return [fej, tbl, txt, shobj];
};

function formazinvS10reg(id, str0) {
    const elem = document.getElementById("shouth");
    if (id == "")
        var str = str0;
    else
        str = w2xysor(document.getElementById(id).value).toLowerCase();
    const reg = invreg10With(str);
    const fej = reg[0];
    const tbl = reg[1];
    const txt = reg[2];
    const kij = "<div id='reg10r'></div>";
    elem.innerHTML = fej + tbl + kij + txt;

};

// Admissible kiterjesztes

function Adm(n, k) {
    var out = [];
    if (n > k) {
        comp(n, k);
        out = allcomp.filter(y => y[0] > 1 || y.every(v => v == 1))
    };
    return out;
};

function nonAdm(n, k) {
    comp(n, k);
    return allcomp.filter(y => y[0] == 1);
};


// derivalas h-n

var derivOfX = ["xx"];
var derivOfY = ["xy"];
var dxcoeff = [1];
var dycoeff = [1];
var xy2mon = false;

//       "-2x^7y^3xy^4x^7".replace(/(x\^\d)|(y\^\d)/g,)
function html2string() {
    const elem = document.getElementById("shouth");
    var txt = elem.innerHTML;
    txt = txt.replace(/[·|]/g, "");
    txt = txt.replace(/\<sup\>(\d+)\<\/sup\>/g, "^$1 ");
    //maple forma
    txt = txt.replaceAll("(", "x[[").replaceAll(")", "]]");
    elem.innerHTML = txt;
};

function store2string() {
    $('.lastviewer').each(function() {
        var txt = this.innerHTML;
        txt = txt.replace(/[·|]/g, "");
        txt = txt.replace(/\<sup\>(\d+)\<\/sup\>/g, "^$1 ");
        this.innerHTML = txt;
    });
    const elem = document.getElementById("lastprev");
    if (elem) {
        var txt = elem.innerHTML;
        txt = txt.replace(/[·|]/g, "");
        txt = txt.replace(/\<sup\>(\d+)\<\/sup\>/g, "^$1 ");
        elem.innerHTML = txt;
    };
};

function pow2xysor(str) {
    if (str.indexOf("^") < 0)
        return str;
    else {
        const b = str.split("^");
        const m = b[1] * 1;
        if (m > 0)
            return b[0].repeat(m);
        else
            return str;
    }
};

function monom2xysor(str) {
    var e = str.match(/^[\+\-]?\d?/);
    if (e[0] != "")
        str = str.replace(e, "");
    return e + str.match(/(x\^\d)|(y\^\d)/g).map(y => pow2xysor(y)).join('');
}

function xy2monom(str) {
    const pat = new RegExp(`(${xy2XY('x')})+|(${xy2XY('y')})+`, "g");
    const v = str.match(pat);
    //const v = str.match(/(y)+|(x)+/g);
    if (!v)
        return str;
    var txt = "";
    for (let c of v) {
        if (c.length == 1)
            txt += c[0];
        else
            txt += c[0] + "<sup>" + c.length + "</sup>";
    }
    return txt;
};

function formazxyMonom(vL) {
    if (vL.length == 0)
        return "( )";
    var txt = ""
    for (let v of vL) {
        var c = v[0];
        if (c == 1)
            c = " + ";
        else if (c > 0) {
            var cc = Fraction(1 * c).toFraction();
            if (cc != "0")
                c = " + " + cc + "&middot;";
            else
                c = 0;
        } else if (c == -1)
            c = " − ";
        else if (c < 0) {
            var cc = Fraction(-1 * c).toFraction();
            if (cc != "0")
                c = " − " + cc + "&middot;";
            else
                c = 0;
        }
        var xy = v[1];

        if (xy.length == 0)
            c = c.replace("&middot;", "");
        /*  if (c != 0)
             txt += c + xy2monom(xy2XY(xy)); */

        if (c != 0)
            txt += " <span class='hreg' data-reg=" + xy + " data-c='" + v[0] + "' onclick='regHighlight(this);'>" + (c + xy2XYmonom(xy)) + "</span>"

    };
    txt = txt.replace(/(\>)( \+ | − )(\<\/)/g, "$1( )$3");
    return txt;
};

function set2monom(e) {
    xy2mon = e.checked;
};

function xy2XYmonom(str) {
    if (xy2mon)
        return xy2monom(xy2XY(str));
    else
        return xy2XY(str);
};

function invstr(str) {
    if (str.length == 0)
        return str;
    return _.reverse(str.split('')).join('');
};

function conjstr(str) {
    if (str.length == 0)
        return str;
    var str1 = str.replaceAll("x", "z").replaceAll("y", "x");
    return str1.replaceAll("z", "y");
};

function countX(str) {
    return str.match(/x/g).length;
};

function countY(str) {
    return str.match(/y/g).length;
};

function makexCoeff(str) {
    if (/[^xy]/.test(str)) {
        derivOfX.push(str.replace(/[^xy]/g, ""));
        var nonxy = str.match(/[^xy]/g).join('')
        if (nonxy == "-")
            dxcoeff.push(-1);
        else if (nonxy == "+")
            dxcoeff.push(1);
        else
            dxcoeff.push(nonxy * 1);
    } else {
        derivOfX.push(str);
        dxcoeff.push(1);
    }
};

function makeyCoeff(str) {
    if (/[^xy]/.test(str)) {
        derivOfY.push(str.replace(/[^xy]/g, ""));
        var nonxy = str.match(/[^xy]/g).join('')
        if (nonxy == "-")
            dycoeff.push(-1);
        else if (nonxy == "+")
            dycoeff.push(1);
        else
            dycoeff.push(nonxy * 1);
    } else {
        derivOfY.push(str);
        dycoeff.push(1);
    }
};

function setxyDer(elem, ch) {
    var nstr = elem.value;
    if (nstr.indexOf("^") > -1)
        nstr = nstr.match(/(x(\^\d)?)|(y(\^\d)?)|\+(\d)?|\-(\d)?|^[\+\-]?(\d)?/g).map(y => pow2xysor(y)).join('');
    //nstr = nstr.match(/^[\+\-]?\d?|(x(\^\d)?)|(y(\^\d)?)|\+(\d)?|\-(\d)?/g).map(y => pow2xysor(y)).join(''); régi változat
    var strv = nstr.match(/(\++|\-+)*(\d)*[xy]*/g);
    if (strv[0] != "")
        strv = strv.filter(y => y != "");

    if (ch == "x") {
        derivOfX = [];
        dxcoeff = [];
        for (let str of strv)
            makexCoeff(str);
        //console.log(derivOfX, dxcoeff)
    } else {
        derivOfY = [];
        dycoeff = [];
        for (let str of strv)
            makeyCoeff(str);
        //console.log(derivOfY, dycoeff)
    }
};

function resetSelectDiff() {
    document.getElementById("selectdiff").value = "none";
};

function setxyFakt(e) {
    const id = e.id;
    if (id == "dw1fakt")
        document.getElementById("dw1fakte").checked = false;
    else if (id == "dw1fakte")
        document.getElementById("dw1fakt").checked = false;
    else if (id == "dw2fakt")
        document.getElementById("dw2fakte").checked = false;
    else if (id == "dw2fakte")
        document.getElementById("dw2fakt").checked = false;
    else if (id == "doutfakt")
        document.getElementById("doutfakte").checked = false;
    else if (id == "doutfakte")
        document.getElementById("doutfakt").checked = false;
};

function strList_Ov(st) {
    st = _.groupBy(st, y => y[1]);
    var stobj = [];
    _.forEach(st, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            stobj.push([s, key]);
        };
    });
    return stobj;
};

function wordDer(w, coeff, conj, inv) {
    const n = w.length;
    if (conj)
        w = conjstr(w);
    if (inv)
        w = invstr(w);
    var out = [];
    for (var i = 0; i < n; i++) {
        var xy = w.charAt(i);
        if (xy == "x") {
            for (var j = 0; j < derivOfX.length; j++)
                out.push([coeff * dxcoeff[j], cserelAt(w, i, derivOfX[j])]);
        } else {
            for (var j = 0; j < derivOfY.length; j++)
                out.push([coeff * dycoeff[j], cserelAt(w, i, derivOfY[j])]);
        }
    }
    out = strList_Ov(out);
    if (conj)
        out = out.map(y => [y[0], conjstr(y[1])]);
    if (inv)
        out = out.map(y => [y[0], invstr(y[1])]);
    return out;
};

function derivH(strL, conj, inv) {
    var der = [];
    for (let v of strL) {
        der.push(wordDer(v[1], v[0], conj, inv));
    };
    der = strList_Ov(_.flatten(der));
    return der;
};

function derivHn(str, n, conj, inv) {
    var out = [
        [1, str]
    ];
    if (n > 0 /*&& str.length > 0*/ )
        for (var j = 0; j < n; j++)
            out = derivH(out, conj, inv);
    return out;
};

function polyDerivHn(strL, n, conj, inv) {
    return xyList_Ov(_.flatten(strL.map(y => derivHn(y[1], n, conj, inv).map(z => [y[0] * z[0], z[1]]))))
};

function derivOutHn(strL, n) {
    var out = strL;
    var fakt = 1;
    if (doutfakt)
        fakt *= factorial(n);
    if (doutfakte)
        fakt *= Math.pow(-1, n) * factorial(n);
    if (n > 0)
        for (var j = 0; j < n; j++)
            out = derivH(out, doutconj, doutinv);
    if (woutcoeff != 1 || fakt != 1)
        out = out.map(y => [Fraction(y[0]).mul(woutcoeff).div(Fraction(fakt)), y[1]]);
    return out;
};

function setAnimKeplet(elem) {
    $('#animtbl td.selected').removeClass('selected');
    $(elem).addClass("selected");
};

function setAnimTime(t) {
    root.style.setProperty('--anim-time', t * 0.5 + "s");
};

function alapAnim() {
    sugorun = true;
    lepessoronkov = 1;
    const auto = document.getElementById("setauto").checked;
    const nstr = document.getElementById("nofanim").value;
    const n = nstr * 1;
    const w = w2xysor(document.getElementById("wofanim").value);
    const label = $("#animtbl td.selected .animlabel").text().replace(/[\(\)]/g, "");
    const keplet = $("#animtbl td.selected .animkeplet").html().replaceAll("\n", "").replace(/\s\s+/g, "");
    const Nab = label.split(".")
    const N = Nab[0];
    const ab = Nab[1]
    var xy = "x";
    if (N % 2 == 0)
        xy = "y";
    var muvelet = 0;
    var muvstr = "Műveletnek a shuffle-szorzatot állítjuk be.";
    var bomuvstr = "A baloldal művelete az összefűzés, így azon nem kell állítanunk.";
    if (ab == "a") {
        muvelet = 1;
        muvstr = "A művelet maradhat az összefűzés.";
        bomuvstr = "A baloldali művelet shuffle-szorzatára állunk";
    };
    var w1be = w;
    var dw = "1";
    var xynsora = "2";
    var w2be = xy.repeat(n);
    if (N == 2 || N == 3) {
        w1be = xy.repeat(n);
        w2be = w;
        dw = "2";
        xynsora = "1";
    };
    var dwfokid = "dw" + dw + "fok";
    var rare = "-re";
    if ([3, 6, 8].includes(nstr.slice(-1) * 1 + 2))
        rare = "-ra";

    strinit = "A(z) <div style='border:1px solid;margin:5px 0;padding:3px;'>" + keplet + "</div> képletet fogjuk ellenőrizni <i>n</i> = " + n + ", és <i>w</i> = " + w + " paraméterekkel.";

    lepesObj = {
        "1": { "id": "nstore", "txt": "A tár méretét <i>n</i> + 2 = <b>" + (n + 2) + "</b>" + rare + " állítjuk.", "param": n + 2 },
        "2": { "id": "w1", "txt": "A w<sub>1</sub> szónak <b>" + w1be + "</b> értéket adunk", "param": w1be },
        "3": { "id": "w2", "txt": "A w<sub>2</sub> szónak <b>" + w2be + "</b> értéket adunk", "param": w2be },
        "4": {
            "id": {
                "name": "#cshstselecttarto input.jtoggler-radio",
                "indx": (muvelet + 1) % 2,
                "hl": "#cshstselecttarto .jtoggler-control"
            },
            "txt": bomuvstr
        },
        "5": { "id": "setsign", "txt": "A baloldali szorzatnak ellentétes előjelet adunk..." },
        "6": { "id": "storeinbtn", "txt": "..., és bevisszük a tárba." },
        "7": { "id": "setsign", "txt": "Az ellentétes előjel gombot visszaállítjuk pozitívra." },
        "8": {
            "id": {
                "name": "#cshstselecttarto input.jtoggler-radio",
                "indx": muvelet,
                "hl": "#cshstselecttarto .jtoggler-control"
            },
            "txt": muvstr
        },
        "9": {
            "id": {
                "name": "#setwform,regtbl.table-hideable tbody tr td.hide-column0",
                "indx": "all",
            },
            "txt": "A kimenet képleteit <b>xxyy...</b> formára állítjuk és a táblázat első oszlopát bezárjuk."
        },
    };

    if (N == 1)
        lepesObj["10"] = { "id": "", "txt": "Mivel a képletben a &part; derivált szerepel, ezért w<sub>" + dw + "</sub> sorában a &part;<sub>&lowast;</sub> konjugált és a &part;_ inverz transzformáltak maradhatnak üresen." };
    else if (N == 2)
        lepesObj["10"] = {
            "id": {
                "name": "#dw" + dw + "conj,#dw" + dw + "inv",
                "indx": "all",
            },
            "txt": "Mivel a képletben a &part;<sub>&dagger;</sub> duális derivált szerepel, ezért w<sub>" + dw + "</sub> sorában ki kell pipálnunk a derivált &part;<sub>&lowast;</sub> konjugáltát és a derivált &part;_ inverzét is."
        };
    else if (N == 3)
        lepesObj["10"] = { "id": "dw" + dw + "inv", "txt": "Mivel a képletben a &part;_ inverz derivált szerepel, ezért w<sub>" + dw + "</sub> sorában ki kell pipálnunk a derivált &part;_ inverz transzfolmátját." };
    else if (N == 4)
        lepesObj["10"] = { "id": "dw" + dw + "conj", "txt": "Mivel a képletben a &part;<sub>&lowast;</sub>  konjugált derivált szerepel, ezért w<sub>" + dw + "</sub> sorában ki kell pipálnunk a derivált &part;<sub>&lowast;</sub> konjugált transzfolmátját." };
    if (ab == "a")
        lepesObj["11"] = { "id": "dw" + dw + "fakt", "txt": "A deriváltakat  a fokszámuk faktoriálisával osztva számítjuk." };
    else
        lepesObj["11"] = { "id": "dw" + dw + "fakte", "txt": "A deriváltakat  a fokszámuknak megfelelő előjellel és annak faktoriálisával osztva számítjuk." },
        " + dw + "

    lepesObj["12"] = { "id": "storeinbtn", "txt": "A jobboldali összeg k = 0-hoz tartozó tagját bevisszük a tárba." };
    lepesObj["13"] = { "id": "regtbl.table-hideable tbody tr td.hide-column0", "txt": "A táblázat első oszlopát kinyitjuk." };

    for (var i = 0; i < n; i++) {
        var w2cs = xy.repeat(n - 1 - i);
        lepesObj[(14 + 3 * i).toString()] = { "id": "w" + xynsora, "txt": "A w<sub>" + xynsora + "</sub> szónak <b>" + (w2cs || "üres") + "</b> értéket adunk", "param": w2cs };
        lepesObj[(15 + 3 * i).toString()] = { "id": dwfokid, "txt": "A derivált fokát <b>" + (i + 1) + "</b>-re növeljük.", "param": (i + 1).toString() };
        lepesObj[(16 + 3 * i).toString()] = { "id": "storeinbtn", "txt": "A kimenetet bevisszük a tárba" };
    };

    lepesObj[(14 + 3 * n).toString()] = { "id": "storetglbtn", "txt": "Megnyitjuk a tárat" };
    lepesObj[(15 + 3 * n).toString()] = {
        "id": "lastprev",
        "txt": "Megnézzük a tagok összegét.",
        "inline": "start"
    };
    lepesObj[(16 + 3 * n).toString()] = { "id": "storetglbtn", "txt": "Bezárjuk a tárat" };


    sugolepes = Object.keys(lepesObj).length;
    $('body,body input:not([type="text"]),body .sbtglbtn,body input[type="text"].forderiv').css({
        'pointer-events': 'none',
        'filter': 'contrast(70%)',
    });
    if (auto) {
        alapAnimateAuto(sugolepes + 1);
        resetLap();
        initLepes();
    } else {
        $('#buttonb').addClass('showndown');
        document.getElementById("blepesall").innerHTML = " / " + sugolepes;
        $("#blepeskijelzo").html("0");
        resetLap();
        initLepes();
    }
};

function alapAnimateAuto(N) {
    const t = root.style.getPropertyValue('--anim-time').replace("s", "") * 2500;
    if (N > 0) {
        var i = 0;
        ra = setInterval(() => {
            sugotLeptet();
            i++;
            if (i == N) {
                clearInterval(ra);
            }
        }, t);
    } else
        return;
}

function xydn(n) {
    var out = [];
    for (var i = 0; i < n; i++) {
        var vx = [
            [1, "x".repeat(i)]
        ];
        var vy = [
            [1, "y".repeat(n - 1 - i)]
        ];
        out.push(polyShuffle(vx, vy))
    };
    out = _.flatten(out).map(v => "x" + v[1] + "y").join("+");
    return out;
};

function xyDn(n) {
    return "x".repeat(n) + "y";
};

function xyden(n) {
    return "x".repeat(n) + "y+y" + "x".repeat(n - 1) + "y";
};

function shouthReg() {
    const elem = document.getElementById("shouth");
    const zetaregst = document.getElementById("zetaregsht").checked;
    var vL = [];
    var nonAdm = [];
    var regjel = "&lowast;";
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        if (xy.startsWith("x") && xy.endsWith("y")) {
            vL.push([c, xy])
        } else {
            nonAdm.push([c, xy])
        }
    });
    if (!zetaregst) {
        regjel = "⧢";
        if (nonAdm.length > 0)
            for (let a of nonAdm) {
                var reg = reg10(a[1]);
                for (let r of reg) {
                    var s = Fraction(Math.abs(r[0]));
                    if (s != 0)
                        vL.push([a[0] * r[0], r[1]]);
                }
            };
        vL = xyList_Ov(vL).filter(y => y[0] != 0);
    } else if (zetaregst) {
        if (nonAdm.length > 0)
            for (let a of nonAdm) {
                var reg = reghar10(a[1]);
                for (let r of reg) {
                    var s = Fraction(Math.abs(r[0]));
                    if (s != 0)
                        vL.push([a[0] * r[0], r[1]]);
                }
            };
        vL = xyList_Ov(vL).filter(y => y[0] != 0);
    };
    var txt = formazxyV(vL, true, true);
    //closeTableRow_det2();
    elem.innerHTML = txt /* + shouth2zetabtn */ ;
    txt = "<div class='reglabel'>(reg<sup>10</sup><sub><span class='shstlabel'>" + regjel + "</span></sub>) &rightarrow; </div>" + txt;
    inStore(vL, txt);
    setTimeout(() => {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
};

function togglenoAdm() {
    $("#noAdm").toggleClass('hidden')
};

function shouth2pari() {
    const zetaregst = document.getElementById("zetaregsht").checked;
    var vL = [];
    var noA = "";
    var nonAdm = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        if (xy.startsWith("x") && xy.endsWith("y")) {
            xy = xy2vec(xy)[0];
            vL.push([c, xy])
        } else {
            nonAdm.push([c, xy])
        }
    });
    if (nonAdm.length > 0)
        noA = "<div style='font-size:80%;color:#187568;'>A kimenet tartalmazott olyan szavakat amelyek non-admissible vektorokat reprezentálnak:<div id='noAdm' onclick='togglenoAdm();'>" + JSON.stringify(nonAdm) + "</div> Ezeknek a shuffle-regularizáltjait vettük</div><hr/>";

    if (!zetaregst) {
        for (let a of nonAdm) {
            var reg = reg10(a[1]);
            for (let r of reg) {
                var s = Fraction(Math.abs(r[0]));
                if (s != 0)
                    vL.push([a[0] * r[0], xy2vec(r[1])[0]]);
            }
        }
        vL = ms_Ov(vL).filter(y => y[0] != 0);
    } else if (zetaregst) {
        for (let a of nonAdm) {
            var reg = reghar10(a[1]);
            for (let r of reg) {
                var s = Fraction(Math.abs(r[0]));
                if (s != 0)
                    vL.push([a[0] * r[0], xy2vec(r[1])[0]]);
            }
        }
        vL = ms_Ov(vL).filter(y => y[0] != 0);
    };
    return [vecList2Pari(vL), noA];
};

function shouth2zeta() {
    //closeTableRow_det2();
    const elem = document.getElementById('shouth');
    const t = document.getElementById("tdern").value * 1000;
    const toPari = document.getElementById("onlyPari").checked;
    var fejtxt = "";

    if (!nofejlec && document.getElementById("wform") != undefined)
        fejtxt = document.getElementById("wform").outerHTML || "";

    var shnoa = shouth2pari();
    var sh = shnoa[0];
    const noA = shnoa[1];
    var txt = "";
    if (sh.startsWith("gp")) {
        sh = sh.replace("+-", "-").replaceAll("+", " + ").replaceAll("-", " - ");
        txt += sh.slice(4, -2);
        if (toPari) {
            elem.innerHTML = fejtxt + txt;
            return;
        };
        txt = txt.replaceAll("zetamult([", "&zeta;(");
        txt = txt.replaceAll("])", ")").replaceAll("+", " + ").replaceAll("-", " − ").replaceAll("*", "&lowast;")
        txt = txt.replace("=  +", "=")

        elem.innerHTML = fejtxt + noA + txt;

        $('#mycellst1 .sagecell_editor textarea.sagecell_commands').val(sh);
        $('#mycellst1 .sagecell_input button.sagecell_evalButton').click();
        $('div.sagecell_sessionOutput').css('font-size', '22px');
        var ra = setInterval(() => {
            valasz = $('#ideoutst1 .sagecell_sessionOutput pre').text();
            if (valasz != "") {
                clearInterval(ra);
                clearInterval(to);
                elem.innerHTML = elem.innerHTML + " = <span style='color:red;font-weight:700;'>" + valasz + "</span>";
            }
        }, 50);
        var to = setTimeout(() => {
            clearInterval(ra);
            elem.innerHTML = elem.innerHTML + " &rightarrow; <span style='color:red;font-weight:700;'>A válasz " + t / 1000 + " sec alatt nem érkezett meg.</span>";
        }, t)
    } else {
        elem.innerHTML = fejtxt + sh;
    }
    setTimeout(() => {
        elem.scrollIntoView({ behavior: 'smooth', block: 'end' });
    }, 50);
};

function shouth2vec3() {
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        xy = xy2vec(xy);
        vL.push([c, ...xy])
    });
    return vL;
};

function shouth2reg() {
    const elem = document.getElementById("shouth");
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        if (xy.startsWith("x") & xy.endsWith("y")) {
            var c = this.getAttribute('data-c') * 1;
            vL.push([c, xy, "y"])
        }
        //closeTableRow_det2();
    });

    var txt = "<div id='wform'></div>";
    txt += formazxyMonom(vL);
    elem.innerHTML = txt /* + shouth2zetabtn */ ;
    document.getElementById("wform").outerHTML = wfejlec;
    document.getElementById("w1w2tok").innerHTML = "[" + document.getElementById("w1w2tok").innerHTML + "]<sup>reg</sup>";
    txt = txt.replace("<div id='wform'></div>", "")
    storefej = "[" + storefej + "]<sup>reg</sup>";
    inStore(vL, txt);
    setTimeout(() => {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        $('#wform').append('<span class="szamlalo">' + curr_v.length + ' tag</span>');
    }, 50);
};

function formazVec3List(vL) {
    if (vL.length == 0)
        return "( )";
    var txt = ""
    for (let v of vL) {
        var c = v[0];
        var eloj = " + ";
        const isimag = v[2] == "x";
        var cc = Fraction(1 * c).toFraction();
        if (cc == "0")
            cc = "";
        else
            c0 = 0;
        if (c < 0) {
            eloj = " − ";
        }
        var szorzo = "&middot;";
        if (!isimag && (c == 1 || c == -1)) {
            cc = "";
            szorzo = "";
        }
        var vec = v[1];
        var cimag = cc.replace("-", "");
        if (isimag)
            cimag = "<span class='imagc'>" + cimag + "</span>"

        if (c != 0)
            txt += " <span class='hreg' data-vec=" + JSON.stringify(vec) + " data-c='" + cc + "' data-imag='" + v[2] + "' onclick=''>" + eloj + cimag + szorzo + "(" + vec + ")</span>"

    };
    txt = txt.replaceAll("− -", "− ");
    return txt;

};

function shouth2vec() {
    var elem = document.getElementById("shouth");
    elem.innerHTML = formazVec3List(shouth2vec3());
    //closeTableRow_det2();
};

function shouth2thetac0() {
    var vL = [];
    const C = Fraction(document.getElementById("outderc").value);
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        vL.push([c, xy]);
    });
    return quasiTheta(C, vL);
};

function shouth2thetac() {
    var elem = document.getElementById("shouth");
    const C = document.getElementById("outderc").value;
    const thetaxy = shouth2thetac0();
    var txt = "<div id='wform'></div>";
    if (document.getElementById("xymonom").checked)
        txt += formazxyMonom(thetaxy);
    else {
        txt += formazxyV(thetaxy, true, true)
    }
    elem.innerHTML = txt;
    document.getElementById("wform").outerHTML = wfejlec;
    document.getElementById("w1w2tok").innerHTML = "&Theta;<sup>(" + C + ")</sup>(" + document.getElementById("w1w2tok").innerHTML + ")";
    txt = txt.replace("<div id='wform'></div>", "")
    storefej = "&Theta;<sup>(" + C + ")</sup>(" + storefej + ")";
    inStore(thetaxy, txt);
    setTimeout(() => {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        $('#wform').append('<span class="szamlalo">' + curr_v.length + ' tag</span>');
    }, 50);
};

function phifgv0REGI() {
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        xy = xy2vec(xy);
        xy = usigma0(xy[0]).map(y => [Fraction(c * y[0]), yvec2xy(y[1])]);
        vL.push(xy);
    });
    vL = xyList_OvFrac(_.flatten(vL));
    return vL;
}

/**
 * Kiszámítja egyetlen szó (string) phi-képét: phi(x) = x + y, phi(y) = -y.
 * @param {string} word - Pl. "xyx" (az üres szó "" az 1-nek felel meg)
 * @returns {Array<[Fraction, string]>} - [[coeff, word], ...] formátumban
 */
function phiWord(word) {
    let result = new Map([
        ["", new Fraction(1)]
    ]);

    for (const char of word) {
        const next = new Map();

        for (const [prefix, coeff] of result.entries()) {
            if (char === "x") {
                // phi(x) = x + y
                const wx = prefix + "x";
                const wy = prefix + "y";

                next.set(wx, (next.get(wx) || new Fraction(0)).add(coeff));
                next.set(wy, (next.get(wy) || new Fraction(0)).add(coeff));
            } else if (char === "y") {
                // phi(y) = -y
                const wy = prefix + "y";
                next.set(wy, (next.get(wy) || new Fraction(0)).sub(coeff));
            }
        }
        result = next;
    }

    // Visszaalakítás [[Fraction, string], ...] vektor-vektor formátumba
    const output = [];
    for (const [w, c] of result.entries()) {
        if (!c.equals(0)) {
            output.push([c, w]);
        }
    }
    return output;
};

function phifgv0() {
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        xy = phiWord(xy).map(y => [Fraction(y[0].mul(c)), y[1]]);;
        vL.push(xy);
    });
    vL = xyList_OvFrac(_.flatten(vL));
    return vL;
}

function phifgv() {
    var elem = document.getElementById("shouth");
    const phixy = phifgv0();
    var txt = "<div id='wform'></div>";
    if (document.getElementById("xymonom").checked)
        txt += formazxyMonom(phixy);
    else {
        txt += formazxyV(phixy, true, true)
    }
    elem.innerHTML = txt;
    document.getElementById("wform").outerHTML = wfejlec;
    document.getElementById("w1w2tok").innerHTML = "&phi;(" + document.getElementById("w1w2tok").innerHTML + ")";
    txt = txt.replace("<div id='wform'></div>", "")
    storefej = "&phi;(" + storefej + ")";
    inStore(phixy, txt);
    setTimeout(() => {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        $('#wform').append('<span class="szamlalo">' + curr_v.length + ' tag</span>');
    }, 50);
};

function phifgvd0REGI() {
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        xy = xy2vec(invstr(conjstr(xy)));
        xy = usigma0(xy[0]).map(y => [Fraction(c * y[0]), invstr(conjstr(yvec2xy(y[1])))]);
        vL.push(xy);
    });
    vL = xyList_OvFrac(_.flatten(vL));
    return vL;
}

function phifgvd0() {
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        xy = phiWord(invstr(conjstr(xy))).map(y => [Fraction(y[0].mul(c)), invstr(conjstr(y[1]))]);;
        vL.push(xy);
    });
    vL = xyList_OvFrac(_.flatten(vL));
    return vL;
}

function phifgvd() {
    var elem = document.getElementById("shouth");
    const phixy = phifgvd0();
    var txt = "<div id='wform'></div>";
    if (document.getElementById("xymonom").checked)
        txt += formazxyMonom(phixy);
    else {
        txt += formazxyV(phixy, true, true)
    }
    elem.innerHTML = txt;
    document.getElementById("wform").outerHTML = wfejlec;
    document.getElementById("w1w2tok").innerHTML = "&phi;(" + document.getElementById("w1w2tok").innerHTML + ")";
    txt = txt.replace("<div id='wform'></div>", "")
    storefej = "&phi;<sub style='verical-align:-0.6em;'>&dagger;</sub>(" + storefej + ")";
    inStore(phixy, txt);
    setTimeout(() => {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
        $('#wform').append('<span class="szamlalo">' + curr_v.length + ' tag</span>');
    }, 50);
};

function copy2Clipboard() {
    var txt = document.getElementById("shouth").innerText.replaceAll(" ", "");
    if (!nofejlec && txt.indexOf("\n") > 0)
        txt = txt.split("\n")[1];
    //txt = txt.replace(/[·|]/g, "").replaceAll("(", "x[[").replaceAll(")", "]]");;
    navigator.clipboard.writeText(txt);
    $('#shouth').addClass('villbgdark');
    setTimeout(() => {
        $('#shouth').removeClass('villbgdark');
    }, 300);
};

var kmVecs = [];

function showVecs(elem, i, vec) {
    const kijelzo = document.getElementById("kmkijelzo");
    $('#shouth #kmtbl td.keresztelem').removeClass('keresztelem');
    $(elem).addClass('keresztelem');
    var vecs = kmVecs[i]
    var txt = "";
    if (!vec)
        for (let v of vecs)
            txt += xy2XYmonom(v) + ", ";
    else
        for (let v of vecs) {
            var w = xy2vec(v);
            if (w[1] == "x")
                txt += "(" + w[0] + ")<sub>x</sub>, ";
            else
                txt += "(" + w[0] + "), ";
        }
    kijelzo.innerHTML = txt.slice(0, -2);
};

function shouthKimutatas() {
    kmVecs = [];
    const elem = document.getElementById("shouth");
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        vL.push([c, xy])
    });

    var c = [];
    var db = [];
    var gV = _.groupBy(vL, y => y[0]);

    _.forEach(gV, function(value, key) {
        c.push(key);
        var vl = value.map(y => y[1])
        db.push(vl.length);
        kmVecs.push(vl);
    });
    const n = c.length;
    tbl = "<table id='kmtbl' class='table-hideable' style='font-family:Katex_Math;background-color:inherit;'><tr><td>C</td>";
    for (var i = 0; i < n; i++)
        tbl += "<td onclick='showVecs(this," + i + ",true)'>" + c[i] + "</td>";
    tbl += "<td style='font-weight:800;'>&sum;</td></tr><tr><td>#</td>";
    for (var j = 0; j < n; j++)
        tbl += "<td onclick='showVecs(this," + j + ",false)'>" + db[j] + "</td>";
    tbl += "<td style='font-weight:800;'>" + _.sum(db) + "</td></tr></table>";
    const kijel = "<div id ='kmkijelzo'></div>";
    elem.innerHTML = tbl + kijel;
    setTimeout(() => {
        elem.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
    //closeTableRow_det2();
};

var Ywx = [];
var ywX = [];
var kmYwX = {};
var XwYlevag = false;
var YwXlevag = false;

function groupStringsByStartYAndEndX(strList) {
    return _.groupBy(strList, str => {
        const startY = (str[1].match(/^y+/) || [''])[0].length;
        const endX = (str[1].match(/x+$/) || [''])[0].length;
        Ywx.push(startY);
        ywX.push(endX);
        return `${startY}-${endX}`;
    });
};

function showVecsY(elem, i) {
    const kijelzo = document.getElementById("kmkijelzo");
    $('#shouth #kmtbl tr:nth(0) td.keresztelem').removeClass('keresztelem');
    $(elem).addClass('keresztelem');
    var Xe = $('#shouth #kmtbl tr:nth(1) td.keresztelem').html();
    var txt = "Nincsen y<sup>" + i + "</sup>&bullet;w&bullet;x<sup>" + Xe + "</sup> irreguláris tag."
    var tag = kmYwX[i + "-" + Xe];
    const e = 1 * i;
    const v = 1 * Xe;
    if (tag != undefined) {
        if (YwXlevag) {
            if (e * v > 0) {
                tag = tag.map(y => [y[0], y[1].slice(e, -v)]);
            } else if (v > 0) {
                tag = tag.map(y => [y[0], y[1].slice(0, -v)]);
            } else if (e > 0) {
                tag = tag.map(y => [y[0], y[1].slice(e)]);
            }
        };
        txt = formazxyMonom(tag);
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        storefej = storefej + "&rightarrow;y<sup>" + i + "</sup>(..)x<sup>" + Xe + "</sup>";
        inStore(tag, txt);
    } else {
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        storefej = storefej + "&rightarrow;y<sup>" + i + "</sup>(..)x<sup>" + Xe + "</sup>";
        inStore([], txt);
    };
    kijelzo.innerHTML = txt;
};

function showVecsX(elem, j) {
    const kijelzo = document.getElementById("kmkijelzo");
    $('#shouth #kmtbl tr:nth(1) td.keresztelem').removeClass('keresztelem');
    $(elem).addClass('keresztelem');
    var Ye = $('#shouth #kmtbl tr:nth(0) td.keresztelem').html();
    var txt = "Nincsen y<sup>" + Ye + "</sup>&bullet;w&bullet;x<sup>" + j + "</sup> irreguláris tag."
    var tag = kmYwX[Ye + "-" + j];
    const e = 1 * Ye;
    const v = 1 * j;
    if (tag != undefined) {
        if (YwXlevag) {
            if (e * v > 0) {
                tag = tag.map(y => [y[0], y[1].slice(e, -v)]);
            } else if (v > 0) {
                tag = tag.map(y => [y[0], y[1].slice(0, -v)]);
            } else if (e > 0) {
                tag = tag.map(y => [y[0], y[1].slice(e)]);
            }
        };
        txt = formazxyMonom(tag);
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        storefej = storefej + "&rightarrow;y<sup>" + Ye + "</sup>(..)x<sup>" + j + "</sup>";
        inStore(tag, txt);
    } else {
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        storefej = storefej + "&rightarrow;y<sup>" + Ye + "</sup>(..)x<sup>" + j + "</sup>";
        inStore([], txt);
    };
    kijelzo.innerHTML = txt;

};

function setYwXlevag(e) {
    YwXlevag = e.checked;
    $e0 = $('#shouth #kmtbl tr:nth(0) td.keresztelem')
    $e1 = $('#shouth #kmtbl tr:nth(1) td.keresztelem');
    if ($e0.html() * 1 > 0)
        $e0.trigger('click');
    else if ($e1.html() * 1 > 0)
        $e1.trigger('click');
};

function shouthYwX() {
    YwXlevag = false;
    kmYwX = {};
    Ywx = [];
    ywX = [];
    const elem = document.getElementById("shouth");
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        vL.push([c, xy])
    });

    kmYwX = groupStringsByStartYAndEndX(vL);
    Ywx = _.uniq(Ywx).sort();
    ywX = _.uniq(ywX).sort();

    const ny = Ywx.length;
    const nx = ywX.length;
    const p = '<input type="checkbox" id="ywxlevag" onchange="setYwXlevag(this);" style="height:20px;width:20px;"></br>'
    tbl = "<table id='kmtbl' class='table-hideable' style='font-family:Katex_Math;background-color:inherit;'><tr><td rowspan='2' style='background-color: #555;'>" + p + "</td><td>y<sup>i</sup>...</td>";
    for (var i = 0; i < ny; i++)
        tbl += "<td onclick='showVecsY(this," + Ywx[i] + ")'>" + Ywx[i] + "</td>";
    tbl += "</tr><tr><td>...x<sup>j</sup></td>";
    for (var j = 0; j < nx; j++)
        tbl += "<td onclick='showVecsX(this," + ywX[j] + ")'>" + ywX[j] + "</td>";
    tbl += "</tr></table>";
    const kijel = "<div id ='kmkijelzo'></div>";
    elem.innerHTML = tbl + kijel;
    setTimeout(() => {
        $('#shouth #kmtbl tr:nth(0) td:nth(2)').trigger('click');
        $('#shouth #kmtbl tr:nth(1) td:nth(1)').trigger('click');
        elem.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 200);
};

function groupStringsByStartXAndEndY(strList) {
    return _.groupBy(strList, str => {
        const startX = (str[1].match(/^x+/) || [''])[0].length;
        const endY = (str[1].match(/y+$/) || [''])[0].length;
        Ywx.push(startX);
        ywX.push(endY);
        return `${startX}-${endY}`;
    });
};

function showVecsYr(elem, i) {
    const kijelzo = document.getElementById("kmkijelzo");
    $('#shouth #kmtbl tr:nth(0) td.keresztelem').removeClass('keresztelem');
    $(elem).addClass('keresztelem');
    var Xe = $('#shouth #kmtbl tr:nth(1) td.keresztelem').html();
    var txt = "Nincsen x<sup>" + i + "</sup>&bullet;w&bullet;y<sup>" + Xe + "</sup> reguláris tag."
    var tag = kmYwX[i + "-" + Xe];
    const e = 1 * i;
    const v = 1 * Xe;
    if (tag != undefined) {
        if (XwYlevag) {
            if (e * v > 0) {
                tag = tag.map(y => [y[0], y[1].slice(e, -v)]);
            } else if (v > 0) {
                tag = tag.map(y => [y[0], y[1].slice(0, -v)]);
            } else if (e > 0) {
                tag = tag.map(y => [y[0], y[1].slice(e)]);
            }
        };
        txt = formazxyMonom(tag);
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        storefej = storefej + "&rightarrow;x<sup>" + i + "</sup>(..)y<sup>" + Xe + "</sup>";
        inStore(tag, txt);
    } else {
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        storefej = storefej + "&rightarrow;x<sup>" + i + "</sup>(..)y<sup>" + Xe + "</sup>";
        inStore([], txt);
    };
    kijelzo.innerHTML = txt;
};

function showVecsXr(elem, j) {
    const kijelzo = document.getElementById("kmkijelzo");
    $('#shouth #kmtbl tr:nth(1) td.keresztelem').removeClass('keresztelem');
    $(elem).addClass('keresztelem');
    var Ye = $('#shouth #kmtbl tr:nth(0) td.keresztelem').html();
    var txt = "Nincsen x<sup>" + Ye + "</sup>&bullet;w&bullet;y<sup>" + j + "</sup> reguláris tag."
    var tag = kmYwX[Ye + "-" + j];
    const e = 1 * Ye;
    const v = 1 * j;
    if (tag != undefined) {
        if (XwYlevag) {
            if (e * v > 0) {
                tag = tag.map(y => [y[0], y[1].slice(e, -v)]);
            } else if (v > 0) {
                tag = tag.map(y => [y[0], y[1].slice(0, -v)]);
            } else if (e > 0) {
                tag = tag.map(y => [y[0], y[1].slice(e)]);
            }
        };
        txt = formazxyMonom(tag);
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        storefej = storefej + "&rightarrow;x<sup>" + Ye + "</sup>(..)y<sup>" + j + "</sup>";
        inStore(tag, txt);
    } else {
        const allas = $('#shH #cshstselecttarto .jtoggler-btn-wrapper.is-active').index();
        w1w2forma(allas);
        storefej = storefej + "&rightarrow;x<sup>" + Ye + "</sup>(..)y<sup>" + j + "</sup>";
        inStore([], txt);
    };
    kijelzo.innerHTML = txt;
};

function setXwYlevag(e) {
    XwYlevag = e.checked;
    $('#shouth #kmtbl tr:nth(0) td.keresztelem').trigger('click');
};

function shouthXwY() {
    XwYlevag = false;
    kmYwX = {};
    Ywx = [];
    ywX = [];
    const elem = document.getElementById("shouth");
    var vL = [];
    $("#shouth .hreg").each(function() {
        var xy = this.getAttribute('data-reg');
        var c = this.getAttribute('data-c') * 1;
        vL.push([c, xy])
    });

    kmYwX = groupStringsByStartXAndEndY(vL);
    Ywx = _.uniq(Ywx).sort();
    ywX = _.uniq(ywX).sort();

    const ny = Ywx.length;
    const nx = ywX.length;
    const p = '<input type="checkbox" id="xwylevag" onchange="setXwYlevag(this);" style="height:20px;width:20px;"></br>'
    tbl = "<table id='kmtbl' class='table-hideable' style='font-family:Katex_Math;background-color:inherit;'><tr><td rowspan='2' style='background-color: #555;'>" + p + "</td><td>x<sup>i</sup>...</td>";
    for (var i = 0; i < ny; i++)
        tbl += "<td onclick='showVecsYr(this," + Ywx[i] + ")'>" + Ywx[i] + "</td>";
    tbl += "</tr><tr><td>...y<sup>j</sup></td>";
    for (var j = 0; j < nx; j++)
        tbl += "<td onclick='showVecsXr(this," + ywX[j] + ")'>" + ywX[j] + "</td>";
    tbl += "</tr></table>";
    const kijel = "<div id ='kmkijelzo'></div>";
    elem.innerHTML = tbl + kijel;
    setTimeout(() => {
        $('#shouth #kmtbl tr:nth(0) td:nth(2)').trigger('click');
        $('#shouth #kmtbl tr:nth(1) td:nth(1)').trigger('click');
        elem.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 200);
};


// tree of derivation

function tree_strList_Ov(st) {
    st = _.groupBy(st, y => y[1][0]);
    var stobj = [];
    _.forEach(st, function(val, key) {
        var derivpath = _.flatten(val.map(z => z[1][1]));
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            stobj.push([s, [key, derivpath]]);
        };
    });
    return stobj;
};

function tree_wordDer(wpath, coeff) {
    var w = wpath[0];
    var path = wpath[1];
    const n = w.length;
    var out = [];
    for (var i = 0; i < n; i++) {
        var xy = w.charAt(i);
        if (xy == "x") {
            for (var j = 0; j < derivOfX.length; j++)
                out.push([coeff * dxcoeff[j],
                    [cserelAt(w, i, derivOfX[j]), [...path, [w, i, xy]]]
                ]);
        } else {
            for (var j = 0; j < derivOfY.length; j++)
                out.push([coeff * dycoeff[j],
                    [cserelAt(w, i, derivOfY[j]), [...path, [w, i, xy]]]
                ]);
        }
    }
    //document.getElementById("shouth").innerHTML = JSON.stringify(out)
    out = tree_strList_Ov(out);
    return out;
};

function tree_derivH(strpathL) {
    var der = [];
    for (let v of strpathL) {
        der.push(tree_wordDer(v[1], v[0]));
    };
    der = tree_strList_Ov(_.flatten(der));
    return der;
};

function tree_derivHn(strpath, n) {
    var out = [
        [1, strpath]
    ];
    if (n > 0 /*&& str.length > 0*/ )
        for (var j = 0; j < n; j++)
            out = tree_derivH(out);
    document.getElementById("shouth").innerHTML = JSON.stringify(out)
    return out;
};

function tree_xyList_Ov(st) {
    st = _.groupBy(st, y => y[1]);
    var stobj = [];
    _.forEach(st, function(val, key) {
        var s = _.sum(val.map(y => y[0]));
        if (s != 0) {
            stobj.push([s, xy2XY(key)]);
        };
    });
    return stobj;
};

function tree_polyDerivHn(strL, n, conj, inv) {
    return tree_xyList_Ov(_.flatten(strL.map(y => tree_derivHn(y[1], n, conj, inv).map(z => [y[0] * z[0], z[1]]))))
};

// descends of permutations

function setOutputFontDesc(v) {
    var elem = document.getElementById("descout");
    elem.style.fontSize = v + 'px';
};

function descA(S, n) {
    var m = 1;
    const N = S.length;
    if (N > 0) {
        m = factorial(n) / factorial(S[0]);
        for (var j = 0; j < N - 1; j++)
            m /= factorial(S[j + 1] - S[j]);
        m /= factorial(n - S[N - 1]);
    }
    return m;
};

function descB(S, n) {
    const P = powerSet(S);
    const e = Math.pow(-1, S.length);
    var descB = 0;
    for (let T of P)
        descB += Math.pow(-1, T.length) * descA(T, n);
    return e * descB;
};

function desW(str, m) {
    const w = str.slice(1, -1);
    const N = Math.floor(w.length / m);
    var S = [];
    for (var j = 0; j <= N; j++)
        if (w.charAt(j * m - 1) == 'x')
            S.push(j);
    return Math.pow(-1, S.length) * descA(S, N + 1);
};

function drawBinomialMiddle(n, k) {
    return "<span style='margin-right:3px;display:inline-block;vertical-align:middle;border-left: 2px solid;border-right: 2px solid;border-radius: calc(min(30%,10px));'><table style='border-collapse: collapse;margin: 0 5px;'><tr><td style='text-align:center;'>" + n + "</td></tr><tr><td>" + k + "</td></tr></table></span>";
};

function descSn() {
    const elem = document.getElementById("descout");
    const n = document.getElementById("descN").value * 1;
    const ab = document.getElementById("setDesc").checked;
    var out = "";
    var s = document.getElementById("descS").value;
    if (s.trim().endsWith(","))
        return;
    var S = [];

    try {
        S = _.sortBy(_.uniq(JSON.parse("[" + s + "]")));
        const N = S.length;
        if (Math.max(...S) > n - 1)
            out = "S = {" + S + "} maximális értéke legfeljebb n -1 = " + (n - 1) + " lehet."
        else if (ab) {
            const er = descA(S, n);
            out += "&alpha;({" + S + "}," + n + ") = " + er + "<hr/>";

            out += "&Delta;S = (S<sub>1</sub> - 0, ";
            for (var i = 1; i < N; i++)
                out += "S<sub>" + (i + 1) + "</sub> - S<sub>" + i + "</sub>, ";
            out += "n - S<sub>" + N + "</sub>) = ";

            out += "(" + S[0] + " - 0, ";
            for (var i = 1; i < N; i++)
                out += S[i] + " - " + S[i - 1] + ", "
            out += n + " - " + S[N - 1] + ") = ";

            var dsor = "";
            dsor += S[0] + ", ";
            for (var i = 1; i < N; i++)
                dsor += (S[i] - S[i - 1]) + ", ";
            dsor += (n - S[N - 1]);
            out += "(" + dsor + ")<br/><br/>";
            out += drawBinomialMiddle("n", "&Delta;S") + " = " + drawBinomialMiddle(n, dsor) + " = ";

            let dsorf = dsor.replaceAll(",", "!&middot;") + "!";
            out += formazottTortHTML(n + "!", dsorf) + " = ";

            let fsor = factorial(S[0] * 1) + "&middot;";
            for (var i = 1; i < N; i++)
                fsor += factorial(S[i] - S[i - 1]) + "&middot;";
            fsor += factorial(n - S[N - 1]);
            const fakt = factorial(n);
            out += formazottTortHTML(fakt, fsor) + " = " + er;
        } else {
            const er = descB(S, n);
            const N = S.length;
            const P = _.sortBy(powerSet(S), y => y.length);
            const e = Math.pow(-1, N);
            var err = er;
            if (e == -1)
                err = "(−" + er + ")";
            out += "&beta;({" + S + "}," + n + ") = " + er + "<hr/>"

            out += "<table class='desctbl'><tr style='background-color:#ddd;'><td colspan='2'>T</td><td>(-1)<sup>|T|</sup>&middot;&alpha;(T,n)</td></tr>"
            var szamlalo = 1;
            for (let T of P) {
                out += "<tr><td class='sorsz'>" + szamlalo + ".</td><td>{" + T + "}</td><td>" + Math.pow(-1, T.length) * descA(T, n) + "</td></tr>";
                szamlalo++;
            }
            out += "<tr style='font-weight:800;background-color:#ddd;'><td colspan='2'>&sum;</td><td>" + e * er + "</td></tr></table>";
            out += "&beta;({" + S + "}, " + n + ") = (-1)<sup>|{" + S + "}|</sup>&sum;<sub>T&subseteq;{" + S + "}</sub> &alpha;(T," + n + ") = (-1)<sup>" + N + "</sup>&middot;" + err + " = " + er;
        }
    } catch (error) {
        out = "S = {" + document.getElementById("descS").value + "}; n = " + n + "."
    };

    elem.innerHTML = out;
}

// determinánssal írjuk fel az Ihara-Kaneko deriváltat

function xy2descSor(xy) {
    const v = xy2vec(xy);
    var u = kum(v[0]);
    const n = _.last(u) + 1;
    if (v[1] == "x")
        u = u.slice(0, -1);
    u = [0, ...u, n];
    return u;
};

function dpos(a, b) {
    if (a > b)
        return 0;
    else
        return 1 / math.factorial(b - a);
};

function descMat(u) {
    const n = u.length - 1;
    var mat = [];
    for (var i = 1; i <= n; i++) {
        sor = [];
        for (var j = 1; j <= n; j++)
            sor.push(dpos(u[i - 1], u[j]));
        mat.push(sor);
    }
    return mat;
};

function ritkitas(xy, d) {
    var w = "";
    for (var i = d - 1; i < xy.length; i = i + d)
        w += xy.charAt(i);
    return w;
};

function descxy(xy) {
    xy = xy.slice(1, -1);
    const n = xy.length + 1;
    return math.round(math.factorial(n) * math.det(descMat(xy2descSor(xy))));
};

function descxy0(xy) {
    const n = xy.length + 1;
    const e = xy.split('x').length - 1;
    return math.round(math.factorial(n) * math.pow(-1, e) * math.det(descMat(xy2descSor(xy))));
};

function descXY(xy, n) {
    xy = xy.slice(1, -1);
    xy = ritkitas(xy, n)
    return descxy0(xy);
};

function IKderiv(n, m) {
    var C = allcomps(n * m).map(v => "x" + yvec2xy(v));
    C = C.map(y => [descXY(y, n), y]);
    return C;
};

// EGYÉBB

function xy2dec(xy) {
    return parseInt(xy.replaceAll("x", "1").replaceAll("y", "0"), 2)
};

function dec2xy(d) {
    const bin = d.toString(2)
    return bin.replaceAll("1", "x").replaceAll("0", "y");
};

function korbe(v) {
    var xy = "x" + yvec2xy(v);
    xy = xy.slice(1, -1);
    return ([v, xy2descSor(xy)])
}

function vritkitas(v, n) {
    var xy = "x" + yvec2xy(v);
    xy = ritkitas(xy.slice(1, -1), n);
    return ([v, xy2vec(xy), xy2descSor(xy)])
}

function setxyDern(nstr, ch) {
    var strv = nstr.match(/(\++|\-+)*(\d)*[xy]*/g);
    strv = strv.filter(y => y != "");
    if (ch == "x") {
        derivOfX = [];
        dxcoeff = [];
        for (let str of strv)
            makexCoeff(str);
    } else {
        derivOfY = [];
        dycoeff = [];
        for (let str of strv)
            makeyCoeff(str);
    }
};

function setIKn(n) {
    var dxy = xydn(n);
    setxyDern(dxy, "x");
    dxy = "-" + dxy.replaceAll("+", "-");
    setxyDern(dxy, "y");
    console.log(derivOfX, dxcoeff)
    console.log(derivOfY, dycoeff)
};

// ranking of space by derivation-relation.........................................

var rmat = [];
var matrows = [];
var rref = [];
var fejek = [];
var matRank = 0;
var notInBase = [];
var inBase = [];
var quasid = false;
var _cmin = 0;
var _cmax = 2;
var _cstep = 1;
var rankgrowth = [];
const _cmaxt = { "1": 1, "2": 1, "3": 1, "4": 1, "5": 1, "6": 1, "7": 1, "8": 1, "9": 2, "10": 2, "11": 3, "12": 4, "13": 5, "14": 6, "15": 7 };
var sparsemode = false;
var kutatomode = true;
var matrixba = false;

function setmath(v) {
    if (v * 1 <= 100)
        $('#rankout div:nth(0)').css('max-height', v + 'vh');
    else
        $('#rankout div:nth(0)').css('max-height', 'unset');
};

function tgldimtbl(id) {
    var elem = document.getElementById(id);
    var open = elem.style.display;
    if (open == "none") {
        elem.style.display = "table";
    } else
        elem.style.display = "none";
};

function setKutatoMode(b) {
    const spm = document.getElementById("sparsemode");
    kutatomode = b;
    if (b)
        spm.classList.remove("dumb")
    else {
        if (sparsemode) {
            spm.click();
        }
        spm.classList.add("dumb");
    }
    console.log("kutatomode:", kutatomode, ", sparsemode: ", sparsemode)
};


function pickRankKeplet(e, b) {
    quasid = b;
    if (!$(e).hasClass("selected")) {
        $(e).parent().find(".selected").removeClass("selected");
        $(e).addClass("selected");
    }
};

function runszamitas(id, run) {
    const elem = document.getElementById(id);
    if (run) {
        elem.style.filter = "invert(80%)";
        $('#rankhiba').removeClass('shown');
    } else {
        elem.style.filter = "none";
        $('#ranktarto')[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
};

function getMatrixRankEREDETI(matrix) {
    if (!matrix || matrix.length === 0) return 0;

    const rowCount = matrix.length;
    const colCount = matrix[0].length;

    // Másolat készítése, hogy ne módosítsuk az eredetit
    let mat = matrix.map(row => [...row]);

    let rank = 0;
    //const EPSILON = 1e-5; // Küszöb a lebegőpontos pontatlanságokhoz
    const EPSILON = parseFloat("1e-" + document.getElementById("epsilon").value);

    let pivotRow = 0;
    // Végigmegyünk az oszlopokon
    for (let col = 0; col < colCount && pivotRow < rowCount; col++) {

        // 1. Keressük a legnagyobb pivot elemet az aktuális oszlopban (stabilitás)
        let maxRow = pivotRow;
        for (let i = pivotRow + 1; i < rowCount; i++) {
            if (Math.abs(mat[i][col]) > Math.abs(mat[maxRow][col])) {
                maxRow = i;
            }
        }

        // 2. Ha az oszlopban csak (majdnem) nullák vannak, ugrunk a következő oszlopra
        if (Math.abs(mat[maxRow][col]) < EPSILON) {
            continue;
        }

        // 3. Sorcsere
        [mat[pivotRow], mat[maxRow]] = [mat[maxRow], mat[pivotRow]];

        // 4. A pivot alatti sorok kinullázása
        for (let i = pivotRow + 1; i < rowCount; i++) {
            let factor = mat[i][col] / mat[pivotRow][col];
            // Csak az aktuális oszloptól jobbra lévő elemekkel foglalkozunk
            for (let j = col; j < colCount; j++) {
                mat[i][j] -= factor * mat[pivotRow][j];
            }
        }

        // Ha találtunk pivotot, nő a rang és lépünk a következő sorra
        pivotRow++;
        rank++;
    }

    return rank;
};

function swapArrayElements(array, index1, index2) {
    if (
        index1 < 0 || index2 < 0 ||
        index1 >= array.length || index2 >= array.length
    ) {
        console.error('Invalid index passed to swapArrayElements()');
        return array;
    }
    [array[index1], array[index2]] = [array[index2], array[index1]];

    return array;
};

function getMatrixRank(matrix) {
    if (!matrix || matrix.length === 0) return 0;

    const rowCount = matrix.length;
    const colCount = matrix[0].length;

    // Másolat készítése, hogy ne módosítsuk az eredetit
    let mat = matrix.map(row => [...row]);

    let rank = 0;
    //const EPSILON = 1e-5; // Küszöb a lebegőpontos pontatlanságokhoz
    const EPSILON = parseFloat("1e-" + document.getElementById("epsilon").value);

    let pivotRow = 0;
    // Végigmegyünk az oszlopokon
    for (let col = 0; col < colCount && pivotRow < rowCount; col++) {

        // 1. Keressük a legnagyobb pivot elemet az aktuális oszlopban (stabilitás)
        let maxRow = pivotRow;
        for (let i = pivotRow + 1; i < rowCount; i++) {
            if (Math.abs(mat[i][col]) > Math.abs(mat[maxRow][col])) {
                maxRow = i;
            }
        }

        // 2. Ha az oszlopban csak (majdnem) nullák vannak, ugrunk a következő oszlopra
        if (Math.abs(mat[maxRow][col]) < EPSILON) {
            continue;
        }

        // 3. Sorcsere
        [mat[pivotRow], mat[maxRow]] = [mat[maxRow], mat[pivotRow]];

        // 4. A pivot alatti sorok kinullázása
        for (let i = pivotRow + 1; i < rowCount; i++) {
            let factor = mat[i][col] / mat[pivotRow][col];
            // Csak az aktuális oszloptól jobbra lévő elemekkel foglalkozunk
            for (let j = col; j < colCount; j++) {
                mat[i][j] -= factor * mat[pivotRow][j];
            }
        }

        // Ha találtunk pivotot, nő a rang és lépünk a következő sorra
        pivotRow++;
        rank++;
    }

    return rank;
};

var rankjelentes = ""

function getMatrixRank01() {
    const rowCount = rmat.length;
    const colCount = rmat[0].length;
    let rank = 0;
    //const EPSILON = 1e-5; // Küszöb a lebegőpontos pontatlanságokhoz
    const EPSILON = parseFloat("1e-" + document.getElementById("epsilon").value);
    var pivotRow = 0;
    // Végigmegyünk az oszlopokon
    for (let col = 0; col < colCount && pivotRow < rowCount; col++) {
        // 1. Keressük a legnagyobb pivot elemet az aktuális oszlopban (stabilitás)
        let maxRow = pivotRow;
        for (let i = pivotRow + 1; i < rowCount; i++) {
            if (Math.abs(rmat[i][col]) > Math.abs(rmat[maxRow][col])) {
                maxRow = i;
            }
        }

        // 2. Ha az oszlopban csak (majdnem) nullák vannak, ugrunk a következő oszlopra
        if (Math.abs(rmat[maxRow][col]) < EPSILON) {
            continue;
        }

        // 3. Sorcsere
        [rmat[pivotRow], rmat[maxRow]] = [rmat[maxRow], rmat[pivotRow]];

        // 4. A pivot alatti sorok kinullázása
        for (let i = pivotRow + 1; i < rowCount; i++) {
            let factor = rmat[i][col] / rmat[pivotRow][col];
            // Csak az aktuális oszloptól jobbra lévő elemekkel foglalkozunk
            for (let j = col; j < colCount; j++) {
                rmat[i][j] -= factor * rmat[pivotRow][j];
            }
        }

        // Ha találtunk pivotot, nő a rang és lépünk a következő sorra
        pivotRow++;
        rank++;
        // rankjelentes = "row: " + col + " -> ϱ = " + rank + "\n" };
        console.clear();
        console.log("row: " + pivotRow + "/" + rowCount + "->ϱ = " + rank);
    }
    return rank;
};

function getMatrixRankSpm() {
    const rsize = rmat.size();
    var rowCount = rsize[0];
    var colCount = rsize[1];

    let rank = 0;
    //const EPSILON = 1e-5; // Küszöb a lebegőpontos pontatlanságokhoz
    const EPSILON = parseFloat("1e-" + document.getElementById("epsilon").value);

    let pivotRow = 0;
    var piv = 1;
    // Végigmegyünk az oszlopokon
    for (let col = 0; col < colCount && pivotRow < rowCount; col++) {

        // 1. Keressük a legnagyobb pivot elemet az aktuális oszlopban (stabilitás)
        let maxRow = pivotRow;
        for (let i = pivotRow + 1; i < rowCount; i++) {
            let hat = Math.abs(rmat.get([maxRow, col]))
            if (Math.abs(rmat.get([i, col])) > hat) {
                maxRow = i;
            }
        };

        // 2. Ha az oszlopban csak (majdnem) nullák vannak, ugrunk a következő oszlopra
        if (Math.abs(rmat.get([maxRow, col])) < EPSILON) {
            continue;
        };

        // 3. Sorcsere
        rmat = rmat.clone().swapRows(maxRow, pivotRow);

        // 4. A pivot alatti sorok kinullázása
        piv = rmat.get([pivotRow, col])
        rmat = rmat.map(function(value, index, matrix) {
            var i = index[0];
            var j = index[1];
            if (i > pivotRow && j >= col) {
                let icol = rmat.get([i, col]);
                let jrow = rmat.get([pivotRow, j]);
                if (icol != 0 && jrow != 0) {
                    let factor = icol / piv;
                    return value - factor * jrow;
                } else
                    return value;
            } else
                return 0;
        });

        /*  let piv = rmat.get([pivotRow, col]);
         for (let i = pivotRow + 1; i < rowCount; i++) {
             let factor = rmat.get([i, col]) / piv;
             // Csak az aktuális oszloptól jobbra lévő elemekkel foglalkozunk
             for (let j = col; j < colCount; j++) {
                 let val = rmat.get([i, j]) - factor * rmat.get([pivotRow, j]);
                 rmat.set([i, j], val);
             }
         }; */

        // Ha találtunk pivotot, nő a rang és lépünk a következő sorra
        pivotRow++;
        rank++;

        //rankjelentes += "row: " + pivotRow + "->r = " + rank + "\n";
        console.clear();
        console.log("row: " + pivotRow + "->ϱ = " + rank);
    };

    return rank;
};


function drawRREF(n, m) {
    matRank = 0;
    const shr = document.getElementById("setrsor").checked;
    var shrcls = "";
    if (shr)
        shrcls = " shrink";
    const elem = document.getElementById("rankout");

    var txt = '<span style="display:block;width:fit-content;padding-top:15px;padding-right:15px;padding-bottom:6px;"><table id="rreftbl" class="table-hideable' + shrcls + '"><thead><tr class="fej"><th>&mu;(w)</th>';
    for (var j = 0; j < m; j++)
        txt += '<th class="hide-column hide-col">' + (j + 1) + '</th>';
    txt += '</tr></thead><tbody>';
    for (var sor = 0; sor < n; sor++) {
        txt += "<tr>";
        txt += fejek[sor]
        for (var col = 0; col < m; col++) {
            txt += "<td>" + Fraction(rref[sor][col]).toFraction() + "</td>"
        }
        txt += "</tr>"
    };
    txt += '</tbody></table></span>';
    txt += "<div id='ranktarto'>&varrho; = <span id='rankofmat'>0</span></div>";
    elem.innerHTML = txt;
    return txt;
};

function getMatrixRankAndPrint(matrix) {
    if (!matrix || matrix.length === 0) return 0;

    const rowCount = matrix.length;
    const colCount = matrix[0].length;
    matrows = range(0, colCount - 1);
    fejek = Object.values($('#ranktbl tbody tr th')).slice(0, rowCount).map(y => y.outerHTML);
    rref = matrix.map(row => [...row]); // Másolat
    let rank = 0;
    const EPSILON = 1e-10;

    let pivotRow = 0;
    for (let col = 0; col < colCount && pivotRow < rowCount; col++) {
        // 1. Pivot keresése (legnagyobb elem az oszlopban a stabilitásért)
        let maxRow = pivotRow;
        for (let i = pivotRow + 1; i < rowCount; i++) {
            if (Math.abs(rref[i][col]) > Math.abs(rref[maxRow][col])) maxRow = i;
        }

        if (Math.abs(rref[maxRow][col]) < EPSILON) continue;

        // 2. Sorcsere
        [rref[pivotRow], rref[maxRow]] = [rref[maxRow], rref[pivotRow]];
        [matrows[pivotRow], matrows[maxRow]] = [matrows[maxRow], matrows[pivotRow]];
        [fejek[pivotRow], fejek[maxRow]] = [fejek[maxRow], fejek[pivotRow]];
        // 3. Normalizálás (pivot legyen 1)
        let pivotVal = rref[pivotRow][col];
        for (let j = col; j < colCount; j++) {
            rref[pivotRow][j] /= pivotVal;
        }

        // 4. Kinullázás a pivot ALATT és FELETT (RREF forma)
        for (let i = 0; i < rowCount; i++) {
            if (i !== pivotRow) {
                let factor = rref[i][col];
                for (let j = col; j < colCount; j++) {
                    rref[i][j] -= factor * rref[pivotRow][j];
                }
            }
        }

        pivotRow++;
        rank++;
    }

    // Eredmény kiíratása
    console.log("--- Redukált lépcsős alak ---");
    rref.forEach(row => {
        console.log(`[ ${row.map(n => (Math.abs(n) < EPSILON ? 0 : n).toFixed(0).padStart(6)).join(", ")} ]`);
    });
    console.log("-----------------------------");
    drawRREF(rowCount, colCount)
    return rank;
};

function setOutputFontRank(v) {
    var elem = document.getElementById("rankout");
    var elem1 = document.getElementById("wnmkijelzotarto");
    var elem2 = document.getElementById("notinbase");
    elem.style.fontSize = v + 'px';
    elem1.style.fontSize = v + 'px';
    elem2.style.fontSize = v + 'px';
};

function setbasereg(irr) {
    if (irr)
        document.getElementById("regon").checked = false;
    else
        document.getElementById("irregon").checked = false;
};

function xy2num(xy) {
    xy = xy.slice(1, -1);
    return parseInt(xy.replaceAll("x", "1").replaceAll("y", "0"), 2);
};

function num2xy(d) {
    const bin = d.toString(2)
    return bin.replaceAll("1", "x").replaceAll("0", "y") + "y";
};

function Num2xy(d, N) {
    const bin = d.toString(2)
    var xy = bin.replaceAll("1", "x").replaceAll("0", "y") + "y";
    const m = xy.length
    if (m < N)
        xy = "x" + "y".repeat(N - 1 - m) + xy;
    return xy;
};

function toGrayCode(n) {
    return n ^ (n >>> 1);
};

function invGrayCode(n) {
    let res = 0;
    while (n > 0) {
        res ^= n;
        n >>>= 1;
    }
    return res;
};

function fromGrayCode(gn) {
    var g = gn.toString(2).split("");
    var b = [];
    b[0] = g[0];
    for (var i = 1; i < g.length; i++) {
        b[i] = g[i] ^ b[i - 1];
    }

    return parseInt(b.join(""), 2);
};

function setDerIK(n) {
    m = Math.pow(2, n - 1);
    var out = [];
    for (var i = 0; i < n; i++) {
        var vx = [
            [1, "x".repeat(i)]
        ];
        var vy = [
            [1, "y".repeat(n - 1 - i)]
        ];
        out.push(polyShuffle(vx, vy))
    };
    out = _.flatten(out).map(v => "x" + v[1] + "y");
    derivOfX = [...out];
    derivOfY = [...out];
    dxcoeff = Array(m).fill(1);
    dycoeff = Array(m).fill(-1);
    //console.log(derivOfX, dxcoeff)
    //console.log(derivOfY, dycoeff)
};

function xyIKDeriv(xy) {
    const m = document.getElementById("rankm").value * 1;
    return derivHn(xy, m, false, false);
};

function tdhlRemove() {
    $('#ranktbl.table-hideable tbody tr td.hl').removeClass('hl');
};

function setNMW(e) {
    const nmw = e.getAttribute('data-reg').split("-");
    $("#rankn").val(nmw[0]).trigger("change");
    $("#rankm").val(nmw[1]).trigger("change");
    $("#rankw").val(nmw[2]).trigger("change");
    wIKDeriv0();
};

function wnmReg(vL0) {
    var vL = [];
    var nonAdm = [];
    for (let v of vL0) {
        var xy = v[1];
        var c = v[0];
        if (xy.startsWith("x") && xy.endsWith("y")) {
            vL.push([c, xy])
        } else {
            nonAdm.push([c, xy])
        }
    };

    if (nonAdm.length > 0)
        for (let a of nonAdm) {
            var reg = reg10(a[1]);
            for (let r of reg) {
                var s = Fraction(Math.abs(r[0]));
                if (s != 0)
                    vL.push([a[0] * r[0], r[1]]);
            }
        };
    vL = xyList_OvFrac(vL).filter(y => y[0] != 0);
    return vL;
};

$(document).on('click', '#ranktbl tbody tr.active td:not(.fn-sorszam):not(.fn-clear)', function() {
    $('#wnmkijelzo span.hreg.hl,#ranktbl.table-hideable tbody tr.active td.hl').removeClass('hl');
    const indx = this.cellIndex + 1;
    $(this).addClass('hl')
    const xy = $('#ranktbl tbody tr.fej.vert td:nth-child(' + indx + ')').html();
    cel = $('#wnmkijelzo #preg span.hreg[data-reg="' + xy + '"]');
    if (cel.length == 0)
        cel = $('#wnmkijelzo #pirreg span.hreg[data-reg="' + xy + '"]')
    cel.addClass('hl');
    if (cel[0] != undefined)
        cel[0].scrollIntoView({ inline: 'center', behavior: 'smooth', block: 'center' });
});

$(document).on('click', '#ranktbl tbody  td.fn-clear', function() {
    const indx = this.parentElement.rowIndex - 1;
    var dat = this.previousSibling.previousSibling.getAttribute("data-reg");

    /*  this.parentElement.remove();
     for (var i = indx - 1; i < 10; i++)
         $('#ranktbl tbody tr td.fn-sorszam:nth(' + i + ')').html(i + 1); */

    $target = $(this).parent();
    $target.animate({ opacity: 0.2 }, 200);
    for (var i = indx; i < 10; i++)
        $('#ranktbl tbody tr td.fn-sorszam:nth(' + i + ')').html(i).css({ 'background-color': '#457f88' });
    setTimeout(() => {
        $target.hide(200, function() { $target.remove(); });
        for (var i = indx - 1; i < 10; i++)
            $('#ranktbl tbody tr td.fn-sorszam:nth(' + i + ')').animate({ 'background-color': '#8cffff' }, 300);
    }, 200);

    inBase = inBase.filter(y => y != dat);
    dat = dat.split("-")
    dat[2] = '"' + dat[2] + '"';
    notInBase.push("[" + dat.toString() + "]");
    notInBase = _.uniq(notInBase);

    rmat[indx - 1] = undefined;
    rmat = rmat.filter(y => y != undefined);
    matRank = getMatrixRank(rmat);
    document.getElementById("rankofmat").innerHTML = matRank;
    setTimeout(() => { $('#ranktarto').addClass('villbgdark'); }, 200);
    setTimeout(() => {
        $('#ranktarto').removeClass('villbgdark');
    }, 600);

});

function wIKDeriv0() {
    const m = document.getElementById("rankm").value;
    const n = document.getElementById("rankn").value;
    const w = w2xysor(document.getElementById("rankw").value);
    const a = countLeadingY(w);
    const b = countEndingX(w);
    var irreg = false;
    if (a + b > 0)
        irreg = true;
    const der = xyIKDeriv(w);
    var txt = "<p id='pirreg'>&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>" + m + "</sup>(" + w + ") = ";
    if (document.getElementById("xymonom").checked)
        txt += formazxyMonom(der);
    else {
        txt += formazxyV(der, false, true)
    }
    txt += "</p>";
    var txtr = "<p id='preg'>";
    if (irreg) {
        txtr += "reg<sub>⧢</sub>[&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>" + m + "</sup>(" + w + ")] = ";
        const regst = wnmReg(der);
        if (document.getElementById("xymonom").checked)
            txtr += formazxyMonom(regst);
        else {
            txtr += formazxyV(regst, false, true)
        };
    }
    txtr += "</p>";
    document.getElementById("wnmkijelzo").innerHTML = txt + txtr;
    if (document.getElementById("irregon").checked)
        baseIreg();
    if (document.getElementById("regon").checked)
        baseReg();
};

function wIKDeriv(ranking, norajz, linfugg) {
    var tbl = document.getElementById("ranktbl");
    if (tbl == null) {
        drawTable();
        tbl = document.getElementById("ranktbl");
    };
    const N = document.getElementById("rankN").value * 1;
    const dim = Math.pow(2, N - 2);
    const m = document.getElementById("rankm").value * 1;
    const n = document.getElementById("rankn").value * 1;
    const w = w2xysor(document.getElementById("rankw").value);
    const der = xyIKDeriv(w);

    var txt = "<p id='pirreg'>&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>" + m + "</sup>(" + w + ") = ";
    if (document.getElementById("xymonom").checked)
        txt += formazxyMonom(der);
    else {
        txt += formazxyV(der, false, true)
    };
    txt += "</p>";
    var txtr = "<p id='preg'>";
    var v = Array(dim).fill(0);
    const regst = wnmReg(der);
    const a = countLeadingY(w);
    const b = countEndingX(w);
    var irreg = false;
    if (a + b > 0)
        irreg = true;
    if (a + b >= m)
        txtr += "<br/>a + b = " + a + " + " + b + " &geq; " + m;
    else if (regst[0][1].length == N) {
        var rankprev = matRank;
        for (let t of regst) {
            var indx = xy2num(t[1]);
            v[indx] = t[0];
        };
        rmat.push(v);
        rankgrowth.push(n)
        matRank = getMatrixRank(rmat);
        if (matRank < rankprev) {
            var hb = document.getElementById("rankout").appendChild(document.createElement("div"));
            $(hb).css({ outline: "3px solid red", padding: "2px", margin: "10px" });
            hb.innerHTML = "Numerikus instabilitás! Probálja meg a beállításokban az &epsilon; pontosságot meghatározó<b> m = " + document.getElementById("epsilon").value + "</b> szám értékét csökkenteni.<br/>n = " + n + ", m = " + m + ", w = " + w + " &varrho; = " + matRank + ", &varrho;<sub>prev</sub> = " + rankprev;
            return;
        } else if (ranking && matRank == rankprev) {
            rankgrowth.pop();
            rmat.pop();
            if (linfugg) {
                var vs = math.multiply(math.pinv(math.transpose(rmat).map(y => y.map(z => Fraction(z).toFraction() * 1))), v.map(z => Fraction(z).toFraction() * 1)).map(y => Fraction(y).toFraction());
                notInBase.push([n, m, w, xy2num(w), matRank, vs]);
            } else
                notInBase.push([n, m, w, xy2num(w), matRank, vs]);
            return;
        } else if (!norajz) {
            const row = tbl.insertRow();
            notInBase = notInBase.filter(y => y != '[' + n + ',' + m + ',"' + w + '"]');
            if (irreg) {
                row.classList.add('irreg');
                txtr = "reg<sub>⧢</sub>[&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>" + m + "</sup>(" + w + ")] = ";
                if (document.getElementById("xymonom").checked)
                    txtr += formazxyMonom(regst);
                else {
                    txtr += formazxyV(regst, false, true)
                };
            };
            txtr += "</p>";

            const cell0 = row.appendChild(document.createElement("th"));
            cell0.innerHTML = "&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>" + m + "</sup>(" + w + ")"; // (" + matRank + ")";
            cell0.setAttribute('data-reg', n + '-' + m + '-' + w);
            cell0.onclick = function() {
                tdhlRemove();
                hlThisRow(this);
                setNMW(this);
                //$(this).closest('tr').toggleClass('hidden');
            };

            const cells = row.insertCell(1);
            cells.innerHTML = matRank;
            cells.classList.add("fn-sorszam")

            const cellt = row.insertCell(2);
            cellt.innerHTML = "<span>&times</span>";
            cellt.classList.add("fn-clear")

            for (var i = 3; i <= dim + 2; i++) {
                var cell = row.insertCell(i);
                cell.innerHTML = v[i - 3];
                document.getElementById("rankofmat").innerHTML = matRank;
            };
        }
    } else txtr += "<br/>nem illeszthető be";
    document.getElementById("wnmkijelzo").innerHTML = txt + txtr;
    document.getElementById("rankofmat").innerHTML = matRank;
    if ($('#ranktbl tr:last')[0] != undefined)
        $('#ranktbl tr:last')[0].scrollIntoView({ inline: 'start', behavior: 'smooth', block: 'start' });
    return v;
};

function addBaseb() {
    //const nodraw = document.getElementById("nodraw").checked;
    if (quasid)
        cwIKDeriv(false, nodraw);
    else
        wIKDeriv(false, nodraw, false);
};

function addBase() {
    if (quasid)
        cwIKDeriv(false, false);
    else
        wIKDeriv(false, false, false);
};

function rankRemoveOLD() {
    rmat.pop();
    const tbl = document.getElementById("ranktbl");
    tbl.deleteRow(-1);
    matRank = getMatrixRank(rmat);
    document.getElementById("rankofmat").innerHTML = matRank;
};

function rankRemove() {
    rmat.pop();
    inBase.pop();
    const tbl = document.getElementById("ranktbl");
    if (tbl != null) {
        var dat = tbl.rows[tbl.rows.length - 1].firstChild.getAttribute('data-reg');
        dat = dat.split("-")
        dat[2] = '"' + dat[2] + '"';
        tbl.deleteRow(-1);
        notInBase.push("[" + dat.toString() + "]");
        notInBase = _.uniq(notInBase);
    }

    matRank = getMatrixRank(rmat);
    document.getElementById("rankofmat").innerHTML = matRank;
};

function stopra() {
    if (ra)
        clearInterval(ra);
    setTimeout(() => { $('#rankout').addClass('villbgdark'); }, 200);
    setTimeout(() => {
        $('#rankout').removeClass('villbgdark');
        $("#rankminus,#rankplus").removeClass("dumb");
    }, 800);
    if (!sparsemode)
        var txt = "A futást a " + ra + ". számítás elvégzésekor megszakitották\nA memóriában tárolt mátrix jelenlegi mérete: " + rmat.length + " X " + rmat[0].length + "\nSzeretné kiszámítani a rangját?";
    else
        var txt = "A futást a " + ra + ". számítás elvégzésekor megszakitották\nA memóriában tárolt mátrix jelenlegi mérete: " + rmat.size()[0] + " X " + rmat.size()[1] + "\nSzeretné kiszámítani a rangját?";
    var conf = confirm(txt)
    if (conf) {
        const N = document.getElementById("rankN").value * 1;
        matRank = getMatrixRank(rmat);
        document.getElementById("rankofmat").innerHTML = matRank;
        runszamitas('k3', false);
        rankHiba(N, irreg)
    } else
        runszamitas('k3', false);
};

function rankHiba(N, irreg) {
    $('#ranktarto').removeClass('hiba');
    if (quasid) {
        if (irreg)
            var ert = $('#dimtbl tbody tr:nth-child(4) td:nth-child(' + (N - 1) + ')').text() * 1
        else
            var ert = $('#dimtbl tbody tr:nth-child(3) td:nth-child(' + (N - 1) + ')').text() * 1
        txt = 'A kiszámított ' + matRank + ' értéke nem egyezik meg a táblázatban feltüntetett ' + ert + ' értékkel.'
        const ccurr = document.getElementById("cmax").value * 1;
        if (ccurr < _cmaxt[N])
            txt += ' Ennek a legvalószínűbb oka az lehet, hogy c<sub>max</sub> jelenlegi ' + ccurr + ' értéke kisebb, mint a javasolt ' + _cmaxt[N] + ' érték. Probálja meg a béállításokban c<sub>max</sub> értékét ' + _cmaxt[N] + '-ra/re növelni.';
        const ccurr0 = document.getElementById("cmin").value * 1;
        if (ccurr0 > 0)
            txt += ' Ennek a legvalószínűbb oka az lehet, hogy c<sub>min</sub> jelenlegi ' + ccurr0 + ' értéke nagyobb, mint a javasolt 0 érték. Probálja meg a béállításokban c<sub>min</sub> értékét 0-ra csökkentani.';
    } else {
        if (irreg)
            var ert = $('#dimtbl tbody tr:nth-child(2) td:nth-child(' + (N - 1) + ')').text() * 1;
        else
            var ert = $('#dimtbl tbody tr:nth-child(1) td:nth-child(' + (N - 1) + ')').text() * 1;
        txt = 'A kiszámított ' + matRank + ' értéke nem egyezik meg a táblázatban feltüntetett ' + ert + ' értékkel. Próbálkozzon a beállítások megváltoztatásával.';
    }
    if (matRank != ert) {
        $('#ranktarto').addClass('hiba');
        $('#rankhiba').addClass('shown').html(txt);
    }
};

function drawTable() {
    setDerIK(1);
    const N = document.getElementById("rankN").value * 1;
    const m = Math.pow(2, N - 2);
    const elem = document.getElementById("rankout");
    const nodraw = document.getElementById("nodraw").checked;
    const shr = document.getElementById("setrsor").checked;
    $('#cjavaslat').html('Javasolt értékek: c<sub>min</sub> = 0,  c<sub>max</sub> = ' + _cmaxt[N] + ', c<sub>step</sub> = 1');

    $("#rankminus,#rankplus").removeClass("dumb");
    if (nodraw) {
        $("#rankminus,#rankplus").addClass("dumb");
    };
    matRank = 0;
    notInBase = [];
    if (!sparsemode)
        rmat = [];

    var shrcls = "";
    if (shr)
        shrcls = " shrink";
    var txt = "";
    if (!nodraw) {
        var hh = document.getElementById("setmath").value * 1;
        if (hh > 100)
            hh = 'unset';
        else
            hh += "vh";
        txt += '<div style="max-height:' + hh + ';overflow-y:auto;width:fit-content;margin-bottom: 10px;border: 1px solid #d79d9d;padding-top:15px;padding-right:15px;padding-bottom:6px;"><table id="ranktbl" class="table-hideable' + shrcls + '"><thead style="position: sticky;top: -0.7em;"><tr class="fej"><th>&mu;(w)</th><th style="background-color:#8cffff; outline: 2px solid #999e9f;outline-offset: -4px;">&rho;</th><th>D</th>';
        for (var j = 0; j < m; j++)
            txt += '<th class="hide-column hide-col">' + (j + 1) + '</th>';
        txt += '</tr></thead><tbody><tr class="fej vert"><td>w</td><td style="background-color:#8cffff; outline: 2px solid #999e9f;outline-offset: -4px;">rank</td><td>Delete</td>';
        for (var k = 0; k < m; k++)
            txt += '<td>' + num2xy(k + m) + '</td>';
        txt += '</tr></tbody></table></div>';
    };
    txt += "<div id='ranktarto'>&varrho; = <span id='rankofmat'>0</span></div><button  id='startrunbtn' class='sbtglbtn' onclick='startRUN();'>RUN</button><button id='kutatostop' style='vertical-align: middle;margin-left:10px;width:fit-content;height:42px;background-color:#ca1414;color:white;border: 2px solid #9b4444;' class='sbtglbtn' onclick='stopra();'>STOP</button><div id='rankhiba'></div>";
    elem.innerHTML = txt;
    $("#rankn").trigger("change");
    $(function() {
        var innen = 0;
        var ide = 0;
        $('#ranktbl tbody').sortable({
            handle: '.fn-sorszam',
            items: '> tr',
            axis: "y",
            cursor: "move",
            containment: "parent",
            placeholder: "ui-state-highlight",
            opacity: 1,
            start: function(event, ui) {
                innen = ui.item[0].rowIndex - 1;
                ui.item.css({ 'background-color': '#aeffff43' });
            },
            stop: function(event, ui) {
                ui.item.off("remove")
                ide = ui.item[0].rowIndex - 1;
                ui.item.children("td.fn-sorszam").html(ide);
                if (innen >= ide) {
                    for (var i = ide - 1; i < matRank; i++)
                        $('#ranktbl tbody tr td.fn-sorszam:nth(' + i + ')').html(i + 1).css({ 'background-color': '#457f88' })
                    setTimeout(() => {
                        ui.item.children("td.fn-sorszam").animate({ 'background-color': '#8cffff' }, 400);
                        for (var i = ide; i < matRank; i++)
                            $('#ranktbl tbody tr td.fn-sorszam:nth(' + i + ')').html(i + 1).animate({ 'background-color': '#8cffff' }, 400)
                        ui.item.animate({ 'background-color': 'transparent' }, 400);
                    }, 300)
                } else {
                    for (var i = innen - 1; i < ide; i++)
                        $('#ranktbl tbody tr td.fn-sorszam:nth(' + i + ')').css({ 'background-color': '#457f88' })
                    setTimeout(() => {
                        ui.item.children("td.fn-sorszam").animate({ 'background-color': '#8cffff' }, 400);
                        for (var i = innen - 1; i < ide; i++)
                            $('#ranktbl tbody tr td.fn-sorszam:nth(' + i + ')').html(i + 1).animate({ 'background-color': '#8cffff' }, 400)
                        ui.item.animate({ 'background-color': 'transparent' }, 400);
                    }, 300)
                }
                swapArrayElements(rmat, innen - 1, ide - 1);
                matRank = getMatrixRank(rmat);
                document.getElementById("rankofmat").innerHTML = matRank;
                setTimeout(() => { $('#ranktarto').addClass('villbgdark'); }, 200);
                setTimeout(() => {
                    $('#ranktarto').removeClass('villbgdark');
                }, 600);
            },
        });
    }).disableSelection();

    return txt;

};

function makeBaseH() {
    $("#notinbase").html('').removeClass("shown");
    const regsor = document.getElementById("setregsor").checked;
    const t = 0;
    const N = document.getElementById("rankN").value * 1;
    if (N > 13) {
        document.getElementById("rankout").innerHTML = "N > 11 értékkel csak <code>'Számítás mátrix rajzolása nélkül'</code> beállítással futtatható.";
        return;
    };
    const me = document.getElementById("rankm");
    me.value = 1;
    const ne = document.getElementById("rankn");
    const we = document.getElementById("rankw");
    const linfugg = document.getElementById("linfugg").checked;
    var ntb = "";
    if (N > 3) {
        var i = Math.pow(2, N - 2) - 1;
        ra = setInterval(() => {
            runszamitas("k3", true);
            var n = N - 1 - Math.ceil(Math.log2(i + 1));
            var w = num2xy(i);
            if (n > 1 && w.charAt(1) != "x") {
                i--;
            } else {
                $(ne).val(n).trigger('change');
                we.value = w;
                wIKDeriv(true, regsor, linfugg);
                i--;
            };
            if (i == 1) {
                clearInterval(ra);
                runszamitas("k3", false);
                //var ntb = "";
                if (linfugg) {
                    for (let v of notInBase)
                        ntb += "&part;<sub style='vertical-align:-0.5em;'>" + v[0] + "</sub><sup style='margin-left:-0.4em'>" + v[1] + "</sup>(" + v[2] + ")  &rightarrow;" + v[3] + " (" + v[4] + ")&nbsp;" + ": (" + v[5].toString() + ")<hr/>";
                } else {
                    for (let v of notInBase)
                        ntb += "&part;<sub style='vertical-align:-0.5em;'>" + v[0] + "</sub><sup style='margin-left:-0.4em'>" + v[1] + "</sup>(" + v[2] + ")  &rightarrow;" + v[3] + " (" + v[4] + ");&nbsp;";
                    ntb = ntb.slice(0, -7);
                }
                $(ne).val(1).trigger('change');
                $(me).val(2).trigger('change');
                $(we).val("").trigger('change');
                setTimeout(() => { $('#rankout').addClass('villbgdark'); }, 200);
                setTimeout(() => {
                    $('#rankout').removeClass('villbgdark');
                    rankHiba(N, false);
                    $("#notinbase").html(ntb).addClass("shown");
                }, 800);
            }
        }, t);
    } else
        return;
};

function makeBaseHn1() {
    $("#notinbase").html('').removeClass("shown");
    const regsor = document.getElementById("setregsor").checked;
    const t = 0;
    const N = document.getElementById("rankN").value * 1;
    if (N > 11) {
        document.getElementById("rankout").innerHTML = "N > 11 értékkel csak <code>'Számítás mátrix rajzolása nélkül'</code> beállítással futtatható.";
        return;
    };
    const me = document.getElementById("rankm");
    me.value = 1;
    const ne = document.getElementById("rankn");
    const we = document.getElementById("rankw");
    const linfugg = document.getElementById("linfugg").checked;
    const dim = Math.pow(2, N - 2) - 1;
    var ntb = "";
    if (N > 3) {
        var i = 0;
        ra = setInterval(() => {
            runszamitas("k3", true);
            var n = N - 1 - Math.ceil(Math.log2(i + 1));
            var w = num2xy(i);
            if (i > 1 && n > 1 && w.charAt(1) != "x") {
                i++;
            } else {
                $(ne).val(n).trigger('change');
                we.value = w;
                wIKDeriv(true, regsor, linfugg);
                i++;
            };
            if (i > dim) {
                clearInterval(ra);
                runszamitas("k3", false);
                //var ntb = "";
                if (linfugg) {
                    for (let v of notInBase)
                        ntb += "&part;<sub style='vertical-align:-0.5em;'>" + v[0] + "</sub><sup style='margin-left:-0.4em'>" + v[1] + "</sup>(" + v[2] + ")  &rightarrow;" + v[3] + " (" + v[4] + ")&nbsp;" + ": (" + v[5].toString() + ")<hr/>";
                } else {
                    for (let v of notInBase)
                        ntb += "&part;<sub style='vertical-align:-0.5em;'>" + v[0] + "</sub><sup style='margin-left:-0.4em'>" + v[1] + "</sup>(" + v[2] + ")  &rightarrow;" + v[3] + " (" + v[4] + ");&nbsp;";
                    //ntb = ntb.slice(0, -7);
                };
                //$("#notinbase").html(ntb).addClass("shown");
                $(ne).val(1).trigger('change');
                $(me).val(2).trigger('change');
                $(we).val("").trigger('change');
                setTimeout(() => { $('#rankout').addClass('villbgdark'); }, 200);
                setTimeout(() => {
                    $('#rankout').removeClass('villbgdark');
                    rankHiba(N, false);
                    $("#notinbase").html(ntb).addClass("shown");
                }, 800);
            }
        }, t);
    } else
        return;
};

function baseRegNnm(N, n, m) {
    var out = [];
    const also = N - n * m - 2;
    if (N > 3 && also >= 0)
        for (var i = Math.pow(2, also + 1) - 1; i > Math.pow(2, also) - 1; i--) {
            var w = num2xy(i);
            if (w.charAt(1) == "x")
                out.push(w);
        }
    return out;
};

function baseIregNnm(N, n, m) {
    var out = [];
    if (m > 1 && m < N - 3) {
        for (var a = 0; a < m; a++) {
            var b = N - m * n - a;
            if (b > 0 && (a + b) < m) {
                out.push("y".repeat(a) + "x".repeat(b));
            };
        };
        /*  for (var a = 1; a < m; a++) {
             var pre = "y".repeat(a);
             var also = N - n * m - a - 2;
             if (N > 3 && also >= 0)
                 for (var i = Math.pow(2, also + 1) - 1; i > Math.pow(2, also) - 1; i--) {
                     var w = pre + num2xy(i);
                     out.push(w);
                 }
         }; */
        for (var b = 1; b < m; b++) {
            var pro = "x".repeat(b);
            var also = N - n * m - b - 2;
            if (N > 3 && also >= 0)
                for (var i = Math.pow(2, also + 1) - 1; i > Math.pow(2, also) - 1; i--) {
                    var w = num2xy(i) + pro;
                    if (w.charAt(1) == "x")
                        out.push(w);
                }
        };
        /*for (var a = 1; a < m; a++) {
            var b = N - m * n - a;
            if (b > 1) {
                var pre = "y".repeat(a);
                var pro = "x".repeat(b);
                var also = N - n * m - a - b - 2;
                if (N > 3 && also >= 0)
                    for (var i = Math.pow(2, also + 1) - 1; i > Math.pow(2, also) - 1; i--) {
                        var w = pre + num2xy(i) + pro;
                        out.push(w);
                    }
            };
        };*/
    };
    return out;
};

function base2w(e) {
    const xy = e.innerText;
    e.classList.add('volt');
    if (xy.startsWith("[")) {
        const nmxy = JSON.parse(xy);
        $("#rankn").val(nmxy[0]).trigger("change");
        $("#rankm").val(nmxy[1]).trigger("change");
        $("#rankw").val(nmxy[2]).trigger("change");
    } else
        $("#rankw").val(xy).trigger("change");
    if (matrixba)
        $('#rankplus').trigger("click");
};

function allBase2w() {
    const t = 0;
    const db = $("#notinbase .irbe").length;
    const N = document.getElementById("rankN").value * 1;;
    var i = 0;
    if (db > 0)
        ra = setInterval(() => {
            runszamitas("k3", true);
            var el = $("#notinbase .irbe:nth(" + i + ")");
            el.trigger("click");
            wIKDeriv(true, false, false);
            i++;
            $("#irregszamlalo").html(db - i);
            if (i == db) {
                clearInterval(ra);
                runszamitas("k3", false);
                setTimeout(() => { $('#rankout,#notinbase').addClass('villbgdark'); }, 200);
                setTimeout(() => {
                    $('#rankout,#notinbase').removeClass('villbgdark');
                    rankHiba(N, true);
                }, 800);
            }
        }, t);
    else
        return;
};

function rankGrowth() {
    const rankn1 = document.getElementById("rankn1").checked;
    const rg = _.groupBy(rankgrowth);
    const nv = Object.keys(rg);
    const db = Object.values(rg).map(y => y.length);
    const rank = _.sum(db);
    const l = nv.length;
    var txt = '<table class="table-hideable" style="margin-left:15px;background-color: white;"><tr><td>n</td>';
    if (rankn1) {
        for (var i = l - 1; i > -1; i--) {
            txt += '<td>' + nv[i] + '</td>';
        }
        txt += '<td>&sum;</td></tr><tr><td>&rho;</td>';
        for (var i = l - 1; i > -1; i--) {
            txt += '<td>' + db[i] + '</td>';
        }
    } else {
        for (var i = 0; i < l; i++) {
            txt += '<td>' + nv[i] + '</td>';
        }
        txt += '<td>&sum;</td></tr><tr><td>&rho;</td>';
        for (var i = 0; i < l; i++) {
            txt += '<td>' + db[i] + '</td>';
        }
    };
    txt += '<td>' + rank + '</td></tr></table>';
    const txtold = $("#notinbase").html();
    $("#notinbase").html(txt + "<br/>" + txtold);
    return txt;
};

function baseReg() {
    inBase = [];
    notInBase = _.uniq(notInBase);
    $('#ranktbl tbody tr th').each(function() { inBase.push(this.getAttribute('data-reg')) });
    inBase = _.uniq(inBase);
    const N = document.getElementById("rankN").value * 1;;
    const n = document.getElementById("rankn").value * 1;
    const m = document.getElementById("rankm").value * 1;
    const reg = baseRegNnm(N, n, m);
    var txt = "";
    if (reg.length == 0)
        txt += "Nincs a feltételeknek megfelelő reguláris monom"
    else {
        for (let xy of reg)
            if (inBase.includes(n + "-" + m + "-" + xy))
                txt += "<span class='regbe volt' onclick='base2w(this);'>" + xy + "</span>";
            else
                txt += "<span class='regbe' onclick='base2w(this);'>" + xy + "</span>";
        for (let xy of notInBase.filter(y => typeof y == "string"))
            txt += "<span class='regbe' onclick='base2w(this);'>" + xy.split("-").slice(0, 3) + "</span>";
        notInBase = _.uniq(notInBase);
    }
    $("#notinbase").html(txt).addClass("shown");
};

function baseIreg() {
    $('#ranktbl tbody tr th').each(function() { inBase.push(this.getAttribute('data-reg')) });
    inBase = _.uniq(inBase);
    const N = document.getElementById("rankN").value * 1;;
    const n = document.getElementById("rankn").value * 1;
    const m = document.getElementById("rankm").value * 1;
    const irr = baseIregNnm(N, n, m);
    var txt = "";
    if (irr.length == 0)
        txt += "Nincs a feltételeknek megfelelő irreguláris monom"
    else {
        for (let xy of irr) {
            if (inBase.includes(n + "-" + m + "-" + xy))
                txt += "<span class='irbe volt' onclick='base2w(this);'>" + xy + "</span>";
            else
                txt += "<span class='irbe' onclick='base2w(this);'>" + xy + "</span>";
        }
    }
    $("#notinbase").html(txt).addClass("shown");
};

function allBaseIrreg() {
    $('#ranktbl tbody tr th').each(function() { inBase.push(this.getAttribute('data-reg')) });
    inBase = _.uniq(inBase);
    const N = document.getElementById("rankN").value * 1;
    var irr = [];
    for (var n = 1; n < N; n++) {
        for (var m = 2; m < Math.floor(N / n); m++) {
            var irrNnm = baseIregNnm(N, n, m).map(y => JSON.stringify([n, m, y]));
            if (irrNnm.length > 0)
                irr = [...irr, ...irrNnm];
        }
    }

    var txt = "";
    const L = irr.length;
    if (L == 0)
        txt += "Nincs a feltételeknek megfelelő irreguláris monom"
    else {
        for (let xy of irr) {
            if (inBase.includes(n + "-" + m + "-" + xy))
                txt += "<span class='irbe volt' onclick='base2w(this);'>" + xy + "</span>";
            else
                txt += "<span class='irbe' onclick='base2w(this);'>" + xy + "</span>";
        }
    }
    txt = '<div style="position: sticky;top: 0;background-color:#cececea3;padding: 3px;"><button class="restore-button showpre1" onclick="allBase2wD();" style="margin-right:10px;width:50px;">All</button> Maradt: <span id="irregszamlalo">' + L + '</span> / ' + L + '</div>' + txt;
    $("#notinbase").html(txt).addClass("shown");
};

function makeBaseIrreg() {
    const all = document.getElementById("allirregon").checked;
    if (all)
        allBaseIrreg();
    else
        baseIreg();
};

// NODRAW/////////////////////////////////


/* function getMatrixRank(matrix) {
    if (!matrix || matrix.length === 0) return 0;
    Sylvester.precision = parseFloat("1e-" + document.getElementById("epsilon").value);
    let mat = $M(matrix.map(row => [...row]));
    return mat.rank();
}; */

function _xyIKDeriv(xy, m) {
    return derivHn(xy, m, false, false);
};

function _wIKDeriv(N, dim, n, m, w) {
    setDerIK(n);
    const der = _xyIKDeriv(w, m);
    var v = Array(dim).fill(0);
    const regst = wnmReg(der);
    const a = countLeadingY(w);
    const b = countEndingX(w);
    if (a + b > 0)
        irreg = true;
    if (a + b >= m)
        return;
    else if (regst[0][1].length == N) {
        //var rankprev = matRank;
        for (let t of regst) {
            var indx = xy2num(t[1]);
            v[indx] = t[0];
        };
        rmat.push(v);
    } else
        return;
    const rfor = document.getElementById("rankofmat");
    rfor.innerHTML = matRank;
    return v;
};

function _wIKDerivSpm(N, rmatsor, n, m, w) {
    setDerIK(n);
    const der = _xyIKDeriv(w, m);
    var v = {};
    const regst = wnmRegGYORS(der);
    const a = countLeadingY(w);
    const b = countEndingX(w);
    if (a + b > 0)
        irreg = true;
    if (a + b >= m)
        return;
    else if (regst[0][1].length == N) {
        //var rankprev = matRank;
        for (let t of regst) {
            var indx = xy2num(t[1]);
            rmat.set([rmatsor, indx], t[0]);
        };
    } else
        return;
    return v;
};

// EZ CSAK A NAGY MÁTRIX KISZÁMÍTÁSÁHOZ KELL

function wnmRegGYORS(vL0) {
    var vL = [];
    for (let v of vL0) {
        var xy = v[1];
        var c = v[0];
        if (xy.startsWith("x") && xy.endsWith("y")) {
            vL.push([c, xy])
        }
    };

    vL = xyList_Ov(vL).filter(y => y[0] != 0);
    return vL;
};

function downloadTxt() {
    //var str = "A:=Matrix(" + rmat.length + ",16384," + JSON.stringify(rmat) + ",storage=sparse):";
    //var str = JSON.stringify(rmat).slice(2, -2).replaceAll("],[", "\r\n").replaceAll(",", " ") + "\r\n";
    //var str = JSON.stringify(rmat).slice(1, -1).replaceAll("],[", ";");
    //var str = rankjelentes

    // rmat as object
    var str = JSON.stringify(rmat);

    const aletolt = document.createElement("a");
    aletolt.href = URL.createObjectURL(new Blob([str], {
        type: "text/plain"
    }));
    aletolt.setAttribute("download", "rankjelentes-" + $('#rankN').val() + ".txt");
    document.body.appendChild(aletolt);
    aletolt.addEventListener('click', (e) => {
        setTimeout(() => URL.revokeObjectURL(aletolt.href), 30 * 1000);
    });
    //console.log(aletolt)
    aletolt.click();
    document.body.removeChild(aletolt);
}

function _makeBaseH() {
    var tbl = document.getElementById("ranktbl");
    if (tbl == null) {
        drawTable();
        tbl = document.getElementById("ranktbl");
    };
    $("#notinbase").html('').removeClass("shown");
    const t = 0;
    const N = document.getElementById("rankN").value * 1;
    const dim = Math.pow(2, N - 2);
    const me = document.getElementById("rankm");
    me.value = 1;
    const ne = document.getElementById("rankn");
    const we = document.getElementById("rankw");
    if (N > 3) {
        var i = dim - 1;
        ra = setInterval(() => {
            runszamitas("k3", true);
            var n = N - 1 - Math.ceil(Math.log2(i + 1));
            var w = num2xy(i);
            if (n > 1 && w.charAt(1) != "x") {
                i--;
            } else {
                $(ne).val(n).trigger('change');
                we.value = w;
                _wIKDeriv(N, dim, n, 1, w);
                i--;
            };
            if (i == 1) {
                clearInterval(ra);
                runszamitas("k3", false);
                matRank = getMatrixRank(rmat);
                document.getElementById("rankofmat").innerHTML = matRank;
                var ntb = "";
                for (let v of notInBase)
                    ntb += "&part;<sub style='vertical-align:-0.5em;'>" + v[0] + "</sub><sup style='margin-left:-0.4em'>" + v[1] + "</sup>(" + v[2] + ") &rightarrow;" + v[3] + " (" + v[4] + ");&nbsp;";
                ntb = ntb.slice(0, -7);
                $("#notinbase").html(ntb).addClass("shown");
                $(ne).val(1).trigger('change');
                $(me).val(2).trigger('change');
                $(we).val("").trigger('change');
                setTimeout(() => { $('#rankout').addClass('villbgdark'); }, 200);
                setTimeout(() => {
                    $('#rankout').removeClass('villbgdark');
                    rankHiba(N, false);
                }, 800);
            }
        }, t);
    } else
        return;
};

var rbb;

function startRUN() {
    runszamitas("k3", true);
    document.getElementById("rankofmat").innerHTML = "?";
    setTimeout(() => {
        if (sparsemode) {
            const N = document.getElementById("rankN").value * 1;
            const dim = Math.pow(2, N - 2);
            matRank = getMatrixRankSpm(dim);
            document.getElementById("rankofmat").innerHTML = matRank;
        } else {
            matRank = getMatrixRank01();
            document.getElementById("rankofmat").innerHTML = matRank;
            runszamitas("k3", false);
            setTimeout(() => { $('#rankout').addClass('villbgdark'); }, 200);
            setTimeout(() => {
                $('#rankout').removeClass('villbgdark');
            }, 800);
        }
    }, 100);
};

function _makeBaseHGYORS() {
    runszamitas("k3", true);
    var tbl = document.getElementById("ranktbl");
    if (tbl == null) {
        drawTable();
        tbl = document.getElementById("ranktbl");
    };
    $("#notinbase").html('').removeClass("shown");
    const t = 0;
    const N = document.getElementById("rankN").value * 1;
    const dim = Math.pow(2, N - 2);
    const me = document.getElementById("rankm");
    me.value = 1;
    const ne = document.getElementById("rankn");
    const we = document.getElementById("rankw");
    if (N > 3) {
        if (sparsemode)
            rmat = math.sparse();
        var i = dim - 1;
        var rmatsor = 0;
        // ra = setInterval(() => {
        for (var j = 0; j <= dim - 1; j++) {
            var n = N - 1 - Math.ceil(Math.log2(i + 1));
            var w = num2xy(i);
            if (n > 1 && w.charAt(1) != "x") {
                i--;
            } else {
                $(ne).val(n).trigger('change');
                we.value = w;
                if (sparsemode) {
                    _wIKDerivSpm(N, rmatsor, n, 1, w);
                    rmatsor++;
                } else
                    _wIKDeriv(N, dim, n, 1, w);
                i--;
            };
            if (i == 1) {
                //clearInterval(ra);
                /* if (sparsemode)
                    matRank = getMatrixRankSpm(dim);
                else {
                    matRank = getMatrixRank01();
                    document.getElementById("rankofmat").innerHTML = matRank;
                } */
                //downloadTxt();
                var ntb = "";
                for (let v of notInBase)
                    ntb += "&part;<sub style='vertical-align:-0.5em;'>" + v[0] + "</sub><sup style='margin-left:-0.4em'>" + v[1] + "</sup>(" + v[2] + ") &rightarrow;" + v[3] + " (" + v[4] + ");&nbsp;";
                ntb = ntb.slice(0, -7);
                $("#notinbase").html(ntb).addClass("shown");
                $(ne).val(1).trigger('change');
                $(me).val(2).trigger('change');
                $(we).val("").trigger('change');
                setTimeout(() => { $('#rankout').addClass('villbgdark'); }, 200);
                setTimeout(() => {
                    $('#rankout').removeClass('villbgdark');
                    //rankHiba(N, false);
                    var meret = "A(z)  ";
                    if (!sparsemode)
                        meret += rmat.length + "&times;" + rmat[0].length;
                    else
                        meret += rmat.size()[0] + "&times;" + rmat.size()[1];
                    meret += " méretű mátrix elkészült."
                    $("#floatkijelzo").css("display", "block").html(meret);
                    $("#startrunbtn").addClass("shown");
                    document.getElementById("kutatostop").style.display = "none";
                    runszamitas("k3", false);
                }, 800);
            }
        }
        // }, t);
    } else
        return;
};

function _base2w(e) {
    const xy = e.innerText;
    e.classList.add('volt');
    const N = document.getElementById("rankN").value * 1;
    const dim = Math.pow(2, N - 2);
    const nmxy = JSON.parse(xy);
    const n = nmxy[0];
    const m = nmxy[1];
    const w = nmxy[2];
    $("#rankn").val(n);
    $("#rankm").val(m);
    $("#rankw").val(w);
    _wIKDeriv(N, dim, n, m, w);
};

function _allBaseIrreg() {
    $('#ranktbl tbody tr th').each(function() { inBase.push(this.getAttribute('data-reg')) });
    inBase = _.uniq(inBase);
    const N = document.getElementById("rankN").value * 1;
    const Mmax = document.getElementById("derivkorlat").value * 1 + 1;
    var irr = [];
    for (var n = 1; n < N; n++) {
        for (var m = 2; m < Math.min(Mmax, Math.floor(N / n)); m++) {
            var irrNnm = baseIregNnm(N, n, m).map(y => JSON.stringify([n, m, y]));
            if (irrNnm.length > 0)
                irr = [...irr, ...irrNnm];
        }
    }

    var txt = "";
    const L = irr.length;
    if (L == 0)
        txt += "Nincs a feltételeknek megfelelő irreguláris monom"
    else {
        for (let xy of irr) {
            if (inBase.includes(n + "-" + m + "-" + xy))
                txt += "<span class='irbe volt' onclick='_base2w(this);'>" + xy + "</span>";
            else
                txt += "<span class='irbe' onclick='_base2w(this);'>" + xy + "</span>";

        }
    }
    txt = '<div style="position: sticky;top: 0;background-color: #cececea3;padding: 3px;"><button class="restore-button showpre1" onclick="allBase2wD();" style="margin-right:10px;width:50px;">All</button> Maradt: <span id="irregszamlalo">' + L + '</span></div>' + txt;
    $("#notinbase").html(txt).addClass("shown");
};

function _allBase2w() {
    const t = 0;
    const db = $("#notinbase .irbe").length;
    var i = 0;
    if (db > 0)
        ra = setInterval(() => {
            runszamitas("k3", true);
            var el = $("#notinbase .irbe:nth(" + i + ")");
            el[0].scrollIntoView({ behavior: 'smooth', inline: 'center' });
            el.trigger("click");
            const N = document.getElementById("rankN").value * 1;
            const dim = Math.pow(2, N - 2);
            const me = document.getElementById("rankm");
            const ne = document.getElementById("rankn");
            const we = document.getElementById("rankw");
            const m = me.value * 1;
            const n = ne.value * 1;
            const w = we.value;
            _wIKDeriv(N, dim, n, m, w);
            i++;
            $("#irregszamlalo").html(db - i);
            if (i == db) {
                clearInterval(ra);
                runszamitas("k3", false);
                matRank = getMatrixRank(rmat);
                document.getElementById("rankofmat").innerHTML = matRank;
                $(ne).val(1).trigger('change');
                $(me).val(2).trigger('change');
                $(we).val("").trigger('change');
                setTimeout(() => { $('#rankout,#notinbase').addClass('villbgdark'); }, 200);
                setTimeout(() => {
                    $('#rankout,#notinbase').removeClass('villbgdark');
                    rankHiba(N, true);
                }, 800);
            }
        }, t);
    else
        return;
};

function nchange(e) {
    const nodraw = document.getElementById("nodraw").checked;
    if (quasid) {
        if (!nodraw)
            cwIKDeriv0();
    } else {
        setDerIK(e.value);
        if (!nodraw)
            wIKDeriv0();
    }
};

function allBase2wD() {
    const nodraw = document.getElementById("nodraw").checked;
    if (nodraw)
        _allBase2w()
    else
        allBase2w();
};

//EZT KELL MÉG MEGOLDANI

function allBase2wD() {
    const nodraw = document.getElementById("nodraw").checked;
    if (!quasid) {
        if (nodraw)
            _allBase2w()
        else
            allBase2w();
    } else {
        // if (nodraw)
        c_allBase2w()
            //else
            //    allBase2w();
    }
};

function makeBaseHD() {
    rankgrowth = [];
    setDerIK(1);
    const nodraw = document.getElementById("nodraw").checked;
    const rankn1 = document.getElementById("rankn1").checked;
    const btn = document.getElementById("rankgrbtn");
    btn.style.display = "none";
    if (quasid) {
        if (nodraw)
            c_makeBaseH()
        else
            cmakeBaseH();
    } else {
        if (nodraw) {
            if (!kutatomode)
                _makeBaseH();
            else {
                _makeBaseHGYORS();
            }
        } else {
            btn.style.display = "inline-block";
            if (rankn1) {
                btn.innerHTML = "&rho;&nbsp;&#x2B02;";
                makeBaseHn1();
            } else {
                btn.innerHTML = "&rho;&nbsp;&#x2B00;";
                makeBaseH();
            }
        };
    };
};

function makeBaseIrregD() {
    const nodraw = document.getElementById("nodraw").checked;
    if (quasid) {
        c_allBaseIrreg();
    } else {
        if (nodraw)
            _allBaseIrreg();
        else
            makeBaseIrreg();
    };
};

function elemzes(str) {
    let a = xy2num(str);
    let b = xy2num("x" + conjstr(str.slice(1, -1)) + "y");
    //console.log(str, a, "x" + conjstr(str.slice(1, -1)) + "y", b, a + b, Math.pow(2, str.length - 2) - 1)
}

// Quasi-Derivation Relation

function xyList_OvFrac(st) {
    st = _.groupBy(st, y => y[1]);
    var stobj = [];
    _.forEach(st, function(val, key) {
        const S = val.map(y => y[0]);
        var s = Fraction(0);
        for (let f of S)
            s = s.add(f);
        if (!s.equals(0)) {
            stobj.push([s, xy2XY(key)]);
        };
    });
    return stobj;
};

function quasiThetaw(c, w) {
    //console.log(c, w)
    c = Fraction(c)
    var out = [];
    let w0 = Fraction(w[0]);
    //let w0 = Fraction(1);
    let w1 = w[1];
    let fel = Fraction(1, 2);
    if (w1 == "x") {
        out.push([w0, "xx"]);
        out.push([w0.mul(fel), "xy"]);
        out.push([w0.mul(fel), "yx"]);
    } else if (w1 == "y") {
        out.push([w0, "yy"]);
        out.push([w0.mul(fel), "xy"]);
        out.push([w0.mul(fel), "yx"]);
    } else if (w1.startsWith("x") && w1.length > 1) {
        var w2 = w1.slice(1);
        out.push([w0, "xx" + w2]);
        out.push([w0.mul(fel), "xy" + w2]);
        out.push([w0.mul(fel), "yx" + w2]);
        out.push([w0.mul(c * w2.length), "xy" + w2]);
        var T = quasiThetaw(c, [1, w2]);
        for (let u of T)
            out.push([w0.mul(u[0]), "x" + u[1]]);
    } else if (w1.startsWith("y") && w1.length > 1) {
        var w2 = w1.slice(1);
        out.push([w0, "yy" + w2]);
        out.push([w0.mul(fel), "xy" + w2]);
        out.push([w0.mul(fel), "yx" + w2]);
        out.push([w0.mul(-1 * c * w2.length), "xy" + w2]);
        var T = quasiThetaw(c, [1, w2]);
        for (let u of T)
            out.push([w0.mul(u[0]), "y" + u[1]]);
    }
    return out;
};

function quasiTheta(c, vL) {
    out = [];
    for (let w of vL)
        out.push(quasiThetaw(c, w));
    out = xyList_OvFrac(_.flatten(out));
    return out;
};

function quasiTheta_k(c, vL, k) {
    if (k == 0)
        return vL.map(y => [Fraction(y[0]), y[1]]);
    else {
        for (var i = 0; i < k; i++)
            vL = quasiTheta(c, vL);
        return vL;
    }
};

function quasiDeriv(c, n, w) {
    var out = [];
    for (var k = 0; k < n; k++) {
        const f = Fraction(Math.pow(-1, k), factorial(k) * factorial(n - 1 - k));
        const tagk = quasiTheta_k(c, w, k);
        var tagdk = [];
        for (let u of tagk) {
            var der = derivHn(u[1], 1, false, false)
            for (let t of der) {
                var s = u[0].mul(t[0]);
                tagdk.push([s, t[1]]);
            }
        }
        var tagnmkdk = quasiTheta_k(c, tagdk, n - 1 - k).map(z => [f.mul(z[0]), z[1]]);
        for (let v of tagnmkdk)
            out.push(v);
    };
    out = xyList_OvFrac(out);
    return out;
};

function quasiDerivk(c, n, k, w) {
    if (k == 0)
        return w;
    var vL = quasiDeriv(c, n, w);
    for (var i = 1; i < k; i++)
        vL = quasiDeriv(c, n, vL);
    vL = xyList_OvFrac(vL);
    return vL;
};

function quasiDerivk_ci(c, n, k, w, conj, inv) {
    if (w == "" || w == "1")
        return [
            [1, ""]
        ];
    else {
        if (conj)
            w = conjstr(w);
        if (inv)
            w = invstr(w);
        var out = quasiDerivk(c, n, k, [
            [1, w]
        ]);
        if (conj)
            out = out.map(y => [y[0], conjstr(y[1])]);
        if (inv)
            out = out.map(y => [y[0], invstr(y[1])]);
        out = xyList_OvFrac(out);
        return out;
    };
};

// if c is  integer

function quasiThetawInt(c, w) {
    var out = [];
    let w0 = w[0];

    let w1 = w[1];
    let fel = 1 / 2;
    if (w1 == "x") {
        out.push([w0, "xx"]);
        out.push([w0 * fel, "xy"]);
        out.push([w0 * fel, "yx"]);
    } else if (w1 == "y") {
        out.push([w0, "yy"]);
        out.push([w0 * fel, "xy"]);
        out.push([w0 * fel, "yx"]);
    } else if (w1.startsWith("x") && w1.length > 1) {
        var w2 = w1.slice(1);
        out.push([w0, "xx" + w2]);
        out.push([w0 * fel, "xy" + w2]);
        out.push([w0 * fel, "yx" + w2]);
        out.push([w0 * c * w2.length, "xy" + w2]);
        var T = quasiThetaw(c, [1, w2]);
        for (let u of T)
            out.push([w0 * u[0], "x" + u[1]]);
    } else if (w1.startsWith("y") && w1.length > 1) {
        var w2 = w1.slice(1);
        out.push([w0, "yy" + w2]);
        out.push([w0 * fel, "xy" + w2]);
        out.push([w0 * fel, "yx" + w2]);
        out.push([w0 * (-1 * c * w2.length), "xy" + w2]);
        var T = quasiThetaw(c, [1, w2]);
        for (let u of T)
            out.push([w0 * u[0], "y" + u[1]]);
    }
    return out;
};

function quasiThetaInt(c, vL) {
    out = [];
    for (let w of vL)
        out.push(quasiThetawInt(c, w));
    out = xyList_Ov(_.flatten(out));
    return out;
};

function quasiTheta_kInt(c, vL, k) {
    if (k == 0)
        return vL.map(y => [y[0], y[1]]);
    else {
        for (var i = 0; i < k; i++)
            vL = quasiThetaInt(c, vL);
        return vL;
    };
};

function quasiDerivInt(c, n, w) {
    var out = [];
    for (var k = 0; k < n; k++) {
        const f = Math.pow(-1, k) / (factorial(k) * factorial(n - 1 - k));
        const tagk = quasiTheta_kInt(c, w, k);
        var tagdk = [];
        for (let u of tagk) {
            var der = derivHn(u[1], 1, false, false)
            for (let t of der) {
                var s = u[0] * t[0];
                tagdk.push([s, t[1]]);
            }
        }
        var tagnmkdk = quasiTheta_kInt(c, tagdk, n - 1 - k).map(z => [f * z[0], z[1]]);
        for (let v of tagnmkdk)
            out.push(v);
    };
    out = xyList_Ov(out);
    return out;
};

function quasiDerivkInt(c, n, k, w) {
    if (k == 0)
        return w;
    var vL = quasiDerivInt(c, n, w);
    for (var i = 1; i < k; i++)
        vL = quasiDerivInt(c, n, vL);
    vL = xyList_Ov(vL);
    return vL;
};

function quasiDerivk_ciInt(c, n, k, w, conj, inv) {
    if (w == "" || w == "1")
        return [
            [1, ""]
        ];
    else {
        if (conj)
            w = conjstr(w);
        if (inv)
            w = invstr(w);
        var out = quasiDerivkInt(c, n, k, [
            [1, w]
        ]);
        if (conj)
            out = out.map(y => [y[0], conjstr(y[1])]);
        if (inv)
            out = out.map(y => [y[0], invstr(y[1])]);
        out = xyList_Ov(out);
        return out;
    };
};

// BASE QUASI_DERIVATION

function cwIKDeriv0() {
    const c = document.getElementById("rankc").value;
    const m = document.getElementById("rankm").value;
    const n = document.getElementById("rankn").value;
    const w = w2xysor(document.getElementById("rankw").value);
    const a = countLeadingY(w);
    const b = countEndingX(w);
    var irreg = false;
    if (a + b > 0)
        irreg = true;
    const der = quasiDerivk(c, n, m, [
        [1, w]
    ]);
    var txt = "<p id='pirreg'>[&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>(" + c + ")</sup>]<sup>" + m + "</sup>(" + w + ") = ";
    if (document.getElementById("xymonom").checked)
        txt += formazxyMonom(der);
    else {
        txt += formazxyV(der, false, true)
    }
    txt += "</p>";
    var txtr = "<p id='preg'>";
    if (irreg) {
        txtr += "reg<sub>⧢</sub>[&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>(" + c + ")</sup>]<sup>" + m + "</sup>(" + w + ")] = ";
        const regst = wnmReg(der);
        if (document.getElementById("xymonom").checked)
            txtr += formazxyMonom(regst);
        else {
            txtr += formazxyV(regst, false, true)
        };
    }
    txtr += "</p>";
    document.getElementById("wnmkijelzo").innerHTML = txt + txtr;
    /*  if (document.getElementById("irregon").checked)
         baseIreg();
     if (document.getElementById("regon").checked)
         baseReg(); */
};

function setCNMW(e) {
    const nmw = e.getAttribute('data-reg').split("-");
    $("#rankc").val(nmw[0].replace("d", "/")).trigger("change");
    $("#rankn").val(nmw[1]).trigger("change");
    $("#rankm").val(nmw[2]).trigger("change");
    $("#rankw").val(nmw[3]).trigger("change");
    cwIKDeriv0();
};

function cwIKDeriv(ranking, norajz) {
    //setDerIK(1);
    var tbl = document.getElementById("ranktbl");
    if (!norajz && tbl == null) {
        drawTable();
        tbl = document.getElementById("ranktbl");
    };
    const N = document.getElementById("rankN").value * 1;
    const dim = Math.pow(2, N - 2);
    const m = document.getElementById("rankm").value * 1;
    const n = document.getElementById("rankn").value * 1;
    const c = document.getElementById("rankc").value;
    const w = w2xysor(document.getElementById("rankw").value);

    const der = quasiDerivk(c, n, m, [
        [1, w]
    ]);

    var txt = "<p id='pirreg'>[&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>(" + c + ")</sup>]<sup>" + m + "</sup>(" + w + ") = ";
    if (document.getElementById("xymonom").checked)
        txt += formazxyMonom(der);
    else {
        txt += formazxyV(der, false, true)
    };
    txt += "</p>";
    var txtr = "<p id='preg'>";
    var v = Array(dim).fill(0);
    var vfr = Array(dim).fill(Fraction(0));
    const regst = wnmReg(der);
    const a = countLeadingY(w);
    const b = countEndingX(w);
    var irreg = false;
    if (a + b > 0)
        irreg = true;
    if (a + b >= m)
        txtr += "<br/>a + b = " + a + " + " + b + " &geq; " + m;
    else if (regst[0][1].length == N) {
        var rankprev = matRank;
        for (let t of regst) {
            var indx = xy2num(t[1]);
            v[indx] = Number(t[0]);
            //console.log(t[0], Number(t[0]), t[0].toFraction())
            vfr[indx] = t[0];
        };
        rmat.push(v);
        matRank = getMatrixRank(rmat);
        if (matRank < rankprev) {
            //clearInterval(ra);
            runszamitas("k3", false);
            var hb = document.getElementById("rankout").appendChild(document.createElement("div"));
            $(hb).css({ outline: "3px solid red", padding: "2px", margin: "10px" });
            hb.innerHTML = "Numerikus instabilitás! Probálja meg a beállításokban az &epsilon; pontosságot meghatározó<b> m = " + document.getElementById("epsilon").value + "</b> szám értékét csökkenteni.<br/>c = " + c + ",n = " + n + ", m = " + m + ", w = " + w + " &varrho; = " + matRank + ", &varrho;<sub>prev</sub> = " + rankprev;
            return;
        } else if (ranking && matRank == rankprev) {
            rmat.pop();
            notInBase.push([c, n, m, w, xy2num(w), matRank]);
            return;
        } else if (!norajz) {
            const row = tbl.insertRow();
            if (irreg) {
                row.classList.add('irreg');
                txtr = "reg<sub>⧢</sub>[&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>(" + c + ")</sup>]<sup>" + m + "</sup>(" + w + ")] = ";
                if (document.getElementById("xymonom").checked)
                    txtr += formazxyMonom(regst);
                else {
                    txtr += formazxyV(regst, false, true)
                };
            };
            txtr += "</p>";
            const cell0 = row.appendChild(document.createElement("th"));
            cell0.innerHTML = "[&part;<sub style='vertical-align:-0.5em;'>" + n + "</sub><sup style='margin-left:-0.4em'>(" + c + ")</sup>]<sup>" + m + "</sup>(" + w + ") (" + matRank + ")";
            cell0.setAttribute('data-reg', c.replace("/", "d") + '-' + n + '-' + m + '-' + w);
            cell0.onclick = function() {
                tdhlRemove();
                hlThisRow(this);
                setCNMW(this);
                //$(this).closest('tr').toggleClass('hidden');
            };
            for (var i = 1; i <= dim; i++) {
                var cell = row.insertCell(i);
                cell.innerHTML = vfr[i - 1].toFraction();
                document.getElementById("rankofmat").innerHTML = matRank;
            };
        }
    } else txtr += "<br/>nem illeszthető be";
    document.getElementById("wnmkijelzo").innerHTML = txt + txtr;
    document.getElementById("rankofmat").innerHTML = matRank;
    if ($('#ranktbl tr:last')[0] != undefined)
        $('#ranktbl tr:last')[0].scrollIntoView({ inline: 'start', behavior: 'smooth', block: 'start' });
    return v;
};

function cmakeBaseH() {
    $("#notinbase").html('').removeClass("shown");
    const regsor = document.getElementById("setregsor").checked;
    const t = 0;
    const N = document.getElementById("rankN").value * 1;
    if (N > 11) {
        document.getElementById("rankout").innerHTML = "N > 11 értékkel csak <code>'Számítás mátrix rajzolása nélkül'</code> beállítással futtatható.";
        return;
    };
    const me = document.getElementById("rankm");
    me.value = 1;
    const ne = document.getElementById("rankn");
    const ce = document.getElementById("rankc");
    const we = document.getElementById("rankw");
    if (N > 3) {
        var i = Math.pow(2, N - 2) - 1;
        ra = setInterval(() => {
            runszamitas("k3", true);
            var n = N - 1 - Math.ceil(Math.log2(i + 1));
            var w = num2xy(i);
            if (n > 1 && w.charAt(1) != "x") {
                i--;
            } else {
                $(ne).val(n).trigger("change");
                we.value = w;
                // CBEALLITAS
                for (var c = _cmin; c <= _cmax; c += _cstep) {
                    $(ce).val(c).trigger("change")
                    cwIKDeriv(true, regsor);
                }
                i--;
            };
            if (i == 1) {
                clearInterval(ra);
                runszamitas("k3", false);
                var ntb = "";
                for (let v of notInBase)
                    ntb += "&part;<sub style='vertical-align:-0.5em;'>" + v[0] + "</sub><sup style='margin-left:-0.4em'>" + v[1] + "</sup>(" + v[2] + ")  &rightarrow;" + v[3] + " (" + v[4] + ");&nbsp;";
                ntb = ntb.slice(0, -7);
                $("#notinbase").html(ntb).addClass("shown");
                $(ne).val(1).trigger('change');
                $(me).val(2).trigger('change');
                $(we).val("").trigger('change');
                setTimeout(() => { $('#rankout').addClass('villbgdark'); }, 200);
                setTimeout(() => {
                    $('#rankout').removeClass('villbgdark');
                    rankHiba(N, false);
                }, 800);
            }
        }, t);
    } else
        return;
};

function c_baseIregNnm(N, n, m) {
    var out = [];
    if (m > 1 && m < N - 3) {
        for (var a = 0; a < m; a++) {
            var b = N - m * n - a;
            if (b > 0 && (a + b) < m) {
                out.push("y".repeat(a) + "x".repeat(b));
            };
        };
        for (var a = 1; a < m; a++) {
            var pre = "y".repeat(a);
            var also = N - n * m - a - 2;
            if (N > 3 && also >= 0)
                for (var i = Math.pow(2, also + 1) - 1; i > Math.pow(2, also) - 1; i--) {
                    var w = pre + num2xy(i);
                    out.push(w);
                }
        };
        for (var b = 1; b < m; b++) {
            var pro = "x".repeat(b);
            var also = N - n * m - b - 2;
            if (N > 3 && also >= 0)
                for (var i = Math.pow(2, also + 1) - 1; i > Math.pow(2, also) - 1; i--) {
                    var w = num2xy(i) + pro;
                    if (w.charAt(1) == "x")
                        out.push(w);
                }
        };
        for (var a = 1; a < m; a++) {
            var b = N - m * n - a;
            if (b > 1) {
                var pre = "y".repeat(a);
                var pro = "x".repeat(b);
                var also = N - n * m - a - b - 2;
                if (N > 3 && also >= 0)
                    for (var i = Math.pow(2, also + 1) - 1; i > Math.pow(2, also) - 1; i--) {
                        var w = pre + num2xy(i) + pro;
                        out.push(w);
                    }
            };
        };
    };
    return out;
};

function c_wIKDeriv(N, dim, c, n, m, w) {
    //setDerIK(1);
    const der = quasiDerivk(c, n, m, [
        [1, w]
    ]);
    var v = Array(dim).fill(0);
    const regst = wnmReg(der);
    const a = countLeadingY(w);
    const b = countEndingX(w);
    if (a + b > 0)
        irreg = true;
    if (a + b >= m)
        return;
    else if (regst[0][1].length == N) {
        //var rankprev = matRank;
        for (let t of regst) {
            var indx = xy2num(t[1]);
            v[indx] = Number(t[0]);
        };
        //console.log(JSON.stringify(v))
        rmat.push(v);
    } else
        return;
    const rfor = document.getElementById("rankofmat");
    rfor.innerHTML = matRank;
    return v;
};

function c_makeBaseH() {
    rmat = []
    var tbl = document.getElementById("ranktbl");
    if (tbl == null) {
        drawTable();
        tbl = document.getElementById("ranktbl");
    };
    $("#notinbase").html('').removeClass("shown");
    const t = 0;
    const N = document.getElementById("rankN").value * 1;
    const dim = Math.pow(2, N - 2);
    const me = document.getElementById("rankm");
    me.value = 1;
    const ne = document.getElementById("rankn");
    const ce = document.getElementById("rankc");
    const we = document.getElementById("rankw");
    if (N > 3) {
        var i = dim - 1;
        ra = setInterval(() => {
            runszamitas("k3", true);
            var n = N - 1 - Math.ceil(Math.log2(i + 1));
            var w = num2xy(i);
            if (n > 1 && w.charAt(1) != "x") {
                i--;
            } else {
                $(ne).val(n).trigger('change');
                we.value = w;
                // CBEALLITAS
                for (var j = _cmin; j <= _cmax; j += _cstep) {
                    c_wIKDeriv(N, dim, j, n, 1, w);
                }
                i--;
            };
            if (i == 1) {
                clearInterval(ra);
                runszamitas("k3", false);
                matRank = getMatrixRank(rmat);
                document.getElementById("rankofmat").innerHTML = matRank;
                var ntb = "";
                for (let v of notInBase)
                    ntb += "&part;<sub style='vertical-align:-0.5em;'>" + v[0] + "</sub><sup style='margin-left:-0.4em'>" + v[1] + "</sup>(" + v[2] + ") &rightarrow;" + v[3] + " (" + v[4] + ");&nbsp;";
                ntb = ntb.slice(0, -7);
                $("#notinbase").html(ntb).addClass("shown");
                $(ne).val(1).trigger('change');
                $(me).val(2).trigger('change');
                $(we).val("").trigger('change');
                setTimeout(() => { $('#rankout').addClass('villbgdark'); }, 200);
                setTimeout(() => {
                    $('#rankout').removeClass('villbgdark');
                    rankHiba(N, false);
                }, 800);
            }
        }, t);
    } else
        return;
};

function c_allBaseIrreg() {
    $('#ranktbl tbody tr th').each(function() { inBase.push(this.getAttribute('data-reg')) });
    inBase = _.uniq(inBase);
    const N = document.getElementById("rankN").value * 1;
    const Mmax = document.getElementById("derivkorlat").value * 1 + 1;
    var irr = [];
    for (var n = 2; n < N; n++) {
        for (var m = 1; m < Math.min(Mmax, Math.floor(N / n)); m++) {
            // CBEALLITAS
            for (var j = _cmin; j <= _cmax; j += _cstep) {
                var irrNnm = baseIregNnm(N, n, m).map(y => JSON.stringify([j, n, m, y]));
                if (irrNnm.length > 0)
                    irr = [...irr, ...irrNnm];
            };
        };
    };

    var txt = "";
    const L = irr.length;
    if (L == 0)
        txt += "Nincs a feltételeknek megfelelő irreguláris monom"
    else {
        for (let xy of irr) {
            if (inBase.includes(+n + "-" + m + "-" + xy))
                txt += "<span class='irbe volt' onclick='c_base2w(this);'>" + xy + "</span>";
            else
                txt += "<span class='irbe' onclick='c_base2w(this);'>" + xy + "</span>";

        }
    }
    txt = '<div style="position: sticky;top: 0;background-color: #cececea3;padding: 3px;"><button class="restore-button showpre1" onclick="allBase2wD();" style="margin-right:10px;width:50px;">All</button> Maradt: <span id="irregszamlalo">' + L + '</span></div>' + txt;
    $("#notinbase").html(txt).addClass("shown");
};

function c_base2w(e) {
    const xy = e.innerText;
    e.classList.add('volt');
    const N = document.getElementById("rankN").value * 1;
    const dim = Math.pow(2, N - 2);
    const nmxy = JSON.parse(xy);
    const c = nmxy[0];
    const n = nmxy[1];
    const m = nmxy[2];
    const w = nmxy[3];
    $("#rankc").val(c);
    $("#rankn").val(n);
    $("#rankm").val(m);
    $("#rankw").val(w);
    c_wIKDeriv(N, dim, c, n, m, w)
};

function c_allBase2w() {
    const t = 0;
    const db = $("#notinbase .irbe").length;
    var i = 0;
    ra = setInterval(() => {
        runszamitas("k3", true);
        var el = $("#notinbase .irbe:nth(" + i + ")");
        el[0].scrollIntoView({ behavior: 'smooth', inline: 'center' });
        el.trigger("click");
        const N = document.getElementById("rankN").value * 1;
        const dim = Math.pow(2, N - 2);
        const me = document.getElementById("rankm");
        const ne = document.getElementById("rankn");
        const ce = document.getElementById("rankc");
        const we = document.getElementById("rankw");
        const m = me.value * 1;
        const n = ne.value * 1;
        const c = ce.value;
        const w = we.value;
        c_wIKDeriv(N, dim, c, n, m, w)
        i++;
        $("#irregszamlalo").html(db - i);
        if (i == db) {
            clearInterval(ra);
            runszamitas("k3", false);
            matRank = getMatrixRank(rmat);
            document.getElementById("rankofmat").innerHTML = matRank;
            $(ne).val(1).trigger('change');
            $(me).val(2).trigger('change');
            $(ce).val(0).trigger('change');
            $(we).val("").trigger('change');
            setTimeout(() => { $('#rankout,#notinbase').addClass('villbgdark'); }, 200);
            setTimeout(() => {
                $('#rankout,#notinbase').removeClass('villbgdark');
                rankHiba(N, true);
            }, 800);
        }
    }, t);
};

function trM() {
    rmat.forEach(function(value, index, matrix) {
        console.log('value:', value, 'row:', index[0], 'colindex:', index[1])
    }, true)
};

// Elemzéshez

function nNMatrix(N, n) {
    setDerIK(n);
    const h = N - 1 - n;
    const R = range(Math.pow(2, h - 1), Math.pow(2, h) - 1);
    var out = [];
    for (let i of R) {
        var v = derivHn(Num2xy(i, h), n, false, false);
        v = v.map(y => [y[0], xy2num(y[1])]);
        out.push(v);
    };
    return out;
};

function Nnsor(i, N, n) {
    setDerIK(n);
    const h = N - 1 - n;
    //console.log(Num2xy(Math.pow(2, h - 1) + i, h))
    var v = derivHn(Num2xy(Math.pow(2, h - 1) + i, h), n, false, false);
    //console.log(v)
    v = v.map(y => [y[0], xy2num(y[1])]);
    return v;
};



// pentagonal transformation of two series

function setOutputFontRecc(v) {
    var elem = document.getElementById("reccout");
    elem.style.fontSize = v + 'px';
};

// immediately call the function

function resizeInput(e) {
    e.style.width = e.value.length + "ch";
};

function setNM(e) {
    const kell = document.getElementById("NeM").checked;
    if (!kell)
        return;
    else {
        if (e.id == "reccN")
            document.getElementById("reccM").value = e.value;
        else
            document.getElementById("reccN").value = e.value;
    };
};

function setNMe(b) {
    if (!b)
        return;
    else {
        const Ne = document.getElementById("reccN");
        const Me = document.getElementById("reccM");
        const NM = Math.max(Ne.value * 1, Me.value * 1);
        const nm = Math.min(Ne.value * 1, Me.value * 1);
        //console.log(nm, NM)
        if (nm < NM) {
            $(Ne).val(NM).trigger("change");
            $(Me).val(NM).trigger("change");
            reccTable();
        };
    };
};

function reccNumShow() {
    const b = document.getElementById("reccnumshow").checked;
    if (b) {
        $('#recctbl td.vertnum,#recctbl td.hornum').css('display', 'table-cell');
    } else {
        $('#recctbl td').off('click');
        $('#recctbl td.vertnum,#recctbl td.hornum').css('display', 'none');
    };
    reccNumfixc();
};

function reccNumfixc() {
    const b0 = document.getElementById("reccnumshow").checked;
    const b = document.getElementById("reccnumfixc").checked;
    if (b0 & b) {
        $('#recctbl td').on('click', function(e) {
            e.stopPropagation();
            const pos = $(this).offset();
            const L = pos.left
            const T = pos.top;
            $('#recctbl td.vertnum,#recctbl td.hornum').css('display', 'table-cell');
            $('#recctbl td.vertnum').each(function() {
                var T = $(this).offset().top;
                $(this).offset({ top: T, left: L });
            });
            $('#recctbl td.hornum').each(function() {
                var L = $(this).offset().left;
                $(this).offset({ top: T, left: L });
            });
        });
    } else {
        $('#recctbl td').off('click');
        $('#recctbl td.vertnum,#recctbl td.hornum').css('position', 'static');
    }
};

function setReccVertZ() {
    $('#recctbl tr td.hornum').css('z-index', 2);
    $('#recctbl tr td.vertnum').css('z-index', 3);
};

function reccTable(fill) {
    const elem = document.getElementById("reccout");
    const tbl = document.getElementById("recctbl");
    const N = document.getElementById("reccN").value * 1 + 1;
    const M = document.getElementById("reccM").value * 1;

    if (tbl != undefined) {
        var a = _.dropRightWhile(Object.values($("#recctbl th:not(.hide-column) input")).map(y => y.value * 1), y => isNaN(y));
        var b = _.dropRightWhile(Object.values($("#recctbl th.hide-column input")).map(y => y.value * 1), y => isNaN(y));
    } else {
        var a = Array(N - 1).fill(0);
        a = [0, ...a];
        //var b = [1, ...range(0, M - 2).map(y => Math.pow(2, y))];
        var b = Array(M).fill(0);;
    }
    if (N > a.length) {
        var ap = Array(N - a.length).fill(0);
        a = [...a, ...ap]
    };
    if (M > b.length) {
        var bp = Array(M - b.length).fill(0);
        b = [...b, ...bp]
    };

    var txt = "";


    txt += '<div id="reccdoboz" style="margin-bottom:10px;border:1px solid #d79d9d;padding-top:15px;padding-right:15px;padding-bottom:6px;"><div id="recchiba"></div>';
    txt += '<table id="recctbl" class="table-hideable"><thead><tr class="fej"><th ><input type="text" value="' + a[0] + '" class="recca" onchange="tblRec();" oninput="resizeInput(this);"></input></th>';
    for (var j = 0; j < M; j++)
        txt += '<th class="hide-column hide-col" onchange="tblRec();"><input type="text" value="' + b[j] + '" class="reccb" onchange="tblRec();" oninput="resizeInput(this);"></input></sub></th>';
    txt += '<td class="vertnum" style="z-index:2;"><span class="vnum">0</span></td>'
    txt += '</tr></thead><tbody>';
    for (var i = 1; i < N; i++) {
        txt += '<tr class="fej vert" onclick="hlThisRow(this);"><th><input type="text" value="' + a[i] + '" class="recca" onchange="tblRec();" oninput="resizeInput(this);"></input></th>';
        for (var k = 1; k < M + 1; k++)
            txt += '<td></td>';
        txt += '<td class="vertnum" style=";z-index:2;"><span class="vnum">' + i + '</span></td>';
        txt += '</tr>'
    }
    txt += '<tr id="recctr"><th>&sum;</th>'
    for (var k = 1; k < M + 1; k++)
        txt += '<td>0</td>';
    txt += '<tr><td class="hornum"><span class="hnum">0</span></td>'
    for (var k = 1; k < M + 1; k++)
        txt += '<td class="hornum"><span class="hnum">' + k + '</span></td>';
    txt += '</tr></tbody></table></div>';
    elem.innerHTML = txt;
    $("#reccsorcopytok").css("display", "block");
    if (fill)
        reccTblFill();
    else
        tblRec();
    reccNumShow();
    reccNumfixc();
};

function setReccnmval(val) {
    reccpval = val;
};

function setReccnm(chk) {
    if (chk)
        reccp = 2;
    else
        reccp = 1;
};

function getreccfn(n) {
    var a_txt = $("#reccsora input").val();
    const figy = document.getElementById("recchiba");
    const vars = _.uniq(a_txt.match(/(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z])/g)).filter(y => y != "N");
    var setfigy = function(txt, displ) {
        if (figy != undefined) {
            figy.innerHTML = txt;
            figy.style.display = displ;
        }
    };
    setfigy("", "none");
    if (vars.length > 1) {
        setfigy("Vátozó hiba:<br/>A kifejezés legfeljebb csak egy válozót tartalmazhat. A bevitt<div style='text-align:center;'><code>" + a_txt + "</code></div>kifejezés " + vars.length + " válozót is tartalmaz: <code style='color:red;'>" + vars + ".</code>", "block");
        return false;
    } else if (vars.length == 0 && a_txt.length != 1) {
        try {
            const ism = a_txt.endsWith(',...');
            if (ism)
                a_txt = a_txt.slice(0, -4);
            nerdamer.setVar('recc_sorv', 'vector(' + a_txt + ')');
            const L = nerdamer('recc_sorv').symbol.elements.length;
            if (L < n) {
                if (!ism) {
                    const N = Math.ceil(n / L);
                    a_txt += ",";
                    var aa_txt = a_txt.repeat(N);
                } else {
                    const last = _.last(a_txt.split(","));
                    var aa_txt = a_txt + ("," + last).repeat(n - L);
                }
                if (aa_txt.endsWith(','))
                    aa_txt = aa_txt.slice(0, -1)
                nerdamer.setVar('recc_sorv', 'vector(' + aa_txt + ')');
            }
            a_sor = function(j) { return nerdamer('vecget(recc_sorv,' + (j - 1) + ')').evaluate().toString() };
            nerdamer.setFunction('recc_sor', ['j'], 'evaluate(vecget(recc_sorv,j-1))');
            kepletes = false;
            return true;
        } catch (error) {
            setfigy(error, "block");
            return false;
        }
    } else {
        a_txt = a_txt.trim();
        var p = a_txt.indexOf("...");
        if (p > -1) {
            try {
                var form = a_txt.slice(p + 3);
                var aa_txt = a_txt.slice(0, p - 1);
                const h = aa_txt.split(",").length;
                var x = vars[0]
                aa_txt += ",";
                form = form.replaceAll(x, "(" + x + "+" + h + ")");
                nerdamer.setFunction("pwrecc", vars, form)
                for (j = 1; j <= n - h; j++)
                    aa_txt += nerdamer("pwrecc(" + j + ")").toString() + ",";
                aa_txt = aa_txt.slice(0, -1)
                nerdamer.setVar('recc_sorv', 'vector(' + aa_txt + ')');
                a_sor = function(j) { return nerdamer('vecget(recc_sorv,' + (j - 1) + ')').evaluate().toString() };
                nerdamer.setFunction('recc_sor', ['j'], 'evaluate(vecget(recc_sorv,j-1))');
                kepletes = false;
                return true;
            } catch (error) {
                setfigy(error, "block");
                return false;
            }
        } else {
            try {
                var fn = nerdamer(a_txt.trim());
                a_sor = fn.buildFunction();
                nerdamer.setFunction('recc_sor', vars, a_txt);
                kepletes = true;
                return true;
            } catch (error) {
                setfigy(error, "block");
                return false;
            }
        }
    }
};

function reccTblFill() {
    const M = document.getElementById("reccM").value * 1;
    var sel = $("#reccselect option:selected").text();
    var fn = egy_n;
    if (sel == "σ")
        fn = sigma_val;
    if (sel == "σₘ") {
        if (reccp == 1)
            fn = sigmaMmr;
        else
            fn = sigmaMnr;
    } else if (sel == "p")
        fn = p_val;
    else if (sel == "pₘ") {
        if (reccp == 1)
            fn = pMmr;
        else
            fn = pMnr;
    } else if (sel == "p₀")
        fn = p0_val;
    else if (sel == "δ₅")
        fn = deltaP
    else if (sel == "k·δ₅(k)")
        fn = kdeltaP
    else if (sel == "iₘ") {
        if (reccp == 1)
            fn = mahmr;
        else
            fn = mahnr;
    } else if (sel == "a₁,...") {
        if (getreccfn(M)) {
            fn = a_sor;
        } else
            return;
    };
    for (var j = 0; j < M; j++)
        $("#recctbl .reccb:nth(" + j + ")").val(fn(j + 1))
    tblRec();
};

function tglRecca() {
    const sel = $("#reccselect").val();
    if (sel == "user") {
        $("#reccsora").css('display', 'inline-block');
        $("#reccparam").css('display', 'none');
    } else {
        $("#reccsora").css('display', 'none');
        if (["pm", "M", "sm"].includes(sel))
            $("#reccparam").css('display', 'inline-block');
        else
            $("#reccparam").css('display', 'none');
    };
};

function pent_recc(n, m) {
    var out;
    if (n == 1 && m == 1)
        out = 1;
    else if (m <= 0)
        out = 0;
    else if (n == 1)
        out = Math.pow(2, m - 2)
    else
        out = pent_recc(n - 1, m - 1) - pent_recc(n - 1, m - n);
    return out
};

function gen_recc(n, m, a, b) {
    var out;
    if (m == 1)
        out = a[n - 1];
    else if (m <= 0)
        out = 0;
    else if (n == 1)
        out = b[m - 2]
    else
        out = gen_recc(n - 1, m - 1, a, b) - gen_recc(n - 1, m - n, a, b);
    return out;
};

function tblRec() {
    const N = document.getElementById("reccN").value * 1 + 1;
    const M = document.getElementById("reccM").value * 1;
    const a = Object.values($("#recctbl th:not(.hide-column) input")).map(y => y.value * 1);
    const b = Object.values($("#recctbl th.hide-column input")).map(y => y.value * 1);
    //const b = Object.values($("#recctbl th.hide-column input")).map(y => nerdamer.convertFromLaTeX(y.value * 1));
    //console.log(b)
    for (var j = 1; j < M + 1; j++) {
        var sj = b[j - 1];
        for (var i = 1; i < N; i++) {
            var elem = $("#recctbl tbody tr:nth(" + (i - 1) + ") td:nth(" + (j - 1) + ")");
            var r = gen_recc(i + 1, j + 1, a, b);
            sj += r;
            elem.html(r);
        };
        $("#recctbl tr#recctr td:nth(" + (j - 1) + ")").html(sj);
    };
    $('#recctbl tr input').trigger("input");
};

function reccSync() {
    var txt = "";
    const vagolap = document.getElementById("reccainput");
    var vec = [];
    $("#recctbl th .reccb").each(
        function() {
            vec.push(this.value);
        });
    vec = vec.map(y => nerdamer.convertFromLaTeX(y));
    txt = vec.toString();
    vagolap.value = txt;
    navigator.clipboard.writeText(txt);
    $('#vagolap').addClass('villbgdark');
    setTimeout(() => {
        $('#vagolap').removeClass('villbgdark');
    }, 300);
};

function copy2OEISrecc() {
    var txt = "";
    const deno = document.getElementById("reccdenoms").checked;
    const vagolap = document.getElementById("reccvagolap");
    var c = document.getElementById("reccszorzo").value;
    try {
        c = nerdamer.convertFromLaTeX(c).evaluate();
    } catch (error) {
        document.getElementById("reccvagolap").innerHTML = error;
    }
    var vec = [];
    $("#recctr td").each(
        function() {
            vec.push(this.innerText)
        });
    vec = vec.map(y => nerdamer.convertFromLaTeX(y));
    if (deno) {
        const denoms = vec.map(y => y.denominator().multiply(c).toString());
        txt = denoms.toString();
    } else {
        const numers = vec.map(y => y.numerator().multiply(c).toString());
        txt = numers.toString();
    }
    txt = txt.replaceAll(",", ", ");
    vagolap.innerHTML = "clipboard &rightarrow; " + txt;
    navigator.clipboard.writeText(txt);
    $('#vagolap').addClass('villbgdark');
    setTimeout(() => {
        $('#vagolap').removeClass('villbgdark');
    }, 300);
};

// pentagonal relation

function setOutputFontDim(v) {
    var elem = document.getElementById("dimout");
    elem.style.fontSize = v + 'px';
};

function Gk0(k) {
    const c = Math.floor(k);
    return 1 / 2 * c * (3 * c - 1);
};

function isPentagonal0(n) {
    var out = 0;
    const sq = Math.sqrt(24 * n + 1)
    const p0 = Math.floor((sq + 1) / 6);
    if (n == Gk0(p0))
        out = 1;
    return out;
};

function Gk1(k) {
    const c = Math.floor(k);
    return 1 / 2 * c * (3 * c + 1);
};

function isPentagonal1(n) {
    var out = 0;
    const sq = Math.sqrt(24 * n + 1)
    const p0 = Math.floor((sq - 1) / 6);
    if (n == Gk1(p0))
        out = 1;
    return out;
};

function Gk(k) {
    const c = Math.ceil(k / 2);
    return 1 / 2 * c * (3 * c + Math.pow(-1, k));
};

function derLIR(n) {
    var out = 0;
    var txt = "";
    var k = 1;
    var g = n - 2;
    while (g > 0) {
        var e = Math.pow(-1, 1 - Math.ceil(k / 2));
        var eloj = " + ";
        if (k == 1 && n > 3)
            eloj = "";
        else if (e == -1)
            eloj = " - ";
        out += e * Math.pow(2, g - 1);
        txt += eloj + "2<sup>" + (g - 1) + "</sup>";
        k++;
        g = n - 1 - Gk(k);
    };
    k++
    out -= 1;
    txt += " - 1";
    if (isPentagonal0(n - 1) || isPentagonal1(n - 1)) {
        var e = Math.pow(-1, Math.ceil((k + 1) / 2));
        out += e;
        if (e == -1)
            eloj = " - ";
        txt += eloj + "&delta; = 1";
    }
    document.getElementById("rankout").innerHTML = txt + " = " + Fraction(out).toFraction();
    return out;
};

function pentNalatt(n) {
    const sq = Math.sqrt(24 * n + 1);
    return Math.floor((sq - 1) / 6) + Math.floor((sq + 1) / 6);
};

function pentEuler(n) {
    const N = pentNalatt(n);
    const onlytbl = document.getElementById("onlyPtbl").checked;
    var tbl = '<table class="table-hideable" style="margin-left:15px;background-color:#bbb;;margin-bottom:5px;"><tr><td>P<sub>k</sub></td><td style="border-color:transparent;background-color:#f7f7f7;">P<sub>1</sub></td>';
    for (var i = 2; i <= n + 2; i++) {
        if (isPentagonal0(i) || isPentagonal1(i)) {
            const ii = pentNalatt(i + 1);
            tbl += '<td style="border-color:transparent;background-color:#f7f7f7;">P<sub>' + ii + '</sub></td>';
        } else
            tbl += '<td style="border-color:transparent;"></td>';
    };
    tbl += '</tr></table><table class="table-hideable" style="margin-left:15px;background-color:#bbb;;margin-top:0;"><tr><td>k</td>';
    for (var i = 1; i <= n + 2; i++) {
        if (isPentagonal0(i) || isPentagonal1(i))
            tbl += '<td style="background-color:#eee;">' + i + '</td>';
        else
            tbl += '<td>' + i + '</td>';
    };
    tbl += '</tr><tr><td>&delta;(k)</td>';
    for (var i = 1; i <= n + 2; i++) {
        if (isPentagonal0(i) || isPentagonal1(i))
            tbl += '<td style="background-color:#f9f9f9;">' + deltaP(i) + '</td>';
        else
            tbl += '<td>0</td>';
    };
    tbl += '</tr></table>';
    if (onlytbl)
        return [0, "", "", "", tbl];
    var out = 0;
    var txt0 = "";
    var txt1 = "";
    var txt2 = "";
    for (k = 1; k <= N; k++) {
        var e = Math.pow(-1, 1 - Math.ceil(k / 2));
        var g = Gk(k)
        out += e * Math.pow(2, n - g);
        var eloj = " + ";
        if (k == 1 && n > 3)
            eloj = "";
        else if (e == -1)
            eloj = " − ";
        txt0 += eloj + "2<sup>" + n + "− P<sub>" + k + "</sub></sup>";
        txt1 += eloj + "2<sup>" + n + "−" + g + "</sup>";
        txt2 += eloj + "2<sup>" + (n - g) + "</sup>";
    };

    return [out, txt0, txt1, txt2, tbl];
};

function deltaP(n) {
    var out = 0;
    if (isPentagonal0(n) || isPentagonal1(n))
        out = Math.pow(-1, Math.floor((Math.sqrt(24 * n + 1) + 1) / 6) + 1);
    return out;
};

function kdeltaP(n) {
    var out = 0;
    if (isPentagonal0(n) || isPentagonal1(n))
        out = n * Math.pow(-1, Math.floor((Math.sqrt(24 * n + 1) + 1) / 6) + 1);
    return out;
};

function derLIR(n) {
    const pE = pentEuler(n - 2);
    const dP = deltaP(n - 1);
    const formulais = !document.getElementById("onlyPtbl").checked;
    var txt = pE[4];
    const ert = pE[0] - 1 + dP;
    const indx = ert - math.pow(2, n - 4);
    const xyw = "x" + num2xy(indx);
    var txtmin = "";
    if (formulais) {
        var eloj = "";
        if (dP == -1)
            eloj = " − ";
        else if (dP == 1)
            eloj = " + ";
        var dPtxt = " + 0";
        if (dP != 0)
            dPtxt = eloj + Math.abs(dP);
        txt += "A &zeta;[&part;<sub>n</sub>(w)] = 0 derivációs relációból megkapható N = " + n + " súlyú többszörös zetaértékek közötti lineárisan független lineáris relációk száma: <div style='outline:2px solid red; padding:3px 5px;margin-bottom:4px; width:fit-content;text-align:center;display:inline-block;'><b>PE</b>(N − 2) + <b>&delta;</b>(N − 1) − 1</div> = <b>PE</b>(" + (n - 2) + ") + <b>&delta;</b>(" + (n - 1) + ") − 1 = ";
        txt += pE[1] + " + <b>&delta;</b>(" + (n - 1) + ") − 1 = ";
        txt += pE[2] + " + <b>&delta;</b>(" + (n - 1) + ") − 1 = ";
        txt += pE[3] + dPtxt + " − 1";
        txt += " = " + Fraction(ert).toFraction();
        if (n < 4)
            txtmin = "<br/>A legkisebb w szó a lexikografikus rendezésben, melynek &part;<sub>1</sub>(w) deriváltja előáll a w-nél kisebb szavak deriváltjainak lineáris kombinációjaként: NEM ÉRTELMEZETT";
        else if (n == 6)
            txtmin = "<br/>A legkisebb w szó a lexikografikus rendezésben, melynek &part;<sub>1</sub>(w) deriváltja előáll a w-nél kisebb szavak deriváltjainak lineáris kombinációjaként:<span style='color:red;'> w = xxyxy&longrightarrow;(3,2) (Kivételes eset!)</span>";
        else
            txtmin = "<br/>A legkisebb w szó a lexikografikus rendezésben, melynek &part;<sub>1</sub>(w) deriváltja előáll a w-nél kisebb szavak deriváltjainak lineáris kombinációjaként: w = x&bullet;binary<sub>xy</sub>(" + ert + " − " + "2<sup>" + n + " − 4</sup>)&bullet;y = x&bullet;binary<sub>xy</sub>(" + indx + ")&bullet;y = " + xyw + "&longrightarrow;(" + xy2vec(xyw)[0] + ")";
        txt += txtmin;
        document.getElementById("dimout").innerHTML = txt;
    } else
        document.getElementById("dimout").innerHTML = txt;
    return ert;
};

function firstLD(N) {
    return xy2vec("x" + num2xy(derLIR(N) - math.pow(2, N - 4)))[0];
};

// dblshuffrel rangcsokkenese

function doubshuffrel(str1, str2) {
    const sh = polyShuffle([
        [1, str1]
    ], [
        [1, str2]
    ]);
    const st = polyStuffle([
        [1, str1]
    ], [
        [1, str2]
    ]).map(y => [-1 * y[0], y[1]]);
    const pr = xyList_Ov(_.flatten([sh, st]));
    const out = polyreg10(pr);
    return out;
};

function recOfDLIR(n) {
    var out = 0;
    if (n == 2)
        out = 0;
    else
        out = 2 * recOfDLIR(n - 1) + 1 + deltaP(n - 1) - deltaP(n - 2);
    return out;
};

/** AI AI AI
 * Sigma(n) kiszámítása partíciókból (Euler-féle ötszögszám-alapú összefüggés)
 */
function sigma_p(n) {
    if (n === 0) return 0;

    // 1. Partíciók kiszámítása p(n)-ig (dinamikus programozással)
    let p = new Array(n + 1).fill(0);
    p[0] = 1;
    for (let i = 1; i <= n; i++) {
        for (let j = i; j <= n; j++) {
            p[j] += p[j - i];
        }
    }

    // 2. Sigma(n) kiszámítása az általad leírt képlettel
    // Formula: sigma(n) = | sum (-1)^k * g_k * p(n - g_k) |
    // ahol g_k az általánosított ötszögszámok
    let sigmaN = 0;
    let k = 1;

    while (true) {
        // Általánosított ötszögszámok generálása: k=1, -1, 2, -2...
        let gkValues = [
            (k * (3 * k - 1)) / 2, // k  pozitív ága
            (-k * (3 * (-k) - 1)) / 2 // k  negatív ága
        ];

        let finished = true;
        for (let gk of gkValues) {
            if (n - gk >= 0) {
                // Az előjel k-tól függ: k=1,2 -> negatív, k=3,4 -> pozitív...
                // (Mivel a végén abszolút értéket veszünk, az induló irány mindegy)
                let sign = (Math.ceil(Math.abs(k)) % 2 === 1) ? -1 : 1;

                sigmaN += sign * gk * p[n - gk];
                finished = false;
            }
        }

        if (finished) break;
        k++;
    }

    return { "sigma": Math.abs(sigmaN), "p": p[n] };
};

function sigma_val(n) {
    if (n == 0)
        return n;
    else
        return sigma_p(n)["sigma"];
};

function p_val(n) {
    if (n == 0)
        return 1;
    else
        return sigma_p(n)["p"];
};

function p0_val(n) {
    return p_val(n - 1);
};

function egy_n(i) {
    if (i == 1)
        return 1;
    else
        return 0;
};

function sigmaM_val(n, m) {
    if (n <= 0 || m <= 0) return 0;

    let sum = 0;
    const limit = Math.floor(Math.sqrt(n));

    for (let d = 1; d <= limit; d++) {
        if (n % d === 0) {
            // d egy osztó
            if (d <= m) {
                sum += d;
            }

            // Az osztópár kiszámítása (n / d)
            let companion = n / d;
            if (companion !== d && companion <= m) {
                sum += companion;
            }
        }
    }
    return sum;
};

function sigmaMna(n) {
    return sigmaM_val(n, ppaval)
};

function sigmaMnb(n) {
    return sigmaM_val(n, ppbval)
};

function sigmaMnr(n) {
    return sigmaM_val(n, reccpval)
};

function sigmaMma(m) {
    return sigmaM_val(ppaval, m)
};

function sigmaMmb(m) {
    return sigmaM_val(ppbval, m)
};

function sigmaMmr(m) {
    return sigmaM_val(reccpval, m)
};

function pM_val(n, m) {
    if (n < 0 || m <= 0) return 0;

    // DP tábla inicializálása (n + 1 méretű)
    let dp = new Array(n + 1).fill(0);
    dp[0] = 1; // 0-t egyféleképpen lehet felbontani

    // Iteráció a lehetséges maximális részeken (1-től m-ig)
    for (let i = 1; i <= m; i++) {
        for (let j = i; j <= n; j++) {
            dp[j] += dp[j - i];
        }
    }

    return dp[n];
};

function pMna(n) {
    return pM_val(n, ppaval)
};

function pMnb(n) {
    return pM_val(n, ppbval)
};

function pMnr(n) {
    return pM_val(n, reccpval)
};

function pMma(m) {
    return pM_val(ppaval, m)
};

function pMmr(m) {
    return pM_val(reccpval, m)
};

function pMmb(m) {
    return pM_val(ppbval, m)
};

function mahonian(n, m) {
    if (m < 0 || m > (n * (n - 1)) / 2) return 0;
    if (n === 0 && m === 0) return 1;
    if (n === 0) return 0;

    // Csak a legutóbbi n állapotot kell tárolnunk, m méretben
    let dp = new Array(m + 1).fill(0);
    dp[0] = 1; // Alapeset: M(1, 0) = 1

    // i az elemek száma 2-től n-ig
    for (let i = 2; i <= n; i++) {
        let nextDp = new Array(m + 1).fill(0);
        let windowSum = 0;

        // Csúszóablakos összegzés az O(n * m) időhöz
        for (let j = 0; j <= m; j++) {
            windowSum += dp[j];
            if (j >= i) {
                windowSum -= dp[j - i];
            }
            nextDp[j] = windowSum;
        }
        dp = nextDp;
    }

    return dp[m];
};

function omegaN(n, k) {
    var out = "hiba";
    if (n == Infinity) out = -pent(k - 1);
    if (n < 0 || k < 0) out = 0;
    if (n === 0) {
        if (k === 0)
            out = 1;
        else
            out = 0;
    } else {
        if (k === 0)
            out = 1;
        else
            out = omegaN(n - 1, k) - omegaN(n - 1, k - n);
    }
    return out;
};

function omegaMatrix(maxN, maxK) {
    // 1. Létrehozunk egy kétdimenziós tömböt (maxN+1 x maxK+1) méretben, nullákkal feltöltve
    const dp = Array.from({ length: maxN + 1 }, () => new Array(maxK + 1).fill(0));

    // 2. Bázisfeltétel beállítása: a(0, 0) = 1
    if (maxN >= 0 && maxK >= 0) {
        dp[0][0] = 1;
    }

    // 3. A táblázat szisztematikus feltöltése sorról sorra
    for (let n = 1; n <= maxN; n++) {
        for (let k = 0; k <= maxK; k++) {
            // Első tag: a(n-1, k)
            let term1 = dp[n - 1][k];

            // Második tag: -a(n-1, k-n), de csak ha a (k-n) index nem negatív
            let term2 = (k - n >= 0) ? dp[n - 1][k - n] : 0;

            // Az aktuális elem kiszámítása a rekurziós képlet alapján
            dp[n][k] = term1 - term2;
        }
    }

    return dp;
}

function mahna(n) {
    return mahonian(n, ppaval)
};

function mahnb(n) {
    return mahonian(n, ppbval)
};

function mahnr(n) {
    return mahonian(n, reccpval)
};

function mahma(m) {
    return mahonian(ppaval, m)
};

function mahmb(m) {
    return mahonian(ppbval, m)
};

function mahmr(m) {
    return mahonian(reccpval, m)
};

var a_sor = function() {};
var b_sor = function() {};
var c_sor = function() {};
var recc_sor = function() {};
// Ellenőrzés
//const testValues = [5, 9, 12];
//testValues.forEach(n => {
//    console.log(`n = ${n} => sigma(${n}) = ${calculateSigmaFromPartitions(n)}`);
//}); /// AI AI AI

// pentagonal

var ppa = 2;
var ppb = 2;
var ppaval = 1;
var ppbval = 1;
var reccp = 2;
var reccpval = 1;
var pentov = false;
var pentsorout = "";
var kepletes = true;
var ovmode = false;
var convmode = false;
var nagynevezo = 10;
var pentplot = false;
var dblplot = false;
var pentpoints = [];
var pentpoints2 = [];
var pentpoints3 = [];

const sigmavalues = [1, 3, 4, 7, 6, 12, 8, 15, 13, 18, 12, 28, 14, 24, 24, 31, 18, 39, 20, 42, 32, 36, 24, 60, 31, 42, 40, 56, 30, 72, 32, 63, 48, 54, 48, 91, 38, 60, 56, 90, 42, 96, 44, 84, 78, 72, 48, 124, 57, 93, 72, 98, 54, 120, 72, 120, 80, 90, 60, 168, 62, 96, 104, 127, 84, 144, 68, 126, 96, 144];
const partvalues = [1, 2, 3, 5, 7, 11, 15, 22, 30, 42, 56, 77, 101, 135, 176, 231, 297, 385, 490, 627, 792, 1002, 1255, 1575, 1958, 2436, 3010, 3718, 4565, 5604, 6842, 8349, 10143, 12310, 14883, 17977, 21637, 26015, 31185, 37338, 44583, 53174, 63261, 75175, 89134, 105558, 124754, 147273, 173525]

function makeFlickable(slider) {
    //const slider = document.querySelector('.flickable');
    let isDown = false;
    let startX;
    let scrollLeft;
    let velocity = 0;
    let lastX;
    let lastTime;
    let momentumID;

    slider.addEventListener('dragstart', (e) => {
        e.preventDefault();
        return;
    });

    slider.addEventListener('mousedown', (e) => {
        isDown = true;
        slider.classList.add('active');
        startX = e.pageX - slider.offsetLeft;
        scrollLeft = slider.scrollLeft;

        // Reset velocity tracking
        lastX = e.pageX;
        lastTime = Date.now();
        velocity = 0;

        // Cancel any ongoing momentum animation
        cancelAnimationFrame(momentumID);
    });

    slider.addEventListener('mouseleave', () => {
        isDown = false;
        slider.classList.remove('active');
    });

    slider.addEventListener('mouseup', () => {
        isDown = false;
        slider.classList.remove('active');

        // Start momentum scroll
        if (Math.abs(velocity) > 0.5) {
            momentumScroll();
        }
    });

    slider.addEventListener('mousemove', (e) => {
        if (!isDown) return;
        e.preventDefault();

        const x = e.pageX - slider.offsetLeft;
        const walk = (x - startX) * 1.9; // Adjust scroll speed multiplier here
        slider.scrollLeft = scrollLeft - walk;

        // Calculate velocity (pixels per millisecond)
        const now = Date.now();
        const timeDelta = now - lastTime;
        const pixelDelta = x - lastX;

        velocity = pixelDelta / timeDelta;

        lastX = x;
        lastTime = now;
    });

    // Physics for the flick/inertia
    function momentumScroll() {
        const friction = 0.99; // Higher = longer glide, Lower = stops faster

        slider.scrollLeft -= velocity;
        velocity *= friction;

        // Stop animation if velocity drops below a visible threshold
        if (Math.abs(velocity) > 0.1) {
            momentumID = requestAnimationFrame(momentumScroll);
        }
    }
};

const LinuxLineEndings = (str, normalized = '\n') =>
    str.replace(/\r\n/g, normalized);

$(document).ready(function() {
    $('.flickable').each(function() { makeFlickable(this) });
    $('#pentsor').on('click', function(event) {
        event.stopPropagation();
        if (this.checked)
            $('#pentr')[0].checked = false;
    });

    $('#pentr').on('click', function(event) {
        event.stopPropagation();
        if (this.checked)
            $('#pentsor')[0].checked = false;
    });

    $('#nerdnumb').on('input', function() {
        nerd_numb = $(this).prop('value');
    });

    $('#nerdtizedesek').on('input', function() {
        nerd_tizedesek = $(this).prop('value');
    });
    $('#reccsora button').on('click', function(event) {
        event.stopPropagation();
    });
    $('#resettbl').on('click', function(event) {
        event.stopPropagation();
    });
    document.getElementById('fileNerd')
        .addEventListener('input', function() {
            const ch = document.getElementById("cinput");
            const chn = document.getElementById("nerdkod");
            const cinp = document.getElementById("pentcinput");
            if (ch && !ch.checked)
                ch.click();
            if (chn && !chn.checked)
                chn.click();
            var fr = new FileReader();
            fr.onload = (evt) => {
                var txt = LinuxLineEndings(evt.target.result);
                console.log(txt)
                if (nerditor)
                    nerditor.setValue(txt);
                else
                    cinp.value = txt;
            };
            fr.readAsText(this.files[0]);
        });
    $('button.store2w1,button.store2w2').on('click', function(e) { e.stopPropagation(); });
    $('input.tarcheckbox').on('click input', function(e) { e.stopPropagation(); });
});

function copy2OEIS() {
    var txt = "";
    const cinput = document.getElementById("cinput").checked;
    const deno = document.getElementById("denoms").checked;
    const vagolap = document.getElementById("vagolap");
    var c = document.getElementById("szorzo").value;
    try {
        c = nerdamer.convertFromLaTeX(c).evaluate();
    } catch (error) {
        document.getElementById("vagolap").innerHTML = error;
    }

    if (convmode || cinput)
        var vec = pentsorout.split(',').map(y => nerdamer.convertFromLaTeX(y));
    else
        var vec = pentsorout.slice(6, -11).split(',').map(y => nerdamer.convertFromLaTeX(y));
    //vec = vec.map(y => y.multiply(c))
    //console.log(pentsorout.slice(6, -11).split(','), vec)
    if (deno) {
        const denoms = vec.map(y => y.denominator().multiply(c).toString());
        txt = denoms.toString();
    } else {
        const numers = vec.map(y => y.numerator().multiply(c).toString());
        txt = numers.toString();
    }
    txt = txt.replaceAll(",", ", ");
    vagolap.innerHTML = "clipboard &rightarrow; " + txt;
    navigator.clipboard.writeText(txt);
    $('#vagolap').addClass('villbgdark');
    setTimeout(() => {
        $('#vagolap').removeClass('villbgdark');
    }, 300);
};

function setPentnm(chk, id) {
    if (id == 'a') {
        if (chk)
            ppa = 2;
        else
            ppa = 1;
    } else if (id == 'b') {
        if (chk)
            ppb = 2;
        else
            ppb = 1;
    };
};

function setPentnmval(val, id) {
    if (id == 'a') {
        ppaval = val;
    } else if (id == 'b') {
        ppbval = val;
    };
};

function setcmnerdFontsize(v) {
    nerditor.getWrapperElement().style["font-size"] = v + "em";
    nerditor.refresh();
};

function setOutputFontPent(v) {
    var elem = document.getElementById("pentout");
    elem.style.fontSize = v + 'px';
};

function setOutputFontPent2(v) {
    var elem = document.getElementById("pentout2");
    elem.style.fontSize = v + 'px';
};

function tglUsera() {
    const sel = $("#setpenttbl #spd").val();
    if (sel == "user") {
        $("#setpenttbl #usersora,#setpenttbl #helptok").css('display', 'table-cell');
        $("#setpenttbl #tglspd").attr('colspan', '2');
        $("#setpenttbl #ovspdtok").attr('colspan', '1');
        $("#setpenttbl #usersora #pentainput").addClass("shown");
        $("#setpenttbl #usersora #pentparam_a").removeClass("shown");
    } else if (["pm", "M", "sm"].includes(sel)) {
        $("#setpenttbl #usersora,#setpenttbl #helptok").css('display', 'table-cell');
        $("#setpenttbl #tglspd").attr('colspan', '2');
        $("#setpenttbl #ovspdtok").attr('colspan', '1');
        $("#setpenttbl #usersora #pentainput").removeClass("shown");
        $("#setpenttbl #usersora #pentparam_a").addClass("shown");
    } else {
        $("#setpenttbl #usersora,#setpenttbl #helptok").css('display', 'none');
        if ($("#setpenttbl #ovspd").val() != "user")
            $("#setpenttbl #tglspd").attr('colspan', '6');
    }
};

function tglpentdet(e) {
    var elem = document.getElementById("keplet_k6");
    if (e.innerHTML === "Determinant") {
        e.innerHTML = "Formula";
        var txt = '\\begin{gather*}\\boldsymbol{Fib}_{n}=(-1)^{n}\\begin{vmatrix}x_{1} & \\boldsymbol{1} & 0 & 0 & \\ldots & 0 \\\\ x_{2} & x_{1} & \\boldsymbol{1} & 0 & \\ldots & 0 \\\\ x_{3} & x_{2} & x_{1} & \\boldsymbol{1} & \\ldots & 0\\\\ \\vdots  & \\vdots & \\vdots & \\vdots & \\ddots & \\vdots \\\\ x_{n-1} & x_{n-2} & x_{n-3} & x_{n-4} & \\ldots & \\boldsymbol{1} \\\\ x_{n} & x_{n-1} & x_{n-2} & x_{n-3} & \\ldots & x_{1}\\end{vmatrix} \\hspace{5mm}  \\boldsymbol{Fab}_{n}=(-1)^{n}\\begin{vmatrix}\\boldsymbol{1}\\,x_{1} & \\boldsymbol{1} & 0 & 0 &\\ldots & 0\\\\ \\boldsymbol{2}\\,x_{2} & x_{1} & \\boldsymbol{1} & 0 &\\ldots & 0\\\\ \\boldsymbol{3}\\,x_{3} & x_{2} & x_{1} & \\boldsymbol{1} & \\ldots & 0\\\\ \\vdots & \\vdots & \\vdots & \\vdots & \\ddots & \\vdots  \\\\ (\\boldsymbol{n-1})\\,\\,x_{n-1} & x_{n-2} & x_{n-3} & x_{n-4}& \\ldots & \\boldsymbol{1}\\\\ \\boldsymbol{n}\\,\\,x_{n} & x_{n-1} & x_{n-2} & x_{n-3}& \\ldots & x_{1}\\end{vmatrix}\\\\[5mm] \\boldsymbol{Luc}_{n}=\\begin{vmatrix}\\boldsymbol{1}\\,x_{1}& \\boldsymbol{-1} & 0 & 0 &\\ldots & 0\\\\ \\boldsymbol{2}\\,x_{2}& x_{1} & \\boldsymbol{-1} & 0 &\\ldots & 0\\\\ \\boldsymbol{3}\\,x_{3}& x_{2} & x_{1} & \\boldsymbol{-1} & \\ldots & 0\\\\ \\vdots  & \\vdots & \\vdots & \\vdots & \\ddots & \\vdots  \\\\ (\\boldsymbol{n-1})\\,\\,x_{n-1} & x_{n-2} & x_{n-3} & x_{n-4}& \\ldots & \\boldsymbol{-1}\\\\ \\boldsymbol{n}\\,\\,x_{n} & x_{n-1} & x_{n-2} & x_{n-3}& \\ldots & x_{1}\\end{vmatrix} \\hspace{5mm} \\boldsymbol{Zyc}_{n}=\\frac{1}{n!}\\begin{vmatrix}x_{1}& \\boldsymbol{-1} & 0 & 0 &\\ldots & 0\\\\x_{2}& x_{1} & \\boldsymbol{-2} & 0 &\\ldots & 0\\\\x_{3}& x_{2} & x_{1} & \\boldsymbol{-3} & \\ldots & 0\\\\ \\vdots  & \\vdots & \\vdots & \\vdots & \\ddots & \\vdots  \\\\ x_{n-1} & x_{n-2} & x_{n-3} & x_{n-4}& \\ldots & \\boldsymbol{-n+1}\\\\ x_{n} & x_{n-1} & x_{n-2} & x_{n-3}& \\ldots & x_{1}\\end{vmatrix}\\end{gather*}';
        elem.innerText = "\\[" + txt + "\\]";

    } else {
        e.innerHTML = "Determinant";
        var txt = '\\begin{gather*}\\boldsymbol{Fib}_{n}(x_{1},x_{2},\\ldots x_{n})=\\sum_{1^{b_{1}}2^{b_{2}}\\cdots n^{b_{n}}\\vdash n}\\left(\\sum b_{i}\\right)!\\;\\frac{x_{1}^{b_{1}}x_{2}^{b_{2}}\\cdots x_{n}^{b_{n}}}{b_{1}!\\,b_{2}!\\cdots b_{n}!} \\\\ \\\\ \\boldsymbol{Fab}_{n}(x_{1},x_{2},\\ldots x_{n})=n\\sum_{1^{b_{1}}2^{b_{2}}\\cdots n^{b_{n}}\\vdash n}(-1)^{\\sum b_{i}}\\left(\\sum b_{i}-1\\right)!\\;\\frac{x_{1}^{b_{1}}x_{2}^{b_{2}}\\cdots x_{n}^{b_{n}}}{b_{1}!\\,b_{2}!\\cdots b_{n}!}\\\\ \\\\ \\boldsymbol{Luc}_{n}(x_{1},x_{2},\\ldots x_{n})=n\\sum_{1^{b_{1}}2^{b_{2}}\\cdots n^{b_{n}}\\vdash n} \\left(\\sum b_{i}-1\\right)!\\;\\frac{x_{1}^{b_{1}}x_{2}^{b_{2}}\\cdots x_{n}^{b_{n}}}{b_{1}!\\,b_{2}!\\cdots b_{n}!} \\\\ \\\\ \\boldsymbol{Zyc}_{n}(x_{1},x_{2},\\ldots x_{n})=\\sum_{1^{b_{1}}2^{b_{2}}\\cdots n^{b_{n}}\\vdash n}\\frac{1}{1^{b_{1}}2^{b_{2}}\\cdots n^{b_{n}}}\\frac{x_{1}^{b_{1}}x_{2}^{b_{2}}\\cdots x_{n}^{b_{n}}}{b_{1}!\\,b_{2}!\\cdots b_{n}!}\\end{gather*}'
        elem.innerText = "\\[" + txt + "\\]";
    }
    MathJax.Hub.Queue(['Typeset', MathJax.Hub, elem]);
};

function tglUserb() {
    if ($("#setpenttbl #ovspd").val() == "user") {
        $("#setpenttbl #usersorb,#setpenttbl #helptok").css('display', 'table-cell');
        $("#setpenttbl #tglspd").attr('colspan', '2');
        $("#setpenttbl #spdtok").attr('colspan', '1');
    } else {
        $("#setpenttbl #usersorb,#setpenttbl #helptok").css('display', 'none');
        if ($("#setpenttbl #spd").val() != "user")
            $("#setpenttbl #tglspd").attr('colspan', '6');
    }
};

function tglUserb() {
    const sel = $("#setpenttbl #ovspd").val();
    if (sel == "user") {
        $("#setpenttbl #usersorb,#setpenttbl #helptok").css('display', 'table-cell');
        $("#setpenttbl #tglspd").attr('colspan', '2');
        $("#setpenttbl #spdtok").attr('colspan', '1');
        $("#setpenttbl #usersorb #pentbinput").addClass("shown");
        $("#setpenttbl #usersorb #pentparam_b").removeClass("shown");
    } else if (["pm", "M", "sm"].includes(sel)) {
        $("#setpenttbl #usersorb,#setpenttbl #helptok").css('display', 'table-cell');
        $("#setpenttbl #tglspd").attr('colspan', '2');
        $("#setpenttbl #spdtok").attr('colspan', '1');
        $("#setpenttbl #usersorb #pentbinput").removeClass("shown");
        $("#setpenttbl #usersorb #pentparam_b").addClass("shown");
    } else {
        $("#setpenttbl #usersorb,#setpenttbl #helptok").css('display', 'none');
        if ($("#setpenttbl #spd").val() != "user")
            $("#setpenttbl #tglspd").attr('colspan', '6');
    }
};

function pentjelent(ov) {
    const spdmode = document.querySelector("#setpenttbl td#spdtok").style.display != "none";
    const n = $("#setpenttbl #pentN").val() * 1;
    nerdamer.setConstant('N', n);
    if (!ov) {
        const fn1 = $("#setpenttbl td.F1:not(.ov).active");
        const fn2 = $("#setpenttbl td.F2.active");
        var eloj1 = $("#setpenttbl #pente1").text();
        var eloj1x = $("#setpenttbl #pente1x").text();
        var eloj2 = $("#setpenttbl #pente2").text();
        var eloj2x = $("#setpenttbl #pente2x").text();
        var txt = "<b>" + fn1.text().trim() + "</b><sub>" + n + "</sub>";
        if (eloj1 == "▬") {
            txt = "-" + txt;
            if (fn2.length != 0 && eloj1x != "▬")
                txt = "(" + txt + ")";
        };
        if (eloj1x == "▬") {
            txt += "-";
            if (fn2.length != 0)
                txt = "(" + txt + ")";
        };
        if (eloj2x == "▬") {
            eloj2x = "-";
        } else
            eloj2x = "";

        if (!spdmode) {
            if (fn2.length != 0) {
                if (eloj2 == "▬") {
                    txt += "&nbsp;&#x25e6;&nbsp;(-<b>" + fn2.text().trim() + eloj2x + ")";
                } else {
                    txt += "&nbsp;&#x25e6;&nbsp;<b>" + fn2.text().trim() + eloj2x;
                }
                $("#pentmuv").addClass("valto");
            } else {
                $("#pentmuv").html("&#x25e6").removeClass("valto");
                ovmode = false;
            };
        } else {
            if (convmode) {
                var txt1 = $("#setpenttbl  #spd option:selected").text();
                var eloj3 = $("#setpenttbl #ovpente2").text();
                var txt3 = $("#setpenttbl tr#ovsor #ovspd option:selected").text();
                if (eloj2 == "▬") {
                    txt1 = "-" + txt1;
                }
                if (eloj3 == "▬") {
                    txt3 = "(-" + txt3 + ")";
                }
                txt = txt1 + "&lowast;" + txt3;
            } else {
                var txt2 = $("#setpenttbl #spd option:selected").text();
                if (eloj2 == "▬") {
                    txt += "&nbsp;&#x25b7;&nbsp;(-<b>" + txt2.trim() + ")";
                } else {
                    txt += "&nbsp;&#x25b7;&nbsp;<b>" + txt2;
                }
            };
        };
        document.getElementById("pentkijelzo").innerHTML = txt;
    } else {
        if (!spdmode) {
            const fn1 = $("#setpenttbl td.F1.ov.active");
            var oveloj1 = "",
                ovelojx = "";
            if ($("#setpenttbl #ovpente1").text() == "▬")
                oveloj1 = "-";
            if ($("#setpenttbl #ovpente1x").text() == "▬")
                ovelojx = "-";
            var txt = "<b>" + fn1.text().trim() + "</b><sub>" + n + "</sub>";
            txt = oveloj1 + txt + ovelojx;

        } else {
            if (convmode) {
                var eloj2 = $("#setpenttbl #pente2").text();
                var txt1 = $("#setpenttbl  #spd option:selected").text();
                var eloj3 = $("#setpenttbl #ovpente2").text();
                var txt3 = $("#setpenttbl tr#ovsor #ovspd option:selected").text();
                if (eloj2 == "▬") {
                    txt1 = "-" + txt1;
                }
                if (eloj3 == "▬") {
                    txt3 = "(-" + txt3 + ")";
                }
                var txtc = txt1 + "&lowast;" + txt3;
                document.getElementById("pentkijelzo").innerHTML = txtc;
                txt = "..."
            } else {
                var eloj2 = $("#setpenttbl #ovpente2").text();
                var txt2 = $("#setpenttbl tr#ovsor #ovspd option:selected").text();
                if (eloj2 == "▬") {
                    txt = "-<b>" + txt2.trim() + "</b>";
                } else {
                    txt = txt2;
                }
            }
        };
        document.getElementById("penter").innerHTML = txt;
    }
};

function tglSPD() {
    const elem = document.getElementById("spdtok");
    const melem = document.getElementById("pentmuv");
    if (elem.style.display != "none") {
        elem.style.display = "none";
        melem.innerHTML = "&#x25e6;";
        $('#setpenttbl td.F2:not(.ov),#setpenttbl #pente2x,#setpenttbl #tglconv').css('display', '');
        $('#setpenttbl #helptok').css('display', 'none');
        $('#setpenttbl tr#ovsor td#ovpente1,#setpenttbl tr#ovsor td#ovpente1x,#setpenttbl tr#ovsor td.F1.ov').css('visibility', 'visible');
        $('#setpenttbl tr#ovsor td#ovpente2,#setpenttbl tr#ovsor td#ovspdtok').css('visibility', 'hidden');
        //$('#pentchecks').css('visibility', 'hidden');
        $('#pentchecks').css('display', 'none');
        $("#setpenttbl #usersora,#setpenttbl #usersorb").css('display', 'none');
        $("#setpenttbl #tglspd").attr('colspan', '6');
        $("#setpenttbl #ovspdtok").attr('colspan', '5'); // itt 5 volt
    } else {
        elem.style.display = "";
        melem.innerHTML = "&#x25b7;";
        $('#setpenttbl td.F2:not(.ov),#setpenttbl #pente2x,#setpenttbl #tglconv,#setpenttbl #helptok').css('display', 'none');
        $('#setpenttbl #helptok').css('display', 'table-cell');
        $('#setpenttbl tr#ovsor td#ovpente1,#setpenttbl tr#ovsor td#ovpente1x,#setpenttbl tr#ovsor td.F1.ov').css('visibility', 'hidden');
        $('#setpenttbl tr#ovsor td#ovpente2,#setpenttbl tr#ovsor td#ovspdtok').css('visibility', 'visible');
        //$('#pentchecks').css('visibility', 'visible');
        $('#pentchecks').css('display', 'inline-block');
        $("#setpenttbl #ovspdtok").attr('colspan', '1');
        tglUsera();
        tglUserb();
    };
    ovmode = false;
    $(melem).removeClass("valto");
    pentjelent(false);
    if (document.getElementById("ovsor").style.display != "none")
        pentjelent(true);
}

function tglOv(e) {
    if (convmode)
        return;
    const elem = document.getElementById("ovsor");
    if (elem.style.display != "none") {
        ////if (document.getElementById("spdtok").style.display == "none")
        $("#setpenttbl #ovspdtok").attr('colspan', '5');
        elem.style.display = "none";
        e.style.color = "#a4a4a4";
        document.getElementById("penter").innerHTML = "";
        pentov = false;
    } else {
        if (document.getElementById("spdtok").style.display != "none")
            $("#setpenttbl #ovspdtok").attr('colspan', '1');
        elem.style.display = "";
        e.style.color = "white";
        pentjelent(true);
        pentov = true;
    };
};

function tglovmode(e) {
    if ($("#setpenttbl td.F2.active").length < 1)
        return;
    else {
        const spd = document.getElementById("spdtok").style.display;
        if (ovmode) {
            if (spd == "none")
                e.innerHTML = "&#x25e6;";
            else
            //e.innerHTML = "&#x25b7;";
                return;
        } else {
            if (pentov)
                document.getElementById("tglOv").click();
            e.innerHTML = "? = "
        }
        ovmode = !ovmode;
    };
};

function tglconv() {
    const ovsor = document.getElementById("ovsor");
    const elem = document.getElementById("spdtok");
    const melem = document.getElementById("pentmuv");
    if (elem.style.display != "none") {
        elem.style.display = "none";
        melem.innerHTML = "&#x25e6;";
        $('#setpenttbl td.F2:not(.ov),#setpenttbl #pente2x').css('display', '');
        $('#setpenttbl td#pente1,#setpenttbl td#pente1x,#setpenttbl td.F1').css('visibility', 'visible');
        $('#setpenttbl tr#ovsor td#ovpente1,#setpenttbl tr#ovsor td#ovpente1x,#setpenttbl tr#ovsor td.F1.ov,#setpenttbl #tglspdbtn').css('visibility', 'visible');
        $('#setpenttbl tr#ovsor td#ovpente2,#setpenttbl tr#ovsor td#ovspdtok').css('visibility', 'hidden');
        $("#setpenttbl #usersora,#setpenttbl #usersorb,#setpenttbl #helptok").css('display', 'none');
        $("#setpenttbl #tglspd").attr('colspan', '6');
        $("#setpenttbl #ovspdtok").attr('colspan', '5');
        $("#setpenttbl tr#ovsor td.F1.ov.pentM").html('Pr');
        $('#convchecks').css('display', 'none');
        ovsor.style.display = "none";
    } else {
        elem.style.display = "";
        melem.innerHTML = "&lowast;";
        $('#setpenttbl td.F2:not(.ov),#setpenttbl #pente2x').css('display', 'none');
        $('#setpenttbl td#pente1,#setpenttbl td#pente1x,#setpenttbl td.F1').css('visibility', 'hidden');
        $('#setpenttbl tr#ovsor td#ovpente1,#setpenttbl tr#ovsor td#ovpente1x,#setpenttbl tr#ovsor td.F1.ov,#setpenttbl #tglspdbtn').css('visibility', 'hidden');
        $('#setpenttbl tr#ovsor td#ovpente2,#setpenttbl tr#ovsor td#ovspdtok').css('visibility', 'visible');
        ovsor.style.display = "";
        $("#setpenttbl tr#ovsor td.F1.ov.pentM").css('visibility', 'visible').html('<input type="number" id="pentM" onchange="pentjelent();" value="3" min="1" step="1" style="width:50px;font-size: 15px;margin:0 3px;">');
        document.getElementById("penter").innerHTML = "";
        $("#setpenttbl #ovspdtok").attr('colspan', '1');
        $('#convchecks').css('display', 'inline-block');
        pentov = false;
        tglUsera();
        tglUserb();
    };
    ovmode = false;
    convmode = !convmode
    $(melem).removeClass("valto");
    pentjelent(false);
    if (document.getElementById("ovsor").style.display != "none")
        pentjelent(true);
};

function tglPentHelp() {
    $("#sugosor").toggleClass("shown");
};

function tglNerdSettings() {
    $("#nerdsettings").toggleClass("shown");
};

function tglSpecChars() {
    $("#speccharstok").toggleClass("shown");
    nerditor.focus();
};

function tglSpecChars2() {
    $("#speccharstok2").toggleClass("shown");
    nerditor2.focus();
};

function setSpecClick(b, gep2) {
    if (gep2)
        var elems = $('#speccharstok2 table tr td');
    else
        var elems = $('#speccharstok table tr td');
    if (b) {
        elems.off('click');
        elems.on('dblclick', function() {
            beTextbe(this.innerText, gep2)
        });
    } else {
        elems.off('dblclick');
        elems.on('click', function() {
            beTextbe(this.innerText, gep2)
        });
    }
};

function nerdTgl(b) {
    if (b)
        $('#usersorc').css('display', 'table-cell')
    else
        $('#usersorc').css('display', 'none');
};

function beTextbe(text, gep2) {
    if (gep2) {
        nerditor2.insert(text);
        nerditor2.focus();
    } else {
        nerditor.insert(text);
        nerditor.focus();
    };
};

function pentSign(e, ov) {
    var sign = e.innerText;
    if (sign == "✚") {
        e.innerText = "▬";
        e.style.color = "red";
    } else {
        e.innerText = "✚";
        e.style.color = "";
    }
    setTimeout(() => {
        pentjelent(ov);
    }, 100);
};

function setF12(e, type, ov) {
    const el = $(e);
    if (el.hasClass('active') && type == "F2")
        el.removeClass('active');
    else if (ov) {
        $('#setpenttbl td.' + type + '.ov.active').removeClass('active');
        el.addClass('active');
    } else {
        $('#setpenttbl td.' + type + ':not(.ov).active').removeClass('active');
        el.addClass('active');
    }
    setTimeout(() => {
        pentjelent(ov);
    }, 100)
};

function addLoader(n, id) {
    if (n > 8) {
        const elem = document.getElementById(id);
        elem.innerHtml = "";
        //const loader = elem.appendChild(document.createElement("div"));
        //loader.classList.add("loader");
        $(elem).append('<div class="loader" style="text-align:center;"><div class="spinner"></div></div>');
    };
};

function ZFibFab2Latex(txt) {
    const elem = document.querySelector("#pentout");
    const mj = elem.appendChild(document.createElement("div"));
    mj.innerText = "\\[" + txt + "\\]";
    MathJax.Hub.Queue(['Typeset', MathJax.Hub, mj]);
    if (document.querySelector(".loader") != undefined)
        setTimeout(() => { elem.removeChild(document.querySelector(".loader")); }, 0)
}

function formazCy(data) {
    var str = "";
    var c = 1;
    _.forEach(data, function(key, value) {
        c *= Math.pow(value, key) * factorial(key * 1);
        str += "x_" + value + "^" + key + "*"
    });
    str = "1/" + c + str;
    str = str.slice(0, -1);
    return str;
}

function Zyc(n) {
    var parts = part(n);
    parts = parts.map(y => _.countBy(y));
    parts = parts.map(y => formazCy(y)).join(" + ");
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push('x_' + i);
    nerdamer.setFunction("Zyc_" + n, vars, parts);
};

function formFab(data, n) {
    var str = "";
    var c = 1;
    var sf = 0;
    _.forEach(data, function(key, value) {
        c *= factorial(key * 1);
        sf += key * 1;
        str += "x_" + value + "^" + key + "*"
    });
    var t = n * Math.pow(-1, sf) * factorial(sf) / sf;
    str = t + "/" + c + "*" + str;
    str = str.slice(0, -1);
    return str;
}

function Fab(n) {
    var parts = part(n);
    parts = parts.map(y => _.countBy(y));
    parts = parts.map(y => formFab(y, n)).join(" + ");
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push('x_' + i);
    nerdamer.setFunction("Fab_" + n, vars, parts);
};

function formLuc(data, n) {
    var str = "";
    var c = 1;
    var sf = 0;
    _.forEach(data, function(key, value) {
        c *= factorial(key * 1);
        sf += key * 1;
        str += "x_" + value + "^" + key + "*"
    });
    var t = n * factorial(sf) / sf;
    str = t + "/" + c + "*" + str;
    str = str.slice(0, -1);
    return str;
}

function Luc(n) {
    var parts = part(n);
    parts = parts.map(y => _.countBy(y));
    parts = parts.map(y => formLuc(y, n)).join(" + ");
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push('x_' + i);
    nerdamer.setFunction("Luc_" + n, vars, parts);
};

function formFib(data) {
    var str = "";
    var c = 1;
    var sf = 0;
    _.forEach(data, function(key, value) {
        c *= factorial(key * 1);
        sf += key * 1;
        str += "x_" + value + "^" + key + "*"
    });
    var t = Math.pow(-1, sf) * factorial(sf);
    //var t = factorial(sf);      EZ a szakirodalmi Fib
    str = t + "/" + c + "*" + str;
    str = str.slice(0, -1);
    return str;
}

function Fib(n) {
    var parts = part(n);
    parts = parts.map(y => _.countBy(y));
    parts = parts.map(y => formFib(y)).join(" + ");
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push('x_' + i);
    nerdamer.setFunction("Fib_" + n, vars, parts);
};

function Pr(n) {
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push('x_' + i);
    nerdamer.setFunction("Pr_" + n, vars, "x_" + n);
};

function getsetZycFabFib(fn, n, get) {
    /*  nerdamer.flush();
     nerdamer.clearVars(); */
    var neg = false,
        xneg = '';
    if (fn.startsWith("-")) {
        fn = fn.slice(1);
        neg = true;
    };
    if (fn.endsWith("-")) {
        fn = fn.slice(0, -1);
        xneg = '-';
    };
    var vars = "(";
    for (i = 1; i <= n; i++)
        vars += xneg + 'x_' + i + ',';
    vars = vars.slice(0, -1) + ")";
    const str = fn + "_" + n + vars;
    //if (n == 1 || nerdamer(str).variables().length == 0) {
    if (fn == "Zyc")
        Zyc(n);
    else if (fn == "Pr")
        Pr(n);
    else if (fn == "Fab")
        Fab(n);
    else if (fn == "Luc")
        Luc(n);
    else if (fn == "Fib")
        Fib(n);
    else if (fn == "Sti")
        Sti(n);
    else if (fn == "Har")
        Har(n);
    else if (fn == "Witt")
        Witt(n);
    // }
    if (get) {
        if (neg)
            return nerdamer("-" + str);
        else
            return nerdamer(str);
    };
};

function printZycFabFib(fn, n) {
    var fntxt = fn,
        vegjel = "";
    if (fn.endsWith("-")) {
        fntxt = fn.slice(0, -1);
        vegjel = "-";
    }
    addLoader(n, "pentout");
    setTimeout(() => {
        var vars = "(";
        for (i = 1; i <= n; i++)
            vars += vegjel + 'x_{' + i + '},';
        vars = vars.slice(0, -1) + ")";
        const str = "\\boldsymbol{" + fntxt + "}_{" + n + "}" + vars + " = ";
        const obj = getsetZycFabFib(fn, n, true);
        ZFibFab2Latex(str + obj.latex().replaceAll("\\cdot", "\\,"));
    }, 10);
};

function ovZFF(fn1, fn2, n) {
    var fntxt1 = fn1,
        vegjel1 = "";
    if (fn1.endsWith("-")) {
        fntxt1 = fn1.slice(0, -1);
        vegjel1 = "-";
    };
    var fntxt2 = fn2,
        vegjel2 = "";
    if (fn2.endsWith("-")) {
        fntxt2 = fn2.slice(0, -1);
        vegjel2 = "-";
    }
    addLoader(n, "pentout");
    setTimeout(() => {
        var vars1 = "(";
        for (i = 1; i <= n; i++)
            vars1 += vegjel1 + 'x_{' + i + '},';
        vars1 = vars1.slice(0, -1) + ")";
        var str1 = "\\boldsymbol{" + fntxt1 + "}_{" + n + "}" + vars1 + " = ";
        const obj1 = getsetZycFabFib(fn1, n, true);
        str1 += obj1.latex();

        var vars2 = "(";
        for (i = 1; i <= n; i++)
            vars2 += vegjel2 + 'x_{' + i + '},';
        vars2 = vars2.slice(0, -1) + ")";
        var str2 = "\\boldsymbol{" + fntxt2 + "}_{" + n + "}" + vars2 + " = ";
        const obj2 = getsetZycFabFib(fn2, n, true);
        str2 += obj2.latex();

        const str = str1 + "\\\\" + str2;
        ZFibFab2Latex(str.replaceAll("\\cdot", "\\,"));
    }, 10);
};

function compov(n) {
    var elojb = $("#setpenttbl #ovpente1").text();
    if (elojb == "▬")
        elojb = "-";
    else
        elojb = "";
    var fn = $("#setpenttbl .F1.ov.active").text().trim();
    var vars = "(";
    for (i = 1; i <= n; i++)
        vars += 'x_{' + i + '},';
    vars = vars.slice(0, -1) + ")";
    var txt = "\\\\\\ \\bbox[5px, border: 2px solid blue]{\\boldsymbol{" + elojb + fn + "}_{" + n + "}" + vars + " = ";
    if (fn == "Pr") {
        txt += elojb + "x_{" + n + "}}";
    } else {
        var obj = getsetZycFabFib(elojb + fn, n, true);
        txt += obj.latex().replaceAll("\\cdot", "\\,") + "}";
    }
    return txt;
};

function compZFF(fn1, fn2, n) {
    addLoader(n, "pentout");
    setTimeout(() => {
        getsetZycFabFib(fn1, n, false);
        for (var k = 1; k <= n; k++)
            getsetZycFabFib(fn2, k, false);
        //////                                                 vegelojel
        var xeloj = "";
        if (fn1.endsWith("-")) {
            fn1 = fn1.slice(0, -1);
            xeloj = "-";
        };
        var xeloj2 = "";
        if (fn2.endsWith("-")) {
            fn2 = fn2.slice(0, -1);
            xeloj2 = "-";
        };
        /////
        var fej = nerdamer(fn1 + "_" + n).latex() + "(";
        var comp = fn1 + "_" + n + "(";
        var compL = fn1 + "_" + n + "(";
        var F1 = fn1 + "_" + n + "(";
        var txt2 = "";
        for (var j = 1; j <= n; j++) {
            F1 += xeloj + "u_" + j + ",";
            fej += xeloj + "u_{" + j + "},";
            var F2 = fn2.replace("-", "") + "_" + j + "(";
            var fej2 = nerdamer(fn2.replace("-", "") + "_" + j).latex() + "(";
            comp += xeloj + fn2 + "_" + j + "(";
            compL += xeloj + fn2 + "_" + j + ",";
            for (var i = 1; i <= j; i++) {
                comp += xeloj2 + "x_" + i + ",";
                F2 += xeloj2 + "x_" + i + ",";
                fej2 += xeloj2 + "x_{" + i + "},";
            }

            comp = comp.slice(0, -1) + "),"
            F2 = F2.slice(0, -1) + ")";
            fej2 = fej2.slice(0, -1) + ")";
            txt2 += fej2 + " = " + nerdamer(F2).latex().replaceAll("\\cdot", "\\,") + " \\\\";
        };
        F1 = F1.slice(0, -1) + ")";
        fej = fej.slice(0, -1) + ")";
        comp = comp.slice(0, -1) + ")";
        compL = compL.slice(0, -1) + ")";

        var txt = "\\begin{gather*}";
        txt += fej + " = " + nerdamer(F1).latex().replaceAll("\\cdot", "\\,") + " \\\\ \\\\";
        txt += txt2 + " \\\\  \\hline\\\\ ";
        txt += comp + " = \\\\ \\\\=";
        txt += nerdamer(compL).latex().replaceAll("\\cdot", "\\,") + " = \\\\ \\\\=";
        txt += nerdamer(comp).latex().replaceAll("\\cdot", "\\,") + " = \\\\ \\\\=";
        txt += "\\bbox[5px, border: 2px solid red]{" + nerdamer("expand(" + comp + ")").latex().replaceAll("\\cdot", "\\,") + "}";
        //txt += nerdamer("simplify(" + comp + ")").latex().replaceAll("\\cdot", "\\,");
        if (pentov)
            txt += compov(n);
        txt = txt.replaceAll("Luc", "\\boldsymbol{Luc}").replaceAll("Fab", "\\boldsymbol{Fab}").replaceAll("Fib", "\\boldsymbol{Fib}").replaceAll("Zyc", "\\boldsymbol{Zyc}").replaceAll("Pr", "\\boldsymbol{Pr}").replaceAll("Witt", "\\boldsymbol{Witt}");
        txt += "\\end{gather*}";
        ZFibFab2Latex(txt);
    }, 10);
};

function nerdKimenet(x) {
    if (/( *\/ *)/.test(x)) {
        var xx = x.split("/");
        var xxx = nerdamer(xx[0] / xx[1]).toString();
        //if (isNaN(xxx))
        //    x = Fraction(x).simplify(n).toLatex();
        //else {
        //x = Fraction(x).simplify(n).toLatex();
        if (xx[1].length > 10) {
            const n = parseFloat("1e-" + document.getElementById("bigdenom").value);
            x = Fraction(x).simplify(n).toLatex();
        } else if (/( *\/ *)/.test(xxx))
            x = nerdamer(x).toTeX("Fraction");
    };
    return x;
};

function getsora(n) {
    const elem = document.getElementById("pentout");
    var a_txt = $("#usersora input").val();
    const vars = _.uniq(a_txt.match(/(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z])/g)).filter(y => y != "N");
    if (vars.length > 1) {
        elem.innerHTML = "Vátozó hiba:<br/>A kifejezés legfeljebb csak egy válozót tartalmazhat. A bevitt<div style='text-align:center;'><code>" + a_txt + "</code></div>kifejezés " + vars.length + " válozót is tartalmaz: <code style='color:red;'>" + vars + ".</code>";
        return false;
    } else if (vars.length == 0 && a_txt.length != 1) {
        try {
            const ism = a_txt.endsWith(',...');
            if (ism)
                a_txt = a_txt.slice(0, -4);
            nerdamer.setVar('a_sorv', 'vector(' + a_txt + ')');
            const L = nerdamer('a_sorv').symbol.elements.length;
            if (L < n) {
                if (!ism) {
                    const N = Math.ceil(n / L);
                    a_txt += ",";
                    var aa_txt = a_txt.repeat(N);
                } else {
                    const last = _.last(a_txt.split(","));
                    var aa_txt = a_txt + ("," + last).repeat(n - L);
                }
                if (aa_txt.endsWith(','))
                    aa_txt = aa_txt.slice(0, -1)
                nerdamer.setVar('a_sorv', 'vector(' + aa_txt + ')');
            }
            a_sor = function(j) { return nerdamer('vecget(a_sorv,' + (j - 1) + ')').evaluate().toString() };
            nerdamer.setFunction('a_sor', ['j'], 'evaluate(vecget(a_sorv,j-1))');
            //a_sor = function(j) { return nerdamer('vecget(a_sorv,' + (j - 1) + ')').toString() };
            //nerdamer.setFunction('a_sor', ['j'], 'vecget(a_sorv,j-1)');
            kepletes = false;
            return true;
        } catch (error) {
            elem.innerHTML = error
            return false;
        }
    } else {
        //console.log(vars)
        a_txt = a_txt.trim();
        var p = a_txt.indexOf("...");
        if (p > -1) {
            try {
                var form = a_txt.slice(p + 3);
                var aa_txt = a_txt.slice(0, p - 1);
                const h = aa_txt.split(",").length;
                var x = vars[0]
                aa_txt += ",";
                form = form.replaceAll(x, "(" + x + "+" + h + ")");
                nerdamer.setFunction("pwa", vars, form)
                for (j = 1; j <= n - h; j++)
                    aa_txt += nerdamer("pwa(" + j + ")").toString() + ",";
                aa_txt = aa_txt.slice(0, -1)
                nerdamer.setVar('a_sorv', 'vector(' + aa_txt + ')');
                a_sor = function(j) { return nerdamer('vecget(a_sorv,' + (j - 1) + ')').evaluate().toString() };
                nerdamer.setFunction('a_sor', ['j'], 'evaluate(vecget(a_sorv,j-1))');
                kepletes = false;
                return true;
            } catch (error) {
                elem.innerHTML = error
                return false;
            }
        } else {
            try {
                var fn = nerdamer(a_txt.trim());
                a_sor = fn.buildFunction();
                nerdamer.setFunction('a_sor', vars, a_txt);
                kepletes = true;
                return true;
            } catch (error) {
                elem.innerHTML = error
                return false;
            }
        }
    }
};

function getsorb(n) {
    const elem = document.getElementById("pentout");
    var b_txt = $("#usersorb input").val();
    const vars = _.uniq(b_txt.match(/(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z])/g)).filter(y => y != "N");
    if (vars.length > 1) {
        elem.innerHTML = "Vátozó hiba:<br/>A kifejezés legfeljebb csak egy válozót tartalmazhat. A bevitt<div style='text-align:center;'><code>" + b_txt + "</code></div>kifejezés " + vars.length + " válozót is tartalmaz: <code style='color:red;'>" + vars + ".</code>";
        return false;
    } else if (vars.length == 0 && b_txt.length != 1) {
        try {
            const ism = b_txt.endsWith(',...');
            if (ism)
                b_txt = b_txt.slice(0, -4);
            nerdamer.setVar('b_sorv', 'vector(' + b_txt + ')');
            const L = nerdamer('b_sorv').symbol.elements.length;
            if (L < n) {
                if (!ism) {
                    const N = Math.ceil(n / L);
                    b_txt += ",";
                    var bb_txt = b_txt.repeat(N);
                } else {
                    const last = _.last(b_txt.split(","));
                    var bb_txt = b_txt + ("," + last).repeat(n - L);
                }
                if (bb_txt.endsWith(','))
                    bb_txt = bb_txt.slice(0, -1)
                nerdamer.setVar('b_sorv', 'vector(' + bb_txt + ')');
            }
            b_sor = function(j) { return nerdamer('vecget(b_sorv,' + (j - 1) + ')').evaluate().toString() };
            nerdamer.setFunction('b_sor', ['j'], 'vecget(b_sorv,j-1)');
            // kepletes = false;
            return true;
        } catch (error) {
            elem.innerHTML = error
            return false;
        }
    } else {
        b_txt = b_txt.trim();
        var p = b_txt.indexOf("...");
        if (p > -1) {
            try {
                var form = b_txt.slice(p + 3);
                var bb_txt = b_txt.slice(0, p - 1);
                const h = bb_txt.split(",").length;
                var x = vars[0]
                bb_txt += ",";
                form = form.replaceAll(x, "(" + x + "+" + h + ")");
                nerdamer.setFunction("pwb", vars, form)
                for (j = 1; j <= n - h; j++)
                    bb_txt += nerdamer("pwb(" + j + ")").toString() + ",";
                bb_txt = bb_txt.slice(0, -1)
                nerdamer.setVar('b_sorv', 'vector(' + bb_txt + ')');
                b_sor = function(j) { return nerdamer('vecget(b_sorv,' + (j - 1) + ')').evaluate().toString() };
                nerdamer.setFunction('b_sor', ['j'], 'evaluate(vecget(b_sorv,j-1))');
                kepletes = false;
                return true;
            } catch (error) {
                elem.innerHTML = error
                return false;
            }
        } else {
            try {
                var fn = nerdamer(b_txt);
                b_sor = fn.buildFunction();
                nerdamer.setFunction('b_sor', vars, b_txt);
                // kepletes = true;
                return true;
            } catch (error) {
                elem.innerHTML = error
                return false;
            }
        }
    }
};

function getsorc(n) {
    const elem = document.getElementById("pentout");
    var c_txt = $("#usersorc textarea").val();
    const vars = _.uniq(c_txt.match(/(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z])/g)).filter(y => y != "N");
    const ppolys = _.uniq(c_txt.match(/(Fib_\d+|Fab_\d+|Luc_\d+|Zyc_\d+|Sti_\d+|Har_\d+)/g));
    if (ppolys.length > 0)
        for (let v of ppolys) {
            var L = v.split("_");
            getsetZycFabFib(L[0], parseInt(L[1]), false);
        };
    if (vars.length > 1) {
        elem.innerHTML = "Vátozó hiba:<br/>A kifejezés legfeljebb csak egy válozót tartalmazhat. A bevitt<div style='text-align:center;'><code>" + c_txt + "</code></div>kifejezés " + vars.length + " válozót is tartalmaz: <code style='color:red;'>" + vars + ".</code>";
        return false;
    } else if (vars.length == 0 && c_txt.length != 1) {
        try {
            const ism = c_txt.endsWith(',...');
            if (ism)
                c_txt = c_txt.slice(0, -4);
            nerdamer.setVar('c_sorv', 'vector(' + c_txt + ')');
            const L = nerdamer('c_sorv').symbol.elements.length;
            if (L < n) {
                if (!ism) {
                    const N = Math.ceil(n / L);
                    c_txt += ",";
                    var cc_txt = c_txt.repeat(N);
                } else {
                    const last = _.last(c_txt.split(","));
                    var cc_txt = c_txt + ("," + last).repeat(n - L);
                }
                if (cc_txt.endsWith(','))
                    cc_txt = cc_txt.slice(0, -1)
                nerdamer.setVar('c_sorv', 'vector(' + cc_txt + ')');
            }
            //c_sor = function(j) { return nerdamer('vecget(c_sorv,' + (j - 1) + ')').evaluate().toString() };
            //nerdamer.setFunction('c_sor', ['j'], 'evaluate(vecget(c_sorv,j-1))');
            c_sor = function(j) { return nerdamer('vecget(c_sorv,' + (j - 1) + ')').toString() };
            nerdamer.setFunction('c_sor', ['j'], 'vecget(c_sorv,j-1)');
            kepletes = false;
            return true;
        } catch (error) {
            elem.innerHTML = error
            return false;
        }
    } else {
        c_txt = c_txt.trim();
        var p = c_txt.indexOf("...");
        if (p > -1) {
            try {
                var form = c_txt.slice(p + 3);
                var cc_txt = c_txt.slice(0, p - 1);
                const h = cc_txt.split(",").length;
                var x = vars[0]
                cc_txt += ",";
                form = form.replaceAll(x, "(" + x + "+" + h + ")");
                nerdamer.setFunction("pwc", vars, form)
                for (j = 1; j <= n - h; j++)
                    cc_txt += nerdamer("pwc(" + j + ")").toString() + ",";
                cc_txt = cc_txt.slice(0, -1)
                nerdamer.setVar('c_sorv', 'vector(' + cc_txt + ')');
                c_sor = function(j) { return nerdamer('vecget(c_sorv,' + (j - 1) + ')').evaluate().toString() };
                nerdamer.setFunction('c_sor', ['j'], 'evaluate(vecget(c_sorv,j-1))');
                kepletes = false;
                return true;
            } catch (error) {
                elem.innerHTML = error
                return false;
            }
        } else {
            try {
                var fn = nerdamer(c_txt.trim());
                c_sor = fn.buildFunction();
                nerdamer.setFunction('c_sor', vars, c_txt);
                kepletes = true;
                return true;
            } catch (error) {
                elem.innerHTML = error
                return false;
            };
        };
    };
};

function getsortr() {
    const elem = document.getElementById("pentout");
    var t_txt = document.getElementById("trinput").value;
    const vars = _.uniq(t_txt.match(/(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z])/g)).filter(y => y != "N");
    if (vars.length > 1) {
        elem.innerHTML = "Vátozó hiba:<br/>A megadott transzformációs kifejezés legfeljebb csak egy válozót tartalmazhat. A bevitt<div style='text-align:center;'><code>" + t_txt + "</code></div>kifejezés " + vars.length + " válozót is tartalmaz: <code style='color:red;'>" + vars + ".</code>";
        return false;
    } else {
        t_txt = t_txt.trim();
        try {
            var fn = nerdamer(t_txt.trim());
            tr_sor = fn.buildFunction();
            nerdamer.setFunction('Tr', vars, t_txt);
        } catch (error) {
            elem.innerHTML = error
            return false;
        };
    };
};

function pentovfn(n) {
    var elojb = $("#setpenttbl #ovpente2").text();
    if (elojb == "▬")
        elojb = "-";
    else
        elojb = "";
    var ertekfb = sigma_val;
    var sorb = $("#setpenttbl #ovspd option:selected").text();
    if (sorb == "σₘ") {
        if (ppb == 1)
            ertekfb = sigmaMmb;
        else
            ertekfb = sigmaMnb;
    } else if (sorb == "p") {
        ertekfb = p_val;
    } else if (sorb == "pₘ") {
        if (ppb == 1)
            ertekfb = pMmb;
        else
            ertekfb = pMnb;
    } else if (sorb == "p₀") {
        ertekfb = p0_val;
    } else if (sorb == "δ₅") {
        ertekfb = deltaP
    } else if (sorb == "k·δ₅(k)") {
        ertekfb = kdeltaP
    } else if (sorb == "iₘ") {
        if (ppa == 1)
            ertekfb = mahmb;
        else
            ertekfb = mahnb;
    } else if (sorb == "b₁,...") {
        if (getsorb(n)) {
            ertekfb = b_sor;
            sorb = "b"
        } else
            return;
    };
    var Fb = elojb + ertekfb(n);
    var txt = "";
    //txt = "\\\\" + elojb + sorb + "(" + n + ") = " + nerdKimenet(nerdamer(Fb).toString());
    txt = "\\\\" + elojb + sorb + "(" + n + ") = " + nerdFormat(Fb);
    return txt;
};

function pentovfnsor(n) {
    var elojb = $("#setpenttbl #ovpente2").text();
    if (elojb == "▬")
        elojb = "-";
    else
        elojb = "";
    var ertekfb = sigma_val;
    var sorb = $("#setpenttbl #ovspd option:selected").text();
    if (sorb == "σₘ") {
        if (ppb == 1)
            ertekfb = sigmaMmb;
        else
            ertekfb = sigmaMnb;
    } else if (sorb == "p") {
        ertekfb = p_val;
    } else if (sorb == "pₘ") {
        if (ppb == 1)
            ertekfb = pMmb;
        else
            ertekfb = pMnb;
    } else if (sorb == "p₀") {
        ertekfb = p0_val;
    } else if (sorb == "k·δ₅(k)") {
        ertekfb = kdeltaP
    } else if (sorb == "δ₅") {
        ertekfb = deltaP
    } else if (sorb == "iₘ") {
        if (ppa == 1)
            ertekfb = mahmb;
        else
            ertekfb = mahnb;
    } else if (sorb == "b₁,...") {
        if (getsorb(n)) {
            ertekfb = b_sor;
            sorb = "b"
        } else
            return;
    };

    var txt = "\\\\" + elojb + "\\left(";
    if (n <= 5) {
        for (var j = 1; j <= n; j++) {
            txt += sorb + "(" + j + "),"
        };
    } else {
        for (var j = 1; j <= 3; j++) {
            txt += sorb + "(" + j + "),"
        };
        txt += "...," + sorb + "(" + n + "),";
    };
    txt = txt.slice(0, -1) + "\\right) = \\left(";
    for (var j = 1; j <= n; j++) {
        var Fb = elojb + ertekfb(j);
        //txt += nerdKimenet(nerdamer(Fb).toString()) + ",";
        txt += nerdFormat(Fb) + ",";
        if (pentplot)
            pentpoints2.push([j, 1 * nerdamer(Fb).text('decimals', nerd_tizedesek * 1 + 1)]);
    }
    txt = txt.slice(0, -1) + "\\right)";
    return txt;
};

function hatasZFFr(fn, sor, n) {
    addLoader(n, "pentout");
    setTimeout(() => {
        var eloj1 = "";
        if (fn.startsWith("-")) {
            fn = fn.slice(1);
            eloj1 = "-"
        }
        var eloj2 = "";
        if (sor.startsWith("-")) {
            sor = sor.replace("-", "");
            eloj2 = "-"
        }
        getsetZycFabFib(fn, n, false);
        var xeloj = "";
        if (fn.endsWith("-")) {
            fn = fn.slice(0, -1);
            xeloj = "-";
        };
        var comp = nerdamer(fn + "_" + n).latex() + "(";
        var ertekfn = sigma_val;
        if (sor == "p") {
            ertekfn = p_val;
        } else if (sor == "p₀") {
            ertekfn = p0_val;
        } else if (sor == "δ₅") {
            ertekfn = deltaP
        } else if (sor == "k·δ₅(k)") {
            ertekfn = kdeltaP
        } else if (sor == "a₁,...") {
            if (getsora(n)) {
                ertekfn = a_sor;
                sor = "a";
            } else
                return;
        };
        var txt = "";

        var F2 = fn + "_" + n + "(";
        var F3 = fn + "_" + n + "(";

        for (var i = 1; i <= n; i++) {
            F2 += "sin(" + xeloj + i + "),";
            F3 += xeloj + eloj2 + ertekfn(i) + ",";
            comp += xeloj + eloj2 + sor + "(" + i + "),";
        }
        F2 = F2.slice(0, -1) + ")";
        F3 = F3.slice(0, -1) + ")";
        var F4 = F3;
        if (sor == "a") {
            F4 = fn + "_" + n + "(";
            if (kepletes) {
                for (var i = 1; i <= n; i++)
                    F4 += nerdamer('a_sor(sin(' + i + '))').toString() + ',';
            } else {
                for (var i = 1; i <= n; i++)
                    F4 += 'sin(' + nerdamer('vecget(a_sorv,' + (i - 1) + ')').evaluate().toString() + '),';
            }
            F4 = F4.slice(0, -1) + ")";
        } else {
            F4 = fn + "_" + n + "(";
            for (var i = 1; i <= n; i++) {
                F4 += 'sin(' + xeloj + ertekfn(i) + '),';
            }
            F4 = F4.slice(0, -1) + ")";
        };
        comp = comp.slice(0, -1) + ")";
        //  eredetileg nerdamer(F3).toTeX('Fraction')  volt mind a négy helyen
        if (eloj1 == "-" && eloj2 == "") {
            const negalap = nerdamer("-" + F2).latex();
            const negalap2 = nerdamer("-" + F4).latex();
            txt += "-" + comp + "= " + negalap.replaceAll("\\cdot", "\\,").replace(/\\mathrm\{sin\}\\left\((\d*)\\right\)/g, sor + "($1)") + " = " + negalap2.replace(/\\mathrm\{sin\}\\left\((\d*)\\right\)/g, "$1") + "=" + nerdFormat("-" + F3) // nerdKimenet(nerdamer("-" + F3).toString()); // nerdamer("-" + F3).toTeX('Fraction');
        } else if (eloj1 == "-" && eloj2 == "-") {
            const negalap = nerdamer("-" + F2).latex();
            const negalap2 = nerdamer("-" + F4).latex();
            txt += "-" + comp + " = " + negalap.replace(/\\mathrm\{sin\}\\left\((\d*)\\right\)/g, "(-" + sor + "($1))") + " = " + negalap2.replaceAll("\\cdot", "\\,").replace(/\\mathrm\{sin\}\\left\((\d*)\\right\)/g, "(-$1)") + "=" + nerdFormat("-" + F3) //nerdKimenet(nerdamer("-" + F3).toString()); // nerdamer("-" + F3).toTeX('Fraction');
        } else if (eloj1 == "" && eloj2 == "-") {
            const alap = nerdamer(F2).latex();
            const alap2 = nerdamer(F4).latex();
            txt += comp + " = " + alap.replaceAll("\\cdot", "\\,").replace(/\\mathrm\{sin\}\\left\((\d*)\\right\)/g, "(-" + sor + "($1))") + " = " + alap2.replaceAll("\\cdot", "\\,").replace(/\\mathrm\{sin\}\\left\((\d*)\\right\)/g, "(-$1)") + "=" + nerdFormat(F3); // nerdKimenet(nerdamer(F3).toString()); //nerdamer(F3).toTeX('Fraction');
        } else if (eloj1 == "" && eloj2 == "") {
            const alap = nerdamer(F2).latex();
            const alap2 = nerdamer(F4).latex();
            txt += comp + " = " + alap.replaceAll("\\cdot", "\\,").replace(/\\mathrm\{sin\}\\left\((\d*)\\right\)/g, sor + "($1)") + " = " + alap2.replace(/\\mathrm\{sin\}\\left\((\d*)\\right\)/g, "$1") + "=" + nerdFormat(F3); //nerdKimenet(nerdamer(F3).toString());
        }
        if (pentov)
            txt += pentovfn(n);
        txt = txt.replaceAll("Luc", "\\boldsymbol{Luc}").replaceAll("Fab", "\\boldsymbol{Fab}").replaceAll("Fib", "\\boldsymbol{Fib}").replaceAll("Zyc", "\\boldsymbol{Zyc}").replaceAll("Pr", "\\boldsymbol{Pr}").replaceAll("Witt", "\\boldsymbol{Witt}");
        ZFibFab2Latex(txt);
    }, 10);
};

function hatasZFF(fn, sor, n) {
    addLoader(n, "pentout");
    setTimeout(() => {
        var eloj1 = "";
        if (fn.startsWith("-")) {
            fn = fn.slice(1);
            eloj1 = "-"
        }
        var eloj2 = "";
        if (sor.startsWith("-")) {
            sor = sor.replace("-", "");
            eloj2 = "-"
        }

        getsetZycFabFib(fn, n, false);

        var xeloj = "";
        if (fn.endsWith("-")) {
            fn = fn.slice(0, -1);
            xeloj = "-";
        };

        var comp = nerdamer(fn + "_" + n).latex() + "(";
        var ertekfn = sigma_val;
        if (sor == "σₘ") {
            if (ppa == 1)
                ertekfn = sigmaMma;
            else
                ertekfn = sigmaMna;
        } else if (sor == "p") {
            ertekfn = p_val;
        } else if (sor == "pₘ") {
            if (ppa == 1)
                ertekfn = pMma;
            else
                ertekfn = pMna;
        } else if (sor == "p₀") {
            ertekfn = p0_val;
        } else if (sor == "δ₅") {
            ertekfn = deltaP
        } else if (sor == "k·δ₅(k)") {
            ertekfn = kdeltaP
        } else if (sor == "iₘ") {
            if (ppa == 1)
                ertekfn = mahma;
            else
                ertekfn = mahna;
        } else if (sor == "a₁,...") {
            if (getsora(n))
                ertekfn = a_sor;
            else
                return;
        };
        var txt = "";
        var F3 = fn + "_" + n + "(";
        for (var i = 1; i <= n; i++) {
            F3 += xeloj + eloj2 + ertekfn(i) + ",";
            //comp += nerdKimenet(nerdamer(xeloj + eloj2 + ertekfn(i).toString()).toString()) + ",";
            comp += nerdFormat(xeloj + eloj2 + ertekfn(i)) + ",";
        }
        F3 = F3.slice(0, -1) + ")";
        comp = comp.slice(0, -1) + ")";
        if (eloj1 == "-" && eloj2 == "")
            txt += "-" + comp + "= " + nerdFormat("-" + F3) //nerdKimenet(nerdamer("-" + F3).toString());
        else if (eloj1 == "-" && eloj2 == "-")
            txt += "-" + comp + "=" + nerdFormat("-" + F3) //nerdKimenet(nerdamer("-" + F3).toString());
        else if (eloj1 == "" && eloj2 == "-")
            txt += comp + "=" + nerdFormat(F3) //nerdKimenet(nerdamer(F3).toString());
        else if (eloj1 == "" && eloj2 == "")
            txt += comp + "=" + nerdFormat(F3) //nerdKimenet(nerdamer(F3).toString());
        if (pentov)
            txt += pentovfn(n);
        txt = txt.replaceAll("Luc", "\\boldsymbol{Luc}").replaceAll("Fab", "\\boldsymbol{Fab}").replaceAll("Fib", "\\boldsymbol{Fib}").replaceAll("Zyc", "\\boldsymbol{Zyc}").replaceAll("Pr", "\\boldsymbol{Pr}").replaceAll("Witt", "\\boldsymbol{Witt}");
        ZFibFab2Latex(txt);
    }, 10);
};

function hatasZFFsor(fn, sor, n) {
    const tr = document.getElementById("trset").checked;
    var trKeplet = "";
    var trStr = "";
    var TR1 = "";
    var TR2 = "";
    if (tr) {
        getsortr();
        trKeplet = nerdamer('Tr(w)').latex();
        trStr = ' ; Tr:w →' + nerdamer('Tr(w)').toString().replaceAll("*", "·");
        TR1 = "\\boldsymbol{T}\\left[";
        TR2 = "\\right]"
    };
    addLoader(n, "pentout");
    if (pentplot) {
        pentpoints = [];
        pentpoints2 = [];
    };
    setTimeout(() => {
        var trsor = "";
        if (tr)
            trsor = "\\text{Transzformáció:  } w\\longrightarrow\\boldsymbol{T}(w) = " + trKeplet + " \\\\[6mm]";
        var comp = trsor + TR1 + "\\text{" + fn + "}\\;\\unicode{x25B7}\\;";
        var eloj1 = "";
        if (fn.startsWith("-")) {
            fn = fn.slice(1);
            eloj1 = "-";
        }

        var eloj2 = "";
        if (sor.startsWith("-")) {
            sor = sor.replace("-", "");
            eloj2 = "-"
            comp += "(-" + sor + ")" + TR2 + " = ";
        } else
            comp += sor + TR2 + " = ";

        var xeloj = "";
        if (fn.endsWith("-")) {
            fn = fn.slice(0, -1);
            xeloj = "-";
        };
        comp += TR1 + eloj1 + "\\text{" + fn + "}\\;\\unicode{x25B7}\\;(";
        var ertekfn = sigma_val;
        if (sor == "σₘ") {
            if (ppa == 1)
                ertekfn = sigmaMma;
            else
                ertekfn = sigmaMna;
        } else if (sor == "p") {
            ertekfn = p_val;
        } else if (sor == "pₘ") {
            if (ppa == 1)
                ertekfn = pMma;
            else
                ertekfn = pMna;
        } else if (sor == "p₀") {
            ertekfn = p0_val;
        } else if (sor == "δ₅") {
            ertekfn = deltaP
        } else if (sor == "k·δ₅(k)") {
            ertekfn = kdeltaP
        } else if (sor == "iₘ") {
            if (ppa == 1)
                ertekfn = mahma;
            else
                ertekfn = mahna;
        } else if (sor == "a₁,...") {
            if (getsora(n))
                ertekfn = a_sor;
            else
                return;
        };
        var txt = "";
        var vec = TR1 + "\\left(";
        var vectr = "";
        if (tr)
            vectr += "\\\\[2mm]\\Downarrow \\\\  {\\scriptsize{\\boldsymbol{T}: w\\longrightarrow " + trKeplet + "}}\\\\ \\Downarrow \\\\[2mm]\\left(";
        // I.
        for (var j = 1; j <= n; j++) {
            //comp += nerdKimenet(nerdamer(xeloj + eloj2 + ertekfn(j).toString()).toString()) + ",";
            var x = nerdFormat(xeloj + eloj2 + ertekfn(j));
            comp += x + ",";
            getsetZycFabFib(fn, j, false);
            var F3 = fn + "_" + j + "(";
            for (var i = 1; i <= j; i++) {
                F3 += xeloj + eloj2 + ertekfn(i) + ",";
            }
            F3 = F3.slice(0, -1) + ")";
            if (eloj1 == "-" && eloj2 == "") {
                if (pentplot && dblplot && !tr)
                    pentpoints.push([j, 1 * nerdamer("-" + F3).text('decimals', nerd_tizedesek * 1 + 1)]);
                vec += nerdFormat("-" + F3) + ","; //vec += nerdKimenet(nerdamer("-" + F3).toString()) + ",";
            } else if (eloj1 == "-" && eloj2 == "-") {
                if (pentplot && dblplot && !tr)
                    pentpoints.push([j, 1 * nerdamer("-" + F3).text('decimals', nerd_tizedesek * 1 + 1)]);
                vec += nerdFormat("-" + F3) + ","; //vec += nerdKimenet(nerdamer("-" + F3).toString()) + ",";
            } else if (eloj1 == "" && eloj2 == "-") {
                if (pentplot && dblplot && !tr)
                    pentpoints.push([j, 1 * nerdamer(F3).text('decimals', nerd_tizedesek * 1 + 1)]);
                vec += nerdFormat(F3) + ","; //vec += nerdKimenet(nerdamer(F3).toString()) + ",";
            } else if (eloj1 == "" && eloj2 == "") {
                if (pentplot && dblplot && !tr)
                    pentpoints.push([j, 1 * nerdamer(F3).text('decimals', nerd_tizedesek * 1 + 1)]);
                vec += nerdFormat(F3) + ","; //vec += nerdKimenet(nerdamer(F3).toString()) + ",";
            };
            if (tr) {
                F3 = "Tr(" + F3 + ")";
                //console.log(F3, "->> ", j, 1 * nerdamer(F3).evaluate().text('decimals', nerd_tizedesek * 1 + 1))

                if (eloj1 == "-" && eloj2 == "") {
                    if (pentplot)
                        pentpoints3.push([j, 1 * nerdamer("-" + F3).evaluate().text('decimals', nerd_tizedesek * 1 + 1)]);
                    vectr += nerdFormat(nerdamer("-" + F3).evaluate()) + ","; //vec += nerdKimenet(nerdamer("-" + F3).toString()) + ",";
                } else if (eloj1 == "-" && eloj2 == "-") {
                    if (pentplot)
                        pentpoints3.push([j, 1 * nerdamer("-" + F3).evaluate().text('decimals', nerd_tizedesek * 1 + 1)]);
                    vectr += nerdFormat(nerdamer("-" + F3).evaluate()) + ","; //vec += nerdKimenet(nerdamer("-" + F3).toString()) + ",";
                } else if (eloj1 == "" && eloj2 == "-") {
                    if (pentplot)
                        pentpoints3.push([j, 1 * nerdamer(F3).evaluate().text('decimals', nerd_tizedesek * 1 + 1)]);
                    vectr += nerdFormat(nerdamer(F3).evaluate()) + ","; //vec += nerdKimenet(nerdamer(F3).toString()) + ",";
                } else if (eloj1 == "" && eloj2 == "") {
                    if (pentplot)
                        pentpoints3.push([j, 1 * nerdamer(F3).evaluate().text('decimals', nerd_tizedesek * 1 + 1)]);
                    vectr += nerdFormat(nerdamer(F3).evaluate()) + ","; //vec += nerdKimenet(nerdamer(F3).toString()) + ",";
                }
            };
            //console.log("pentpoints3->> ", pentpoints3);
        }
        vec += "...\\right)" + TR2;
        //console.log("vec ->>", vec)
        if (tr)
            vectr += "...\\right)";
        //console.log("vectr ->>", vectr)
        vec += vectr
        comp += "...)" + TR2;
        //console.log("comp ->>", comp)
        txt = comp + "=" + vec;
        //console.log("txt ->>", txt)
        if (tr)
            pentsorout = "\\left(" + _.last(vectr.split("("));
        else
            pentsorout = vec;
        if (pentov)
            txt += pentovfnsor(n);
        ZFibFab2Latex(txt);
        if (pentplot)
            if (pentov && dblplot)
                pentPlot3(n, eloj1 + fn + xeloj + " ▷ " + eloj2 + sor + " (n = " + n + ")" + trStr);
            else
                pentPlot3(n, eloj1 + fn + xeloj + " ▷ " + eloj2 + sor + " (n = " + n + ")" + trStr);
    }, 10)
};

// a function to calculate the convolution of two vectors

function convalap(vec1, vec2) {
    var disp = 0; // displacement given after each vector multiplication by element of another vector
    var convVec = [];
    // for first multiplication
    for (j = 0; j < vec2.length; j++) {
        convVec.push(vec1[0] * vec2[j]);
    }
    disp = disp + 1;
    for (i = 1; i < vec1.length; i++) {
        for (j = 0; j < vec2.length; j++) {
            if ((disp + j) !== convVec.length) {
                convVec[disp + j] = convVec[disp + j] + (vec1[i] * vec2[j])
            } else {
                convVec.push(vec1[i] * vec2[j]);
            }
        }
        disp = disp + 1;
    }
    return convVec;
};

function conv(vec1, vec2) {
    var disp = 0; // displacement given after each vector multiplication by element of another vector
    var convVec = [];
    // for first multiplication
    for (j = 0; j < vec2.length; j++) {
        //convVec.push(Fraction(vec1[0]).mul(Fraction(vec2[j])));
        convVec.push(nerdamer(vec1[0]).multiply(nerdamer(vec2[j])));
    }
    disp = disp + 1;
    for (i = 1; i < vec1.length; i++) {
        for (j = 0; j < vec2.length; j++) {
            if ((disp + j) !== convVec.length) {
                //convVec[disp + j] = Fraction(convVec[disp + j]).add(Fraction((vec1[i])).mul(Fraction(vec2[j])));
                convVec[disp + j] = nerdamer(convVec[disp + j]).add(nerdamer((vec1[i])).multiply(nerdamer(vec2[j])));
            } else {
                //convVec.push(Fraction(vec1[i]).mul(Fraction(vec2[j])));
                convVec.push(nerdamer(vec1[i]).multiply(nerdamer(vec2[j])));
            }
        }
        disp = disp + 1;
    }
    //return convVec.map(y => y.toLatex());
    return convVec.map(y => nerdFormat(y));
};

function displayConv() {
    const rovidconv = document.getElementById("rovconv").checked;
    var sora = $("#setpenttbl #spd option:selected").text();
    var sorb = $("#setpenttbl #ovspd option:selected").text();
    var eloja = $("#setpenttbl #pente2").text();
    var elojb = $("#setpenttbl #ovpente2").text();
    if (eloja == "▬")
        eloja = "-";
    else
        eloja = "";
    if (elojb == "▬")
        elojb = "-";
    else
        elojb = "";
    const na = document.getElementById("pentN").value * 1;
    const nb = document.getElementById("pentM").value * 1;
    var ertekfa = sigma_val;
    if (sora == "p") {
        ertekfa = p_val;
    } else if (sora == "p₀") {
        ertekfa = p0_val;
    } else if (sora == "δ₅") {
        ertekfa = deltaP
    } else if (sora == "k·δ₅(k)") {
        ertekfa = kdeltaP
    } else if (sora == "a₁,...") {
        if (getsora(na)) {
            ertekfa = a_sor;
            sora = "a"
        } else
            return;
    };

    var atxt = eloja + "\\left(";
    if (sora == "k·δ₅(k)") {
        if (na <= 5) {
            for (var j = 1; j <= na; j++) {
                atxt += j + "\\,δ₅(" + j + "),"
            };
        } else {
            for (var j = 1; j <= 3; j++) {
                atxt += j + "\\,δ₅(" + j + "),"
            };
            atxt += "...," + na + "\\,δ₅(" + na + "),"
        };
    } else {
        if (na <= 5) {
            for (var j = 1; j <= na; j++) {
                atxt += sora + "(" + j + "),"
            };
        } else {
            for (var j = 1; j <= 3; j++) {
                atxt += sora + "(" + j + "),"
            };
            atxt += "...," + sora + "(" + na + "),";
        };
    }
    atxt = "\\vec{a} = " + atxt.slice(0, -1) + "\\right) = \\left(";
    var av = [];
    for (var j = 1; j <= na; j++) {
        var aj = ertekfa(j);
        var Fa = eloja + aj;
        av.push(nerdamer(Fa));
        //atxt += nerdKimenet(nerdamer(Fa).evaluate().toString()) + ",";
        atxt += nerdFormat(nerdamer(Fa)) + ",";
    }
    //console.log("av->>", av)
    atxt = atxt.slice(0, -1) + "\\right)";

    var ertekfb = sigma_val;
    if (sorb == "p") {
        ertekfb = p_val;
    } else if (sorb == "p₀") {
        ertekfb = p0_val;
    } else if (sorb == "δ₅") {
        ertekfb = deltaP
    } else if (sorb == "k·δ₅(k)") {
        ertekfb = kdeltaP
    } else if (sorb == "b₁,...") {
        if (getsorb(nb)) {
            ertekfb = b_sor;
            sorb = "b"
        } else
            return;
    };

    var btxt = "\\\\ \\vec{b} = " + elojb + "\\left(";
    var bv = [];
    if (sorb == "k·δ₅(k)") {
        if (nb <= 5) {
            for (var j = 1; j <= nb; j++) {
                btxt += j + "\\,δ₅(" + j + "),"
            };
        } else {
            for (var j = 1; j <= 3; j++) {
                btxt += j + "\\,δ₅(" + j + "),"
            };
            btxt += "...," + nb + "\\,δ₅(" + nb + "),"
        };
    } else {
        if (nb <= 5) {
            for (var j = 1; j <= nb; j++) {
                btxt += sorb + "(" + j + "),"
            };
        } else {
            for (var j = 1; j <= 3; j++) {
                btxt += sorb + "(" + j + "),"
            };
            btxt += "...," + sorb + "(" + nb + "),";
        };
    }
    btxt = btxt.slice(0, -1) + "\\right) = \\left(";
    for (var j = 1; j <= nb; j++) {
        var bj = ertekfb(j);
        var Fb = elojb + bj;
        bv.push(Fb);
        //btxt += nerdKimenet(nerdamer(Fb).toString()) + ",";
        btxt += nerdFormat(nerdamer(Fb)) + ",";
    };
    btxt = btxt.slice(0, -1) + "\\right)";

    var sorok = Math.min(na, nb)
    if (!rovidconv)
        sorok = na + nb - 1;
    var convv = conv(av, bv);
    //console.log("conv->>", convv)
    if (rovidconv)
        convv = convv.slice(0, sorok);
    pentsorout = convv.toString();
    const convtxt = "\\\\ \\bbox[5px, border: 2px solid red]{\\vec{a}\\ast\\vec{b} = \\left(" + convv + "\\right) = \\vec{c}\\hspace{" + (sorok * 0.2 + 1) + "mm}}";
    const avf = [...av].reverse();
    //console.log("avf->>", avf)
    var mtxt = "\\\\[6mm] \\text{Toeplitz-mátrixszal kifejezve:} \\\\[4mm] \\begin{pmatrix}";
    var nerdmat = "matrix(";
    for (var k = 1; k <= sorok; k++) {
        nerdmat += "[";
        for (var j = 1; j <= k - na; j++) {
            mtxt += " 0 &";
            nerdmat += "0,"
        }
        mtxt += avf.slice(-k, Math.max(na + nb - k, 1)).map(y => nerdFormat(y)).join(" & ") + " &";
        nerdmat += avf.slice(-k, Math.max(na + nb - k, 1)).map(y => y.toDecimal()).join(",") + ",";
        var felso = nb;
        if (rovidconv)
            felso = sorok;
        for (var j = 1; j <= felso - k; j++) { // sorok helyett nb volt
            mtxt += " 0 &";
            nerdmat += "0,";
        }
        mtxt = mtxt.slice(0, -1) + "\\\\ ";
        nerdmat = nerdmat.slice(0, -1) + "],";
    };
    nerdmat = nerdmat.slice(0, -1) + ")";
    if (rovidconv) {
        nerdmat = nerdamer('invert(' + nerdmat + ')').latex().replaceAll("vmatrix", "pmatrix");
        var nerdb = "\\\\[15mm] \\text{Az egyenletet invertálva:}\\\\[4mm]  \\begin{pmatrix}";
        mtxt += "\\end{pmatrix}\\cdot \\begin{pmatrix}";
    } else {
        nerdmat = JSON.parse("[" + nerdmat.slice(7, -1) + "]");
        nerdmat = "matrix(" + JSON.stringify(math.pinv(nerdmat)).slice(1, -1) + ")";
        nerdmat = nerdamer(nerdmat).latex().replaceAll("vmatrix", "pmatrix");
        var nerdb = "\\\\[15mm] \\text{Az egyenletet invertálva (Moore-Penrose általánosított inverz):}\\\\[4mm]  \\begin{pmatrix}";
        mtxt += "\\end{pmatrix}\\cdot \\begin{pmatrix}";
    };

    for (var j = 0; j < Math.min(nb, sorok); j++) {
        mtxt += bv[j] + " \\\\ ";
        nerdb += bv[j] + " \\\\ ";
    }
    mtxt += "\\end{pmatrix} = \\begin{pmatrix}";
    nerdb += "\\end{pmatrix} = ";
    nerdmat += " \\cdot \\begin{pmatrix}"
    for (var j = 0; j < sorok; j++) {
        mtxt += convv[j] + " \\\\ ";
        nerdmat += convv[j] + " \\\\ ";
    };
    mtxt += "\\end{pmatrix}";
    nerdmat += "\\end{pmatrix}";
    var txt = atxt + btxt + convtxt + mtxt + nerdb + nerdmat;
    ZFibFab2Latex(txt);
};

function hatasC(n, c_txt) {
    const tr = document.getElementById("trset").checked;
    var trKeplet = "";
    var trStr = "";
    if (tr) {
        getsortr();
        trKeplet = nerdamer('Tr(w)').latex();
        trStr = ' ; Tr:w →' + nerdamer('Tr(w)').toString().replaceAll("*", "·");
    };
    if (pentplot) {
        pentpoints = [];
        pentpoints2 = [];
        pentpoints3 = [];
    }
    var ertekfc = "";

    if (getsorc(n)) {
        ertekfc = c_sor;
    } else
        return;

    var txt = "\\left(";
    var txtr0 = "",
        txtr = "";
    if (tr) {
        txtr0 += "\\\\[2mm]\\Downarrow \\\\  {\\scriptsize{\\boldsymbol{T}: w\\longrightarrow " + trKeplet + "}}\\\\ \\Downarrow \\\\[2mm]";
        txtr += "\\left(";
    }
    for (var j = 1; j <= n; j++) {
        var Fb = ertekfc(j);
        //txt += nerdFormat(Fb) + ",";
        txt += nerdFormat(nerdamer(Fb).evaluate()) + ",";
        if (pentplot)
            pentpoints.push([j, 1 * nerdamer(Fb).text('decimals', nerd_tizedesek * 1 + 1)]);
        //txt += Fraction(Fb).toLatex() + ",";
        //txt += nerdKimenet(nerdamer(Fb).toString()) + ",";
        //txt += nerdKimenet(nerdamer(Fb).toString()) + ",";
        if (tr) {
            Fb = "Tr(" + Fb + ")";
            //console.log(Fb, "->> ", j, 1 * nerdamer(Fb).evaluate().text('decimals', nerd_tizedesek * 1 + 1))

            if (pentplot)
                pentpoints3.push([j, 1 * nerdamer(Fb).evaluate().text('decimals', nerd_tizedesek * 1 + 1)]);
            txtr += nerdFormat(nerdamer(Fb).evaluate()) + ",";
        }
    }
    if (tr)
        pentsorout = txtr.slice(6, -1);
    else
        pentsorout = txt.slice(6, -1);
    txt = txt.slice(0, -1) + "\\right)";
    if (tr)
        txtr = txtr.slice(0, -1) + "\\right)";
    txt = "\\bbox[#c4fff1,5pt,border: 2px solid #1d7597]{" + txt + "}"
    if (tr)
        txt += txtr0 + "\\bbox[#ffd7c4,5pt,border: 2px solid #971d1d]{" + txtr + "}";
    ZFibFab2Latex(txt);
    if (pentplot)
        pentPlot3(n, c_txt + trStr);
};

function nerdFormat(txt) {
    var out = "";
    if (nerd_numb == "formal") {
        try {
            out = nerdamer(txt).latex();
        } catch {
            out = nerdamer(txt).evaluate().latex();
        }
    } else if (nerd_numb == "decimal")
        try {
            //out = decForm(nerdamer(txt).evaluate().toTeX('decimals'));
            out = decForm(nerdamer(txt).text('decimals', nerd_tizedesek * 1 + 1));
        } catch {
            out = nerdamer(txt).evaluate().toTeX(nerd_numb);
        }
    else {
        try {
            out = nerdKimenet(nerdamer(txt).toString());
            //out = nerdamer(txt).toTeX(nerd_numb);
        } catch {
            out = nerdamer(txt).evaluate().toTeX(nerd_numb);
        }
    }
    return out;
}

function decForm(str) {
    if (str == "0")
        return str;
    var v = str.match(/(\d+\.)(\d*)(?=\D)*/g);
    var w = [];
    if (v && v.length > 0) {
        var l = v.length;
        for (var i = 0; i < l; i++) {
            w[i] = nerdamer(v[i]).text('decimals', nerd_tizedesek * 1 + 1);
        }
        for (var j = 0; j < l; j++) {
            str = str.replace(v[j], w[j])
        }
    };
    /* if (str.endsWith("0"))
        while (str.endsWith("0"))
            str = str.slice(0, -1) */
    return str;
};

$(document).on('click', '#plotZ svg.function-plot', function() {
    $('#plotZ svg.function-plot g.canvas g.content g.graph circle').attr("r", "7").css("opacity", "0.5");
});

function pentPlot(n, cim) {
    document.getElementById('plotZ').innerHTML = '';
    const elemfn = document.querySelector("#fnpz");
    const plottype = $("#setpenttbl #plotst option:selected").val();
    elemfn.style.display = "block";
    const points = [...pentpoints];
    const yns = points.map(y => y[1]);
    var felso = _.max(yns);
    var also = _.min(yns);
    var dy = (felso - also) * 0.05;
    if (dy < 0.01)
        dy = 0.1;
    felso += dy;
    also -= dy;
    functionPlot({
        target: '#plotZ',
        title: cim,
        grid: true,
        yAxis: {
            domain: [also, felso]
        },
        xAxis: {
            domain: [-1, n + 1]
        },
        data: [{
            points: points,
            fnType: 'points',
            graphType: plottype,
            color: 'red',
        }]
    });
    const ttl = document.querySelector('svg.function-plot text.title')
    ttl.setAttribute('x', 200);
    ttl.style.fontSize = "16px";
    ttl.style.fontFamily = "Katex_Main";
};

function pentPlot2(n, cim) {
    document.getElementById('plotZ').innerHTML = '';
    const elemfn = document.querySelector("#fnpz");
    const plottype = $("#setpenttbl #plotst option:selected").val();
    elemfn.style.display = "block";
    const points = [...pentpoints];
    var points2 = [...pentpoints2]
    const yns = [...points, ...points2].map(y => y[1]);
    var felso = _.max(yns);
    var also = _.min(yns);
    var dy = (felso - also) * 0.05;
    if (dy < 0.01)
        dy = 0.1;
    felso += dy;
    also -= dy;
    const ddy = dy * 0.25;
    points2 = [...points2].map(y => [y[0], y[1] - ddy])
    functionPlot({
        target: '#plotZ',
        title: cim,
        grid: true,
        yAxis: {
            domain: [also, felso]
        },
        xAxis: {
            domain: [-1, n + 1]
        },
        data: [{
            points: points,
            fnType: 'points',
            graphType: plottype,
            color: 'red',
        }, {
            points: points2,
            fnType: 'points',
            graphType: plottype,
            color: 'blue',
        }]
    });
    const ttl = document.querySelector('svg.function-plot text.title')
    ttl.setAttribute('x', 200);
    ttl.style.fontSize = "16px";
    ttl.style.fontFamily = "Katex_Main";
};

function pentPlot3(n, cim) {
    document.getElementById('plotZ').innerHTML = '';
    const elemfn = document.querySelector("#fnpz");
    const plottype = $("#setpenttbl #plotst option:selected").val();
    elemfn.style.display = "block";
    const points = [...pentpoints];
    var points2 = [...pentpoints2];
    var points3 = [...pentpoints3]
    const yns = [...points, ...points2, ...points3].map(y => y[1]);
    var felso = _.max(yns);
    var also = _.min(yns);
    var dy = (felso - also) * 0.05;
    if (dy < 0.01)
        dy = 0.1;
    felso += dy;
    also -= dy;
    const ddy = dy * 0.25;
    points2 = [...points2].map(y => [y[0], y[1] - ddy]);
    points3 = [...points3].map(y => [y[0], y[1] + ddy]);
    functionPlot({
        target: '#plotZ',
        title: cim,
        grid: true,
        yAxis: {
            domain: [also, felso]
        },
        xAxis: {
            domain: [-1, n + 1]
        },
        data: [{
            points: points,
            fnType: 'points',
            graphType: plottype,
            color: 'red',
        }, {
            points: points2,
            fnType: 'points',
            graphType: plottype,
            color: 'blue',
        }, {
            points: points3,
            fnType: 'points',
            graphType: plottype,
            color: 'green',
        }]
    });
    const ttl = document.querySelector('svg.function-plot text.title')
    ttl.setAttribute('x', 200);
    ttl.style.fontSize = "16px";
    ttl.style.fontFamily = "Katex_Main";
};

//(1/(4*n*sqrt(3))*exp(pi*sqrt(2*n/3)))/part(n)

function evaluateNerdAll(vec) {
    var txt = "[";
    for (let v of vec) {
        if (/matrix\(\[.*?\]\)/.test(v.toString()))
            txt += nerdamer(v.toString()).evaluateM();
        else
            txt += nerdFormat(nerdamer(v.toString()).evaluateM()) + ",";
    }
    if (txt.endsWith(","))
        txt = txt.slice(0, -1);
    txt += "]";
    txt = txt.replaceAll("vmatrix", "pmatrix");
    return txt;
};

function updMathJaxHTML(c_txt) {
    if (c_txt == "")
        c_txt = "$\\text{A bemenet üres.}$"
    nerdamer.clearVars();
    const ppolys = _.uniq(c_txt.match(/(Fib_\d+|Fab_\d+|Luc_\d+|Zyc_\d+|Sti_\d+|Har_\d+)/g));
    if (ppolys.length > 0)
        for (let v of ppolys) {
            var L = v.split("_");
            getsetZycFabFib(L[0], parseInt(L[1]), false);
        };
    var out = "";
    //if (/\[.*\]/.test(c_txt))
    c_txt = "[" + c_txt + "]";
    var Vars = c_txt.match(/\§\§.*?\§\§[\n\r\f]*/g);
    var Vtex = "";
    if (Vars) {
        Vtex = "\\text{A formula paraméterei: }\\bbox[5px, border: 2px solid blue]{";
        for (let v of Vars) {
            c_txt = c_txt.replace(v, '');
        };
        Vars = _.flatten(Vars.map(y => y.replace(/ *\§\§ */g, "").split(";").map(z => z.trim())));
        for (let v of Vars) {
            var dek = v.split("=")
            nerdamer.setVar(dek[0].trim(), dek[1].trim());
            Vtex += dek[0] + " = " + nerdamer(dek[1]).evaluateM().latex() + ";\\;";
        };
        if (Vtex.endsWith(";\\;"))
            Vtex = Vtex.slice(0, -3);
        Vtex += "}\\\\[8mm]";
        Vtex = Vtex.replaceAll("vmatrix", "pmatrix");
    };
    //console.log(Vars);
    var sVars = c_txt.match(/\§{1}.*?\§{1}[\n\r\f]*/g);
    if (sVars) {
        for (let v of sVars) {
            c_txt = c_txt.replace(v, '');
        };
        sVars = _.flatten(sVars.map(y => y.replace(/ *\§ */g, "").split(";").map(z => z.trim())));
        for (let v of sVars) {
            var dek = v.split("=")
            nerdamer.setVar(dek[0].trim(), nerdamer(dek[1].trim()));
        };
    };
    console.log(sVars);
    const tex = c_txt.match(/\$.*?\$/g);
    const vantex = tex != null && tex.length > 0;

    c_txt = c_txt.replace(/(\#.*[\n\r\f])/g, '');
    c_txt = c_txt.replace(/[\n\r\f]/g, ",kwrtz,").replace(/(,kwrtz\,)+/g, ",kwrtz,");

    //console.log("c_txt tobbsorosbol", c_txt);
    if (vantex) {
        let i = 0;
        for (let w of tex) {
            c_txt = c_txt.replace(w, ',ztrwk' + i + ',');
            i++
        }
    };
    //console.log("c_txt vantexbol", c_txt);

    if (c_txt.endsWith(","))
        c_txt = c_txt.slice(0, -1);
    c_txt = c_txt.replaceAll(",,", ",").replaceAll(/(\,)*kwrtz(\,)*\]/g, "]").replaceAll(",]", "]");
    c_txt = c_txt.replaceAll(",,", ",").replaceAll(/\[(\,)*kwrtz(\,)*/g, "[").replaceAll("[,", "[");
    //console.log("c_txt nerbe", c_txt);

    //console.log(nerdamer(c_txt).symbol.elements)
    out = evaluateNerdAll(nerdamer(c_txt).symbol.elements);
    out = out.slice(1, -1).replaceAll(/,* *kwrtz(\,)*/g, " \\\\ ");
    //console.log("out nyers", out);
    if (vantex) {
        out = out.replace(/(ztrwk\d+)(\,)(?!kwrtz)/g, "$1");
        for (var j = 0; j < tex.length; j++) {
            var pat = new RegExp(",* *" + 'ztrwk' + j);
            out = out.replace(pat, tex[j].slice(1, -1));
        };
    };
    //console.log("out vantexbol", out);
    if (/matrix\(/.test(out)) {
        var mats = out.match(/matrix\(.*?\)/g)
        for (var j = 0; j < mats.length; j++) {
            out = out.replace(mats[j], nerdamer(mats[j]).latex().replaceAll("vmatrix", "pmatrix"));
        };
    }
    out = Vtex + out;
    //console.log("out matrixbol", out);
    ZFibFab2Latex(out);
};

// utils

var felulir = false;
var kijeltorol = false;
var mathjax_indent = "1em";
var koddal2be = false;

function mathjaxIndent(val) {
    mathjax_indent = val + "em";
    MathJax.Hub.Config({
        displayIndent: mathjax_indent,
    });
};

function mathjaxAllign(left) {
    if (left)
        MathJax.Hub.Config({
            displayAlign: 'left',
            displayIndent: mathjax_indent,
        });
    else
        MathJax.Hub.Config({
            displayAlign: 'center',
            displayIndent: 0,
        });
};

function setFeluliras(e) {
    felulir = e.checked;
    if (felulir) {
        $('#pentout code.clickable.clickvolt').removeClass('clickvolt');
        document.getElementById('pentcinput2').value = "";
        idClear('#pentout2');
    }
};

function clickVoltClear() {
    $('#pentout code.clickable.clickvolt').removeClass('clickvolt');
};

function calcClear() {
    var conf = confirm("Biztosan törölni szeretné a calculátor_1 tartalmát?");
    if (conf) {
        nerditor.setValue('');
        nerditor.focus();
    } else
        return;
};

function visszajelol(e) {
    const tarea = document.getElementById('pentcinput2');
    nerditor2.getValue();
    //var be = '<div class="codenum" ondblclick="visszajelol\\(this\\)">' + e.innerText + '</div>(.*)?<div class="codenumend">' + e.innerText + '</div>'
    //var be = e.outerHTML.replaceAll('(', '\\(').replaceAll(')', '\\)') + '(.*)?<div class="codenumend" data-end="' + e.innerText.replaceAll('(', '\\(').replaceAll(')', '\\)') + '">([^\n\r\f]*)?</div>';
    var be = e.outerHTML.replaceAll('(', '\\(').replaceAll(')', '\\)') + '(.*?)<div class="codenumend">(.*?)</div>';
    var re = new RegExp(`${be}`, 's');
    const match = nerditor2.getValue().match(re);
    if (!match) return false;
    nerditor2.find(match[0]);
    tarea.scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
    nerditor2.focus();
    return true;
}

function addCodeDblClick() {
    var elems = $('#pentout code.clickable');
    elems.on('dblclick', function() {
        var codetxt = this.innerText;
        codetxt = codetxt.replace(/([§>$])( *)?\<\-\-(.*)?[\n\r\f]+/mg, '$1\n');
        codetxt = codetxt.replace(/(?<!(§|█|▶|\${2}|\>))[\n\r\f]+/mg, '█\n');
        codetxt = codetxt.replace(/\\█[\n\r\f]+/mg, '\n');
        codetxt = codetxt.replace(/[\n\r\f]+█[\n\r\f]+/mg, '\n\n');
        if (koddal2be)
            codetxt = "\n●●●●●START\n" + codetxt + "●●●●●END\n";
        //console.log(codetxt);
        if ($(this).hasClass('clickvolt')) {
            if (kijeltorol) {
                setTimeout(() => {
                    nerditor2.find(codetxt);
                }, 20);
                setTimeout(() => {
                    nerditor2.replaceall('')
                }, 200)
                $(this).removeClass('clickvolt');
                idClear('#pentout2');
            } else {
                $('#back-to-top').trigger('click');
                if (!felulir) {
                    setTimeout(() => {
                        nerditor2.find(codetxt);
                    }, 200);
                };
            };
        } else {
            if (felulir) {
                $('#pentout code.clickable.clickvolt').removeClass('clickvolt');
                nerditor2.setValue(codetxt);
            } else
                nerditor2.setValue(nerditor2.getValue() + "\n#%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%%\n" + codetxt);
            $(this).addClass('clickvolt');
            idClear('#pentout2');
        }
        $(this).addClass('villbgdark');
        setTimeout(() => {
            $(this).removeClass('villbgdark');
        }, 300);
    });
};

const chars = {
    '<': '&lt;',
    '>': '&gt;',
    '§': '&sect;',
    '[': '&lbrack;',
    ']': '&rbrack;',
    '▶': '&#x25B6;',
    //'$': '&dollar;',
    '\n': '█\n',
    '\r': '█\n',
    '\f': '█\n',
};

function HtmlEncode(s) {
    s = s.replace(/[\<\>\§\[\]\▶\n\r\f]/g, m => chars[m]);
    return s;
};

var desmosIDs = {};

function makeET(val, a, b) {
    a = nerdamer(a).toTeX();
    b = nerdamer(b).toTeX();
    return "\\left\\{" + a + "\\le " + val + "\\le " + b + "\\right\\}";
};

function ltxFromNerd(str) {
    var re = new RegExp(/\, *(\w*)\ *= *(\-?\d*)\.\.(\-?\d*)/);
    var ET = "";
    if (re.test(str)) {
        ET = str.match(re)[0];
        str = str.replace(re, "");
        //ET = ET.replace(re, "\\left\\{$2\\le $1\\le $3\\right\\}");
        ET = ET.replace(re, function(m, p1, p2, p3) { return makeET(p1, p2, p3) });
        //console.log(str, ET)
    }
    return nerdamer(str).toTeX().replace(/\\mathrm\{(\w+?)\}/g, '\\$1') + ET;
};

function pushToDesmosIDs(id, expr) {
    if (typeof expr == "string") {
        expr = ltxFromNerd(expr);
    } else {
        expr = expr.map(y => ltxFromNerd(y));
    };
    console.log(expr)
        //desmosIDs[id] = expr;
    desmosIDs[id] = JSON.stringify(expr);
};



function makeDesmosPlot(id) {
    var name = "calc" + "_" + id;
    var elem = document.getElementById(id);
    name = Desmos.GraphingCalculator(elem);
    desmoscalcs.push(name);
    var expr = JSON.parse(desmosIDs[id]);
    if (typeof expr == "string") {
        name.setExpression({ id: 'graph1', latex: expr });
    } else {
        const n = expr.length;
        for (var i = 1; i <= n; i++)
            name.setExpression({ id: 'graph' + i, latex: expr[i - 1] });
    };
    $(elem).resizable();
};

function updMathJax(c_txt) {
    try {
        c_txt = prelatexjs(c_txt, true);
    } catch (error) {
        c_txt = "updMathjax: prelatexjs(" + c_txt + ") nem sikerült ->";
        c_txt += error;
        console.log(c_txt)
        pentsorout = "";
    }
    const elem = document.querySelector("#pentout");
    const copyel = document.getElementById("pentsorcopytok");
    elem.style.whiteSpace = "nowrap";
    elem.innerHTML = c_txt;
    if (pentsorout == "")
        copyel.style.display = "none";
    else
        copyel.style.display = "block";
    MathJax.Hub.Queue(['Typeset', MathJax.Hub, elem]);
    addCodeDblClick();
    setTimeout(() => {
        var plots = Object.entries(desmosIDs);
        if (plots.length > 0)
            plots.forEach(function(p) {
                makeDesmosPlot(...p);
            })
    }, 10)
};

function tglCalc(e) {
    var allas = e.innerText;
    if (allas == "1")
        e.innerText = "2"
    else
        e.innerText = "1"
    document.querySelector("#my_tabs .controls .control:not(.active)").click();
};

// >>> LatexJS

function getsorA(a_txt, n) {
    if (nerdamer.getVars()[n])
        n = nerdamer(n).evaluate().valueOf() * 1;
    const vars = _.uniq(a_txt.match(/(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z])/g)).filter(y => y != "N");
    if (vars.length > 1) {
        console.log("Vátozó hiba:<br/>A kifejezés legfeljebb csak egy válozót tartalmazhat. A bevitt<div style='text-align:center;'><code>" + a_txt + "</code></div>kifejezés " + vars.length + " válozót is tartalmaz: <code style='color:red;'>" + vars + ".</code>");
    } else if (vars.length == 0 && a_txt.length != 1) {
        try {
            const ism = a_txt.endsWith(',...');
            if (ism)
                a_txt = a_txt.slice(0, -4);
            nerdamer.setVar('a_sorv', 'vector(' + a_txt + ')');
            const L = nerdamer('a_sorv').symbol.elements.length;
            if (L < n) {
                if (!ism) {
                    const N = Math.ceil(n / L);
                    a_txt += ",";
                    var aa_txt = a_txt.repeat(N);
                    aa_txt = JSON.parse("[" + aa_txt.slice(0, -1) + "]").splice(0, n).toString();
                } else {
                    const last = _.last(a_txt.split(","));
                    var aa_txt = a_txt + ("," + last).repeat(n - L);
                }
                if (aa_txt.endsWith(','))
                    aa_txt = aa_txt.slice(0, -1)
                return 'vector(' + aa_txt + ')';
            }
        } catch (error) {
            console.log(error)
        }
    } else {
        a_txt = a_txt.trim();
        var p = a_txt.indexOf("...");
        if (p > -1) {
            try {
                var form = a_txt.slice(p + 3);
                var aa_txt = a_txt.slice(0, p - 1);
                const h = aa_txt.split(",").length;
                var x = vars[0]
                aa_txt += ",";
                form = form.replaceAll(x, "(" + x + "+" + h + ")");
                nerdamer.setFunction("pwa", vars, form)
                for (j = 1; j <= n - h; j++)
                    aa_txt += nerdamer("pwa(" + j + ")").evaluate().toString() + ",";
                aa_txt = aa_txt.slice(0, -1)
                return 'vector(' + aa_txt + ')'
            } catch (error) {
                console.log(error)
            }
        } else {
            try {
                var fn = nerdamer(a_txt.trim());
                a_sor = fn.buildFunction();
                nerdamer.setFunction('a_sor', vars, a_txt);
            } catch (error) {
                console.log(error)
            }
        }
    }
};

function sorra(valt, a, b) {
    a = nerdamer(a).evaluate().valueOf();
    b = nerdamer(b).evaluate().valueOf();
    //console.log(valt, a, b)
    var sor = ""
    for (var k = a; k <= b; k++)
        sor += valt + "_" + k + ",";
    sor = sor.slice(0, -1);
    return sor;
};

var desmosPLOTS = {};
var desmoscalcs = [];

function destroyAlldesmoscalcs() {
    desmoscalcs.forEach(calc => {
        if (calc && typeof calc.destroy === 'function') {
            calc.destroy();
        }
    });

    // 3. Clear the array reference to free up memory
    desmoscalcs.length = 0;
};

function splitFirstOccurrence(str, ch) {
    const [first, ...rest] = str.split(ch);
    const remainder = rest.join(ch);
    return [first, remainder];
};

function prelatexjs(c_txt, mathjax) {
    if (c_txt == "")
        c_txt = "A bemenet üres."
    nerdamer.clearVars();
    desmosPLOTS = {};
    var vagott = /\u25CF{3,}DOCSTART/.test(c_txt) && /\u25CF{3,}DOCEND/.test(c_txt);
    if (vagott) {
        var snipets = c_txt.match(/\u25CF{3,}DOCSTART(.*?)\u25CF{3,}DOCEND *[\n\r\f]/sg);
        var sty = c_txt.match(/<style>(.*?)<\/style>/smg);
        if (sty)
            c_txt = sty + "\n";
        else
            c_txt = "";
        for (let s of snipets) {
            s = s.replace(/\u25CF{3,}DOCSTART *[\n\r\f]/, '\n');
            s = s.replace(/\u25CF{3,}DOCEND *[\n\r\f]/, '\n')
            c_txt += s;
        }
    };
    //console.log("prelatexjs: vagott után: " + c_txt);
    const ppolys = _.uniq(c_txt.match(/(Fib_\d+|Fab_\d+|Luc_\d+|Zyc_\d+|Sti_\d+|Har_\d+|Witt_\d+|Pr_\d+)/g));
    if (ppolys.length > 0)
        for (let v of ppolys) {
            var L = v.split("_");
            getsetZycFabFib(L[0], parseInt(L[1]), false);
        };
    //console.log("prelatexj: ppolys: ", ppolys);
    var forcode = c_txt.match(/\u25CF{3,}START(.*?)\u25CF{3,}END *[\n\r\f]/sg);
    if (forcode)
        for (let c of forcode) {
            var codeid = c.match(/\u25CF{3,}START_([^\n\r\f]+) *[\n\r\f]/);
            if (codeid) {
                var c0 = c.replace(/\u25CF{3,}START_[^\n\r\f]+ *[\n\r\f]/, '\n<div class="codenum" ondblclick="visszajelol(this)">' + codeid[1] + '</div>\n');
                c0 = c0.replace(/[\n\r\f]?\u25CF{3,}END *[\n\r\f]/, '\n<div class="codenumend">' + codeid[1] + ' vége</div>');
            } else {
                var c0 = c.replace(/\u25CF{3,}START *[\n\r\f]/, '\n');
                c0 = c0.replace(/[\n\r\f]?\u25CF{3,}END *[\n\r\f]/, '\n');
            };
            c0 = c0.replace(/\$/g, '&dollar;');
            var cnote = c0.match(/<code *class="note" *>(.*?)<\/code>[\n\r\f]/sg);
            if (cnote)
                c0 = c0.replace(cnote, '');
            else
                cnote = '';
            var cc = '<code class="kek clickable">' + HtmlEncode(c0) + '</code>' + cnote + '█\n';
            cc = cc.replaceAll(/(\w+)\_(\d+|\w+)\.\.(\d+|\w+)/mg, '$1_\'$2..$3');
            cc = cc.replaceAll('clickable">█\n', 'clickable">\n');
            //console.log(cc + c0);
            c_txt = c_txt.replace(c, cc + c0);
        };
    //console.log("prelatexjs: forcode után: " + c_txt);
    //var specVars = c_txt.match(/\§{1}\!(\;? *\w+ *= *\d+|\w+ *\;? *)*?\§{1}[\n\r\f]*/g);
    var specVars = c_txt.match(/\§{1}\!(\;? *\w+ *=.*?\;? *)*?\§{1}[\n\r\f]*/sg);
    if (specVars) {
        for (let v of specVars) {
            c_txt = c_txt.replace(v, '');
        };
        specVars = _.flatten(specVars.map(y => y.replace(/ *\§\!? */g, "").split(";").map(z => z.trim())));
        for (let v of specVars) {
            var dek = v.split("=")
            if (dek.length > 1)
                nerdamer.setVar(dek[0].trim(), nerdamer(dek[1].trim()).evaluate().valueOf());
            //console.log(nerdamer(dek[1].trim()))
        };
    };
    //console.log("prelatexj: specVars: ", specVars);
    if (mathjax) {
        c_txt = c_txt.replace(/^\#.*[\n\r\f]+/mg, '');
        c_txt = c_txt.replace(/[^\n\r\f]*▶START *[\n\r\f]+(.*?)[\n\r\f]+[^\n\r\f]*▶END *[\n\r\f]+/mgs, '<div class="comment">...ELREJTVE...</div>');
        c_txt = c_txt.replace(/^.*▶ */mg, '');
        c_txt = c_txt.replace(/█/mg, '<br/>');
        c_txt = c_txt.replaceAll(/(\w+)\_(\d+|\w+)\.\.(\d+|\w+)/mg, function(m, p1, p2, p3) { return sorra(p1, p2, p3) });
        c_txt = c_txt.replaceAll(/\[([^\[\]]*?)\|\|(.*?)\]/mg, function(m, p1, p2) { return getsorA(p1, p2) });
    }
    //console.log("prelatexjs: speciális karakterek után: " + c_txt);
    //c_txt = c_txt.replace(/(\#.*[\n\r\f])/g, '');

    var Vars = c_txt.match(/\§\§.*?\§\§[\n\r\f]*/g);
    var Vtex = "";
    if (Vars) {
        if (mathjax)
            Vtex = "A formula paraméterei:$$\\bbox[5px, border: 2px solid blue]{";
        for (let v of Vars) {
            c_txt = c_txt.replace(v, '');
        };
        Vars = _.flatten(Vars.map(y => y.replace(/ *\§\§ */g, "").split(";").map(z => z.trim())));
        for (let v of Vars) {
            var dek = v.split("=")
            nerdamer.setVar(dek[0].trim(), dek[1].trim());
            Vtex += dek[0] + " = " + nerdamer(dek[1]).evaluateM().latex() + ";\\;";
        };
        if (Vtex.endsWith(";\\;"))
            Vtex = Vtex.slice(0, -3);
        if (mathjax)
            Vtex += "}$$";
        Vtex = Vtex.replaceAll("vmatrix", "pmatrix");
    };
    //console.log("prelatexj: Vars: ", Vars);
    //console.log("prelatexj: Vtex: ", Vtex);
    //console.log(Vars);
    var sVars = c_txt.match(/\§{1}.*?\§{1}[\n\r\f]*/sg);
    console.log("prelatexj: sVars: ", sVars);
    if (sVars) {
        for (let v of sVars) {
            c_txt = c_txt.replace(v, '');
        };
        sVars = _.flatten(sVars.map(y => y.replace(/ *\§ */g, "").split(";").map(z => z.trim())));
        //console.log(sVars);
        for (let v of sVars) {
            if (v.startsWith("desmos:")) {
                v = v.replace("desmos:", "").trim();
                var dek = splitFirstOccurrence(v, "=");
                var d1 = dek[1]; //.replaceAll("=", "\\u003D ");

                const kif = d1.match(/\<\<.*?\>\>/g);
                //console.log("prelatexj: desmos: ", kif);
                if (kif) {
                    for (let exp of kif) {
                        var exp0 = exp.slice(2, -2);
                        // console.log("desmos:nerd, exp0: ", exp0)
                        const e = nerdamer(exp0);
                        console.log("nerd, nerdamer(exp0): ", e)
                        try {
                            var ltx = decForm(e.evaluateM().latex(nerd_numb));
                        } catch (error) {
                            console.log(error)
                            var ltx = e.evaluateM().latex(nerd_numb); //EZ VOLT EREDETILEG
                        };
                        ltx = ltx.replaceAll("\\", "\\\\");
                        d1 = d1.replaceAll(exp, ltx);
                    }
                };

                try {
                    var plot = JSON.parse(d1);
                    console.log("d1:", d1)
                    console.log("plot", plot)
                } catch (e) {
                    console.log(e, d1)
                }
                desmosPLOTS[dek[0].trim()] = plot;
            } else {
                var dek = v.split("=");
                if (dek.length > 1) {
                    var d1 = dek[1].trim();
                    nerdamer.setVar(dek[0].trim(), nerdamer(d1));
                } else if (dek[0].startsWith("Fgv(")) {
                    var tt = dek[0].slice(4, -1).trim();
                    var name = tt.split(/\, *\[/)[0].toString().trim();
                    var expr = nerdamer(tt.split(/\] *\,/)[1].toString().trim()).toString();
                    expr = expr.replaceAll('sum', 'Sum').replaceAll('product', 'Product');
                    //console.log(expr)
                    var valt = JSON.parse(tt.match(/\[.*\]/)[0].replace(/(\w_?\d*)/g, "\"$1\""));
                    nerdamer.setFunction(name, valt, expr);
                } else if (dek[0].startsWith("fgv(")) {
                    var tt = dek[0].slice(4, -1).trim();
                    var zz = tt.split(":");
                    var name = zz[0].toString().trim();
                    var expr = zz[1].toString().trim();
                    expr = expr.replaceAll('sum', 'Sum').replaceAll('product', 'Product');
                    var valt = nerdamer(expr).variables();
                    nerdamer.setFunction(name, valt, expr);
                } else if (dek[0].startsWith("compTPS")) {
                    var vv = dek[0].slice(8, -1).split(',');
                    var npp = vv[3];
                    npp = nerdamer(npp).evaluate().valueOf() * 1;
                    vv = vv.slice(0, -1)
                    for (var j = 1; j <= npp; j++)
                        ppcomp(...vv, j)
                } else if (dek[0].startsWith("makePPS")) {
                    var vv = dek[0].slice(8, -1).split(',');
                    var ww = vv.splice(0, 3)
                    ww.push(vv.slice(0, -1).join(','));
                    ww.push(_.last(vv));
                    //console.log(ww)
                    makePPolys(...ww);
                    //} else if (dek[0].startsWith("makeLPS")) {
                    //var vv = dek[0].slice(8, -1).split(',');
                    //console.log(vv);
                    //makeLPS(vv[0], vv[1], nerdamer(vv[2]).symbol);
                } else if (dek[0].startsWith("polyToTPS") || dek[0].startsWith("makeTPS") || dek[0].startsWith("makeLPS") || dek[0].startsWith("lincombTPS") || dek[0].startsWith("makeTPX")) {
                    nerdamer(dek[0])
                };
            };
        };
    };

    const nerd = c_txt.match(/\<\<.*?\>\>/g);
    console.log("prelatexj: nerd: ", nerd);
    if (nerd) {
        for (let exp of nerd) {
            var exp0 = exp.slice(2, -2).trim();
            console.log("nerd, exp0: ", exp0);
            if (exp0.startsWith("desmosPlot(")) {
                var plid = splitFirstOccurrence(exp0.slice(11, -1), ",");
                var dv = '<div class="desmos-plot" id="' + plid[0] + '" style="width:300px; height:300px;"></div>';
                console.log(dv);
                c_txt = c_txt.replaceAll(exp, dv);
                var fgvs = plid[1].split(";").map(y => y.replace(/[\[\]]/g, ""));
                pushToDesmosIDs(plid[0], fgvs);
            } else {
                const e = nerdamer(exp0);
                console.log("nerd, nerdamer(exp0): ", e)
                try {
                    var ltx = decForm(e.evaluateM().latex(nerd_numb));
                } catch (error) {
                    console.log(error)
                    var ltx = e.evaluateM().latex(nerd_numb); //EZ VOLT EREDETILEG
                };
                if (typeof e.symbol.elements === "object" && ltx.startsWith("[") && ltx.endsWith("]"))
                    ltx = ltx.replaceAll("[", "\\left(").replaceAll("]", "\\right)")
                c_txt = c_txt.replaceAll(exp, ltx);
                //console.log("nerdben: " + expr + " --> " + ltx);
            }
        }
    };
    console.log("prelatexjs: nerd után: " + c_txt);
    if (mathjax) {
        c_txt = Vtex + c_txt;
        c_txt = c_txt.replace(/[\n\r\f]/g, "")
    };
    //c_txt = c_txt.replaceAll(/(\_)(\')(\d)/mg, function(m, p1, p2, p3) { return p1 + p3 });
    c_txt = c_txt.replaceAll("'", "");
    c_txt = c_txt.replaceAll("vmatrix", "pmatrix");
    return c_txt;
};

function plotDESMOS(obj) {
    calculator.setState(obj);
};

function getDesmos() {
    nerditor.insert(JSON.stringify(calculator.getState(), null, 2)); //.replaceAll("=", "\\u003D "));
};

function ppcomp(fn1, fn2, F, n) {
    if (PartPolys.includes(fn1.replaceAll("-", "")))
        getsetZycFabFib(fn1, n, false);
    if (PartPolys.includes(fn2.replaceAll("-", "")))
        for (var k = 1; k <= n; k++)
            getsetZycFabFib(fn2, k, false);
    var xs = [];
    var com = fn1 + "_" + n + "(";
    for (var j = 1; j <= n; j++) {
        xs = [];
        com += fn2 + "_" + j + "(";
        for (var i = 1; i <= j; i++) {
            com += "x_" + i + ",";
            xs.push("x_" + i);
        }
        com = com.slice(0, -1) + "),"
    };
    com = com.slice(0, -1) + ")";
    var txt = nerdamer("expand(" + com + ")");
    nerdamer.setFunction(F.toString() + '_' + n, xs, txt.toString());
};

function updLatexJS(c_txt) {
    c_txt = prelatexjs(c_txt, false);
    setTimeout(() => {
        var generator = new latexjs.HtmlGenerator({
            hyphenate: false,
        });

        generator = latexjs.parse(c_txt, {
            generator: generator
        })

        document.head.appendChild(generator.stylesAndScripts(""))
        var sheet = document.getElementById('pentout');
        sheet.style.whiteSpace = "";
        sheet.replaceChildren();
        sheet.appendChild(generator.domFragment())
    }, 0);
};

// LatexJS <<<<
function nerdCalc() {
    pentsorout = "";
    var c_txt = nerditor.getValue();
    const processor = c_txt.match(/^>>> *(mathjax|latexjs)+ *[\n\r\f]+/m);
    var latexjs = document.getElementById("mathjs_mathjax").checked;
    if (processor && processor.length > 0) {
        latexjs = processor[1] == "latexjs";
        c_txt = c_txt.replaceAll(processor[0], "");
    }
    console.log("nerdCalc(): " + c_txt) + "; ";
    nerditor.setValue(c_txt);
    if (latexjs)
        updLatexJS(c_txt);
    else
        updMathJax(c_txt);
};

function nerdCalc2() {
    pentsorout = "";
    var c_txt = nerditor2.getValue();
    // updMathJax2
    try {
        c_txt = prelatexjs(c_txt, true);
    } catch (error) {
        c_txt = error;
        pentsorout = "";
    }
    const elem = document.querySelector("#pentout2");
    const copyel = document.getElementById("pentsorcopytok2");
    elem.style.whiteSpace = "nowrap";
    elem.innerHTML = c_txt;
    if (pentsorout == "")
        copyel.style.display = "none";
    else
        copyel.style.display = "block";
    MathJax.Hub.Queue(['Typeset', MathJax.Hub, elem]);
};

function drawPent() {
    nerdamer.flush();
    nerdamer.clearVars();
    document.getElementById("pentsorcopytok").style.display = "none";
    document.getElementById("vagolap").innerHTML = "";
    const cinput = document.getElementById("cinput").checked;
    const spdmode = document.querySelector("#setpenttbl td#spdtok").style.display != "none";
    const sorba = document.getElementById("pentsor").checked;
    const reszletes = document.getElementById("pentr").checked;
    const fn1 = $("#setpenttbl td.F1:not(.ov).active");
    const fn2 = $("#setpenttbl td.F2.active");
    const n = $("#setpenttbl #pentN").val() * 1;
    var eloj1 = $("#setpenttbl #pente1").text();
    var eloj2 = $("#setpenttbl #pente2").text();
    var eloj1x = $("#setpenttbl #pente1x").text();
    var eloj2x = $("#setpenttbl #pente2x").text();
    if (eloj1 == "▬")
        eloj1 = "-";
    else
        eloj1 = "";
    if (eloj1x == "▬")
        eloj1x = "-";
    else
        eloj1x = "";
    if (cinput) {
        var c_txt = $("#usersorc textarea").val();
        const nerdkod = document.getElementById("nerdkod").checked;
        if (nerdkod) {
            updMathJax(c_txt);
        } else {
            hatasC(n, c_txt);
            $("#pentsorcopytok").css("display", "block");
        }
    } else if (convmode) {
        displayConv();
        $("#pentsorcopytok").css("display", "block");
    } else if (spdmode) {
        const sor = $("#setpenttbl #spd option:selected").text();
        var t = 100;
        if (eloj2 == "▬")
            eloj2 = "-";
        else
            eloj2 = "";
        if (sorba) {
            hatasZFFsor(eloj1 + fn1.text().trim() + eloj1x, eloj2 + sor, n);
            $("#pentsorcopytok").css("display", "block");
        } else if (reszletes) {
            hatasZFFr(eloj1 + fn1.text().trim() + eloj1x, eloj2 + sor, n);
            t = 50;
        } else {
            hatasZFF(eloj1 + fn1.text().trim() + eloj1x, eloj2 + sor, n);
        }
        setTimeout(() => {
            document.getElementById('pentout').scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
        }, t * n);
    } else {
        if (ovmode) {
            if (eloj2 == "▬")
                eloj2 = "-";
            else
                eloj2 = "";
            if (eloj2x == "▬")
                eloj2x = "-";
            else
                eloj2x = "";
            ovZFF(eloj1 + fn1.text().trim() + eloj1x, eloj2 + fn2.text().trim() + eloj2x, n);
        } else {
            if (fn2.length < 1) {
                printZycFabFib(eloj1 + fn1.text().trim() + eloj1x, n);
                setTimeout(() => {
                    document.getElementById('pentout').scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
                }, 50 * n);
            } else {
                if (eloj2 == "▬")
                    eloj2 = "-";
                else
                    eloj2 = "";
                if (eloj2x == "▬")
                    eloj2x = "-";
                else
                    eloj2x = "";
                compZFF(eloj1 + fn1.text().trim() + eloj1x, eloj2 + fn2.text().trim() + eloj2x, n);
                setTimeout(() => {
                    document.getElementById('pentout').scrollIntoView({ behavior: 'smooth', block: 'center', inline: 'center' });
                }, 100 * n);
            };
        };
    };
};

function setPentKeplet(elem) {
    $('#penttbl td.selected').removeClass('selected');
    $(elem).addClass("selected");
};

function peldaSet(e) {
    const txt = e.innerText;
    const n = _.last(txt.match(/n = (\d*)/));
    const inp = txt.split(", input: ")[1].split(" → ")[0];
    const ch = document.getElementById("cinput");
    const cinp = document.getElementById("pentcinput");
    const N = document.getElementById("pentN");
    if (ch && !ch.checked)
        ch.click();
    $(N).val(n).trigger('change');
    $(cinp) /*.focus()*/ .val(inp).trigger('change');
    $(e).addClass('villbgdark');
    setTimeout(() => { $(e).removeClass('villbgdark') }, 300);
};

function peldaSetNerd(e) {
    const txt = e.innerText;
    //console.log(txt)
    const ch = document.getElementById("cinput");
    const chn = document.getElementById("nerdkod");
    const cinp = document.getElementById("pentcinput");
    if (ch && !ch.checked)
        ch.click();
    if (chn && !chn.checked)
        chn.click();
    $(cinp).focus().val(txt).trigger('change');
    $(e).addClass('villbgdark');
    setTimeout(() => {
        $(e).removeClass('villbgdark');
    }, 300);
};

function peldaSetNerdCm(e) {
    const txt = e.innerText;
    nerditor.setValue(txt);
    nerditor.focus();
    $(e).addClass('villbgdark');
    setTimeout(() => {
        $(e).removeClass('villbgdark');
    }, 300);
};

function downloadNerd(cm) {
    if (cm)
        var txt = nerditor.getValue();
    else
        var txt = document.getElementById("pentcinput").value;
    var str = normalizeLineEndings(txt);
    const aletolt = document.createElement("a");
    aletolt.href = URL.createObjectURL(new Blob([str], {
        type: "text/plain"
    }));
    aletolt.setAttribute("download", "nerdamer_.txt");
    document.body.appendChild(aletolt);
    aletolt.addEventListener('click', (e) => {
        setTimeout(() => URL.revokeObjectURL(aletolt.href), 30 * 1000);
    });
    console.log(aletolt)
    aletolt.click();
    document.body.removeChild(aletolt);
};

function getDataNerd(file) {
    const imp = document.getElementById("pentcinput");
    const nerdRequest = new Request(file);

    window
        .fetch(nerdRequest)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.text();
        })
        .then((text) => {
            text = LinuxLineEndings(text);
            const ch = document.getElementById("cinput");
            const chn = document.getElementById("nerdkod");
            const tok = document.getElementById("tbltok");
            if (ch && !ch.checked)
                ch.click();
            if (chn && !chn.checked)
                chn.click();
            imp.value = text;
            $(tok).addClass('villbgdark');
            setTimeout(() => { $(tok).removeClass('villbgdark') }, 900);
        })
        .catch((error) => {
            imp.value == `Error: ${error.message}`;
        });
};

function getDataNerdCm(file) {
    const nerdRequest = new Request(file);
    window
        .fetch(nerdRequest)
        .then((response) => {
            if (!response.ok) {
                throw new Error(`HTTP error! Status: ${response.status}`);
            }
            return response.text();
        })
        .then((text) => {
            text = LinuxLineEndings(text);
            const tok = document.getElementById("tbltok");
            nerditor.setValue(text);
            $(tok).addClass('villbgdark');
            setTimeout(() => { $(tok).removeClass('villbgdark') }, 900);
        })
        .catch((error) => {
            nerditor.setValue(`Error: ${error.message}`);
        });
};

function loadNerd(e, cm) {
    const linkData = e.getAttribute("data-page");
    $('#setpenttbl.table-hideable tbody tr#sugosor.shown td div#accordion ul li a.selected').removeClass('selected');
    $(e).addClass("selected");
    if (cm)
        getDataNerdCm("../docs/nerds/" + linkData);
    else
        getDataNerd("../docs/nerds/" + linkData);
};

function copy2OEISnerd() {
    var txt = "";
    const deno = document.getElementById("denoms").checked;
    const vagolap = document.getElementById("vagolap");
    var c = document.getElementById("szorzo").value;
    try {
        c = nerdamer.convertFromLaTeX(c).evaluate();
    } catch (error) {
        document.getElementById("vagolap").innerHTML = error;
    }

    if (pentsorout == "")
        document.getElementById("vagolap").innerHTML = "Nincs megjeleníthető sor";
    var vec = pentsorout.slice(1, -1).split(',').map(y => nerdamer.convertFromLaTeX(y));
    if (deno) {
        const denoms = vec.map(y => y.denominator().multiply(c).toString());
        txt = denoms.toString();
    } else {
        const numers = vec.map(y => y.numerator().multiply(c).toString());
        txt = numers.toString();
    }
    txt = txt.replaceAll(",", ", ");
    vagolap.innerHTML = "clipboard &rightarrow; " + txt;
    navigator.clipboard.writeText(txt);
    $('#vagolap').addClass('villbgdark');
    setTimeout(() => {
        $('#vagolap').removeClass('villbgdark');
    }, 300);
};


function copy2OEISnerd2() {
    var txt = "";
    const deno = document.getElementById("denoms2").checked;
    const vagolap2 = document.getElementById("vagolap2");
    var c = document.getElementById("szorzo2").value;
    try {
        c = nerdamer.convertFromLaTeX(c).evaluate();
    } catch (error) {
        document.getElementById("vagolap2").innerHTML = error;
    }

    if (pentsorout == "")
        document.getElementById("vagolap2").innerHTML = "Nincs megjeleníthető sor";
    var vec = pentsorout.slice(1, -1).split(',').map(y => nerdamer.convertFromLaTeX(y));
    if (deno) {
        const denoms = vec.map(y => y.denominator().multiply(c).toString());
        txt = denoms.toString();
    } else {
        const numers = vec.map(y => y.numerator().multiply(c).toString());
        txt = numers.toString();
    }
    txt = txt.replaceAll(",", ", ");
    vagolap2.innerHTML = "clipboard &rightarrow; " + txt;
    navigator.clipboard.writeText(txt);
    $('#vagolap2').addClass('villbgdark');
    setTimeout(() => {
        $('#vagolap2').removeClass('villbgdark');
    }, 300);
};
///   #k7  polygonal polynomials

function setOutputFontPolyg(v) {
    const elem = document.getElementById("polygout");
    const elemstat = document.getElementById("polygoutstat");
    elem.style.fontSize = v + 'px';
    elemstat.style.fontSize = v + 'px';
};

function setPolygPlotw() {
    const n = document.getElementById("polygn").value * 1;
    const cim = "P_" + n + "(x)";
    polygPlot(n, cim);
};

function polygPlot(n, cim) {
    document.getElementById('plotpolyg').innerHTML = '';
    const elemfn = document.querySelector("#fnpolyg");
    const plottype = $("#setpenttbl #plotst option:selected").val();
    const w = document.getElementById('setpolygplotw').value * 1;
    const h = w * 0.64;
    elemfn.style.display = "block";
    const points = [...pentpoints];
    const yns = points.map(y => y[1]);
    var felso = _.max(yns);
    var also = _.min(yns);
    felso += 1;
    also -= 1;
    functionPlot({
        target: '#plotpolyg',
        title: cim,
        grid: true,
        yAxis: {
            domain: [also, felso]
        },
        xAxis: {
            domain: [-1, binomial(n + 1, 2) + 1]
        },
        width: w,
        height: h,
        data: [{
            points: points,
            fnType: 'points',
            graphType: plottype,
            color: 'black',
        }]
    });
    const ttl = document.querySelector('svg.function-plot text.title')
    ttl.setAttribute('x', 200);
    ttl.style.fontSize = "16px";
    ttl.style.fontFamily = "Katex_Main";
};

function polygpoly() {
    nerdamer.flush();
    nerdamer.clearVars();
    const n = document.getElementById("polygn").value * 1;
    const abs = document.getElementById("polygabs").checked;
    const elem = document.querySelector("#polygout");
    const elemst = document.querySelector("#polygoutstat");
    elem.innerHTML = "";
    elemst.innerHTML = "";
    pentpoints = [];
    addLoader(n, "polygout");
    setTimeout(() => {
        var poly = nerdamer('expand(product(1-x^k,k,1,' + n + '))');
        var cpoly = nerdamer.coeffs(poly, 'x');
        var jsc = JSON.parse(cpoly.toString());
        var txt = "\\[\\boldsymbol{P}_{" + n + "}(x) = \\prod_{k = 1}^{" + n + "}(1-x^{k}) = " + poly.latex() + "\\]  \\(" + cpoly.latex() + "\\)";

        if (abs)
            jsc = jsc.map(y => Math.abs(y));
        const maxim = _.max(jsc);
        const maxe = jsc.findIndex(y => y == maxim);
        const maxu = jsc.findLastIndex(y => y == maxim);
        const minim = _.min(jsc);
        const mine = jsc.findIndex(y => y == minim);
        const minu = jsc.findLastIndex(y => y == minim);
        const atlag = decForm(_.mean(jsc).toString());
        const szoras = decForm(nerdamer.smpstdev(cpoly).text("decimal"));
        const txtstat = "\\begin{array}{l|l} \\text{Maximum} & " + maxim + "\\\\ \\text{Első maximum helye} & " + maxe + "\\\\ \\text{Utolsó maximum helye} & " + maxu + "\\\\ \\hline  \\text{Minimum}  & " + minim + "\\\\ \\text{Első minimum helye} & " + mine + "\\\\ \\text{Utolsó minimum helye} & " + minu + "\\\\ \\hline \\text{Átlag} & " + atlag + "\\\\ \\hline \\text{Szórás} & " + szoras + "\\end{array}"
        const N = binomial(n + 1, 2);
        if (abs)
            for (var k = 0; k <= N; k++)
                pentpoints.push([k, Math.abs(nerdamer('vecget(' + cpoly + ',' + k + ')').toString() * 1)]);
        else
            for (var k = 0; k <= N; k++)
                pentpoints.push([k, nerdamer('vecget(' + cpoly + ',' + k + ')').toString() * 1]);
        const cim = "P_" + n + "(x)";
        const mj = elem.appendChild(document.createElement("div"));
        mj.innerText = txt;
        MathJax.Hub.Queue(['Typeset', MathJax.Hub, mj]);
        elemst.innerText = txtstat;
        MathJax.Hub.Queue(['Typeset', MathJax.Hub, elemst]);
        if (document.querySelector(".loader") != undefined)
            setTimeout(() => { elem.removeChild(document.querySelector(".loader")); }, 0);
        polygPlot(n, cim);
    }, 10);
};

$(document).on('click', '#plotpolyg svg.function-plot', function() {
    $('#plotpolyg svg.function-plot g.canvas g.content g.graph circle').attr("r", "3").css("opacity", "0.5");
});


/*
 MASTER THEOREM
*/

var mthp = 2;
var mthpval = 1;

function setOutputFontMth(v) {
    const elem = document.getElementById("mthout");
    const elem2 = document.getElementById("mthout2");
    elem.style.fontSize = v + 'px';
    elem2.style.fontSize = v + 'px';
};

function tglMtha() {
    const sel = $("#mthselect").val();
    if (sel == "user") {
        $("#mthsora").css('display', 'inline-block');
        $("#mthparam").css('display', 'none');
    } else {
        $("#mthsora").css('display', 'none');
        if (["pm", "M", "sm"].includes(sel))
            $("#mthparam").css('display', 'inline-block');
        else
            $("#mthparam").css('display', 'none');
    };
};

function setMthnmval(val) {
    reccpval = val;
};

function setMthnm(chk) {
    if (chk)
        reccp = 2;
    else
        reccp = 1;
};

function getmthfn(n) {
    var a_txt = $("#mthsora input").val();
    const figy = document.getElementById("figymth");
    const vars = _.uniq(a_txt.match(/(?<![a-zA-Z])[a-zA-Z](?![a-zA-Z])/g)).filter(y => y != "N");
    var setfigy = function(txt, displ) {
        if (figy != undefined) {
            figy.innerHTML = txt;
            figy.style.display = displ;
        }
    };
    setfigy("", "none");
    if (vars.length > 1) {
        setfigy("Vátozó hiba:<br/>A kifejezés legfeljebb csak egy válozót tartalmazhat. A bevitt<div style='text-align:center;'><code>" + a_txt + "</code></div>kifejezés " + vars.length + " válozót is tartalmaz: <code style='color:red;'>" + vars + ".</code>", "block");
        return false;
    } else if (vars.length == 0 && a_txt.length != 1) {
        try {
            const ism = a_txt.endsWith(',...');
            if (ism)
                a_txt = a_txt.slice(0, -4);
            nerdamer.setVar('mth_sorv', 'vector(' + a_txt + ')');
            const L = nerdamer('mth_sorv').symbol.elements.length;
            //console.log(nerdamer('mth_sorv').toString(), L, n)
            if (L < n) {
                if (!ism) {
                    const N = Math.ceil(n / L);
                    a_txt += ",";
                    var aa_txt = a_txt.repeat(N);
                } else {
                    const last = _.last(a_txt.split(","));
                    var aa_txt = a_txt + ("," + last).repeat(n - L);
                }
                if (aa_txt.endsWith(','))
                    aa_txt = aa_txt.slice(0, -1)
                    //console.log(aa_txt)
                nerdamer.setVar('mth_sorv', 'vector(' + aa_txt + ')');
            }
            //console.log(nerdamer.getVar('mth_sorv').toString())
            a_sor = function(j) { return nerdamer('vecget(mth_sorv,' + (j - 1) + ')').evaluate().toString() };
            nerdamer.setFunction('mth_sor', ['j'], 'evaluate(vecget(mth_sorv,j-1))');
            kepletes = false;
            return true;
        } catch (error) {
            setfigy(error, "block");
            return false;
        }
    } else {
        a_txt = a_txt.trim();
        var p = a_txt.indexOf("...");
        if (p > -1) {
            try {
                var form = a_txt.slice(p + 3);
                var aa_txt = a_txt.slice(0, p - 1);
                const h = aa_txt.split(",").length;
                var x = vars[0]
                aa_txt += ",";
                form = form.replaceAll(x, "(" + x + "+" + h + ")");
                nerdamer.setFunction("pwmth", vars, form)
                for (j = 1; j <= n - h; j++)
                    aa_txt += nerdamer("pwmth(" + j + ")").toString() + ",";
                aa_txt = aa_txt.slice(0, -1)
                nerdamer.setVar('mth_sorv', 'vector(' + aa_txt + ')');
                a_sor = function(j) { return nerdamer('vecget(mth_sorv,' + (j - 1) + ')').evaluate().toString() };
                nerdamer.setFunction('mth_sor', ['j'], 'evaluate(vecget(mth_sorv,j-1))');
                kepletes = false;
                return true;
            } catch (error) {
                setfigy(error, "block");
                return false;
            }
        } else {
            try {
                var fn = nerdamer(a_txt.trim());
                a_sor = fn.buildFunction();
                nerdamer.setFunction('mth_sor', vars, a_txt);
                kepletes = true;
                return true;
            } catch (error) {
                setfigy(error, "block");
                return false;
            }
        }
    }
};

function makeMthvec(n) {
    var sel = $("#mthselect option:selected").text();
    var fn = egy_n;
    if (sel == "σ")
        fn = sigma_val;
    if (sel == "σₘ") {
        if (mthp == 1)
            fn = sigmaMmr;
        else
            fn = sigmaMnr;
    } else if (sel == "p")
        fn = p_val;
    else if (sel == "pₘ") {
        if (mthp == 1)
            fn = pMmr;
        else
            fn = pMnr;
    } else if (sel == "p₀")
        fn = p0_val;
    else if (sel == "δ₅")
        fn = deltaP
    else if (sel == "k·δ₅(k)")
        fn = kdeltaP
    else if (sel == "iₘ") {
        if (mthp == 1)
            fn = mahmr;
        else
            fn = mahnr;
    } else if (sel == "a₁,...") {
        if (getmthfn(n + 1)) {
            fn = a_sor;
        } else
            return;
    };
    var vec = [];
    for (var j = 1; j < n + 1; j++)
        vec.push(fn(j))
        //console.log(vec)
    return vec
};
//Is there a common name of the theorem sum_{1*r_1+2*r_2+3-r_3+...+n*r_n = n}(pruduct_{j=1..n}(binomial{A_j+r_j-1}{r_j}))=Z_{n}(sum_{i|1}i*A_i,sum_{i|2}i*A_i,sum_{i|3}i*A_i,...,sum_{i|n}i*A_n) , where z_{n} is the zycleindex polynomial of the symmetric group of ordre n S_{n}

/**
 * Computes the n-th term of the identity.
 * @param {number} n - The target order n.
 * @param {number[]} A - 1-indexed array of coefficients [0, A_1, A_2, ..., A_n]
 * @returns {number} The evaluated result of the identity.
 */
function evaluateCycleIndexSubstitution(n, A) {
    // 1. Calculate the substituted variables: x_k = sum_{i | k} (i * A_i)
    // We use a 1-indexed array for convenience: x[k] corresponds to x_k
    const x = new Array(n + 1).fill(0);

    for (let k = 1; k <= n; k++) {
        let divisorSum = 0;
        for (let i = 1; i <= k; i++) {
            if (k % i === 0) {
                // If A[i] is undefined or missing, treat it as 0
                const ai = A[i] || 0;
                divisorSum += i * ai;
            }
        }
        x[k] = divisorSum;
    };
    // 2. Use the recurrence relation for the Cycle Index of Symmetric Groups:
    // Z_0 = 1
    // Z_m = (1 / m) * sum_{k=1}^m (x_k * Z_{m-k})
    const Z = new Array(n + 1).fill(0);
    Z[0] = 1; // Base case

    for (let m = 1; m <= n; m++) {
        let currentSum = 0;
        for (let k = 1; k <= m; k++) {
            currentSum += x[k] * Z[m - k];
        }
        Z[m] = currentSum / m;
    };
    return [x, Z];
};

function formSti(data) {
    var str = "";
    var c = 1;
    _.forEach(data, function(key, value) {
        c *= factorial(key * 1);
        str += "product(x_" + value + "+i,i,0," + (key - 1) + ")*"
    });
    str = 1 + "/" + c + "*" + str;
    str = str.slice(0, -1);
    return str;
}

function Sti(n) {
    var parts = part(n);
    parts = parts.map(y => _.countBy(y));
    parts = parts.map(y => formSti(y)).join(" + ");
    parts = nerdamer(parts).expand().toString();
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push('x_' + i);
    nerdamer.setFunction("Sti_" + n, vars, parts);
    return "Sti_" + n + "\\left(" + vars + "\\right) = " + parts;
};

function Har(n) {
    let divisorSum = "";
    for (let k = 1; k <= n; k++) {
        if (n % k === 0) {
            divisorSum += k + "*x_" + k + "+";
        }
    };
    divisorSum = divisorSum.slice(0, -1);
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push('x_' + i);
    nerdamer.setFunction("Har_" + n, vars, divisorSum);
};

function Witt(n) {
    let divisorSum = "";
    for (let d = 1; d <= n; d++) {
        if (n % d === 0) {
            divisorSum += "1/" + n + "*mobius(" + n + "/" + d + ")*x_" + d + "+";
        }
    };
    divisorSum = divisorSum.slice(0, -1);
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push('x_' + i);
    nerdamer.setFunction("Witt_" + n, vars, divisorSum);
};

function masterTh() {
    const n = document.getElementById("mthn").value * 1;
    const A = [0, ...makeMthvec(n)];
    //console.log(A)
    const out = evaluateCycleIndexSubstitution(n, A);
    const elem1 = document.querySelector("#mthout");
    const elem2 = document.querySelector("#mthout2");
    const reszl = document.querySelector("#mthreszl").checked;
    const psia = "\\left(" + out[0].slice(1) + "\\right)";
    const bo = "\\left(" + out[1].slice(1) + "\\right)";
    var txt1 = "\\[\\begin{gather*}\\boldsymbol{Har}\\;\\unicode{x25B7}\\left(";
    var txt10 = "\\boldsymbol{Har}\\;\\unicode{x25B7}\\left(";
    var txt11 = "\\left(";
    var txt12 = "\\left(\\boldsymbol{Zyc}\\circ\\boldsymbol{Har}\\right)\\unicode{x25B7}\\;\\boldsymbol{A} = \\text{Zyc}\\;\\unicode{x25B7}\\;" + psia + " = " + bo + "  \\end{gather*}\\]";
    if (n <= 5) {
        for (var j = 1; j <= n; j++) {
            txt1 += "A_{" + j + "},";
            txt10 += A[j] + ",";
            txt11 += "\\sum_{i|" + j + "}i\\;\\cdot A_{i},";
        };
        txt1 = txt1.slice(0, -1);
        txt10 = txt10.slice(0, -1);
        txt11 = txt11.slice(0, -1);

    } else {
        for (var j = 1; j <= 5; j++) {
            txt1 += "A_{" + j + "},";
            txt10 += A[j] + ",";
            txt11 += "\\sum_{i|" + j + "}i\\,\\cdot A_{i},";
        }
        txt1 += "\\ldots ,A_{" + n + "}";
        txt10 += "\\ldots ," + A[n];
        txt11 += "\\ldots,\\sum_{i|" + n + "}i\\,\\cdot A_{i}";
    }
    txt1 += "\\right) = ";
    txt10 += "\\right) = \\\\\[2mm] = ";
    txt11 += "\\right) = " + psia + ", \\\\[2mm]";
    txt1 += txt10 + txt11 + txt12;
    var txt2 = "A részletes jelentéshez pipálja ki a 'Részletes' jelölőnégyzetet";
    if (reszl) {
        txt2 = "\\[\\begin{gather*}";
        for (var j = 1; j <= n; j++) {
            Sti(j);
            var vars = "";
            var txtvars = "";
            var sinvars = "";
            for (i = 1; i <= j; i++) {
                vars += 'x_' + i + ',';
                txtvars += 'x_{' + i + '},';
                sinvars += 'sin(' + A[i] + '),';
            }
            vars = vars.slice(0, -1);
            txtvars = txtvars.slice(0, -1);
            sinvars = sinvars.slice(0, -1);

            txt2 += "\\boldsymbol{Sti}_{" + j + "}\\left(" + txtvars + "\\right) =" + nerdamer('Sti_' + j + '(' + vars + ')').latex() + " \\\\[2mm] \\boldsymbol{Sti}_{" + j + "}\\;\\unicode{x25B7}" + "\\left(" + A.slice(1, j - n) + "\\right)" + " = " + nerdamer('Sti_' + j + '(' + sinvars + ')').latex().replace(/\\mathrm\{sin\}\\left\((\d*)\\right\)/g, "$1") + "= \\bbox[5px, border: 2px solid red]{" + out[1][j] + "} \\\\[5mm] \\hline";
        }
        txt2 = txt2.slice(0, -14);
        txt2 += "\\end{gather*}\\]";
    };

    elem1.innerHTML = txt1;
    elem2.innerHTML = txt2;
    MathJax.Hub.Queue(['Typeset', MathJax.Hub, elem1]);
    if (reszl)
        MathJax.Hub.Queue(['Typeset', MathJax.Hub, elem2]);
    if (document.querySelector(".loader") != undefined)
        setTimeout(() => { elem1.removeChild(document.querySelector(".loader")); }, 0);
};


function masterThRovid() {
    const n = document.getElementById("mthn").value * 1;
    const A = [0, ...makeMthvec(n)];
    //console.log(A)
    const out = evaluateCycleIndexSubstitution(n, A);
    const elem1 = document.querySelector("#mthout");
    const bo = "\\left(" + out[1].slice(1) + "\\right)";
    var txt12 = "\\[" + bo + " \\]";


    elem1.innerHTML = txt12;
    MathJax.Hub.Queue(['Typeset', MathJax.Hub, elem1]);
    if (document.querySelector(".loader") != undefined)
        setTimeout(() => { elem1.removeChild(document.querySelector(".loader")); }, 0);
};

// PELDAK
//expand(Zyc_4(Har_1(x_1),Har_2(x_1,x_2),Har_3(x_1,x_2,x_3),Har_4(x_1,x_2,x_3,x_4))) -Sti_4(x_1,x_2,x_3,x_4)

// === EXAMPLE USAGE ===

// Let's set A_i = 1 for all i. 
// (For A_i = 1, the identity generates the total number of integer partitions of n!)
//const n = 5;
//const A = [0, -1, -1, -1, -1, -1]; // 1-indexed: A[1]=1, A[2]=1, etc.

//const result = evaluateCycleIndexSubstitution(n, A);
//console.log(`Result for n = ${n}:`, result);
// Output: 7 (Since there are exactly 7 integer partitions of 5)
// Output: 7 (Since there are exactly 7 integer partitions of 5)

/* function tglDrag() {
    var isDisabled = $("#speccharstok").draggable("option", "disabled");
    if (isDisabled) {
        $("#speccharstok").draggable("enable").addClass("move");
        $("#specdrag").html("&#x2B0D;");
    } else {
        $("#speccharstok").draggable("disable").removeClass("move");
        $("#specdrag").html("&#x2693;");
    }
} */

/**
 * Kiszámolja az n-edik Pell-számot.
 * @param {number} n - Az elem indexe (0-tól indítva).
 * @returns {number} Az n-edik Pell-szám.
 */
function pell(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;

    let p0 = 0; // P(n-2)
    let p1 = 1; // P(n-1)
    let current = 0; // P(n)

    for (let i = 2; i <= n; i++) {
        current = 2 * p1 + p0;
        p0 = p1;
        p1 = current;
    }

    return current;
};

function mobiusjs(n) {
    if (n === 1) return 1;
    let p = 0;
    let tempN = n;

    for (let i = 2; i * i <= tempN; i++) {
        if (tempN % i === 0) {
            p++;
            tempN /= i;
            if (tempN % i === 0) return 0;
        }
    }
    if (tempN > 1) p++;

    return (p % 2 === 0) ? 1 : -1;
};

// Global cache to avoid redundant recursive calculations (Memoization)
const tauCache = new Map();
tauCache.set(1, 1); // Base case: tau(1) = 1


function rtau(k) {
    let kBig = k;
    if (kBig <= 0) throw new Error("Input must be a positive integer.");

    if (tauCache.has(kBig)) {
        return tauCache.get(kBig);
    }

    let sum = 0;
    let limit = kBig - 1;

    for (let j = 1; j <= limit; j++) {
        let sig = sigma_val(Number(j));
        let prevTau = rtau(Number(kBig - j));
        sum += sig * prevTau;
    }

    let result = (-24 * sum) / limit;

    tauCache.set(kBig, result);
    return result;
};

// General Partition Polynomials

function setCfgv(name, n, expr, b) {
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push(b + '_' + i);
    expr = expr.replaceAll('n', n)
    var expre = nerdamer(expr).evaluate().toString();
    nerdamer.setFunction(name + "_C_" + n, vars, expre);
};

function ppolyC(data, name, valt, n) {
    var monom = "";
    var v = Array(n).fill(0);
    _.forEach(data, function(key, value) {
        v[value - 1] = key;
        monom += valt + "_" + value + "^" + key + "*";
    });
    monom = monom.slice(0, -1);
    var monom = name + "_C_" + n + "(" + v.toString() + ")*" + monom;
    return monom;
};

function PPoly(name, valt, n) {
    var vars = [];
    for (i = 1; i <= n; i++)
        vars.push(valt + '_' + i);
    var parts = part(n);
    parts = parts.map(y => _.countBy(y));
    parts = parts.map(y => ppolyC(y, name, valt, n)).join(" + ");
    nerdamer.setFunction(name + "_" + n, vars, parts);
};

function makePPolyn(name, x, n, expr, b) {
    if (expr != 'def')
        setCfgv(name, n, expr, b);
    nerdamer(PPoly(name, x, n));
};

function makePPolys(name, x, n, expr, b) {
    n = nerdamer(n).evaluate().valueOf();
    for (var i = 1; i <= n; i++)
        makePPolyn(name, x, i, expr, b)
};

/* function makeLPS(F, valt, mat) {
    const sorok = mat.elements;
    const n = sorok.length;
    var valts = [];
    for (var i = 0; i < n; i++) {
        valts.push(valt + "_" + (i + 1));
        var sor = sorok[i];
        var fn = "";
        for (var j = 0; j <= i; j++) {
            fn += sor[j] + "*" + valt + "_" + (j + 1) + "+";
        }
        fn = fn.slice(0, -1);
        console.log(F + "_" + (i + 1), valts, fn)
        nerdamer.setFunction(F + "_" + (i + 1), valts, fn)
    }
}; */

function makePPTtext(F, n) {
    var core = nerdamer.getCore(),
        _ = core.PARSER;

    n = nerdamer(n).evaluate().valueOf();
    const pars = _.functions[F + "_" + n][2].params;
    var txt = "",
        valt = "",
        j;
    for (j = 1; j < n + 1; j++) {
        valt += pars[j - 1];
        var nev = F + "_" + j;
        var v1 = nerdamer(nev + "(" + valt + ")").evaluate().symbol;
        txt += nev + " ▶ §Fgv(" + nev + ",[" + valt + "]," + v1 + ")§\n";
        valt += ","
    };
    txt = txt.replaceAll("C", " ▒"); // &#x2B55 HEAVY LARG CIRCLE   (red)
    txt = "#---------- PPS beillesztés: név = " + F + ",  n = " + n + " -----------\n" + txt;
    txt += "#--------------------------------------------------------\n"
    return txt;
};

function insertPPT() {
    const name = document.getElementById("pptname").value.trim();
    var n = document.getElementById("pptdeg").value * 1;

    makePPolys(name, "x", n, "C", "b");
    var txt = makePPTtext(name, n);
    beTextbe(txt, false);
};

function insertPPT2() {
    const name = document.getElementById("pptname2").value.trim();
    var n = document.getElementById("pptdeg2").value * 1;

    makePPolys(name, "x", n, "C", "b");
    var txt = makePPTtext(name, n);
    beTextbe(txt, true);
};

function Maclaurin(fString, order) {
    let seriesTerms = [];
    let currentFunc = fString;

    // Native JS factorial helper
    const factorial = (num) => (num <= 1 ? 1 : num * factorial(num - 1));

    for (let n = 0; n <= order; n++) {
        const evaluated = nerdamer(currentFunc, { x: 0 }).evaluate();
        const termValue = evaluated.divide(factorial(n));
        if (termValue !== 0) {
            if (n === 0) {
                seriesTerms.push(`${termValue}`);
            } else if (n === 1) {
                seriesTerms.push(`${termValue} * x`);
            } else {
                seriesTerms.push(`${termValue} * x^${n}`);
            }
        }
        if (n < order) {
            currentFunc = nerdamer.diff(currentFunc, 'x').text();
        }
    }
    return seriesTerms.join(' + ').replace(/\+ -/g, '- ');
};



/**
 * Checks if a composition is "inverting".
 * For every N > 1 in the composition, the first occurrence of N 
 * must appear before the last occurrence of N - 1.
 * @param {number[]} w - The integer composition array.
 * @returns {boolean}
 */
function isInverting(w) {
    const uniqueVals = new Set(w);

    for (const N of uniqueVals) {
        if (N > 1) {
            // If N-1 doesn't even exist, it fails the tracking condition
            if (!uniqueVals.has(N - 1)) return false;

            const firstN = w.indexOf(N);
            const lastNMinus1 = w.lastIndexOf(N - 1);

            if (firstN >= lastNMinus1) {
                return false;
            }
        }
    }
    return true;
}

/**
 * Calculates the stability depth 'k' of the composition suffix.
 * Returns the maximum integer k such that all elements <= k reside 
 * entirely within a weakly decreasing terminal suffix.
 * @param {number[]} w - The integer composition array.
 * @returns {number}
 */
function getPureDepth(w) {
    if (w.length === 0 || w[w.length - 1] !== 1) {
        return 0; // Pure base state if it doesn't end in 1
    }

    const maxVal = Math.max(...w);
    let maxK = 0;

    // Test increasing values of k to find the structural boundary
    for (let k = 1; k <= maxVal; k++) {
        const firstIdx = w.findIndex(val => val <= k);
        const suffix = w.slice(firstIdx);

        let isValidSuffix = true;
        for (let i = 0; i < suffix.length; i++) {
            // Check if bounds or weakly decreasing order are broken
            if (suffix[i] > k || suffix[i] < 1) {
                isValidSuffix = false;
                break;
            }
            if (i > 0 && suffix[i] > suffix[i - 1]) {
                isValidSuffix = false;
                break;
            }
        }

        if (isValidSuffix) {
            maxK = k;
        }
    }
    return maxK;
}

/**
 * Generates all compositions of an integer n.
 * @param {number} n - The target integer sum.
 * @returns {number[][]}
 */
function generateCompositions(n) {
    const results = [];

    function backtrack(current, remaining) {
        if (remaining === 0) {
            results.push([...current]);
            return;
        }
        for (let i = 1; i <= remaining; i++) {
            current.push(i);
            backtrack(current, remaining - i);
            current.pop();
        }
    }

    backtrack([], n);
    return results;
}

/**
 * Computes all Pure and Inverting Compositions for a given integer n.
 * @param {number} n - Target sum.
 */
function pureandinvertingComps(n) {
    const allCompositions = generateCompositions(n);
    const validCompositions = [];

    for (const comp of allCompositions) {
        if (isInverting(comp)) {
            const k = getPureDepth(comp);
            // "Pure" if the depth k is an even integer
            if (k % 2 === 0) {
                //validCompositions.push({ composition: comp, k: k });
                validCompositions.push(comp);
            }
        }
    }

    return validCompositions;
}
