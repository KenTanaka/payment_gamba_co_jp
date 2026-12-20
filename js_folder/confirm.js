// 確認画面
$(function () {

  // 戻るボタン
  $("#jsFormReturnBtn").on('click', function () {
    $("#frmReturn").submit();
    return false;
  });

  // 進むボタン
  $("#jsFormSubmitBtn").on('click', function () {
    $("#frmMain").submit();
    return false;
  });

});