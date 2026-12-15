// ==UserScript==
// @name              关闭mydrivers各种广告
// @homepageURL       https://github.com/aghea/private-ad-block-filter
// @homepage          https://github.com/aghea/private-ad-block-filter
// @website           https://github.com/aghea/private-ad-block-filter
// @description       关闭mydrivers上硬广告
// @namespace         ageha.com/mydrivers
// @author            ageha
// @license           BSD 3-clause Clear License
// @version           4.0.4.0
// @grant             none
// @include           *://*.mydrivers.com/*
// @updateURL         https://github.com/aghea/private-ad-block-filter/raw/master/mydrivers.com.user.js
// @downloadURL       https://github.com/aghea/private-ad-block-filter/raw/master/mydrivers.com.user.js
// @require           https://github.com/aghea/private-ad-block-filter/raw/master/common/commonRegexDef.user.js
// @require           http://news.sina.com.cn/js/jquery/jquery-1.4.2.min.js
// ==/UserScript==

// 根据标题关键字过滤广告
function removeAd(){
    //common/commonRegexDef.user.js
  var spans = document.getElementsByClassName("titl");
  removeAdObj(spans);
}
// 删除讣告
function removeBadNews(){
  var spans = document.getElementsByClassName("titl");
  for(var idx = 0; idx < spans.length; idx++){
      var span = spans[idx];
      if(span.innerHTML.toString().indexOf("bad_news") > -1){
          span.parentNode.classList.remove("bad_news");
          var childnodes = span.childNodes;
          for(var childnode of childnodes){
              childnode.classList.remove("bad_news");
          }
      }
  }
  var lis = document.getElementsByClassName("bad_news");
  for(idx = 0; idx < lis.length; idx++){
      var li = lis[idx];
      li.classList.remove("bad_news");
  }
}
//删除red样式
function removeRedSpan(){
  var spans = document.getElementsByClassName("redb");
  for(var idx = 0; idx < spans.length; idx++){
      var span = spans[idx];
      span.classList.remove("redb");
  }
}
//关闭弹窗div
function closePopDivAd(){
    var divs = document.getElementsByTagName("div");
    var array = new Array();
    for(var idx = 0; idx < divs.length; idx++){
        try {
            var name = divs[idx].className;
            if(name == "top"){
                break;
            } else {
                array.push(divs[idx]);
            }
        }
        catch(err) {
        }
    }
    try{
        var parent = array[array.length - 1].parentNode;
        for (idx = array.length - 1 ; idx > -1; idx--){
            parent.removeChild(array[idx]);
        }
    }catch(err) {
    }
}
//关闭页面闲置时间弹框
function hidetj_bottom(){
    /* globals jQuery, $, waitForKeyElements */
    $('.tj_bottom').remove();
    $('#a_showhotnews_list_dia').remove();
}
function removeCommentsiframe(){
    $('#commentsiframe').remove();
}
function removeUnwanted(){
    $('.top').remove();
    $('.wuquanxian').remove();
    $('.pathway').remove();
    $('.baidu').remove();
    $('.footer_about').remove();

    $('#menu_2023').remove();
    $('#footer').remove();
    $('#append_parent').remove();
    $('#div_login').remove();
    $('#win_float').remove();
    $('#vleft_tab').remove();
    $('#vright_tab').remove();
    $('#improve_info').remove();
    
    $('.vedio_float').remove();
    $('.vedio_pinlun_float').remove();
    $('.afimg_container').remove();
    $('.i1vbApifa5').remove();
    $('.jdong1div_double').remove();

    $('.adsbygoogle').remove();
    $('.baidu').remove();
    $('.baidu_left').remove();
    $('.bqian').remove();
    $('.bqian1').remove();
    $('.chunjie').remove();
    $('.dashang').remove();
    $('.duilian_close2').remove();
    $('.end').remove();
    $('.ewmer2').remove();
    $('.guanzhu').remove();
    $('.guoqing').remove();
    $('.hdnewyear').remove();
    $('.hot.photo').remove();
    $('.holiday').remove();
    $('.jdong11').remove();
    $('.jdong11bg').remove();
    $('.jdong1div_double').remove();
    $('.jieri').remove();
    $('.main_title').remove();
    $('.main_right').remove();
    $('.module_info').remove();
    $('.nav').remove();
    $('.nav_box').remove();
    $('.news_bt1').remove();
    $('.news_lb').remove();
    $('.news_right').remove();
    $('.news_t66j_d.t1j_l0ist20_tu2020').remove();
    $('.newsinfo_vedio').remove();
    $('.pageFooter').remove();
    $('.pathway').remove();
    $('.plun_box').remove();
    $('.pce_list').remove();
    $('.share').remove();
    $('.shidian').remove();
    $('.taobao_tab').remove();
    $('.top').remove();
    $('.top_1a').remove();
    $('.url').remove();
    $('.xguan_pce').remove();
    $('.xianguan').remove();
    $('.yuandan').remove();
    $('.zcdf').remove();
    $('.zhongqiu').remove();
    $('.zhuanzai').remove();
    
    $('#AiSummaryLink').remove();
    $('#commentsiframe').remove();
    $('#footer').remove();
    $('#hostnews_list').remove();
    $('#i_lastnext').remove();
    $('#i_yuedu_content').remove();
    $('#menu_m').remove();
    $('#pf_bj').remove();
    $('#pf_html').remove();
    $('#weixin').remove();

    $('.adds').remove();
    $('.buylist_box').remove();
    $('.diaocha').remove();
    $('.function').remove();
    $('.HSsRgYjfNn').remove();
    $('.main_title').remove();
    $('.news_df').remove();
    $('.news_zc').remove();
    $('.likexguan').remove();
    $('.page_article').remove();
    $('.tgbaobei').remove();
    $('.navs_newsinfo.xg_newsinfo').remove();
    $('.shoulu').remove();
    $('._bg').remove();
    $('#a_showhotnews_list_dia').remove();
    $('#pageMuLu').remove();
}
function removeADSpan(){
    // 00：00  ？日
    var re1 = /\d*:\d*|\d*\u65e5/;
    //广告 推 好物 
    var re = /\u5e7f\s*\u544a|\u63a8|\u597d\s*\u7269/;
    var spans = document.getElementsByTagName("span");
    try{
        for(var span of spans){
            if(re.test(span.innerText)){
                var li = span.parentNode;
                li.removeChild(span.previousSibling);
                li.removeChild(span);
            }
        }
    }catch(err){
    }
}
function removeYjgg(){
    var spans = document.getElementsByTagName("span");
    for(var span of spans){
        if(span.innerText.indexOf("硬件狗狗") > -1){
            var b = span.parentNode;
            b.parentNode.removeChild(b.nextSibling.nextSibling);
            b.parentNode.removeChild(b);
        }
    }
}
function removeDoubleEleven(){
    //[双11|京东|天猫]红包
    var reg = /[\u53cc\u0031\u0031|\u4eac\u4e1c|\u5929\u732b]\u7ea2\u5305/;
    var divs = document.getElementsByClassName("news_info");
    for (var div of divs){
        var p_elemts = div.getElementsByTagName("p");
        for (var idx = p_elemts.length - 1; idx > 0 ; idx--){
            if(reg.test(p_elemts[idx].innerText)){
               p_elemts[idx].parentNode.removeChild(p_elemts[idx]);
            }
        }
    }
}
function removeGoodsCommon(p_elemts,flag,block){
    for (var p_elemt of p_elemts){
      var b_elemts = p_elemt.getElementsByTagName("b");
      if (b_elemts && b_elemts.length > 0){
        for (var b_elemt of b_elemts){
          if (b_elemt.innerText.indexOf(block) > -1){
          	p_elemt.parentNode.removeChild(p_elemt);

            flag = false;
        		break;
          }
        }
      }
    }
}
function removeGoods(){
  var block = "商品信息>>";
  var flag = true;
  var divs = document.getElementsByClassName("news_info");
  
  for (var div of divs){
    var p_elemts = div.getElementsByTagName("p");
    removeGoodsCommon(p_elemts,flag,block);
    var div_elemts = div.getElementsByTagName("div");
    removeGoodsCommon(div_elemts,flag,block);
  }
}
function removeH4(){
  var mainLeft = document.getElementsByClassName("main_left");
  var h4 = mainLeft[0].getElementsByTagName("h4");
  for (var h of h4){
    mainLeft[0].removeChild(h);
  }
}
function resizeNewsInfoP(){
    $(".news_info p").css('padding','4px');
    $(".news_info p").css('line-height','25px');
    $(".news_info").css('font-size','13px');
}

function homePage(){
    removeUnwanted();
  closePopDivAd();
  removeAd();
  removeADSpan();
  removeBadNews();
  
}
function newsInfoPage(){
  hidetj_bottom();
  removeCommentsiframe();
  removeYjgg();
  removeH4();
  removeDoubleEleven();
  removeUnwanted();
  resizeNewsInfoP();
}
function commonFun(){

}
(function () {
  var url = window.location.href;
  if(url.indexOf("www.mydrivers") > -1){
    homePage();
  }else if(url.indexOf("news.mydrivers") > -1){
    newsInfoPage();
  }else{
    commonFun();
  }
})();




