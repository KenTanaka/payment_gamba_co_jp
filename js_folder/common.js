
/*************************************************
 *【システム】js共通関数
 *【作 成 者】M.Urakawa
 *【作 成 日】2013/11/25
 *【 備  考 】
 *************************************************/
/*************************************************
 *【修 正 日】
 *【修 正 者】
 *【修正内容】
 *************************************************/

function ajaxRequest(url, data, dataType, func) {
    $.ajax({
        type: 'POST',
        url: url,
        data: data,
        cache: false,
        dataType: dataType,
        success: function(data, dataType){
            if(func['success']) func['success'](data, dataType);
        },
        error: function(XMLHttpRequest, textStatus, errorThrown){
            if(func['error']) func['error'](XMLHttpRequest, textStatus, errorThrown);
        },
        complete: function(XMLHttpRequest, textStatus) {
            if(func['complete']) func['complete'](XMLHttpRequest, textStatus);
        }
    });
}

function is_null(val) {
    return (typeof val === "undefined");
}

function check_int_range(num, min, max) {
    if ( ! is_int(num) ||  ! is_int(min) ||  ! is_int(max)) {
        return false;
    }
    return (parseInt(min) <= parseInt(num) && parseInt(num) <= parseInt(max));
}
function number_format(num) {
    return ( ! is_null(num) && num.toString().replace(/([0-9]+?)(?=(?:[0-9]{3})+$)/g , '$1,'));
}
function is_positive_int(num) {
    return ( ! is_null(num) && num.match(/^[0-9]+$/));
}
function is_int(num) {
    if (typeof(num) == "number") return true;
    return ( ! is_null(num) && num.match(/^[\-]?[0-9]+$/));
}
function hs(ch) { 
    ch = ch.replace(/&/g,"&amp;") ;
    ch = ch.replace(/"/g,"&quot;") ;
    ch = ch.replace(/'/g,"&#039;") ;
    ch = ch.replace(/</g,"&lt;") ;
    ch = ch.replace(/>/g,"&gt;") ;
    return ch ;
}

function toHankakuNum(srcText)
{
    han = "0123456789.,-+---";
    zen = "０１２３４５６７８９．，－＋ー―‐";
    str = "";
    for (i = 0; i < srcText.length; i++)
    {
        c = srcText.charAt(i);
        n = zen.indexOf(c,0);
        if (n >= 0) c = han.charAt(n);
        str += c;
    }
    return str;
}
function toHankakuEnNum(srcText)
{
    han = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789.,-+--";
    zen = "ａｂｃｄｅｆｇｈｉｊｋｌｍｎｏｐｑｒｓｔｕｖｗｘｙｚＡＢＣＤＥＦＧＨＩＪＫＬＭＮＯＰＱＲＳＴＵＶＷＸＹＺ０１２３４５６７８９．，－＋―‐";
    str = "";
    for (i = 0; i < srcText.length; i++)
    {
        c = srcText.charAt(i);
        n = zen.indexOf(c,0);
        if (n >= 0) c = han.charAt(n);
        str += c;
    }
    return str;
}

function toZenkakuHankana(srcText)
{
    //検索文字列を変換するための変換文字列配列
    var Kana1 = new Array("ｶﾞ","ｷﾞ","ｸﾞ","ｹﾞ","ｺﾞ","ｻﾞ","ｼﾞ","ｽﾞ","ｾﾞ","ｿﾞ","ﾀﾞ","ﾁﾞ",
        "ﾂﾞ","ﾃﾞ","ﾄﾞ","ﾊﾞ","ﾋﾞ","ﾌﾞ","ﾍﾞ","ﾎﾞ","ﾊﾟ","ﾋﾟ","ﾌﾟ","ﾍﾟ","ﾎﾟ","ｦ","ｧ",
        "ｨ","ｩ","ｪ","ｫ","ｬ","ｭ","ｮ","ｯ","ｰ","ｱ","ｲ","ｳ","ｴ","ｵ","ｶ","ｷ","ｸ","ｹ",
        "ｺ","ｻ","ｼ","ｽ","ｾ","ｿ","ﾀ","ﾁ","ﾂ","ﾃ","ﾄ","ﾅ","ﾆ","ﾇ","ﾈ","ﾉ","ﾊ","ﾋ",
        "ﾌ","ﾍ","ﾎ","ﾏ","ﾐ","ﾑ","ﾒ","ﾓ","ﾔ","ﾕ","ﾖ","ﾗ","ﾘ","ﾙ","ﾚ","ﾛ","ﾜ","ﾝ");
    var Kana2 = new Array("ガ","ギ","グ","ゲ","ゴ","ザ","ジ","ズ","ゼ","ゾ","ダ","ヂ",
        "ヅ","デ","ド","バ","ビ","ブ","ベ","ボ","パ","ピ","プ","ペ","ポ","ヲ","ァ",
        "ィ","ゥ","ェ","ォ","ャ","ュ","ョ","ッ","ー","ア","イ","ウ","エ","オ","カ",
        "キ","ク","ケ","コ","サ","シ","ス","セ","ソ","タ","チ","ツ","テ","ト","ナ",
        "ニ","ヌ","ネ","ノ","ハ","ヒ","フ","ヘ","ホ","マ","ミ","ム","メ","モ","ヤ",
        "ユ","ヨ","ラ","リ","ル","レ","ロ","ワ","ン");
    while(srcText.match(/[ｦ-ﾝ]/)){                              //半角カタカナがある場合
        for(var i = 0; i < Kana1.length; i++){
            srcText = srcText.replace(Kana1[i], Kana2[i]);  //文字列置換
        }
    }
    return srcText;			//フォームに書きこむ
}

function toHankakuSign(srcText)
{
    han = "-";
    zen = "ー";
    str = "";
    for (i = 0; i < srcText.length; i++)
    {
        c = srcText.charAt(i);
        n = zen.indexOf(c,0);
        if (n >= 0) c = han.charAt(n);
        str += c;
    }
    return str;
}


function checkOneByteChar(str) {
    return str.match(/^[\x20-\x7E]*$/);
}
function checkMailaddress(str) {
    return str.match(/^[_a-zA-Z0-9-]+(\.[_a-zA-Z0-9-+]+)*@[a-zA-Z0-9-]+(\.[a-zA-Z0-9-]+)*(\.[a-zA-Z]{2,5})$/);
}
function checkTelephone(str) {
    return str.match(/^[0-9]{1,5}\-[0-9]{1,4}\-[0-9]{3,4}$/);
}
function checkTelephone2(str) {
    return (str.match(/^[0-9]{1,5}\-[0-9]{1,4}\-[0-9]{3,4}$/) || str.match(/^[0-9]{5,15}$/));
}
function checkNumber(str) {
    return str.match(/^[0-9]+$/);
}
function checkKana(str) {
    return str.match(/^[ァ-ヶー]*$/);
}

// 2016/03/24追加
function Y2Wareki(y) {
    var s = "";
    if (isNaN(y)) { }
    else if (y > 1988) { s = "H"+(y-1988); }
    else if (y > 1925) { s = "S"+(y-1925); }
    else if (y > 1911) { s = "T"+(y-1911); }
    else if (y > 1867) { s = "M"+(y-1867); }
    return s;
}
